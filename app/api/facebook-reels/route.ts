import { NextResponse } from "next/server";

export interface FacebookReelItem {
  id: string;
  permalink_url: string;
  created_time: string;
  description?: string;
}

const FALLBACK_REELS: FacebookReelItem[] = [
  {
    id: "1138437645865861",
    permalink_url: "https://www.facebook.com/reel/1138437645865861",
    created_time: "2026-01-04T00:00:00Z",
  },
  {
    id: "1635808907794959",
    permalink_url: "https://www.facebook.com/reel/1635808907794959",
    created_time: "2026-01-03T00:00:00Z",
  },
  {
    id: "2615083968967416",
    permalink_url: "https://www.facebook.com/reel/2615083968967416",
    created_time: "2026-01-02T00:00:00Z",
  },
  {
    id: "1721361872857024",
    permalink_url: "https://www.facebook.com/reel/1721361872857024",
    created_time: "2026-01-01T00:00:00Z",
  },
];

export async function GET() {
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const accessToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;

  if (!pageId || !accessToken) {
    return NextResponse.json({
      source: "fallback",
      reels: FALLBACK_REELS,
    });
  }

  try {
    const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(
      pageId
    )}/video_reels?fields=id,description,created_time,permalink_url&limit=10&access_token=${encodeURIComponent(
      accessToken
    )}`;

    const res = await fetch(endpoint, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json({
        source: "fallback",
        reels: FALLBACK_REELS,
      });
    }

    const json = await res.json();
    const raw: FacebookReelItem[] = Array.isArray(json.data) ? json.data : [];

    if (raw.length === 0) {
      return NextResponse.json({
        source: "fallback",
        reels: FALLBACK_REELS,
      });
    }

    const sorted = raw
      .filter((item) => item.permalink_url)
      .sort(
        (a, b) =>
          new Date(b.created_time).getTime() -
          new Date(a.created_time).getTime()
      )
      .slice(0, 4);

    return NextResponse.json({
      source: "meta_graph_api",
      reels: sorted.length > 0 ? sorted : FALLBACK_REELS,
    });
  } catch {
    return NextResponse.json({
      source: "fallback",
      reels: FALLBACK_REELS,
    });
  }
}
