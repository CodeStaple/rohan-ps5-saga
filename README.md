# The Saga of Rohan &middot; Fund the Longship

A futuristic Nordic-folklore single-page site telling the saga of **Rohan the warrior** (with his warband **Mattias** and **Mark**), who crossed into Valhalla, rose as a champion of **Apex Legends**, and hung up his axe so the young could fight. Now the storm calls him back &mdash; and he needs a longship. In truth, a **PlayStation 5**, so he can sail into **GTA VI this November**.

The site is a Vite + React front end backed by a small Express server that holds the secret keys and powers:

- **Real Stripe donations** (test mode) toward the PS5 goal.
- **Live Steam** profile, achievements and playtime ("the forge-hall ledger").
- **Live Apex Legends** rank, level and badges ("medals of honor") via the community [mozambiquehe.re](https://apexlegendsapi.com) API.

## Stack

- `client/` &mdash; Vite + React 18, Framer Motion, custom Nordic/neon design system.
- `server/` &mdash; Express, Stripe SDK, dotenv. Holds all secret keys; the browser never sees them.
- Root `package.json` runs both at once with `concurrently`. Vite proxies `/api` to the server in dev.

## Quick start

```bash
npm install
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:8787

`npm run build` builds the client; `npm start` runs the server alone.

## Configuration

All secrets live in a gitignored `.env` at the project root (see `.env.example` for the full list).

| Variable | Purpose |
| --- | --- |
| `STRIPE_SECRET_KEY` | Stripe **test** secret key (`sk_test_...`). Required for donations. |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (`pk_test_...`). |
| `STEAM_API_KEY` | Steam Web API key &mdash; get one at https://steamcommunity.com/dev/apikey |
| `STEAM_ID` | Rohan's 64-bit SteamID. |
| `STEAM_APP_ID` | Game for achievements. Defaults to Apex Legends on Steam (`1172470`). |
| `APEX_API_KEY` | mozambiquehe.re key &mdash; get one at https://apexlegendsapi.com |
| `APEX_PLATFORM` | `PC`, `PS4`, or `X1`. |
| `APEX_PLAYER` | Rohan's Apex handle. |
| `CLIENT_ORIGIN` | Where Stripe redirects after checkout (default `http://localhost:5173`). |

The Steam and Apex panels **degrade gracefully**: until their keys are set, the "Halls of Valor" cards show a friendly "rune not yet bound" placeholder instead of erroring. Fill the keys in `.env` and restart `npm run dev` to summon live data.

## Donations (Stripe test mode)

The "Fund the Longship" button creates a real Stripe Checkout session in **test mode** &mdash; no real money moves. Use Stripe's test card at checkout:

```
Card:  4242 4242 4242 4242
Expiry: any future date    CVC: any 3 digits    ZIP: any
```

After paying you are redirected back with a success banner (cancelling shows a different banner).

The donation **progress bar** is intentionally a hand-edited number (not computed from Stripe). Edit it in [`client/src/lib/quest.js`](client/src/lib/quest.js):

```js
export const QUEST = {
  RAISED: 215,   // update as gold comes in
  GOAL: 560,
  // ...
};
```

## Swapping the artwork

The five saga images live in `client/public/media/`:

| File | Scene |
| --- | --- |
| `rohan-viking.png` | Rohan, the warrior (hero portrait) |
| `warband.png` | The three warriors as a battle squad |
| `retirement.png` | Hanging up the axe |
| `return.png` | Coming out of retirement |
| `longship-ps5.png` | The PS5 reimagined as a Viking longship |

Drop a replacement with the same filename to swap any image. Captions, bios, the timeline and the saga text all live in [`client/src/lib/content.js`](client/src/lib/content.js).

## Notes

- EA has no official public stats API, so the Apex/EA panel uses the community mozambiquehe.re API. Live data appears once Rohan's handle is tracked; the free tier is rate-limited.
- The Stripe keys shipped in `.env` are **test mode** only. Rotate them before any production use, and never commit `.env`.
