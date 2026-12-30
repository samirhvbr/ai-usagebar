# Version — samirhvbr fork of ai-usagebar

**Current version:** `0.8.11`
**Upstream:** [akitaonrails/ai-usagebar](https://github.com/akitaonrails/ai-usagebar) @ `a1c49919` (`v1.64.0`) — 90 commits of ours past it

The **first semver in this file is ours**, and that is not cosmetic: everything
that reads a version here takes the first one it finds. Pointing that at the
upstream's number would hand our tooling a value we do not control, cannot bump,
and that moves on somebody else's schedule — including backwards, when an
upstream reverts ([repodocs ADR-012 and ADR-023][adr]).

**Our history starts where our changes start**, not at the upstream's number, so
this begins at `0.1.0` regardless of how far along they are.

**The upstream's own version fields are theirs and are not edited here.**
Editing them conflicts on every sync.

**A sync is a delivery.** Pulling from `upstream` changes what this fork is, so
it bumps the version above and its entry names the upstream point we moved to —
even when not a line of our own code changed.

Where this fork's CI runs: [`docs/ci.md`](docs/ci.md).

[adr]: https://github.com/samirhvbr/repodocs/blob/master/docs/decisions.md

---

## Changelog

Newest first. Each `##` heading is literally the commit subject. The upstream's
own changelog, where it has one, is left alone: it is their record, not ours.

## 0.8.11 - sync upstream v1.64.0 and preserve ShvIA and macOS integrations

Integrates upstream v1.64.0 (`a1c4991931339b94476fc14612e393405e0d6d54`),
which also carries v1.63.0. Includes the straight-line pace projection
(`runs_out_at`), native quota notifications on Windows, tray update
rollback, preserved Claude OAuth fields across a token refresh, SuperGrok
2.x detection, the Antigravity status-line fallback, and reset times for
custom metrics in the TUI and usage text.

Retains ShvIA, the native macOS key editor, the medium WidgetKit extension,
and the fork's GNOME controls.

## 0.8.10 - sync upstream v1.62.0 and preserve ShvIA and macOS integrations

Integrates upstream v1.62.0 (`73882ed20556e87ce74e93a7fa7a0e69be17ab10`).
Includes PRs #797–#803, the settings fix for #796, Codex Business spending
limits, the BF16 provider, and Grok Build 2.x usage support.

Retains ShvIA, the native macOS key editor, the medium WidgetKit extension,
and the fork's GNOME controls. The example lists ShvIA alongside the
upstream providers.

## 0.8.9 - sync upstream v1.61.0 and preserve ShvIA and native macOS features

Integrates upstream v1.61.0 (`1f494a317b1a751d296d06f7eaef42a8983736d1`).
Includes transient refresh error handling for Claude and Codex, pacing
fixes for missing and expired resets, and provider colors in JSON reports,
Omarchy and the tray popover. ShvIA keeps its existing neutral mark.

Retains the native macOS menu, key editor, medium widget and GNOME controls.

## 0.8.8 - sync upstream 45ac054c and preserve ShvIA and macOS integrations

Integrates upstream `45ac054cf79f5d4fae7d551fe6409728884fd42a`.
Includes PRs #770–#775 and #777–#779 for provider selection, quota trends
and alerts, Copilot test reliability, macOS account discovery and stale
rows, and fractional Anthropic API limits. Also brings OpenKodo usage,
Omarchy touchpad switching, custom provider cache updates, and Vite 8.4.4.

Retains ShvIA, the native macOS key editor, the medium WidgetKit extension,
and the fork's GNOME controls.

## 0.8.7 - sync upstream v1.59.0 and preserve macOS integrations

Integrates upstream `bcb2d7e953e8f8abb584f7e883c4f6e7d3804ad5` (v1.59.0).
Includes the Antigravity sign-in update for agy 1.5.30, separate trend
samples for session and weekly quotas, and the tray's account tab and
keyboard fixes.

Retains ShvIA, the Swift menu with native key entry, the medium WidgetKit
extension, and the fork's GNOME controls. Fork-only changelog entries
remain under Unreleased.

## 0.8.6 - sync Venice balances and Antigravity CLI quota support

Integrates upstream `3aa36a7ea18c404fdf5f76ec920d8cb22aa98d4a` after
v1.58.0. Adds opt-in Venice balance reporting and support for the official
Antigravity usage command on agy 1.5.22 and later. Includes updated account
tabs in the tray and the KDE community package installation guide.

Retains the fork's ShvIA provider, macOS menu and widget, native API key
entry, and GNOME controls.

## 0.8.5 - sync upstream pacing and DeepSeek currency settings

Integrates upstream `e82938a9fad08ae75c7e70ce3a0959303164b7a1`, a
CI-verified revision after v1.58.0. Includes a persistent DeepSeek currency
setting, scaling for custom rows, Codex and Kimi pacing, and fixes for
rate-limit cooldowns and transient token refresh errors.

Preserves ShvIA, the signed macOS WidgetKit host, native key entry, and
the fork's GNOME aggregate controls. Upstream's published version fields
continue to report 1.58.0.

## 0.8.4 - adopt upstream v1.58.0 desktop and provider fixes

Integrates upstream `2c3d2e1e6a24e7c173cf7a0d1126db630e70cdd0`, the
current v1.58.0 tag with the patched serde_json dependency. Includes the
merged macOS configuration parser, provider cooldown, and cargo-binstall
fixes. The release also adds GNOME desktop widget layouts and monitor
selection, macOS popover shortcuts, and DeepSeek currency selection.

Preserves ShvIA, native macOS key entry, the signed WidgetKit host, and
GNOME aggregate controls. The GNOME layout tests cover both the new
desktop widget and the fork's existing aggregate panel.

## 0.8.3 - adopt upstream v1.57.2 quota and TUI fixes

Integrates upstream `080cd821e423adf38fe33e5c98453d0d259210b6`.
This update brings credential-scoped API quota caches, stable Codex reset
deadlines across live and cached readings, and bracketed paste support
with feedback in compact TUI settings. Upstream now provides the tray
build-script and key-check fixes previously carried by the fork.

Preserves ShvIA, the native macOS key editor, the signed WidgetKit host,
and the fork's GNOME aggregate controls.

## 0.8.2 - adopt upstream v1.57.1 provider and desktop fixes

Integrates upstream `f80680625e0d6748e3b6099dadf7e7d2c33f4fcc` into
fork main `c41b4056f5636a5b8fdaedd783fb155f8cd2ce9c`.
The upstream OpenRouter implementation now replaces the fork's earlier
port and scopes recent activity to the optional management key. Imports
the Antigravity reset normalization, completed TUI refresh policy, GNOME
cached status, macOS test isolation, and Waybar refresh fix.

Preserves the fork's ShvIA integration, GNOME aggregate controls, native
key entry and signed widget host. The Windows test synchronization fix
from `0.8.1` remains in the test suite.

The tray build script now resolves the active manifest directory at runtime
so a reused build script can stage assets from the current worktree.

Local verification passed with 3,268 Rust tests (26 ignored), the desktop
and packaging contracts, strict all-target Clippy, rustfmt, dependency and
changelog checks, 551 native menu assertions, and the widget model,
publisher, packaging, and extension bootstrap tests.

## 0.8.1 - synchronize the tray key check regression test

The Windows job on [CI run 47187998501](https://github.com/samirhvbr/ai-usagebar/actions/runs/47187998501/job/144545282456)
failed while a tray test polled the temporary config during the first
worker's atomic write. The test now waits for the worker to enter its
mock fetch, then checks the saved key and submits the second request
while that fetch is held. This removes the concurrent file polling and
keeps the existing assertions about refusal and key preservation.

## 0.8.0 - add native macOS API key entry

Adds a protected key-entry sheet to Preferences → Vendors in the fork's
existing Swift menu host. Standard Edit commands support Command-V and
Command-A; the sheet saves with its button, Return or Command-S. It displays
provider-specific credential requirements, including Grok management keys,
and keeps existing secret values out of the frontend.

The additive `settings set-key <provider>` bridge accepts a bounded, versioned
JSON request over stdin. It reuses the backend's locked, atomic credential
writer and changes only the chosen default-account key and its provider's
opt-in. It preserves an absent or disabled primary, other credentials,
named accounts, comments and existing login stores. Saving confirms
persistence; usage is checked by the existing collector on its next refresh.

Includes the OpenRouter key-scoped cache correction submitted as upstream
[#721](https://github.com/akitaonrails/ai-usagebar/pull/721), so replacing a
key cannot reuse another key's balance. Includes the macOS Waybar refresh
correction submitted as [#723](https://github.com/akitaonrails/ai-usagebar/pull/723),
so saving no longer writes an unsupported signal diagnostic over the TUI.
The upstream baseline stays at `v1.57.0`; ShvIA and the widget's runtime,
identifiers, App Group, preferences and single collector remain intact.

Source validation passed: 3,261 Rust tests (26 intentionally ignored),
`make test` frontend/package contracts, strict all-target Clippy, rustfmt,
unused-dependency analysis, 551 native harness assertions, widget model and
30 publisher checks, seven widget packaging tests, and extension compilation
with the app-extension bootstrap guard. A real CLI subprocess with an explicit
synthetic config verified targeted replacement, preservation of unrelated
settings, secret-free metadata and rejection without writes or secret echo.
Independent reviews approved the backend and bounded native subprocess I/O.

These checks do not claim interactive keyboard/layout acceptance or validate
a real provider credential. Signed notebook installation and visual acceptance
are tracked separately, preserving the installed app's identifiers, settings,
startup choice and login stores.

## 0.7.0 - adopt upstream v1.57.0 while preserving ShvIA and native widgets

Integrates upstream `v1.57.0`, exactly
`a8c4cf90b986a7c1153c36bea662861a5e954ac7`, into fork main
`47fbc4d2d5f28ee5fa4714cc357803bb8de66069`. The upstream point moves
from `v1.51.0`; upstream package and release version fields remain unchanged.

The fork retains ShvIA provider registration and projection, aggregate panel
entries, named-account selection, API-status controls, and the signed native
WidgetKit host/extension. The host keeps the same preferences domain, bundle
identifiers, App Group and configured CLI path. Integration does not migrate
configuration, credential stores or startup preferences.

Local validation passed: `make test` (3,247 Rust tests, 25 ignored, plus the
available frontend and packaging contracts), strict all-target Clippy,
rustfmt, unused-dependency analysis, immutable changelog checks, popover SSR,
the native menu harness, widget model and 30 publisher checks, seven widget
packaging tests, and extension compilation/bootstrap verification. Test
runners isolate their runtime home and environment from user preferences.

Independent reviews checked the resolved GNOME merge, ShvIA integration,
native single-collector behavior, and unchanged widget runtime sources.
Linux GTK/WebKit runtime and KDE translation packaging require Linux CI;
the latter's GNU `chmod` fixture also fails on unchanged upstream on macOS.
No live provider calls or interactive desktop/widget acceptance are claimed
by these source checks. Notebook installation uses the existing signing team,
identifiers, settings and startup job, with a separate private rollback backup.

## 0.6.2 - use the macOS app extension bootstrap for WidgetKit

Native gallery acceptance exposed a launch failure before WidgetKit could
request descriptors. The manual Swift build entered the generated Swift
`main` directly, while Xcode's app-extension product enters the
`_NSExtensionMain` bootstrap. Extension builds now select that entry point
explicitly and verify the resulting Mach-O. The Widget `@main` registration,
host, preferences, App Group, and provider collector remain unchanged.

## 0.6.1 - scope fork changelog validation to integrated releases

The widget PR's first CI run fetched upstream `v1.52.2`, which is not an
ancestor of this fork's intentional `v1.51.0` baseline. The global tag
comparison then rejected unchanged package versions before tests ran.
Fork CI now opts into `CHANGELOG_TAG_REF=HEAD`: both immutable-section and
version-rollback checks use releases reachable from that commit. Invalid or
empty boundaries fail; upstream's default all-tag behavior is unchanged.
Nine hermetic Git-fixture tests preserve the failure cases on Linux/macOS.
Widget code and upstream version fields are unchanged by this CI correction.

## 0.6.0 - prototype a native macOS usage widget with shared menu readings

Adds an optional, signed macOS application bundle containing the existing
Swift menu and a medium WidgetKit extension for Claude `me`/`b3`, Codex,
Kimi, and ShvIA. The standalone build remains available. The host preserves
the `ai-usagebar-menubar` preferences domain and uses the installed CLI and
its existing configuration and login stores.

The widget reads a versioned, atomic display snapshot from an App Group.
It does not execute the CLI, read credentials, or contact providers. The
host combines menu and widget requests in its existing single refresh
worker, deduplicates each provider/account, and reuses the menu's headline
and reset projection. Missing, disabled, unlimited, cached, and expired
readings remain distinguishable; example data is restricted to previews.

Build, signing, snapshot, and notebook acceptance instructions are in
[`macos/widget/README.md`](macos/widget/README.md). This prototype is a
local signed build, not a notarized release. WidgetKit controls refresh
scheduling; check times describe local observations, not API fetch times.

## 0.5.0 - adopt upstream v1.51.0, preserving ShvIA and fork panels

Merges the official `v1.51.0` release, exactly
`7418f4c29245dd29660d40e0d1f03071183861a5`, into fork main
`91b004361d5b44aef7dd66c81fc171bd8f22e4fe`. The upstream point moves from
`a983efd99c514b7b13018900b21a0ead5c841f18` (`v1.50.0`), importing 31 commits.
This brings Kiro Google/GitHub social sessions, Omarchy pace markers, scoped
Claude Keychain account detection, Anthropic API named accounts in the native
menu, and the released Mistral and Kimi fixes.

Resolution and preservation notes:

- The only conflict was `CHANGELOG.md`: the fork's Kimi entry was already
  released upstream through #619 (`3d0ce41`, original patch `7348cbb`). The
  official release changelog is retained byte for byte, with no duplicate
  `[Unreleased]` entry. Upstream version fields and packaging metadata also
  match the release exactly; only this file carries fork version `0.5.0`.
- Shared Rust files merged without manual source changes. ShvIA remains
  opt-in, with its configuration, provider registration, fetch/report/TUI
  integration and credential-permission handling preserved. Its provider
  directory is byte-identical to the previous fork main.
- The entire GNOME extension is byte-identical to the previous fork main:
  saved aggregate panel entries, named-account selection, "Status das APIs",
  dark styling and the single background API-refresh owner are retained.
  The official release did not change that tree.
- Native macOS source, tests and README now match the release exactly. The
  fork's prior Kimi monthly patch is already included there, alongside the
  new Anthropic API named-account mirror; it is not reapplied separately.
- The fork-only CI tag fetch and `docs/ci.md` are unchanged. They fetch
  upstream tags only into disposable checkouts for changelog validation;
  synchronization does not push upstream tags or change runner settings.

Preparation checks passed: rustfmt, cargo-machete, immutable changelog/version
checks, `git diff --check`, GNOME/KDE/popover/Omarchy Node contracts, 18 Linux
Mint model tests and four macOS packaging tests. Rust builds, Clippy, the
Swift suite and platform integration checks are left to the separate build
and CI lanes; this preparation did not run heavyweight local builds. Live
GNOME, KDE, Omarchy and GTK behavior has not been exercised on this macOS
host. Runtime installation and the settings-preserving reload are verified
separately from this source merge.

## 0.4.1 - include Kimi monthly quota in the legacy macOS menu

Applies upstream contribution [#619](https://github.com/akitaonrails/ai-usagebar/pull/619)
(`7348cbb`, based on `a983efd`) without changing the shared quota fetch path.
The Swift format now carries Kimi's monthly pool into its existing third
quota row and Overview's maximum-window headline. Older weekly-only output
keeps its existing rows; a missing monthly pool never becomes a fabricated 0%.

The full Swift test harness and production native build pass on macOS arm64.
Synthetic parser regressions fail on the unchanged base and pass here;
light/dark Ring and Block fixture renders are attached to the upstream PR.
Full Rust and platform CI is tracked on that PR. No credentials or local
account data are included in the contribution. The installed Swift binary
was rebuilt and the LaunchAgent reloaded with the existing CLI and settings.

## 0.4.0 - fetch upstream tags locally for fork changelog validation

The first CI run of the sync found only the fork's early remote tags and
compared old release sections instead of the current upstream releases.
Linux and macOS now fetch the official `v*` tags into their disposable
checkouts before the unchanged changelog gate. This never pushes tags or
starts the fork's Release workflow; upstream released history stays intact.

## 0.4.0 - adopt upstream v1.50.0, preserving ShvIA and GNOME account panels

Moves the upstream point from `v1.36.0` (`22975d7f`) to `v1.50.0`
(`a983efd`), 504 upstream commits. This includes the Console organization
support, app-icon menu-bar mode, columned usage report, new providers, and
quota/cache/account reliability fixes released in that interval.

Resolution notes, for whoever syncs next:

- Six files conflicted: the example provider list, the TUI outside-click
  test, and GNOME's extension, marker tests, preferences and stylesheet.
  ShvIA stays registered alongside the new upstream providers. The TUI test
  adopts upstream's newer geometry-based fix for the same growing-picker
  problem that our previous sync worked around.
- GNOME adopts upstream's tabbed provider menu and per-provider indicators,
  while keeping named Claude account selection, "Status das APIs", the dark
  menu and the saved `panel-entries` combined strip. A nonempty combined
  selection still draws exactly one indicator; an empty selection uses the
  new provider switches. Existing setting keys are retained.
- Named selections still pass `--account` separately to the binary. Only the
  first indicator owns the background API-refresh timer, so additional
  provider indicators do not multiply those requests. The empty combined
  strip retains its icon fallback without duplicating separate indicators'
  already-prepended brand marks.
- GNOME contract tests exercise both selection modes, named-account command
  arguments, the icon fallback and the single background timer. Desktop,
  Omarchy, Mint and macOS packaging model tests pass locally. The GNOME
  extension has not been exercised in a live GNOME Shell on this macOS host.
- `CHANGELOG.md` and upstream version fields are v1.50.0's, byte for byte.
  The immutable-changelog gate passes without a fork exception or changes
  to released history.

## 0.3.0 - adopt upstream v1.36.0, with Cline, Ollama credit plans and Claude Desktop switching

Moves the upstream point from `v1.34.0` (`7eabc94f`) to `v1.36.0` (`22975d7f`),
81 upstream commits. Taken at the release tag rather than `main`, which was
one `CLAUDE.md` commit past it (`75d2d4a`). Nothing in it was urgent for this
fork, unlike 0.2.0; it keeps the next sync small. What it brings: Cline
(ClinePass) as a vendor, Ollama Cloud's credit-based plans through
`/api/balance`, switching and preparing Claude Desktop accounts from the macOS
tray, TUI tabs ordered by `[ui] overview_vendors`, the Cursor WAF headers, and
the placeholder-escaping fixes (Anthropic, OpenAI, Ollama).

Resolution notes, for whoever syncs next:

- Five conflicts, all ShvIA and Cline landing on the same line of a per-vendor
  list: `config.example.toml`, `src/catalog.rs`, `src/detect.rs`,
  `src/usage.rs`, `src/vendor.rs`. Both kept. In `catalog.rs` OpenCode Go left
  the key-only arm upstream (it now reads the OpenCode CLI's `auth.json`), so
  only ShvIA stays there. In `usage.rs` the Ollama doc comment is upstream's
  new one.
- Upstream did not touch `gnome-extension/` in this range, so our extension
  came across untouched. Our delta over `v1.36.0` is byte-identical to the one
  we had over `v1.34.0`, apart from the test below.
- `clicking_outside_the_picker_closes_it_without_selecting` (TUI) clicked the
  Novita row assuming the centred picker popup left it uncovered. One more
  vendor (ShvIA, on top of Cline) grows the popup by a row and puts it over
  Novita, so the click selected Cline. The test now clicks the first provider
  row clear of the popup's choice rows; it passes on pure `v1.36.0` as well.
- ShvIA's `{plan}` / `{shvia_plan}` stay unescaped: unlike the plans upstream
  started escaping, it comes from our own `[shvia] plan` config, not from the
  API.
- `CHANGELOG.md` is v1.36.0's, byte for byte.

## 0.2.0 - adopt upstream v1.34.0, whose Keychain fix stops the morning login hang

Moves the upstream point from `51f6b55a` to `v1.34.0` (`7eabc94f`), 507 upstream
commits. The reason it could not wait: up to 1.21.1 the upstream wrote a refreshed
Claude credential through Security.framework whenever the `security -i` line
passed 4000 bytes, which `mcpOAuth` makes the normal case (our two items are
12–16 KB). That write stamps the item with ai-usagebar's `cdhash:` partition, the
next `/usr/bin/security` read raises a Keychain dialog, and on 09/10 and 10/10 a
dialog raised overnight with the screen locked held `securityd`'s Keychain lock
until morning: the login window waited on it and the Mac had to be forced off.
v1.23.0 (`c69cc3c`) routes oversized blobs through `security(1)` argv instead.

Resolution notes, for whoever syncs next:

- `CHANGELOG.md` is v1.34.0's, byte for byte. The entries this fork had written
  under its `[Unreleased]` would have merged into published sections; they stay
  in our history (`84491e5`, `097a598`, `862f8ac`, `a50a4ba`).
- ShvIA gains the arms upstream's per-vendor tables now require, including
  `has_inline_secrets` — an inline `[shvia] api_key` had not triggered the
  config's `chmod 600`, which the upstream guard test caught — and a
  `macos_mirror` entry: `Generic`, because this line's macOS app has no ShvIA
  slot.
- The fork's old `Minimax` arm in `tui/app.rs` is dropped for upstream's
  account-aware one; `active.rs` now resolves through `VendorId::from_slug`.
- GNOME is ported onto upstream's rewritten extension (job slots, provider
  submenus, `_setPanelMarkup`). Kept: named accounts, several entries on the
  panel from one `usage --json`, "Status das APIs", the dark menu, pt-BR labels.
  Not ported: the split colour of a bar past its pace marker, since upstream's
  `barWidget` replaced the bars it was drawn on. `version-name` follows upstream
  (`0.3.0`): the version fields are theirs. Not yet run in a live GNOME Shell.

## 0.1.0 - docs/ci.md says where this fork's CI runs

The fleet's CI machine is open to every repository since 07/10/2026, this
one included. The rule arrives in a file of **our own** rather than in the
upstream's `CLAUDE.md` or `README.md`: a file they do not have never
conflicts on a sync, and their agent context is theirs.

This repository is **public**, so the page says the part that is not
optional: fork pull request approval has to be on before any job of this
repository runs on that machine. A public repository on a self-hosted
runner without it executes a stranger's pull request with effective root
inside the office network.

## 0.1.0 - the fork gets a version of its own, and the upstream point it sits on

Until now this repository had no version of ours at all. It is a fork we own and
modify, so the `X.Y.Z` of the upstream is theirs and there was nothing recording
what *we* had done to it, or from which point. Both questions matter the moment
the fork breaks: *which upstream point is this, and how far past it are we?*

This file answers both, in the shape [repodocs ADR-023][adr] prescribes: our
version first, the upstream point declared on its own line with the project and
the ref, and no edit to the upstream's own version fields.

At this point the fork carries **65 commits of our own** on top of that
upstream point, and none of them were recorded anywhere. This file starts
that record; it does not reconstruct them, because reconstructing entries
after the fact produces a plausible history rather than a true one.
