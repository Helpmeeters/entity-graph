# Agent notes

HACS / Home Assistant Marketplace Lovelace plugin (not a Python custom component). Product behavior is in `README.md`. This file is the operational path so you do not rediscover it.

Serving Wonderwood Local is not a release. The choice is in "Local or release", immediately before "Ship a card change".

Repo: `https://github.com/Helpmeeters/entity-graph`. The card ships in one bundle, `dist/entity-graph-card.js` (uploaded as release asset `entity-graph-card.js`), which registers `entity-graph-card` (`custom:entity-graph-card`), `entity-graph-card-editor`, and `entity-graph-fullscreen`.

## Browse

The gstack browse binary is already built:

```bash
unset PLAYWRIGHT_BROWSERS_PATH
B="$HOME/.cursor/skills/gstack/browse/dist/browse"
```

Use that path (and unset `PLAYWRIGHT_BROWSERS_PATH` if the shell sets a sandbox cache path). The skill's setup check looks in the repo and `~/.claude/skills/gstack/browse/dist/browse`, prints `NEEDS_SETUP`, and is wrong on this machine. Do not search the filesystem, read the gstack skill, run its preamble, run `./setup`, or install bun.

Wonderwood: `http://treetop:8123/dynamic-home/home`. Lovelace UI is inside open shadow roots. Query through them. The page is ready when `document.querySelector("home-assistant").hass` is set. Loaded card URLs are the `performance.getEntriesByType("resource")` entries whose name contains `entity-graph-card.js`.

A screenshot of the login page means the browse session is logged out. Do **not** run `cookie-import-browser` — it triggers a macOS Keychain password prompt for "Chrome Safe Storage" and Home Assistant does not use cookies for frontend auth anyway. Instead, seed `localStorage.hassTokens` on the `http://treetop:8123` origin using `HASS_TOKEN` from `/Users/andrewreutter/.hermes/.env`, then reload:

```bash
unset PLAYWRIGHT_BROWSERS_PATH
B="$HOME/.cursor/skills/gstack/browse/dist/browse"
"$B" goto "http://treetop:8123/dynamic-home/home"
node --input-type=module << 'EOF'
import { execFileSync } from "node:child_process";
import { readFileSync, unlinkSync, writeFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync("/Users/andrewreutter/.hermes/.env", "utf8")
    .split("\n")
    .flatMap((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return [];
      const i = trimmed.indexOf("=");
      if (i < 1) return [];
      let value = trimmed.slice(i + 1);
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      return [[trimmed.slice(0, i), value]];
    }),
);

const base = env.HASS_URL.replace(/\/$/, "");
const payload = {
  hassUrl: base,
  clientId: `${base}/`,
  expires: Date.now() + 1000 * 60 * 60 * 24 * 30,
  expires_in: 60 * 60 * 24 * 30,
  refresh_token: "",
  access_token: env.HASS_TOKEN,
};
const tmp = "/tmp/ha-auth-expr.js";
const expr = `(() => { localStorage.setItem("hassTokens", ${JSON.stringify(JSON.stringify(payload))}); return "ok"; })()`;
writeFileSync(tmp, expr, { mode: 0o600 });
try {
  execFileSync(`${process.env.HOME}/.cursor/skills/gstack/browse/dist/browse`, ["eval", tmp], {
    stdio: "inherit",
  });
} finally {
  unlinkSync(tmp);
}
EOF
"$B" goto "http://treetop:8123/dynamic-home/home"
```

Open a treetop URL first so `localStorage` writes to the `http://treetop:8123` origin. Never print or log the token.

## Home Assistant

`HASS_URL` and `HASS_TOKEN` are in `/Users/andrewreutter/.hermes/.env`. Read them in the process. Never print the token, log it, or write it into the repo.

Talk to treetop over the websocket (`HASS_URL` with `http` swapped to `ws`, path `/api/websocket`). Node on this machine has a global `WebSocket`. Do not pip-install a client. SSH to treetop does not work. Registries, Lovelace, and Marketplace are websocket commands.

Handshake: the first message is `auth_required`. Send `{ "type": "auth", "access_token": "<token>" }` and wait for `auth_ok`. Every command needs a numeric `id`. Match the reply with that `id`. A reply is `{ "id", "type": "result", "success", "result" }`.

Registries, `get_states`, and the Lovelace config are large. Write the raw `result` to `/tmp` and print a summary.

