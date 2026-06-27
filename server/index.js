import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import Stripe from "stripe";

const here = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(here, "..", ".env") });

const {
  STRIPE_SECRET_KEY,
  STEAM_API_KEY,
  STEAM_ID,
  STEAM_APP_ID = "1172470",
  APEX_API_KEY,
  APEX_PLATFORM = "PC",
  APEX_PLAYER,
  PORT = "8787",
  CLIENT_ORIGIN = "http://localhost:5173",
} = process.env;

const stripe = STRIPE_SECRET_KEY ? new Stripe(STRIPE_SECRET_KEY) : null;

const app = express();
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

const DONATION_TIERS = new Set([5, 10, 25, 50, 100]);
const MIN_DONATION = 1;
const MAX_DONATION = 10000;

function clampAmount(rawAmount) {
  const amount = Math.round(Number(rawAmount));
  if (!Number.isFinite(amount)) return null;
  if (amount < MIN_DONATION || amount > MAX_DONATION) return null;
  return amount;
}

app.post("/api/donate", async (request, response) => {
  if (!stripe) {
    return response
      .status(503)
      .json({ error: "The longship treasury is not yet bound (Stripe key missing)." });
  }

  const amount = clampAmount(request.body?.amount);
  if (amount === null) {
    return response
      .status(400)
      .json({ error: `Offer an amount between ${MIN_DONATION} and ${MAX_DONATION}.` });
  }

  const tierLabel = DONATION_TIERS.has(amount) ? `${amount} gold` : "custom tribute";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      submit_type: "donate",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: amount * 100,
            product_data: {
              name: "Rohan's Longship Fund",
              description: `Tribute toward Rohan's PlayStation 5 longship (${tierLabel}).`,
            },
          },
        },
      ],
      success_url: `${CLIENT_ORIGIN}/?donation=success`,
      cancel_url: `${CLIENT_ORIGIN}/?donation=cancel`,
    });
    return response.json({ url: session.url });
  } catch (error) {
    console.error("[donate] stripe error:", error.message);
    return response
      .status(502)
      .json({ error: "The treasury rejected the tribute. Try again, warrior." });
  }
});

async function fetchJson(url) {
  const upstream = await fetch(url, { headers: { Accept: "application/json" } });
  if (!upstream.ok) {
    throw new Error(`upstream ${upstream.status}`);
  }
  return upstream.json();
}

app.get("/api/steam/profile", async (_request, response) => {
  if (!STEAM_API_KEY || !STEAM_ID) {
    return response.json({ configured: false });
  }
  try {
    const data = await fetchJson(
      `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${STEAM_API_KEY}&steamids=${STEAM_ID}`,
    );
    const player = data?.response?.players?.[0];
    if (!player) return response.json({ configured: true, found: false });
    return response.json({
      configured: true,
      found: true,
      name: player.personaname,
      avatar: player.avatarfull,
      profileUrl: player.profileurl,
      state: player.personastate,
      lastLogoff: player.lastlogoff ?? null,
    });
  } catch (error) {
    console.error("[steam/profile]", error.message);
    return response.json({ configured: true, found: false, error: "rune disrupted" });
  }
});

app.get("/api/steam/achievements", async (_request, response) => {
  if (!STEAM_API_KEY || !STEAM_ID) {
    return response.json({ configured: false });
  }
  try {
    const [achievementsData, ownedData] = await Promise.allSettled([
      fetchJson(
        `https://api.steampowered.com/ISteamUserStats/GetPlayerAchievements/v1/?appid=${STEAM_APP_ID}&key=${STEAM_API_KEY}&steamid=${STEAM_ID}`,
      ),
      fetchJson(
        `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?key=${STEAM_API_KEY}&steamid=${STEAM_ID}&include_appinfo=1&include_played_free_games=1`,
      ),
    ]);

    let unlocked = 0;
    let total = 0;
    let gameName = null;
    if (achievementsData.status === "fulfilled") {
      const stats = achievementsData.value?.playerstats;
      gameName = stats?.gameName ?? null;
      const list = stats?.achievements ?? [];
      total = list.length;
      unlocked = list.filter((entry) => entry.achieved === 1).length;
    }

    let gamesOwned = 0;
    let totalHours = 0;
    let topGames = [];
    if (ownedData.status === "fulfilled") {
      const games = ownedData.value?.response?.games ?? [];
      gamesOwned = ownedData.value?.response?.game_count ?? games.length;
      totalHours = Math.round(
        games.reduce((sum, game) => sum + (game.playtime_forever ?? 0), 0) / 60,
      );
      topGames = [...games]
        .sort((a, b) => (b.playtime_forever ?? 0) - (a.playtime_forever ?? 0))
        .slice(0, 4)
        .map((game) => ({
          name: game.name,
          hours: Math.round((game.playtime_forever ?? 0) / 60),
          appId: game.appid,
        }));
    }

    return response.json({
      configured: true,
      appId: STEAM_APP_ID,
      gameName,
      unlocked,
      total,
      gamesOwned,
      totalHours,
      topGames,
    });
  } catch (error) {
    console.error("[steam/achievements]", error.message);
    return response.json({ configured: true, error: "rune disrupted" });
  }
});

app.get("/api/apex/stats", async (_request, response) => {
  if (!APEX_API_KEY || !APEX_PLAYER) {
    return response.json({ configured: false });
  }
  try {
    const data = await fetchJson(
      `https://api.mozambiquehe.re/bridge?auth=${APEX_API_KEY}&player=${encodeURIComponent(
        APEX_PLAYER,
      )}&platform=${APEX_PLATFORM}`,
    );
    if (data?.Error) {
      return response.json({ configured: true, found: false, error: data.Error });
    }
    const global = data?.global ?? {};
    const legend = data?.legends?.selected ?? {};
    const badges = (legend.gameInfo?.badges ?? [])
      .filter((badge) => badge && badge.name)
      .slice(0, 8)
      .map((badge) => ({ name: badge.name, value: badge.value }));
    return response.json({
      configured: true,
      found: true,
      name: global.name,
      level: global.level,
      rank: global.rank?.rankName,
      rankDivision: global.rank?.rankDiv,
      rankScore: global.rank?.rankScore,
      rankImage: global.rank?.rankImg,
      selectedLegend: legend.LegendName,
      legendImage: legend.ImgAssets?.icon,
      badges,
    });
  } catch (error) {
    console.error("[apex/stats]", error.message);
    return response.json({ configured: true, found: false, error: "rune disrupted" });
  }
});

app.get("/api/health", (_request, response) => {
  response.json({
    ok: true,
    stripe: Boolean(stripe),
    steam: Boolean(STEAM_API_KEY && STEAM_ID),
    apex: Boolean(APEX_API_KEY && APEX_PLAYER),
  });
});

app.listen(Number(PORT), () => {
  console.log(`Rohan's treasury listening on http://localhost:${PORT}`);
});
