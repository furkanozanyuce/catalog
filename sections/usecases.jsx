// 05 — Use Cases
const CASES = [
  {
    n: "01", title: "Travel & mobility",
    body: "Bus terminals, airports, train stations, long-haul taxis, ferries. The traveler's pain — cold sandwich at midnight — solved with a hot meal pulled from a vending bay.",
    channels: ["Otogar", "Airports", "Trains", "Ferry", "Highway stops"],
    accent: "#b8331f"
  },
  {
    n: "02", title: "Office & desk",
    body: "White-collar lunch without queueing. Pull the cord during a meeting prep, eat ten minutes later. Subscription packs delivered weekly to the office.",
    channels: ["Co-workspaces", "Hospitals", "Newsrooms", "Plants"],
    accent: "#7e2113"
  },
  {
    n: "03", title: "Delivery platforms",
    body: "Yemeksepeti, Getir, Trendyol Yemek. Cold rider trip becomes irrelevant — the food heats at the doorstep, on the kitchen counter. Solves the platform's #1 complaint.",
    channels: ["Yemeksepeti", "Getir", "Trendyol", "Last-mile"],
    accent: "#9a3a14"
  },
  {
    n: "04", title: "Disaster & relief",
    body: "Earthquake response. Refugee logistics. AFAD, Kızılay, UN agencies. Hot food on day one, no infrastructure, no kitchens, no fuel — calcium oxide is shelf-stable for years.",
    channels: ["AFAD", "Kızılay", "UNHCR", "WFP", "Civil defence"],
    accent: "#c44a26"
  },
  {
    n: "05", title: "Military & MRE",
    body: "Replacement for legacy ration heaters. Fortified menu spec available. Ramazan iftar packs for deployed troops. Halal certified.",
    channels: ["TSK", "NATO", "Gendarmerie", "Police", "Border patrol"],
    accent: "#5a3018"
  },
  {
    n: "06", title: "Hospitality & events",
    body: "Embassy receptions, festivals, weddings off-grid, room service after midnight. Plate it like a chef did — heat it like the guest did.",
    channels: ["Hotels", "Festivals", "Catering", "Airlines", "Events"],
    accent: "#d96b3a"
  }
];

function UseCases() {
  return (
    <section className="page alt" id="usecases" data-screen-label="05 Use cases">
      <div className="page-header">
        <div className="num">§ 04 — Use cases</div>
        <h2 className="serif">Anywhere a kitchen<br/><em style={{color:"var(--accent)"}}>cannot reach.</em></h2>
        <div className="meta">6 PRIMARY VERTICALS<br/>FMCG · INSTITUTIONAL<br/>HUMANITARIAN</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {CASES.map(c => (
          <div key={c.n} style={{ border: "1px solid var(--rule)", padding: 28, background: "var(--bg)", display: "flex", flexDirection: "column", minHeight: 360, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: c.accent, clipPath: "polygon(100% 0, 0 0, 100% 100%)", opacity: 0.12 }}/>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span className="mono" style={{ fontSize: 11, letterSpacing: "0.16em", color: c.accent }}>{c.n}</span>
              <UseCaseGlyph n={c.n} color={c.accent} />
            </div>
            <h4 className="serif" style={{ fontSize: 36, letterSpacing: "-0.01em", marginTop: 20 }}>{c.title}</h4>
            <p style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-soft)", marginTop: 12, flex: 1, textWrap: "pretty" }}>{c.body}</p>
            <div style={{ marginTop: 20, paddingTop: 14, borderTop: "1px solid color-mix(in oklab, var(--rule) 25%, transparent)", display: "flex", flexWrap: "wrap", gap: 6 }}>
              {c.channels.map(ch => (
                <span key={ch} className="mono" style={{ fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", padding: "3px 8px", border: "1px solid color-mix(in oklab, var(--rule) 35%, transparent)", borderRadius: 999 }}>{ch}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* phased rollout strip */}
      <div style={{ marginTop: 80, paddingTop: 56, borderTop: "1px solid var(--rule)" }}>
        <h3 className="serif" style={{ fontSize: 56, letterSpacing: "-0.02em", marginBottom: 32 }}>Channel rollout, in three phases.</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            { phase: "Phase 01", title: "Easiest entry", body: "Migros, Carrefour, BIM, gas stations (Shell, BP, Opet), high-traffic vending.", date: "Q3 2026" },
            { phase: "Phase 02", title: "Scale", body: "Trendyol, Amazon TR, subscription weekly packs, office bulk.", date: "Q1 2027" },
            { phase: "Phase 03", title: "B2B & institutional", body: "Airlines, military contracts, AFAD/Kızılay disaster preparedness.", date: "Q3 2027" }
          ].map((p, i) => (
            <div key={p.phase} style={{ position: "relative" }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: "0.16em", color: "var(--accent)" }}>{p.phase}</div>
              <h4 className="serif" style={{ fontSize: 40, letterSpacing: "-0.01em", marginTop: 8 }}>{p.title}</h4>
              <p style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-soft)", marginTop: 12 }}>{p.body}</p>
              <div className="mono" style={{ fontSize: 11, marginTop: 16, color: "var(--ink-soft)" }}>{p.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCaseGlyph({ n, color }) {
  const size = 36;
  const glyphs = {
    "01": <g><rect x="6" y="14" width="24" height="14" fill="none" stroke={color} strokeWidth="1.4"/><circle cx="12" cy="30" r="3" fill={color}/><circle cx="24" cy="30" r="3" fill={color}/><line x1="14" y1="6" x2="22" y2="14" stroke={color} strokeWidth="1.4"/></g>,
    "02": <g><rect x="6" y="10" width="24" height="18" fill="none" stroke={color} strokeWidth="1.4"/><line x1="6" y1="16" x2="30" y2="16" stroke={color} strokeWidth="1"/><line x1="14" y1="28" x2="14" y2="32" stroke={color} strokeWidth="1.4"/><line x1="22" y1="28" x2="22" y2="32" stroke={color} strokeWidth="1.4"/></g>,
    "03": <g><circle cx="18" cy="18" r="10" fill="none" stroke={color} strokeWidth="1.4"/><path d="M14 14 L22 18 L14 22 Z" fill={color}/></g>,
    "04": <g><path d="M6 30 L18 8 L30 30 Z" fill="none" stroke={color} strokeWidth="1.4"/><circle cx="18" cy="22" r="2" fill={color}/></g>,
    "05": <g><polygon points="18,6 22,14 30,14 24,20 26,30 18,24 10,30 12,20 6,14 14,14" fill="none" stroke={color} strokeWidth="1.4"/></g>,
    "06": <g><rect x="6" y="8" width="24" height="20" fill="none" stroke={color} strokeWidth="1.4"/><line x1="6" y1="14" x2="30" y2="14" stroke={color} strokeWidth="1"/><circle cx="9" cy="11" r="1" fill={color}/><circle cx="13" cy="11" r="1" fill={color}/></g>
  };
  return <svg viewBox="0 0 36 36" width={size} height={size}>{glyphs[n]}</svg>;
}
