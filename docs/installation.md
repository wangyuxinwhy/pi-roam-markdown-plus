# Installing Pi Roam MD+ on macOS

**An unpatched Pi Roam host is not supported.** MD+ needs both parts of the Transcript patch: the `AnswerBody` slot and its session and conversation scope. Installing the nine plugins alone does not add that API. This is an unofficial modification to the extracted runtime, not an update to the signed application.

Use only **Pi Roam 1.12.0, build 202612251826**, with Elanor Markdown **0.3.1**, installed at `/Applications/Pi Roam.app`. The tool also pins the distribution by the SHA-256 of its runtime `MANIFEST`. A different build with the same version number is not interchangeable. Use a local Node.js installation (`node`) and macOS's `/usr/bin/codesign` and `/usr/bin/patch`. Run the commands below from this repository's root as the Mac user running Pi Roam, never with `sudo`.

This is a manual procedure for the Pi owner. The extracted runtime may serve more than one Pi under the same Mac account. The plugins run trusted code on the server, in workers and in browsers. Review `runtime.mjs`, `patches/` and `plugin/` before proceeding. Plan downtime with other users and let active agents finish.

## 1. Check the distribution without changing it

Confirm the app version and build in its About information or in `Contents/Info.plist` (`CFBundleShortVersionString` and `CFBundleVersion`). Then run:

```sh
node runtime.mjs test
```

`test` verifies the app signature, distribution, package versions, build and stock Transcript hashes. It uses **only the app's stock files and temporary copies** to exercise both patches, repeated application, exact reversal, rollback after a simulated write failure and refusal of unknown content. It works before first launch, with no extracted runtime or installed plugins. A `PASS` is not a test of the running server or UI.

If this is a new installation, start the matching Pi Roam app normally once to let it extract its runtime. Then check the copy on disk:

```sh
node runtime.mjs status
```

With no argument, the tool also runs `status` (read-only). Neither command installs anything. `status` reports **on-disk files**, not what the current server or browser has loaded:

| State | Meaning |
| --- | --- |
| `stock` | Original files. Expected for a fresh installation. |
| `AnswerBody` | Known intermediate patch. Not sufficient for MD+; `apply` can finish it. |
| `AnswerBody + scope` | Both patches present. No further patching needed. |

Stop on any error. Missing files, a different distribution, unexpected paths or an unknown mix of hashes are not instructions to create directories, edit the checksum lists or force a patch.

## 2. Make your own backup

Before any changes, record the state above. Keep a copy of the matching signed app and the entire `plugins/transcript/` directory from the extracted package, outside both the runtime and plugin roots. The package is at:

```text
~/Library/Application Support/Pi/runtime/5d384d0639b4986f419b418bb3c35e82244a4240e8e81b5ee20ff7b8df262ec0/pi-roam/node_modules/@earendil-works/pi-roam/
```

If replacing a previous installation, save its complete plugin source and record which plugins were enabled. Back up the Pi's data separately using your normal Pi backup procedure, including any glossary data you need. Verify that you can restore these backups. The tool does not make a persistent backup, and copying source files does not back up server data.

## 3. Patch the extracted runtime, then restart

Keep MD+ disabled during this step. In a maintenance window with no other runtime changes in progress, the owner can explicitly run:

```sh
node runtime.mjs apply
node runtime.mjs status
```

Require `AnswerBody + scope`. The tool stages and verifies each patch on temporary files. It replaces only `plugins/transcript/contract.web.ts`, `plugins/transcript/answer-markdown.tsx` and `plugins/transcript/rows/answer-row.tsx` under the extracted package. It never writes to the signed app. Repeating `apply` in the final state is a no-op.

**After changing the runtime, manually restart the Pi Roam server before installing or enabling MD+.** Use **Restart** on the Plugins page when it is safe to interrupt service. The page's **Apply** button is not a substitute for restarting this build after editing the built-in Transcript. The script never restarts anything. Reconnect, reload the page and run `status` again. If the runtime reverted to `stock`, stop; do not install the plugins against it.

