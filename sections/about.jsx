// 08 — About
function About({ brandName }) {
  return (
    <section className="page" id="about" data-screen-label="08 About">
      <div className="page-header">
        <div className="num">§ 07 — About</div>
        <h2 className="serif">From three<br/><em style={{color:"var(--accent)"}}>kitchens of Türkiye.</em></h2>
        <div className="meta">EST. 2026<br/>HQ: İSTANBUL<br/>PROD: KOCAELİ · İZMİR · GAZİANTEP</div>
      </div>

      <div className="grid-12" style={{ alignItems: "start", gap: 32 }}>
        <div style={{ gridColumn: "1 / span 6" }}>
          <p className="serif" style={{ fontSize: 36, lineHeight: 1.18, letterSpacing: "-0.01em", textWrap: "pretty" }}>
            {brandName} is built on the production muscle of Türkiye's three largest canned and ready-meal manufacturers — <em style={{color:"var(--accent)"}}>TAT, YURT, ZEL</em> — combined with a new heater-assembly facility designed for export-grade chemistry control.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--ink-soft)", marginTop: 24, maxWidth: "52ch", textWrap: "pretty" }}>
            We don't experiment with the food. The recipes are mature, the supply chain is decades old, and the production lines already serve millions of meals a year. What's new is the heater — a controlled exothermic system, isolated from the food, activated by a single pull.
          </p>
        </div>

        <div style={{ gridColumn: "8 / span 5" }}>
          <div className="ph" style={{ aspectRatio: "4/5" }}>
            <div className="corner">FACILITY · KOCAELİ</div>
            <span>drop-in: factory shot · heater assembly line</span>
          </div>
        </div>
      </div>

      {/* partner strip */}
      <div style={{ marginTop: 80, paddingTop: 56, borderTop: "1px solid var(--rule)" }}>
        <div className="small-caps" style={{ color: "var(--ink-soft)", marginBottom: 24 }}>Production partners</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            { name: "TAT", role: "Canned & shelf-stable mains", year: "Est. 1967", capacity: "120M units / yr" },
            { name: "YURT", role: "Dairy, breakfast, soups", year: "Est. 1974", capacity: "80M units / yr" },
            { name: "ZEL", role: "Premium tabldot, bulgur", year: "Est. 1989", capacity: "60M units / yr" }
          ].map(p => (
            <div key={p.name} style={{ border: "1px solid var(--rule)", padding: 28, background: "var(--bg-card)" }}>
              <div className="serif" style={{ fontSize: 64, letterSpacing: "-0.03em" }}>{p.name}</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", letterSpacing: "0.12em", marginTop: 4 }}>{p.year}</div>
              <p style={{ fontSize: 14, lineHeight: 1.5, marginTop: 12 }}>{p.role}</p>
              <div className="mono" style={{ fontSize: 11, color: "var(--accent)", marginTop: 16, letterSpacing: "0.12em" }}>{p.capacity}</div>
            </div>
          ))}
        </div>
      </div>

      {/* stats / 5yr */}
      <div style={{ marginTop: 64, paddingTop: 40, borderTop: "1px solid var(--rule)", display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, alignItems: "end" }}>
        {[
          { y: "Y1", s: "$300k", p: "$60k" },
          { y: "Y2", s: "$750k", p: "$150k" },
          { y: "Y3", s: "$1.5M", p: "$300k" },
          { y: "Y4", s: "$2.5M", p: "$500k" },
          { y: "Y5", s: "$5M", p: "$1M" }
        ].map((b, i) => (
          <div key={b.y} style={{ borderTop: "1px solid var(--rule)", paddingTop: 16 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", color: "var(--ink-soft)" }}>{b.y} · SALES</div>
            <div className="serif" style={{ fontSize: 56, letterSpacing: "-0.03em", marginTop: 6, color: i === 4 ? "var(--accent)" : "var(--ink)" }}>{b.s}</div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 4 }}>profit · {b.p}</div>
            <div style={{ height: 6, background: i === 4 ? "var(--accent)" : "color-mix(in oklab, var(--ink) 30%, transparent)", marginTop: 12, width: `${20 * (i+1)}%`, transition: "width 0.4s" }}/>
          </div>
        ))}
      </div>
    </section>
  );
}
