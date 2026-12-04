# Browser bridge v1

Viewer-side contract checked 2026-12-04. Native endpoint/storage implementation
and platform release evidence belong to the separate [Drop & View Render](https://github.com/hildgyorgy/drop-view-render) repository.

The native app owns an HTTP/1.1 listener at `127.0.0.1:43127` for its lifetime.
It never binds to the LAN; port conflicts are visible in the Browser Bridge
menu. Browser extensions use this service through their native relay; the
webapp has no direct HTTP client or transport selector. This protocol is
versioned independently of the unchanged `.dvrender` v1 package.

## User workflow

1. Run the rebuilt Drop & View Render app and choose Blender if necessary.
2. Enable the companion browser extension, then choose i → RENDER WITH BLENDER
   → RENDER → CONNECT. The extension is detected automatically; approve the
   connection in the native sheet. Missing extensions retain SAVE A RENDER SCENE.
3. Compose a scene, set IMAGE / SAMPLES as usual, turn SECTION off, then RENDER.
4. The shared SAVE A RENDER SCENE exporter captures the current materialized GLB,
   view, HDRI, render targets and thumbnail. Upload happens locally, without a
   download or developer-operated server.
5. After the native app accepts the job, the browser displays sample progress,
   elapsed time and the finished output name. CANCEL targets this job only.
6. SHOW IN FOLDER activates Finder in the foreground and reveals the completed image. Output defaults to
   `~/Downloads/Drop & View Render/<model>-cycles.png`; collisions use the next
   free `-001`, `-002`, … filename. Old images are preserved.

Web submissions default to Recommended quality: source dimensions, sample maximum and
bounce limits, adaptive sampling at 0.03 and OIDN denoise. Optional boolean
`denoise` and `adaptive` submission settings override those two policies only;
omitted flags retain ON/ON. OFF selects a Custom per-job snapshot without changing
source dimensions/counts. Settings are included in idempotency comparisons.
No global/native job
preferences are changed. The native app serializes browser submissions: compose another camera while a
render runs and press RENDER again to queue a new immutable snapshot. It starts
after the current render/previous browser submissions finish, without starting
unrelated local jobs. An explicitly started native batch finishes before pending
browser jobs. The web job selector keeps earlier submissions available for
progress, cancellation and output reveal. All accepted jobs also appear natively.
A queued browser job retains its accepted quality settings. Web CANCEL removes
a waiting job or interrupts the selected active job and then continues the
remaining browser queue. The native toolbar Cancel pauses automatic continuation;
a new explicit submission or native Render resumes processing. SAVE A RENDER SCENE remains available.

Disconnecting/reloading the browser does not cancel an accepted render. A lost
submission response keeps the same immutable Blob and request UUID for RETRY
SEND, so retrying cannot duplicate a render. Retry resends that saved scene,
not later viewer edits. Once acceptance is confirmed, another RENDER captures a
new scene and ID. Browser state is not persisted across tab reloads. Existing
jobs can still be inspected in the native app.

## Extension transport

The web client performs local extension discovery, selecting
`safari-native-messaging` or `chromium-native-messaging`. It pairs with native
approval before submitting a scene. Missing extensions retain file-based scene
export; there is no direct browser HTTP selector/fallback. Phones/tablets hide
the RENDER tab but retain scene import/export.

Messages use protocol version 1 and per-request UUIDs. The operation set is
`discover`, `ping`, `pair`, `status`, `disconnect`, `job`, `cancel`, `reveal`,
`uploadBegin`, `uploadChunk`, `uploadFinish`, `uploadAbort`. Submission UUIDs
are distinct from individual request IDs and stay frozen across RETRY SEND.
`uploadBegin` sends size/key and optional quality flags; chunks are at most
64 KiB, base64-encoded, SHA-256 checked, and individually acknowledged by offset.
`uploadFinish` validates/submits; STOP SENDING aborts staging before commit.

Safari chunks are paced at 80 ms through a shared per-page scheduler. Status,
abort/cancel and Chromium messages are not paced. In the 2026-11-12 live Safari
failure, ping/status worked while a rapid chunk burst was rejected before
native job creation; paced resend succeeded. This is a tested workaround, not a
universal Safari throughput guarantee. Healthy background status refresh must
not hide an outstanding submission error.

OFF quality flags require `quality-controls` in both extension and native
capabilities. The scene bytes and accepted per-job quality remain immutable.
For current native/extension source and installation instructions, see its
[Safari](https://github.com/hildgyorgy/drop-view-render/blob/main/docs/SAFARI_NATIVE_MESSAGING.md)
and [Chromium](https://github.com/hildgyorgy/drop-view-render/blob/main/docs/CHROMIUM_NATIVE_MESSAGING.md)
documents. The HTTP API below is behind that relay; these are not web-page fetch endpoints.

## Trust and authentication

All requests require an exact `Origin`. Allowed origins are
`https://hildgyorgy.github.io` and HTTP `localhost` / `127.0.0.1` origins for local
development. Native approval covers the whole origin, not a URL path: GitHub
Pages projects on the same hostname share an origin. CORS does not replace auth.
Tokens bind to that origin and stay in native/browser-tab memory only, never
URLs, logs, cookies or localStorage. Native approval explicitly describes scene
upload, rendering, cancellation and output reveal. Each job is accessible only
to authenticated sessions from its submitting origin.

App quit and Browser Bridge → Disconnect Browsers revoke sessions. Per-tab
DISCONNECT revokes that token. A restarted/revoked session returns 401 and needs
new approval. This boundary does not defend against malicious native processes
running as the same local user.

## API

- `POST /v1/pair`: native approval; returns `{ protocolVersion: 1, token }` after
  Allow. Deny is 403; concurrent/rate-limited approval attempts are 429.
- `DELETE /v1/pair`: authenticated session revocation.
- `GET /v1/status`: authenticated; `app`, `appVersion`, `protocolVersion: 1`,
  `capabilities: ["status", "jobs", "cancel", "reveal"]`, `blenderAvailable`,
  `rendering`. Older status-only clients remain compatible.
- `POST /v1/jobs`: authenticated, fixed `Content-Length`,
  `Content-Type: application/octet-stream`; body is the original `.dvrender`
  Blob. Required `Idempotency-Key` is a UUID and `X-DVR-Settings` is JSON
  `{"version":1,"profile":"recommended","denoise":true,"adaptive":true}`.
  Both boolean flags are optional (default true); unknown keys and non-booleans are rejected.
  The status advertises `quality-controls`. This small separate
  envelope avoids multipart buffering and does not change the scene format.
  Returns **202 `{id}` only after complete upload, package validation and native
  job creation/queueing**. A render can subsequently fail; 202 is not completion.
- `GET /v1/jobs/{id}`: `id`, `state` (`queued`, `rendering`, `finished`,
  `cancelled`, `failed`), optional sample `progress` (0–1), `elapsed` seconds,
  `outputName`, optional `queuePosition` (1-based among waiting browser jobs), optional error and actual per-run settings. No raw logs or
  arbitrary filesystem endpoints. Removed jobs return 410; unknown/other-origin
  IDs return 404. Progress is sampling progress, not a total-time estimate.
- `POST /v1/jobs/{id}/cancel`: targets that active or waiting job; repeated terminal
  cancellation is harmless. Cancellation uses the existing native escalation.
- `POST /v1/jobs/{id}/reveal`: native Finder action only for a finished owned job.
- `OPTIONS`: exact-origin CORS, only Authorization, Content-Type,
  Idempotency-Key and X-DVR-Settings headers. Actual operations require auth.

## Upload storage and limits

One upload at a time, max 2 GiB/package and the unchanged manifest/resource
validation rules; 16 KiB headers, 1 KiB control bodies, 16 concurrent connections.
Control/approval connections have a 120-second deadline, uploads 600 seconds.
No chunked bodies, pipelining, remote Host, redirects, executable payloads or
browser-supplied file/output paths. Inputs are streamed in at most 64 KiB chunks
to a private randomly named temporary directory (0700; files 0600); the full
package is never accumulated in server RAM. Package SHA-256 is computed while
writing. Interrupted/rejected uploads are removed. Auth is checked before
writing and again at completion. Same origin/key/digest returns the original
job ID; same key with different bytes returns 409 without another render.

Accepted packages stay available for native rerender until normal app quit,
then input storage is removed after Blender stops; completed Downloads images
remain. Crashes can leave OS temporary files; there is no persistent native job
history or automatic crash recovery. Per app session, accepted inputs are capped
at 8 GiB and 64 jobs; rejected uploads consume neither quota. Existing IDs can
still be retried at these limits. No image, Blender binary or Python runtime is
bundled by this feature.

## Verification boundary and retired approach

The old direct browser HTTPS-to-loopback client was removed. Its mixed-content,
CORS and Local Network Access experiments are historical reasons for the
extension route, not evidence that the present extension route is unsupported
in Safari. Do not copy direct-fetch setup instructions from old handoff commits.

The viewer's unit/transport/UI tests simulate messages and validate frozen
settings, retries, cadence and status behavior; ordinary browser smoke tests do
not establish installed-extension or real-Cycles interoperability. Historical
live Safari/Edge results and remaining checks are in [STATUS](STATUS.md).
Native Swift/Windows builds, real render tests and current packaging evidence
must be run/read in the companion repo; this viewer does not contain those
sources. The companion now documents a Windows tray prototype as well as macOS;
its release readiness is outside this document's claims.

Contract changes must be coordinated with the native consumer, preserve
`.dvrender` v1 interoperability and document actual capability negotiation.
A local build does not publish either application.
