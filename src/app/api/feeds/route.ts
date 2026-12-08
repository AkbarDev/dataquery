import { NextRequest, NextResponse } from "next/server";
import {
  fetchAllLiveFeeds,
  fetchCryptoFeed,
  fetchFxFeed,
  fetchMacroFeed,
  fetchWeatherFeed,
} from "@/lib/liveFeeds";

export async function GET(request: NextRequest) {
  const source = request.nextUrl.searchParams.get("source") || "all";
  const nowIso = new Date().toISOString();

  try {
    if (source === "fx") {
      return NextResponse.json(await fetchFxFeed(nowIso));
    }
    if (source === "crypto") {
      return NextResponse.json(await fetchCryptoFeed(nowIso));
    }
    if (source === "weather") {
      return NextResponse.json(await fetchWeatherFeed(nowIso));
    }
    if (source === "macro") {
      return NextResponse.json(await fetchMacroFeed(nowIso));
    }

    const all = await fetchAllLiveFeeds();
    return NextResponse.json(all);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch live feeds", details: String(err) },
      { status: 500 }
    );
  }
}
