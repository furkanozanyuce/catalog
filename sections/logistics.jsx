// 07 — Logistics
function Logistics() {
  const containers = [
    { code: "20' DC", units: "32,000", weight: "12 t", routes: "Türkiye → MENA, Gulf" },
    { code: "40' HC", units: "68,000", weight: "26 t", routes: "Türkiye → EU, Russia, C. Asia" },
    { code: "Reefer", units: "—", weight: "—", routes: "N/A — ambient stable" }
  ];

  const orderTiers = [
    { units: "1,000 – 9,999", lead: "21 days", label: "Pilot order" },
    { units: "10,000 – 49,999", lead: "30 days", label: "Standard" },
    { units: "50,000 – 199,999", lead: "45 days", label: "Wholesale" },
    { units: "200,000+", lead: "60 days", label: "Strategic / private label" }
  ];

  return (
    <section className="page alt" id="logistics" data-screen-label="07 Logistics">
      <div className="page-header">
        <div className="num">§ 06 — Logistics</div>
        <h2 className="serif">From İzmit<br/><em style={{color:"var(--accent)"}}>to your shelf.</em></h2>
        <div className="meta">PORT OF ORIGIN: KOCAELİ<br/>FOB / CIF / DAP<br/>FCL & LCL</div>
      </div>

      {/* container table */}
      <div style={{ background: "var(--bg)", border: "1px solid var(--rule)", marginBottom: 56 }}>
        <div style={{ display: "grid", gridTemplateColumns: "180px 1fr 1fr 2fr", padding: "14px 24px", borderBottom: "1px solid var(--rule)" }}>
          {["Container", "Units / cont.", "Net weight", "Primary routes"].map(h => (
            <div key={h} className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-soft)" }}>{h}</div>
          ))}
        </div>
        {containers.map((c, i) => (
          <div key={c.code} style={{ display: "grid", gridTemplateColumns: "180px 1fr 1fr 2fr", padding: "22px 24px", borderBottom: i < containers.length-1 ? "1px solid color-mix(in oklab, var(--rule) 25%, transparent)" : "none", alignItems: "baseline" }}>
            <div className="serif" style={{ fontSize: 28 }}>{c.code}</div>
            <div className="mono" style={{ fontSize: 14 }}>{c.units}</div>
            <div className="mono" style={{ fontSize: 14 }}>{c.weight}</div>
            <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>{c.routes}</div>
          </div>
        ))}
      </div>

      {/* map + tiers */}
      <div className="grid-12" style={{ alignItems: "start", gap: 32 }}>
        <div style={{ gridColumn: "1 / span 7" }}>
          <h3 className="serif" style={{ fontSize: 48, letterSpacing: "-0.02em" }}>Distribution map.</h3>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-soft)", marginTop: 12, maxWidth: "52ch" }}>
            Phase-one corridor: Türkiye as manufacturing hub, with priority lanes into MENA, Gulf, Balkans, Russia, Central Asia and Turkic Republics.
          </p>
          <RegionMap />
        </div>
        <div style={{ gridColumn: "9 / span 4" }}>
          <h3 className="serif" style={{ fontSize: 48, letterSpacing: "-0.02em" }}>Order tiers.</h3>
          <div style={{ marginTop: 24, borderTop: "1px solid var(--rule)" }}>
            {orderTiers.map(t => (
              <div key={t.units} style={{ padding: "20px 0", borderBottom: "1px solid color-mix(in oklab, var(--rule) 25%, transparent)" }}>
                <div className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", color: "var(--accent)", textTransform: "uppercase" }}>{t.label}</div>
                <div className="serif" style={{ fontSize: 26, marginTop: 4, letterSpacing: "-0.01em" }}>{t.units} <span style={{ fontSize: 14, color: "var(--ink-soft)" }}>units</span></div>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 4 }}>Lead time · {t.lead}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 24, padding: 16, background: "var(--ink)", color: "var(--paper)" }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", opacity: 0.6, textTransform: "uppercase" }}>Five-year target</div>
            <div className="serif" style={{ fontSize: 56, letterSpacing: "-0.02em", marginTop: 8 }}>USD 5 M</div>
            <div className="mono" style={{ fontSize: 11, opacity: 0.7 }}>annual revenue · multi-million unit capacity</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RegionMap() {
  const regions = [
    { name: "Türkiye", phase: "0 · HUB", x: 50, y: 52 },
    { name: "MENA", phase: "1", x: 56, y: 70 },
    { name: "Gulf", phase: "1", x: 70, y: 68 },
    { name: "Balkans", phase: "2", x: 38, y: 42 },
    { name: "Russia", phase: "2", x: 62, y: 22 },
    { name: "C. Asia", phase: "3", x: 80, y: 38 },
    { name: "Turkic Rep.", phase: "3", x: 86, y: 30 }
  ];
  return (
    <div style={{ marginTop: 24, background: "var(--bg)", border: "1px solid var(--rule)", aspectRatio: "16 / 9", position: "relative", overflow: "hidden" }}>
      {/* lat/lon grid */}
      <svg viewBox="0 0 100 56" width="100%" height="100%" style={{ display: "block" }}>
        {[...Array(11)].map((_, i) => <line key={`v${i}`} x1={i*10} y1="0" x2={i*10} y2="56" stroke="var(--rule)" strokeOpacity="0.1" strokeWidth="0.1"/>)}
        {[...Array(7)].map((_, i) => <line key={`h${i}`} x1="0" y1={i*8} x2="100" y2={i*8} stroke="var(--rule)" strokeOpacity="0.1" strokeWidth="0.1"/>)}
        {/* lines from hub */}
        {regions.slice(1).map(r => (
          <line key={r.name} x1="50" y1="29" x2={r.x} y2={r.y * 0.56} stroke="var(--accent)" strokeWidth="0.15" strokeDasharray="0.5 0.5"/>
        ))}
      </svg>
      {regions.map(r => (
        <div key={r.name} style={{ position: "absolute", left: `${r.x}%`, top: `${r.y}%`, transform: "translate(-50%, -50%)", textAlign: "center" }}>
          <div style={{ width: r.phase === "0 · HUB" ? 16 : 10, height: r.phase === "0 · HUB" ? 16 : 10, borderRadius: "50%", background: r.phase === "0 · HUB" ? "var(--accent)" : "var(--ink)", margin: "0 auto", border: "2px solid var(--bg)", boxShadow: r.phase === "0 · HUB" ? "0 0 0 4px color-mix(in oklab, var(--accent) 25%, transparent)" : "none" }}/>
          <div className="mono" style={{ fontSize: 9, letterSpacing: "0.1em", marginTop: 6, textTransform: "uppercase" }}>{r.name}</div>
          <div className="mono" style={{ fontSize: 8, color: "var(--ink-soft)", letterSpacing: "0.1em" }}>{r.phase}</div>
        </div>
      ))}
    </div>
  );
}
