import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {splitVendorSetting} from './api-status-logic.js';
import {compactRows} from './metric-context.js';
import {commandFailure, errorLine, parseReport, trendUnsupported} from './report-model.js';
import {listScrollHeight, selectEntries} from './widget-model.js';

const read = name => readFileSync(new URL(`./${name}`, import.meta.url), 'utf8');
const source = read('extension.js');
const viewSource = read('entry-view.js');
const helper = viewSource.match(/\r?\nexport function verticalBox\([^)]*\) \{\r?\n[\s\S]*?\r?\n\}\r?\n/);
assert.ok(helper, 'vertical layouts must handle both Shell property names');
for (const other of [source, viewSource.replace(helper[0], ''), read('desktop-widget.js')])
    assert.doesNotMatch(other, /\b(?:orientation|vertical)\s*:/);

// Execute the actual helper against each API shape. Unsupported properties
// throw, as GJS does, and the caller's layout properties must survive.
for (const modern of [false, true]) {
    const result = runInNewContext(`${helper[0].replace('export ', '')}\nverticalBox({x_expand: true});`, {
        HAS_ORIENTATION: modern,
        Clutter: {Orientation: {VERTICAL: 1}},
        St: {BoxLayout: class {
            constructor(props) {
                assert.ok(!((modern ? 'vertical' : 'orientation') in props));
                Object.assign(this, props);
            }
        }},
    });
    assert.equal(result.x_expand, true);
    assert.equal(modern ? result.orientation : result.vertical, modern ? 1 : true);
}

