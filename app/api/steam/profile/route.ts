import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const steamId = request.nextUrl.searchParams.get("steamId");
  if (!steamId) {
    return NextResponse.json({ error: "Missing steamId" }, { status: 400 });
  }

  try {
    // Public profile XML (no API key needed)
    const res = await fetch(`https://steamcommunity.com/profiles/${steamId}/?xml=1`, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    const text = await res.text();

    const nameMatch = text.match(/<steamID><!\[CDATA\[(.*?)\]\]><\/steamID>/);
    const avatarMatch = text.match(/<avatarFull><!\[CDATA\[(.*?)\]\]><\/avatarFull>/);

    return NextResponse.json({
      steamId,
      name: nameMatch?.[1] || `Player ${steamId.slice(-4)}`,
      avatar: avatarMatch?.[1] || "",
    });
  } catch (err) {
    return NextResponse.json({
      steamId,
      name: `Player ${steamId.slice(-4)}`,
      avatar: "",
    });
  }
}
