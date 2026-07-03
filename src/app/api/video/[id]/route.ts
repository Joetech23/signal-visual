import { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ID_RE = /^[\w-]+$/;

// Streams a Google Drive video through our own origin so it can play in a
// native <video> element (which — unlike Drive's /preview iframe — can autoplay
// after a user gesture). Range requests are forwarded so the browser streams
// progressively and can seek, instead of downloading the whole file up front.
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  if (!ID_RE.test(id)) {
    return new Response("Invalid id", { status: 400 });
  }

  // `confirm=t` skips Drive's virus-scan interstitial for large files.
  const upstreamUrl = `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;

  const range = req.headers.get("range");
  const upstream = await fetch(upstreamUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; SignalVisuals/1.0)",
      ...(range ? { Range: range } : {}),
    },
    // Never cache the stream itself.
    cache: "no-store",
  });

  const contentType = upstream.headers.get("content-type") ?? "";
  if (!upstream.ok && upstream.status !== 206) {
    return new Response("Video unavailable", { status: 502 });
  }
  // If Drive returned an HTML page (unexpected), don't pipe it as video.
  if (contentType.startsWith("text/html")) {
    return new Response("Video not streamable", { status: 502 });
  }

  const headers = new Headers();
  headers.set("Content-Type", contentType || "video/mp4");
  headers.set("Accept-Ranges", "bytes");
  headers.set("Cache-Control", "public, max-age=86400");
  const contentRange = upstream.headers.get("content-range");
  const contentLength = upstream.headers.get("content-length");
  if (contentRange) headers.set("Content-Range", contentRange);
  if (contentLength) headers.set("Content-Length", contentLength);

  return new Response(upstream.body, {
    status: upstream.status, // 206 for range, 200 for full
    headers,
  });
}
