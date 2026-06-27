async function getJson(path) {
  const response = await fetch(path, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`request failed: ${response.status}`);
  return response.json();
}

export function fetchSteamProfile() {
  return getJson("/api/steam/profile");
}

export function fetchSteamAchievements() {
  return getJson("/api/steam/achievements");
}

export function fetchApexStats() {
  return getJson("/api/apex/stats");
}

export async function startDonation(amount) {
  const response = await fetch("/api/donate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.error || "The treasury rejected the tribute.");
  }
  return data;
}