```bash
node --input-type=module << 'EOF'
import { readFileSync, writeFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync("/Users/andrewreutter/.hermes/.env", "utf8")
    .split("\n")
    .flatMap((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return [];
      const i = trimmed.indexOf("=");
      if (i < 1) return [];
      let value = trimmed.slice(i + 1);
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      return [[trimmed.slice(0, i), value]];
    }),
);

const base = env.HASS_URL.replace(/\/$/, "");
const ws = new WebSocket(base.replace(/^http/, "ws") + "/api/websocket");
const pending = new Map();
let nextId = 1;

function call(type, fields = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`timeout ${type}`)), 90_000);
    pending.set(id, (msg) => {
      clearTimeout(timer);
      resolve(msg);
    });
    ws.send(JSON.stringify({ id, type, ...fields }));
  });
}

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error("timeout auth")), 15_000);
  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    if (msg.type === "auth_required") {
      ws.send(JSON.stringify({ type: "auth", access_token: env.HASS_TOKEN }));
      return;
    }
    if (msg.type === "auth_ok") {
      clearTimeout(timer);
      resolve();
      return;
    }
    if (msg.type === "auth_invalid") {
      clearTimeout(timer);
      reject(new Error("auth_invalid"));
      return;
    }
    pending.get(msg.id)?.(msg);
  });
});

const msg = await call("lovelace/config", { url_path: "dynamic-home" });
writeFileSync("/tmp/ha-result.json", JSON.stringify(msg.result));
console.log(msg.success, JSON.stringify(msg.result).length);
ws.close();
EOF
```

Change `call(...)` for the command you need. Commands that already work:

- Registries: `config/area_registry/list`, `config/floor_registry/list`, `config/entity_registry/list`, `config/device_registry/list`, `get_states`
- Dashboard read: `lovelace/config` with `url_path: "dynamic-home"` (storage mode, title Wonderwood). The dashboard body is `result` (`result.views`), not the websocket envelope.
- Dashboard write: re-read immediately before saving and snapshot that `result` to `/tmp`. Save with `lovelace/config/save`, `url_path: "dynamic-home"`, and `config` set to that object. This instance has no config hash, so a second writer clobbers the first. Re-read after the save and check the cards you changed.
- Lovelace resources: `lovelace/resources`. Wonderwood's resource id is `06f745c21d314fedb278edebaf970b30` and its URL is `/local/community/entity-graph/entity-graph-card.js?v=1487934592-vX.Y.Z` (managed by Home Assistant Marketplace, repo id `1487934592`). Wonderwood Local's resource URL is `http://100.84.152.125:8789/entity-graph-card-local.js` (if not yet registered, add it with `lovelace/resources/create` and `{ "res_type": "module", "url": "http://100.84.152.125:8789/entity-graph-card-local.js" }`). Update one resource with `lovelace/resources/update` and `{ "resource_id", "res_type": "module", "url" }`. Do not point one dashboard's resource at the other.
- Install a release: treetop uses Home Assistant Marketplace (`update.helpmeet_entity_graph`, repo id `1487934592`). Refresh with `call_service` `homeassistant.update_entity` targeting `update.helpmeet_entity_graph`, poll `get_states` until `latest_version` is `vX.Y.Z`, then call `update.install` targeting `update.helpmeet_entity_graph` with `service_data: { "version": "vX.Y.Z" }`. Allow 90 seconds. Proof is an HTTP GET of `$HASS_URL/local/community/entity-graph/entity-graph-card.js` with `Authorization: Bearer <token>` whose body contains the change. The dashboard cache key is `?v=1487934592-vX.Y.Z`.

## Local or release

Choose the path here, before any release step.

"Wonderwood Local", "local", or "serve my changes" means build and serve the working tree to Wonderwood Local only. It is not a release. Do not commit, push, create a GitHub release, or download through Marketplace/HACS.

"Wonderwood" without "Local", or an explicit ship/release request, is the only time the release path runs. That path updates the released card that Wonderwood loads.

Wonderwood is `http://treetop:8123/dynamic-home/home`. It loads the released Marketplace file `/local/community/entity-graph/entity-graph-card.js`. Changing it means the full release path: README check, version bump, commit, push, `gh release create` with `dist/entity-graph-card.js`, then Marketplace update on treetop. Those steps are "Ship a card change" and "Serve to Wonderwood with a release".

Wonderwood Local is `http://treetop:8123/dynamic-home-local/home`. Its own resource is `http://100.84.152.125:8789/entity-graph-card-local.js`. The repo has no serve script. Reuse `node /tmp/entity-graph-dev-server.mjs`, which serves the working tree `dist/entity-graph-card.js` as `entity-graph-card-local.js` on port 8789. If that process is already listening, leave it. Do not invent a second server. `npm run build` refreshes that file. Serving local changes does not commit, push, release, or update the Marketplace resource. Those steps are "Serve to Wonderwood Local from local dev changes".

Lovelace resources are global, but these dashboards use different resource URLs. Do not replace the Marketplace resource when updating the local dashboard.

## Ship a card change

Run this section only for Wonderwood without "Local", or an explicit ship/release request. A request to serve Wonderwood Local does not enter these steps.

