# Quick ID Copy (Firefox / Zen)

Copy the id from the current page's URL with one shortcut (⌘⇧X on Mac, Ctrl+Shift+X on Windows/Linux). Handy for admin panels and internal tools where you keep looking up record IDs.

Many web apps put the record you're viewing in the URL, like `…/edit.php?id=67&ref=…`. Quick ID Copy grabs that id for you, so you don't have to select it by hand from a long address.

`https://example.com/edit.php?id=67&ref=…` → `67`

## Install
Get it from Firefox Add-ons: **[Quick ID Copy on addons.mozilla.org](https://addons.mozilla.org/en-US/firefox/addon/quick-id-copy/)**. Works in Firefox and Zen.

## How to use
- Press **⌘⇧X** (Mac) or **Ctrl+Shift+X** (Windows/Linux), or click the **Quick ID Copy** button in the toolbar.
- The id is copied to your clipboard, and a small "Copied id 67" message appears.
- If the URL has no id, you'll see "No id in URL" and nothing is copied.

**Works on any site** that uses an `id` parameter in the URL. The shortcut also works while you're typing in the address bar. You can change it under Add-ons → ⚙ → Manage Extension Shortcuts.

## Privacy
Collects no data and makes no network requests. It only reads the current tab's address, and only when you press the shortcut or click the button.

## Development
**Try it locally (removed when the browser restarts):** open `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on…* → choose `manifest.json`.

**Check and build** (requires Node):
```
npx web-ext lint  --ignore-files "*.xpi" README.md LICENSE
npx web-ext build --overwrite-dest --ignore-files "*.xpi" README.md LICENSE
```
The build is saved in `web-ext-artifacts/`.

**Release a new version:** increase `version` in `manifest.json`, build, and upload the zip on [addons.mozilla.org](https://addons.mozilla.org/developers/addons). To sign from the terminal instead, set `WEB_EXT_API_KEY` and `WEB_EXT_API_SECRET` in your environment (never in this repo) and run:
```
npx web-ext sign --channel=listed --ignore-files "*.xpi" README.md LICENSE
```

## License
[MIT](LICENSE)
