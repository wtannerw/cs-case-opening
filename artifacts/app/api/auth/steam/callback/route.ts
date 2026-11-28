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
    console.log("Steam auth failed, query:", Object.keys(query));
    return NextResponse.redirect(new URL("/?error=steam_auth_failed", request.url));
  }

  const response = NextResponse.redirect(new URL("/", request.url));
  response.cookies.set("steamId", steamId, {
    httpOnly: true,
    secure: false, // allow on localhost
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });

  return response;
}