1. `git fetch origin` and rebase onto `origin/main` before editing. Another agent may be releasing.
2. Change `src/` and `test/`. Run `npm test` and `npm run build` (writes `dist/entity-graph-card.js`).
3. Update `README.md` to include any new features or config options.
4. Bump `package.json` (and `package-lock.json`) version on the **`0.1.x`** line (e.g., `0.1.0` → `0.1.1`). Check `git tag -l 'v0.1.*' --sort=-v:refname | head -n 1` and `package.json`. Commit only the files for this change. Leave `.gstack/`, `.env`, and unrelated edits unstaged.
5. Push, then:

```bash
gh release create vX.Y.Z dist/entity-graph-card.js \
  --title "vX.Y.Z" --notes "..."
```

Build `dist/entity-graph-card.js` from the commit you are tagging. A dirty worktree leaks unrelated code into the asset. If other edits are present, build from a clean worktree of that commit.

6. Serve that release to Wonderwood, below (always do this on every release). Do not start that path for a local-only look.

Do not change git config. Do not skip hooks. Commit only when the task asks you to ship.

## Serve to Wonderwood Local from local dev changes

Wonderwood Local is `http://treetop:8123/dynamic-home-local/home` (`url_path: "dynamic-home-local"`). Its local card uses `type: custom:entity-graph-card-local`. Lovelace resources are global, so both dashboards load both scripts. The local bundle registers suffixed elements (`entity-graph-card-local`, `entity-graph-card-editor-local`, `entity-graph-fullscreen-local`) and the picker name `"Helpmeet: Entity Graph (local)"`. Do not change Wonderwood's `/local/community/entity-graph/` resource while doing this.

The repo has no serve script. `/tmp/entity-graph-dev-server.mjs` is the server for Wonderwood Local. It serves `dist/` on `0.0.0.0:8789`. Responses send `Access-Control-Allow-Origin: *`, `Access-Control-Allow-Private-Network: true`, and `Cache-Control: no-store`. `GET /entity-graph-card-local.js` reads `dist/entity-graph-card.js` and applies those element/picker renames on each request. Port 8787 is `area-card`, port 8788 is `kiosk-satellite-card`, and port 8765 belongs to another app — do not use them. The server reads `dist/` from disk, so a rebuild does not need a restart. Reuse this server. Do not invent a second one.

The Local resource URL is `http://<this Mac's Tailscale address>:8789/entity-graph-card-local.js`. That address is the `utun` inet (`100.84.152.125` as of the last check). `127.0.0.1` only works in a browser on this Mac.

1. `npm run build`.
2. If nothing answers on 8789, start `node /tmp/entity-graph-dev-server.mjs`. If that process is already listening, leave it. If the file is gone and nothing is listening, recreate the server described above and start that one process. Do not start a second server.
3. `curl` the Local URL. It must be 200, define `"entity-graph-card-local"`, and contain a string from the change. If the Local resource does not exist yet in `lovelace/resources`, register it via `lovelace/resources/create`; if the Tailscale address changed, `lovelace/resources/update` the Local resource id only.
4. Reload Wonderwood Local. Do not commit, push, create a GitHub release, or download through Marketplace/HACS.

## Serve to Wonderwood with a release

Wonderwood (`http://treetop:8123/dynamic-home/home`) loads the Marketplace copy. Follow "Ship a card change" through the GitHub release, then update Home Assistant on every release:

1. Refresh `update.helpmeet_entity_graph` with `call_service` `homeassistant.update_entity`, wait until `latest_version` is `vX.Y.Z`, then call `update.install` targeting `update.helpmeet_entity_graph` with `service_data: { "version": "vX.Y.Z" }`.
2. GET `$HASS_URL/local/community/entity-graph/entity-graph-card.js` with the bearer token. The body must contain the change.
3. Wonderwood's resource URL must be `/local/community/entity-graph/entity-graph-card.js?v=1487934592-vX.Y.Z`. Marketplace usually writes that query during the install. If it is still the previous version, `lovelace/resources/update` resource id `06f745c21d314fedb278edebaf970b30` only. Do not change the Wonderwood Local resource.
4. Reload Wonderwood (`http://treetop:8123/dynamic-home/home`) and verify `performance.getEntriesByType("resource")` loads the new version. Leave Wonderwood Local on the dev server.

## One writer

This repo has one `main` and agents ship straight to it. If `git status` shows another agent's edits, or `origin/main` is moving, wait. Do not stash, reset, or revert their files. Dashboard-only work can proceed without touching the repo.

## Easy to undo

- All D3 modules (`d3-drag`, `d3-force`, `d3-hierarchy`, `d3-selection`, `d3-transition`, `d3-zoom`) are bundled directly into `dist/entity-graph-card.js` by Rollup with zero runtime CDN dependencies.
- The card editor (`src/card-editor.ts`) has three fields: `title`, `junk_filter_default`, and `bundle_similar_default`.
- Per-user filters and saved node positions persist via Home Assistant `frontend/get_user_data` / `frontend/set_user_data` (`entity_graph_layouts`) with `localStorage` fallback — no helper entities required.
