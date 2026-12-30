# VertX PC rebranding notes

## Applied identity

- Product name: `VertX`
- Desktop version: `1.1.0`
- GitHub release repository: `primearijit/Vertx-PC`
- Electron app ID: `in.vertx.desktop`
- Windows installer artifact pattern: `VertX-1.1.0-win-x64.exe`
- New app icon: `desktop/build/icon.png`, shared with the renderer favicon and browser-extension icons.
- Update checker: GitHub `releases/latest` for `primearijit/Vertx-PC`; it selects the Windows x64 NSIS installer by the `-win-x64.exe` suffix.

## Publishing the first release

1. Push this source tree to `https://github.com/primearijit/Vertx-PC`.
2. Create and publish a GitHub release tagged `v1.1.0`.
3. The Desktop GitHub Actions workflow builds the installer and attaches it to the release. The release asset should be named `VertX-1.1.0-win-x64.exe`.
4. Future releases must use higher semantic versions (for example `v1.1.1` or `v1.2.0`) so the in-app updater detects them.

## External services still requiring owner configuration

These are not repository URLs and were not guessed or redirected:

- `app/src/party/invite.ts` still uses the upstream BitChord public invite host. Supply a VertX invite/web host before enabling public party invites.
- `extension/site.config.ts` uses `VERTX_SITE_ORIGIN` and currently has a placeholder fallback. Set the actual deployed web origin before building/publishing the browser extension.
- `extension/lib/discord.ts` now displays VertX labels, but its Discord `APPLICATION_ID` is still the upstream application's ID. Create a Discord developer application and replace that ID to fully white-label Rich Presence.
- Release CI still requires `VITE_PARTY_SERVER_URL` and `BITCHORD_ADDON_AUTH_URL` secrets. Configure services you control before publishing releases; the addon-auth variable name is retained because the existing build script and service contract use it.
- `VITE_ANDROID_APP_URL` is intentionally blank until a VertX Android release URL is supplied; the app no longer sends mobile users to a Windows-only release page.

## Data and licensing

- The app's new Electron identity and `Music/VertX` data folder are separate from the old BitChord installation. Existing BitChord settings/downloads are not automatically migrated.
- GPLv3 and original copyright/third-party notices are retained. Keep those notices when redistributing the fork.
