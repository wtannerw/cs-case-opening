// Steam OpenID configuration helpers
// For production, use next-auth with the Steam provider or a custom OpenID flow.

export const STEAM_OPENID_URL = "https://steamcommunity.com/openid/login";

export function getSteamLoginUrl(returnUrl: string): string {
  const params = new URLSearchParams({
    "openid.ns": "http://specs.openid.net/auth/2.0",
    "openid.mode": "checkid_setup",
    "openid.return_to": returnUrl,
    "openid.realm": returnUrl.split("/").slice(0, 3).join("/"),
    "openid.identity": "http://specs.openid.net/auth/2.0/identifier_select",
    "openid.claimed_id": "http://specs.openid.net/auth/2.0/identifier_select",
  });
  return `${STEAM_OPENID_URL}?${params.toString()}`;
}

// After redirect back, verify the assertion with Steam
export async function verifySteamLogin(query: Record<string, string>): Promise<string | null> {
  // In real implementation:
  // 1. Change openid.mode to check_authentication
  // 2. POST the params to Steam
  // 3. Check for "is_valid:true"
  // 4. Extract steamid from claimed_id
  const claimedId = query["openid.claimed_id"];
  if (!claimedId) return null;
  const match = claimedId.match(/\/id\/(\d+)$/);
  return match ? match[1] : null;
}
