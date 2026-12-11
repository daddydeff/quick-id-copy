# Quick ID Copy (Zen / Firefox)

Copies the `id` query parameter from the current tab's URL (any site) to the clipboard.

`https://example.com/edit.php?id=691&ref=…` → `691`

## Shortcuts
| Shortcut | Works when |
|---|---|
| ⌘⇧X (Ctrl+Shift+X on Windows/Linux) | anywhere, including the URL bar (rebind in `about:addons` → ⚙ → Manage Extension Shortcuts) |
| Click the toolbar "ID" button | anywhere |

A toast shows "Copied id 691" in the page, and the toolbar icon briefly shows the id as a badge.

## Install
**Quick test (removed when Zen restarts):** open `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on…* → choose `manifest.json`.

**Permanent:**
1. Build: `zip -r quick-id-copy.xpi manifest.json background.js icons` (or `npx web-ext build` if Node is installed).
2. Either
   - set `xpinstall.signatures.required` to `false` in `about:config`, then drag the `.xpi` into Zen, or
   - sign it unlisted (free, auto-approved): get API keys at https://addons.mozilla.org/developers/addon/api/key/ and run
     `npx web-ext sign --channel=unlisted --api-key=… --api-secret=…`, then install the signed `.xpi`.
