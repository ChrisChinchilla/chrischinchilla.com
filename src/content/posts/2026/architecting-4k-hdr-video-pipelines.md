---
title: 'Architecting 4K 10-Bit HDR Video Pipelines with Reference-Guided and Keyframe-Guided Async APIs'
publishDate: 2026-12-18T00:00:00.000Z
author: Chris Ward
image: articles/hdr-video-pipeline-chinchilla.jpg
categories:
  - tech
tags:
  - AI
  - Video
  - APIs
  - HDR
  - Node.js
  - Webhooks
summary: >-
  How to route Kling 4.0 reference-guided and keyframe-guided video jobs, validate payloads before submission, and plan for 4K 10-bit HLG HDR output.
---

Engineering teams adding generative video to media SaaS products, ad-tech platforms, or post-production tools quickly outgrow single-prompt prototypes. Production pipelines need predictable framing, strict asset binding, and clear delivery formats up to 4K 10-bit HLG HDR. Splitting requests cleanly across reference-guided and keyframe-guided endpoints with local pre-flight validation prevents malformed jobs from ever hitting upstream queues.

- Decide when a backend workflow should route to `kling-4.0/reference-to-video` versus `kling-4.0/keyframe-to-video`.
- Enforce strict `@` asset-mention validation and block unsupported `720p` + `hdr` combinations before submission.
- Handle MP4 delivery differences between 8-bit H.264 SDR and 10-bit HEVC BT.2020 HLG HDR outputs in downstream transcoding.
- Use HMAC-verified callbacks and immediate object-storage ingestion before 24-hour temporary media URLs expire.

## Choosing Between Reference-Guided and Keyframe-Guided Generation

Kling 4.0 splits structured video generation into two distinct model endpoints under the unified async task API (`POST https://api.emix.ai/api/v1/client/tasks`). Treating them as interchangeable leads to awkward prompts and extra retries. Instead, map each product feature in your application to the endpoint whose input contract matches what your users provide:

- **`kling-4.0/reference-to-video`**: Built for multi-asset identity and style continuity. All four material types are optional (omitting all of them behaves as plain text-to-video). When provided, you can attach up to 10 publicly accessible reference images (`image_urls`, cited in the prompt as `@image_1`, `@image_2`), up to 5 reference videos of 2 to 30 seconds each (`video_urls`, cited as `@video_1`), up to 7 custom `elements` (at most 3 video elements, cited as `@ElementName`), and custom `voices` (cited as `@VoiceName`). An optional `keep_original_sound` toggle applies only when `video_urls` is supplied.
- **`kling-4.0/keyframe-to-video`**: Built for deterministic camera transitions and visual storyboards. Prompts cite uploaded anchor stills using `@first_frame`, `@keyframe_1`, `@keyframe_2`, and `@last_frame`, supporting up to 8 chronological middle frames (`keyframe_urls`) constrained by the chosen video `duration` (integer 3 to 30 seconds, default 5).

