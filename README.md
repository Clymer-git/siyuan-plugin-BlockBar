# BlockBar·Bolt

中文说明：[README.zh-CN.md](README.zh-CN.md)

A SiYuan plugin that docks a customizable quick toolbar right above the mobile keyboard toolbar, so the actions you use most while editing are one tap away without leaving the keyboard.

## Changelog

**1.0.4-test** · 2026-12-14

- Docs: the README now starts with a changelog section kept in sync with the full CHANGELOG.md. Functional behaviour is identical to 1.0.3; this version is a local test marker only.

**1.0.3** · 2026-12-13

- Changed: the default layout is now 13 entries with 8 enabled, the insert panel is trimmed to 6 actions and the block panel to 6; default button ids are stable semantic ids.
- Added: the compatibility migration only appends (never replaces) — it adds missing children to legacy panels without touching your order, names, icons or enabled state, and runs once behind a version gate.
- Fixed: native `blur` and `Protyle.init` wrappers are restored on unload, so hot reloads and re-enables no longer interfere with each other.
- Fixed: cancelling the file picker now ends the action immediately instead of waiting for a timeout.
- Improved: config export uses SiYuan's official `saveExportFile`, and settings buttons use the official `globalCommand`.
- Fixed: the caret in table cells is remembered by column index, so tables with merged cells no longer jump to the first cell after re-render.

📖 [Full changelog (CHANGELOG_en.md)](https://github.com/Clymer-git/siyuan-plugin-BlockBar/blob/main/CHANGELOG_en.md)

## Features

- Quick toolbar with heading, list, insert, quote, table, block, math and date/time actions enabled by default; optional style and diagram panels are included but disabled, and everything is customizable.
- Buttons and panels can be added, removed, renamed, re-iconed, reordered (drag the handle) and disabled one by one.
- Keyboard-friendly: toolbar actions do not steal the soft keyboard; it only closes when a native menu or a dialog needs the space.
- Dynamic capability discovery: icon list and menu entries are read from the running SiYuan, so new icons and menu items usually appear without a plugin update.
- Diagnostics page in settings: shows whether each action is dynamically discovered, fallback or unavailable.

## Requirements

- SiYuan **3.8.4 or newer**.
- Mobile app (Android / iOS / HarmonyOS) or mobile browser.

> Since v0.8.68 the dedicated table toolbar has been removed: SiYuan 3.8.8 already ships a much stronger native table experience, so duplicating it inside the plugin only added maintenance cost. Caret-keeping inside table cells is still handled by the plugin's keyboard guard.

## Install

1. Download `package.zip`.
2. Open SiYuan → Settings → Marketplace → Downloaded → Install from package (choose the zip).
3. Enable the plugin.
4. Open a document and tap a paragraph to bring up the keyboard.

## Notes

- This plugin keeps its own settings under its own plugin directory and never touches other plugins' data.
- Configuration from older versions that contained table-toolbar entries is imported safely: those entries are dropped on load, and the field disappears the next time you save.

## License

MIT
