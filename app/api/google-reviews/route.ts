import { NextResponse } from "next/server";

const FALLBACK_MAPS_URL =
  "https://www.google.com/maps/search/dr+ajay+kumar/@25.3102488,82.985224,13z";

export interface GoogleReviewItem {
  id: string;
  authorName: string;
  authorPhoto?: string;
  authorUri?: string;
  rating: number;
  text: string;
  relativeTime?: string;
  googleMapsUri?: string;
}

export async function GET() {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return NextResponse.json({
      configured: false,
      rating: null,
      userRatingCount: null,
      googleMapsUri: FALLBACK_MAPS_URL,
      reviews: [] as GoogleReviewItem[],
    });
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask":
            "id,displayName,rating,userRatingCount,reviews,googleMapsUri",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return NextResponse.json({
        configured: true,
        error: "Unable to fetch Google reviews at this time.",
        rating: null,
        userRatingCount: null,
        googleMapsUri: FALLBACK_MAPS_URL,
        reviews: [] as GoogleReviewItem[],
      });
    }

    const data = await res.json();
    const rawReviews = Array.isArray(data.reviews) ? data.reviews : [];

    const reviews: GoogleReviewItem[] = rawReviews
      .slice(0, 4)
      .map(
        (
          r: {
            name?: string;
            rating?: number;
            text?: { text?: string };
            relativePublishTimeDescription?: string;
            googleMapsUri?: string;
            authorAttribution?: {
              displayName?: string;
              photoUri?: string;
              uri?: string;
            };
          },
          idx: number
        ) => ({
          id: r.name || `review-${idx}`,
          authorName: r.authorAttribution?.displayName || "Google User",
          authorPhoto: r.authorAttribution?.photoUri,
          authorUri: r.authorAttribution?.uri,
          rating: r.rating ?? 5,
          text: r.text?.text || "",
          relativeTime: r.relativePublishTimeDescription,
          googleMapsUri: r.googleMapsUri || data.googleMapsUri || FALLBACK_MAPS_URL,
        })
      );

    return NextResponse.json({
      configured: true,
      displayName: data.displayName?.text || "Dr. Ajay Kumar",
      rating: typeof data.rating === "number" ? data.rating : null,
      userRatingCount:
        typeof data.userRatingCount === "number" ? data.userRatingCount : null,
      googleMapsUri: data.googleMapsUri || FALLBACK_MAPS_URL,
      reviews,
    });
  } catch {
    return NextResponse.json({
      configured: true,
      error: "Unable to load Google reviews.",
      rating: null,
      userRatingCount: null,
      googleMapsUri: FALLBACK_MAPS_URL,
      reviews: [] as GoogleReviewItem[],
    });
  }
}