Engineering leads comparing exact field definitions, asset ceilings, and schema constraints before building their internal task router can inspect both Kling 4.0 endpoints and interactive parameter schemas at [emix.ai/kling-4-0](https://emix.ai/kling-4-0).

## Resolution, Dynamic Range, and Downstream Codec Planning

A subtle detail in the Kling 4.0 specification is that `resolution` (`720p`, `1080p`, `4k`) and `dynamic_range` (`sdr`, `hdr`) are independent fields, yet not every pair is valid and each valid pair changes the output codec your media pipeline receives:

- **`720p` + `sdr`**: 1280x720 MP4 (16:9 baseline).
- **`1080p` + `sdr`**: 1920x1080 MP4.
- **`4k` + `sdr`**: 3840x2160 MP4 encoded in H.264 8-bit.
- **`1080p` + `hdr`**: 1920x1080 MP4 encoded in HEVC 10-bit, BT.2020, HLG.
- **`4k` + `hdr`**: 3840x2160 MP4 encoded in HEVC 10-bit, BT.2020, HLG.
- **`720p` + `hdr`**: Not supported; returns an immediate parameter error.

Because 10-bit HEVC HLG files are larger, take longer to generate, and do not play back identically across every legacy desktop browser, your ingestion pipeline should tag stored assets with their dynamic range and generate an 8-bit H.264 proxy when delivering previews to non-HDR web players.

In practice, media engineering teams also separate asset staging from task submission. Upload user-supplied reference stills, keyframe images, and short reference clips to a dedicated object-storage prefix that serves clean HTTPS URLs with explicit image or video MIME types and predictable cache lifetimes longer than your maximum retry window. Recording the exact content hash and dimensions of each staged file next to your job row makes debugging failed generations straightforward when an upstream fetch times out or a user uploads a corrupted frame.

## Designing the Async Media State Machine

In multi-tenant SaaS backends, treat each video generation request as a durable state machine persisted in your database rather than an in-memory promise. A clean table schema tracks your internal job ID, the upstream task ID returned by `POST /api/v1/client/tasks`, the chosen model identifier (`kling-4.0/reference-to-video` or `kling-4.0/keyframe-to-video`), requested `resolution` and `dynamic_range`, and the current lifecycle state (`waiting`, `queuing`, `generating`, `success`, or `fail`).

When the completion webhook arrives at your `callBackUrl`, verify the HMAC request signature against the raw body first, deduplicate by task ID so redelivered callbacks are idempotent, and enqueue an internal download job instead of blocking the webhook HTTP response while copying a large 4K HLG MP4. Pair the webhook listener with a scheduled reconciliation sweep that queries `GET /api/v1/client/tasks?taskId=...` using exponential backoff for any task still open past a few minutes, stopping after a 10 to 15 minute timeout window so stalled jobs surface cleanly in ops alerts.

## Pre-Flight Request Validator in Node.js

Both Kling 4.0 endpoints enforce `additionalProperties: false` and reject any request whose prompt contains an unresolved `@` mention. Running a fast synchronous validator in your Node.js gateway catches bad payloads in milliseconds before spending a network round trip:

```javascript
const VALID_RES = new Set(["720p", "1080p", "4k"]);
const VALID_DR = new Set(["sdr", "hdr"]);
const VALID_RATIOS = new Set(["auto", "16:9", "9:16", "1:1", "21:9", "4:3", "3:4"]);

function collectDeclaredMentions(model, input) {
  const names = new Set();
  if (model === "kling-4.0/reference-to-video") {
    (input.image_urls || []).forEach((_, i) => names.add(`image_${i + 1}`));
    (input.video_urls || []).forEach((_, i) => names.add(`video_${i + 1}`));
    (input.elements || []).forEach((el) => { if (el && el.name) names.add(el.name); });
    (input.voices || []).forEach((v) => { if (v && v.name) names.add(v.name); });
  } else if (model === "kling-4.0/keyframe-to-video") {
    if (input.first_frame_url) names.add("first_frame");
    if (input.last_frame_url) names.add("last_frame");
    (input.keyframe_urls || []).forEach((_, i) => names.add(`keyframe_${i + 1}`));
  }
  return names;
}

function validateKling4Payload(model, input) {
  const prompt = String(input.prompt || "").trim();
  if (!prompt || prompt.length > 8000) {
    throw new Error("prompt is required and must be 1..8000 characters.");
  }
  const duration = input.duration == null ? 5 : Number(input.duration);
  if (!Number.isInteger(duration) || duration < 3 || duration > 30) {
    throw new Error("duration must be an integer between 3 and 30 seconds.");
  }
  const res = input.resolution || "720p";
  const dr = input.dynamic_range || "sdr";
  if (!VALID_RES.has(res)) throw new Error(`Invalid resolution: ${res}`);
  if (!VALID_DR.has(dr)) throw new Error(`Invalid dynamic_range: ${dr}`);
  if (res === "720p" && dr === "hdr") {
    throw new Error("720p with hdr is not supported; use 1080p or 4k for hdr.");
  }
  if (input.aspect_ratio && !VALID_RATIOS.has(input.aspect_ratio)) {
    throw new Error(`Invalid aspect_ratio: ${input.aspect_ratio}`);
  }

  const declared = collectDeclaredMentions(model, input);
  const mentions = [...prompt.matchAll(/@([A-Za-z0-9_]+)/g)].map((m) => m[1]);
  for (const tag of mentions) {
    if (!declared.has(tag)) {
      throw new Error(`Prompt mentions @${tag}, which is not declared in request assets.`);
    }
  }
  if (model === "kling-4.0/reference-to-video") {
    if ((input.image_urls || []).length > 10) throw new Error("At most 10 image_urls allowed.");
    if ((input.video_urls || []).length > 5) throw new Error("At most 5 video_urls allowed.");
    if ((input.elements || []).length > 7) throw new Error("At most 7 elements allowed.");
  }
  if (model === "kling-4.0/keyframe-to-video" && (input.keyframe_urls || []).length > 8) {
    throw new Error("At most 8 keyframe_urls allowed.");
  }
}

async function submitKling4Task({ apiKey, model, input, callbackUrl }) {
  validateKling4Payload(model, input);
  const body = { model, input };
  if (callbackUrl) body.callBackUrl = callbackUrl;

  const resp = await fetch("https://api.emix.ai/api/v1/client/tasks", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await resp.json();
  if (!resp.ok || data.code !== 200) {
    throw new Error(`Submit failed: HTTP ${resp.status} ${data.msg || ""}`);
  }
  return data.data;
}
```

## Webhook Ingestion and Documented Operational Limits

For production workloads, pass `callBackUrl` rather than keeping open polling threads, verify callback authenticity against the documented HMAC webhook verification flow, and stream completed files into your own cloud bucket immediately. Keep four documented boundaries in mind when sizing worker queues:

- **Strict schema checking**: Both endpoints set `additionalProperties: false` on the root and `input` objects, so typoed or legacy fields fail immediately instead of being ignored.
- **Aspect ratio behavior on keyframes**: In `kling-4.0/keyframe-to-video`, `aspect_ratio` is only used when no frame image is supplied (pure text-to-video, defaulting to `16:9`); once any frame is uploaded, the frame geometry governs output framing.
- **Mention boundary rule**: Asset `@` mentions use longest-match against declared names; when a name ends with a letter, digit, or underscore, the next character cannot be a letter, digit, or underscore (add a space or punctuation after `@image_1`).
- **Output expiration and callback codes**: Callbacks return unified code `200` on success and `501` on failure, and temporary generated URLs typically expire after 24 hours.

Start by adding the pre-flight validator above in front of your media worker queue, run a 5-second `1080p` SDR test job alongside a `4k` HLG HDR test job to verify your transcoding profile, and promote the router once webhook archival passes end to end. If your product roadmap also combines video generation with image or chat models under one key, you can review the broader catalog on [Emix API](https://emix.ai/).