## 4. Install one independent folder source

Copy the **contents of `plugin/`** into a new, private, stable directory on the server Mac, for example `~/Library/Application Support/pi-roam-md-plus/0.10.0/`. Use a separate copy, not a symlink to the checkout. Keep it outside Pi's auto-discovered plugin folders. The new directory must directly contain `package.json`, `core/`, `glossary/`, `embed/`, `audio/`, `image/`, `thing/`, `links/`, `links-github/` and `links-feishu/`. Copy the whole source, not the repository root or nine separately registered subfolders. Its `package.json` declares all nine plugins via `chord.plugins`.

With the **patched Pi running**, use **Plugins → Add plugin** and enter the full absolute path of that copy on the server. Choose **Look up**, review all nine names and requirements, and confirm **Install** only if they match. Alternatively, if the `pi-roam` CLI targets that Pi, use this **instead** of the UI:

```sh
pi-roam plugin install "$HOME/Library/Application Support/pi-roam-md-plus/0.10.0"
```

Pi watches the folder in place; keep it available and protected from untrusted edits. Do not add a second copy with the same plugin names. The CLI takes a directory path, not a `dir:` key. These are Pi Roam's documented folder-source rules: see the built-in docs `pi:pi-roam` (Plugins), `pi:plugins` (Layouts, C), `pi:writing-plugins` and `pi:target-api` (Plugin sources).

Verify that `edic.markdown`, `edic.glossary`, `edic.embed`, `edic.audio`, `edic.image`, `edic.thing`, `edic.links`, `edic.links.github` and `edic.links.feishu` are loaded without errors. If previously switched off, enable the core first, then thing, glossary, links and embed, then the link providers, audio and image. Remote link metadata is [opt-in](smart-links.md). Check an assistant answer in a test session: ordinary Markdown should still render, and a standalone `![Example](outputs/example.png)` should show a picture when that file exists in the session's working folder and the reader can access it. User messages are not the test surface.

Upgrading a 0.6.x, 0.7.x or 0.8.x folder source on the same already-patched host? Both Transcript diffs are unchanged. Confirm `AnswerBody + scope`, back up the installed source and preserve any deliberately omitted plugins. Update the registered folder in place, including its `package.json` and all enabled providers. Remove obsolete files: `audio/worker.ts` is replaced by `embed/worker.ts` in 0.9. Check for unrelated pending changes before applying, then verify the plugin list. Do not add a second copy beside the old source.

## Rollback and updates

- **Stop the extension:** turn off `edic.links.github` and `edic.links.feishu`, then `edic.links`, `edic.thing`, `edic.image` and `edic.audio`, then `edic.embed` and `edic.glossary`, then `edic.markdown`. Without a provider the patched slot falls back to built-in Markdown. To uninstall, remove the folder source from the Plugins page before moving its directory.
- **Restore the stock host:** with the nine plugins disabled or removed and the same signed app still installed, run `node runtime.mjs undo`. Require `stock` from `node runtime.mjs status`, then **manually restart the server** in a safe window and check `status` again. `undo` reverses either recognized patch state and does nothing on stock. It does not remove plugins, restore plugin data or reverse a glossary schema migration.
- **If a write fails:** each file is replaced by rename, not all three as one transaction. The tool tries to restore files it already replaced without overwriting a detected concurrent edit. A crash, disk error or concurrent change may leave an unknown state. Do not restart into a mixed set. Stop other writers, check `status`, and if needed restore the complete matching Transcript backup while the server is stopped. Verify the recorded state before restarting. Never copy files from a different build.
- **Before updating Pi Roam:** disable/remove MD+ and undo the patch while the matching app is still present. An update or runtime rebuild can replace the patched copy. The tool changes no update settings and does not automatically reapply anything. If the app has already changed, leave MD+ off and use the new distribution's stock runtime until a compatible patch has been reviewed and tested. Do not carry the old patch forward or postpone security updates for MD+.
