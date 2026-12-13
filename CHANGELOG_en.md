# Changelog

Chinese version: [CHANGELOG.md](CHANGELOG.md)

## 1.0.4-test · 2026-12-14

- Docs: the README now starts with a changelog section kept in sync with this file. Functional behaviour is identical to 1.0.3; this version is a local test marker and was not published to the marketplace.

## 1.0.3 · 2026-12-13

- Changed: the default layout is now 13 entries with 8 enabled — heading / list / insert / quote / table / block / math / date-time are on, tabs / style / diagram / bazaar / safe-quit are off by default.
- Changed: the insert panel is trimmed to 6 actions (insert image, insert image or file, image URL, video URL, audio URL, template) and the block panel to 6 (horizontal super block, vertical super block, tab block, mindmap block, code block, HTML block).
- Changed: default button ids are stable semantic ids; exported and imported configs no longer contain random strings.
- Added: the default layout is separated from the action catalog — names, icons and panel children are read from the catalog instead of being maintained twice.
- Added: the compatibility migration only appends, never replaces. It adds missing children to panels whose children exactly match a legacy preset (for example the mindmap block for the list panel), leaves order, names, icons and enabled state untouched, runs once behind a version gate, and only writes back when it actually changed something.
- Fixed: unload now restores `HTMLElement.prototype.blur`, `Protyle.prototype.init` and the native keyboard toolbar functions; global listeners are released through an `AbortController`, so hot reloads and re-enables no longer interfere with each other.
- Fixed: cancelling the file picker ends the action immediately instead of waiting 120 seconds, and can no longer resolve twice.
- Fixed: a `touchstart` listener on the panel mask was not unbound.
- Fixed: the caret in table cells is remembered by column index (`cellIndex`), so tables with merged cells no longer jump to the first cell after re-render.
- Improved: config export uses SiYuan's official `saveExportFile` instead of taking over the host's global callback; the fallback config text box is read-only with a copy button.
- Improved: the fallback path for settings buttons uses the official `globalCommand`.
- Improved: closing the settings dialog now destroys the inner editor and the "more settings" dialog, and the preview rubber band binds only once.

## 1.0.2 · 2026-11-15

- Changed: "insert image or file" now opens the system file manager directly, without the extra "image / file" step, matching SiYuan's native mobile keyboard toolbar.
- Changed: "photo" only carries `capture="user"` and no longer restricts `accept`; the `accept` of "insert image or file" follows the host upload configuration.
- Improved: button and panel labels come from SiYuan's language pack, so they follow the interface language.
- Improved: the duplicate "insert file" action is hidden from the settings dropdown while remaining compatible with existing configs.

## 1.0.1 · 2026-11-15

- Added: usable in the mobile browser — `frontends` now includes `browser-mobile`.

## 1.0.0 · 2026-11-15

- First stable release: 9 customizable panels, a keyboard guard (actions do not steal the soft keyboard), block and inline-math insertion inside table cells, and a proper IME hand-off with the math keyboard plugin.
- The toolbar anchors to the native keyboard toolbar, so it no longer shifts while the keyboard animates in; panels follow the toolbar and close together with the keyboard.
