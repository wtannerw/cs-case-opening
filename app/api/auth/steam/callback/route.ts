import { NextRequest, NextResponse } from "next/server";
import { verifySteamLogin } from "@/lib/steam";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    query[key] = value;
  });

  const steamId = await verifySteamLogin(query);

  if (!steamId) {
    return NextResponse.redirect(new URL("/?error=steam_auth_failed", request.url));
  }

  // TODO: Create/find user in database, set session cookie or JWT
  // For now, redirect with steamId in query (replace with proper session later)
  const redirectUrl = new URL("/", request.url);
  redirectUrl.searchParams.set("steamId", steamId);
  return NextResponse.redirect(redirectUrl);
}
