import { useEffect, useState } from "react";
import Reveal from "../components/Reveal.jsx";
import { fetchSteamProfile, fetchSteamAchievements, fetchApexStats } from "../lib/api.js";

function Unbound({ vars }) {
  return (
    <div className="unbound">
      This rune is not yet bound. Add {vars.map((variable, index) => (
        <span key={variable}>
          <code>{variable}</code>
          {index < vars.length - 1 ? ", " : ""}
        </span>
      ))}{" "}
      to <code>.env</code> to summon live data.
    </div>
  );
}

function SteamCard() {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchSteamProfile().then(setProfile).catch(() => setProfile({ configured: false }));
    fetchSteamAchievements().then(setStats).catch(() => setStats({ configured: false }));
  }, []);

  const configured = profile?.configured && stats?.configured;

  return (
    <div className="glass valor-card">
      <div className="valor-head">
        <div className="logo steam">&#9670;</div>
        <div>
          <h3>Steam</h3>
          <div className="sub">The forge-hall ledger</div>
        </div>
      </div>

      {!configured ? (
        <Unbound vars={["STEAM_API_KEY", "STEAM_ID"]} />
      ) : (
        <>
          {profile?.found && (
            <div className="profile-row">
              {profile.avatar && <img src={profile.avatar} alt={profile.name} />}
              <div>
                <div style={{ fontWeight: 700 }}>{profile.name}</div>
                {profile.profileUrl && (
                  <a href={profile.profileUrl} target="_blank" rel="noreferrer">
                    View profile
                  </a>
                )}
              </div>
            </div>
          )}
          <div className="stat-row">
            <div className="stat-box">
              <div className="v">{stats.unlocked ?? 0}/{stats.total ?? 0}</div>
              <div className="k">{stats.gameName || "Achievements"}</div>
            </div>
            <div className="stat-box">
              <div className="v">{stats.gamesOwned ?? 0}</div>
              <div className="k">Games owned</div>
            </div>
            <div className="stat-box">
              <div className="v">{stats.totalHours ?? 0}h</div>
              <div className="k">Hours in battle</div>
            </div>
            <div className="stat-box">
              <div className="v">{stats.topGames?.length ?? 0}</div>
              <div className="k">Top campaigns</div>
            </div>
          </div>
          {stats.topGames?.length > 0 && (
            <div className="medal-shelf">
              {stats.topGames.map((game) => (
                <span className="medal" key={game.appId}>
                  <span className="dot" />
                  {game.name} &middot; {game.hours}h
                </span>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function ApexCard() {
  const [apex, setApex] = useState(null);

  useEffect(() => {
    fetchApexStats().then(setApex).catch(() => setApex({ configured: false }));
  }, []);

  return (
    <div className="glass valor-card">
      <div className="valor-head">
        <div className="logo apex">&#9650;</div>
        <div>
          <h3>Apex Legends</h3>
          <div className="sub">Medals of honor &middot; EA</div>
        </div>
      </div>

      {!apex?.configured ? (
        <Unbound vars={["APEX_API_KEY", "APEX_PLAYER"]} />
      ) : !apex.found ? (
        <div className="unbound">
          The skalds could not find this champion in the Outlands yet
          {apex.error ? ` (${apex.error})` : ""}. Once Rohan&rsquo;s handle is tracked, his honors
          appear here.
        </div>
      ) : (
        <>
          <div className="profile-row">
            {apex.legendImage && <img src={apex.legendImage} alt={apex.selectedLegend} />}
            <div>
              <div style={{ fontWeight: 700 }}>{apex.name}</div>
              <div className="sub">{apex.selectedLegend}</div>
            </div>
          </div>
          <div className="stat-row">
            <div className="stat-box">
              <div className="v">{apex.level ?? "\u2014"}</div>
              <div className="k">Level</div>
            </div>
            <div className="stat-box">
              <div className="v">{apex.rank || "Unranked"}</div>
              <div className="k">Rank {apex.rankDivision || ""}</div>
            </div>
          </div>
          {apex.badges?.length > 0 && (
            <div className="medal-shelf">
              {apex.badges.map((badge, index) => (
                <span className="medal" key={`${badge.name}-${index}`}>
                  <span className="dot" />
                  {badge.name}
                  {badge.value ? ` \u00d7${badge.value}` : ""}
                </span>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function Valor() {
  return (
    <section className="section" id="valor">
      <Reveal>
        <p className="eyebrow">Trophies of the long battles</p>
        <h2 className="section-title">Halls of Valor</h2>
        <p className="lede" style={{ marginTop: 14 }}>
          Rohan&rsquo;s honors, drawn live from the realms of Steam and Apex Legends. Bind the runes
          in <code>.env</code> and his true record shall appear.
        </p>
      </Reveal>
      <div className="grid valor-grid">
        <Reveal>
          <SteamCard />
        </Reveal>
        <Reveal delay={0.12}>
          <ApexCard />
        </Reveal>
      </div>
    </section>
  );
}