// The top bar swaps its label for an icon when there is nothing to draw. That
// only holds if every panel write goes through the helper that makes the swap.
const panelWrites = source.match(/\b_label\.clutter_text\.set_markup\(/g) ?? [];
assert.equal(panelWrites.length, 1, 'top-bar markup must go through _setPanelMarkup');
assert.match(source, /\n {4}_setPanelMarkup\(markup\) \{\n[\s\S]*?this\._label\.clutter_text\.set_markup\(markup\);/);

// Every vendor switch off in prefs stores vendor='', and the panel must agree:
// no indicators at all, not a silent Anthropic fallback. The gschema default
// stays 'anthropic', so only an explicit choice produces the empty list.
const vendorsSrc = source.match(/\n {4}_vendors\(\) \{\n[\s\S]*?\n {4}\}/);
assert.ok(vendorsSrc, 'extension.js must keep a _vendors()');
const Extension = runInNewContext(`(class { ${vendorsSrc[0]} })`, {});
const ext = new Extension();
// Cross-realm arrays fail deepStrictEqual prototype checks; re-home them.
const vendorsOf = (s, entries = []) => {
    ext._settings = {get_string: () => s, get_strv: () => entries};
    return [...ext._vendors()];
};
assert.deepEqual(vendorsOf(''), []);
assert.deepEqual(vendorsOf('anthropic, openai ,anthropic'), ['anthropic', 'openai']);
assert.deepEqual(vendorsOf('anthropic@work'), ['anthropic@work']);
// Existing panel-entries must stay one aggregate strip, even with a newer
// comma-separated vendor setting or all per-provider switches disabled.
assert.deepEqual(vendorsOf('anthropic,openai', ['anthropic@work', 'openai']), ['anthropic']);
assert.deepEqual(vendorsOf('', ['anthropic@work']), ['anthropic']);
assert.deepEqual(vendorsOf('', ['']), []);

// Separate indicators already prepend their mark; an empty aggregate strip
// retains the fork's icon fallback without drawing duplicate marks.
const markupSrc = source.match(/\n {4}_setPanelMarkup\(markup\) \{\n[\s\S]*?\n {4}\}/);
assert.ok(markupSrc);
const Markup = runInNewContext(`(class { ${markupSrc[0]} })`, {splitVendorSetting});
for (const hasPanelMark of [false, true]) {
    const indicator = new Markup();
    Object.assign(indicator, {
        _hasPanelMark: hasPanelMark, _vendor: 'anthropic@work', _icon: {},
        _markIcon: brand => { assert.equal(brand, 'anthropic'); return 'brand-icon'; },
        _label: {clutter_text: {set_markup: () => {}}},
    });
    indicator._setPanelMarkup('');
    assert.equal(indicator._icon.visible, !hasPanelMark);
    assert.equal(indicator._icon.gicon, hasPanelMark ? undefined : 'brand-icon');
    indicator._setPanelMarkup('usage');
    assert.equal(indicator._icon.visible, false);
    assert.equal(indicator._label.visible, true);
}

// The actual worker arguments retain the named-account selector; aggregate
// mode fetches one report instead of also polling an unrelated single vendor.
const refreshSrc = source.match(/\n {4}_refresh\(\) \{\n[\s\S]*?\n {4}\}/);
assert.ok(refreshSrc);
const Refresh = runInNewContext(`(class { ${refreshSrc[0]} })`, {
    splitVendorSetting, resolveBinary: () => '/fixture/ai-usagebar', FORMAT: 'fixture',
});
const refresh = new Refresh();
let argv = null;
let reports = 0;
Object.assign(refresh, {
    _vendor: 'anthropic@work', _panelEntryIds: () => [],
    _run: (_job, args) => { argv = [...args]; },
    _refreshReport: () => { reports++; },
});
refresh._refresh();
assert.deepEqual(argv, ['/fixture/ai-usagebar', '--vendor', 'anthropic',
    '--account', 'work', '--format', 'fixture']);
refresh._panelEntryIds = () => ['anthropic@work', 'openai'];
argv = null;
refresh._refresh();
assert.equal(reports, 1);
assert.equal(argv, null);

// Both menu refresh buttons and menu-open use the same aggregate-aware
// dispatcher: opening the menu must not queue a second identical report.
const refreshAllSrc = source.match(/\n {4}_refreshAll\(\) \{\n[\s\S]*?\n {4}\}/);
assert.ok(refreshAllSrc);
const RefreshAll = runInNewContext(`(class { ${refreshSrc[0]} ${refreshAllSrc[0]} })`, {
    splitVendorSetting, resolveBinary: () => '/fixture/ai-usagebar', FORMAT: 'fixture',
});
for (const entries of [[], ['anthropic@work', 'openai']]) {
    let panelCalls = 0;
    let reportCalls = 0;
    const indicator = new RefreshAll();
    Object.assign(indicator, {
        _vendor: 'anthropic@work', _panelEntryIds: () => entries,
        _run: () => panelCalls++, _refreshReport: () => reportCalls++,
    });
    indicator._refreshAll();
    assert.equal(reportCalls, 1);
    assert.equal(panelCalls, entries.length ? 0 : 1);
}

// The new trend request must preserve the raw named-account report used by
// the aggregate strip, including after retrying an older CLI without --trend.
const reportSrc = source.match(/\n {4}_refreshReport\(\) \{\n[\s\S]*?\n {4}\}/);
const parseJsonSrc = source.match(/\nfunction parseJson\(text\) \{\n[\s\S]*?\n\}/);
assert.ok(reportSrc && parseJsonSrc);
const Report = runInNewContext(`${parseJsonSrc[0]}\n(class { ${reportSrc[0]} })`, {
    resolveBinary: () => '/fixture/ai-usagebar',
    commandFailure, errorLine, parseReport, trendUnsupported,
});
const reportWorker = new Report();
const requests = [];
const shown = [];
Object.assign(reportWorker, {
    menu: {isOpen: true}, _trendUnsupportedFor: null,
    _run: (_job, args, handlers) => requests.push({args: [...args], handlers}),
    _showReport: (...args) => shown.push(args),
});
reportWorker._refreshReport();
assert.deepEqual(requests[0].args, ['/fixture/ai-usagebar', 'usage', '--json', '--trend']);
requests[0].handlers.done('', "error: unexpected argument '--trend' found", false);
assert.deepEqual(requests[1].args, ['/fixture/ai-usagebar', 'usage', '--json']);
assert.equal(shown.length, 0);
const fixture = {entries: [{id: 'anthropic@work', display_name: 'Claude (work)',
    sections: [{type: 'metric', label: 'Session', percent: 27, window_secs: 18000}]}]};
requests[1].handlers.done(JSON.stringify(fixture), '', true);
assert.equal(shown[0][0].entries[0].id, 'anthropic@work');
assert.equal(JSON.stringify(shown[0][1]), JSON.stringify(fixture));
reportWorker.menu.isOpen = false;
reportWorker._trendUnsupportedFor = null;
reportWorker._refreshReport();
assert.deepEqual(requests[2].args, ['/fixture/ai-usagebar', 'usage', '--json']);
requests[2].handlers.failed('timed out', 'fixture failure');
assert.equal(shown[1][0].ok, false);
assert.equal(shown[1][1], null);

// The upstream desktop widget stays independent of the fork's panel mode.
// Repeated settings changes reuse the existing widget and destroy it once.
const widgetSrc = source.match(/\n {4}_syncWidget\(\) \{\n[\s\S]*?\n {4}\}/);
assert.ok(widgetSrc);
let widgetCreates = 0;
let widgetDestroys = 0;
const WidgetExtension = runInNewContext(`(class { ${widgetSrc[0]} })`, {
    DesktopWidget: class {
        constructor() { widgetCreates++; }
        destroy() { widgetDestroys++; }
    },
});
const widgetExtension = new WidgetExtension();
let wanted = false;
Object.assign(widgetExtension, {
    _settings: {get_boolean: () => wanted}, _widget: null,
    dir: {get_child: () => '/fixture/icons'},
});
widgetExtension._syncWidget();
wanted = true;
widgetExtension._syncWidget();
widgetExtension._syncWidget();
assert.equal(widgetCreates, 1);
wanted = false;
widgetExtension._syncWidget();
widgetExtension._syncWidget();
assert.equal(widgetDestroys, 1);
assert.equal(widgetExtension._widget, null);

// Multiple indicators must not multiply the background API refresh timer.
const apiTimerSrc = source.match(/\n {4}_restartApiTimer\(\) \{\n[\s\S]*?\n {4}\}/);
assert.ok(apiTimerSrc);
let timers = 0;
const ApiTimer = runInNewContext(`(class { ${apiTimerSrc[0]} })`, {
    GLib: {PRIORITY_LOW: 1, timeout_add_seconds: () => ++timers},
});
for (const backgroundApis of [true, false, false]) {
    const indicator = new ApiTimer();
    Object.assign(indicator, {_backgroundApis: backgroundApis, _apiTimer: 0,
        _settings: {get_int: () => 900}});
    indicator._restartApiTimer();
}
assert.equal(timers, 1);
assert.match(source, /this\.dir\.get_child\('icons'\), vendor, i === 0/);

// The tabbed menu supersedes provider submenus, but the three existing menu
// appearance settings remain live upgrade-compatible controls.
for (const key of ['menu-summary-style', 'menu-show-icons', 'menu-compact']) {
    assert.match(source, new RegExp(`get_(?:string|boolean)\\('${key}'\\)`),
        `${key} must still affect the tabbed menu`);
    assert.match(source, new RegExp(`'${key}'`),
        `${key} must trigger an immediate redraw`);
}
assert.match(source, /entries\.find\(e => e\.id === this\._tab\) \|\| entries\[0\]/,
    'the selected provider tab must survive report redraws and fall back safely');

// Run the actual menu and desktop paint paths with inert St actors.
class Widget {
    children = [];
    clutter_text = {};
    constructor(props) { Object.assign(this, props); }
    add_child(child) { this.children.push(child); }
    destroy_all_children() { this.children.length = 0; }
    set_style_class_name(name) { this.style_class = name; }
    connect(signal, handler) { this[signal] = handler; }
}
class ScrollView extends Widget {
    vadjustment = {
        value: 0, upper: 0, page_size: 0, handler: null,
        connect(signal, fn) { assert.equal(signal, 'changed'); this.handler = fn; return 1; },
        disconnect(id) { assert.equal(id, 1); this.handler = null; },
    };
    get_preferred_height() { return [0, this.natural_height ?? 900]; }
    set_height(value) { this.natural_height = value; this.natural_height_set = value !== -1; }
}
const noImports = source => source.replace(/^import [\s\S]*?;\n/gm, '').replace(/^export (?:default )?/gm, '');
const runtime = {
    GObject: {Object: {find_property: () => ({})}, registerClass: value => value},
    St: {BoxLayout: Widget, Label: Widget, Button: Widget, Icon: Widget, ScrollView, Widget,
        PolicyType: {}},
    Clutter: {ActorAlign: {}, Orientation: {}},
    Pango: {WrapMode: {}, EllipsizeMode: {}},
    PanelMenu: {Button: class {}},
    Extension: class {},
    compactRows,
    selectEntries,
    listScrollHeight,
    Date: {now: () => 120000},
};
const [Menu, Desktop] = runInNewContext(
    [viewSource, source, read('desktop-widget.js')].map(noImports).join('\n') +
        '\n[Indicator, DesktopWidget];', runtime);
const report = parseReport(JSON.stringify({entries: [
    {id: 'custom:example@work', display_name: 'Work', plan: 'Pro', stale: true,
        sections: [{type: 'metric', label: 'Quota', percent: 42},
            {type: 'block', label: 'Breakdown', body: ['Example details']}]},
    {id: 'custom:example@home', display_name: 'Home', stale: 'true', sections: []},
    {id: 'custom:example@lab', display_name: 'Lab', error: 'No API key', sections: []},
]}));
const texts = actor => [actor.text, ...actor.children.flatMap(texts)].filter(Boolean);
for (const [View, paint, panelKey] of [
    [Menu, (view, value) => view._paintReport(value), '_panel'],
    [Desktop, (view, value) => { view._report = value; view._paint(); }, '_card'],
]) {
    const view = Object.assign(Object.create(View.prototype), {
        [panelKey]: new Widget(),
        _settings: {get_boolean: key => key === 'menu-compact', get_string: () => ''},
        _queuePosition: () => {},
        _tab: 'custom:example@work',
        _reportAt: 120000,
    });
    const panel = view[panelKey];
    const header = () => panel.children.find(child => child.style_class === 'aiub-header');
    const select = id => { view._tab = id; paint(view, report); };
    paint(view, report);
    assert.match(panel.style_class, /\baiub-compact\b/);
    assert.deepEqual(texts(header()), ['Work', 'PRO', 'Cached', '42%']);
    if (View === Menu) {
        view._panelError = 'Could not refresh';
        paint(view, report);
        assert.ok(texts(panel).includes('Top bar: Could not refresh'));
        assert.ok(texts(header()).includes('Cached'));
        view._panelError = '';
        assert.ok(texts(panel).includes('Checked just now'));
        view._reportAt = 60000;
        paint(view, report);
        assert.ok(texts(panel).includes('Checked 1m ago'));
        view._reportAt = 0;
        paint(view, report);
        assert.equal(panel.children.some(child => child.style_class === 'aiub-footer'), false);
    } else {
        assert.equal(texts(panel).includes('Example details'), false, 'desktop details stay hidden');
    }
    select('custom:example@home');
    assert.deepEqual(texts(header()), ['Home']);
    select('custom:example@lab');
    assert.deepEqual(texts(header()), ['Lab']);
    assert.ok(texts(panel).includes('No API key'));
    paint(view, {ok: false, error: 'Report failed', entries: []});
    assert.deepEqual(texts(panel), ['Report failed']);
}

const listView = Object.assign(Object.create(Desktop.prototype), {
    _card: new Widget(),
    _report: report,
    _settings: {
        get_boolean: () => false,
        get_string: key => key === 'widget-layout' ? 'list' : '',
    },
    _queuePosition: () => {},
});
listView._paint();
const firstScroll = listView._scroll;
assert.ok(firstScroll instanceof ScrollView);
assert.equal(listView._card.children.length, 2, 'the first header stays above the list');
assert.deepEqual(texts(firstScroll.child).filter(text => text === 'Home' || text === 'Lab'),
    ['Home', 'Lab'], 'later headlines follow the configured order');
assert.equal(firstScroll.child.children.filter(actor => actor.style_class === 'aiub-desktop-separator').length, 2);

firstScroll.vadjustment.value = 250;
listView._paint(true);
const repainted = listView._scroll;
assert.notEqual(repainted, firstScroll);
repainted.child.get_preferred_height = () => [0, 900];
listView._card.get_preferred_height = () => [0, repainted.get_preferred_height()[1] + 100];
listView._fitList(500, 30, 1);
assert.equal(repainted.natural_height, 340);
const scroll = repainted.vadjustment;
scroll.page_size = scroll.upper = 900;
scroll.handler?.();
assert.equal(scroll.value, 0, 'do not restore into an unbounded temporary allocation');
scroll.page_size = 340;
scroll.handler?.();
assert.equal(scroll.value, 250, 'restore the old offset once the viewport can scroll');
assert.equal(scroll.handler, null, 'future layout changes must not reset manual scrolling');

const prefsSource = readFileSync(new URL('./prefs.js', import.meta.url), 'utf8');
assert.match(prefsSource, /vendorList = \[[^\]]*'supergrok'/s,
    'SuperGrok must be available in the top-bar provider switches');

console.log('GNOME layout compatibility tests passed');
