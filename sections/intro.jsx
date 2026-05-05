// 01 — Intro / TOC
function Intro({ brandName }) {
  const toc = [
    { n: "01", title: "How it works", page: "p. 04" },
    { n: "02", title: "The menu", page: "p. 08" },
    { n: "03", title: "Packaging formats", page: "p. 14" },
    { n: "04", title: "Use cases", page: "p. 18" },
    { n: "05", title: "Technical & safety", page: "p. 22" },
    { n: "06", title: "Logistics", page: "p. 26" },
    { n: "07", title: "About the maker", page: "p. 30" },
    { n: "08", title: "Order & contact", page: "p. 34" }
  ];
  return (
    <section className="page alt" id="intro" data-screen-label="01 Intro">
      <div className="page-header">
        <div className="num">§ 00 — Foreword</div>
        <h2 className="serif">A meal box<br/><em style={{ color: "var(--accent)" }}>that lights its own stove.</em></h2>
        <div className="meta">REF. ANDA-FW-001<br/>EN / TR / AR<br/>16 pp. spread</div>
      </div>

      <div className="grid-12" style={{ alignItems: "start" }}>
        <div style={{ gridColumn: "1 / span 6" }}>
          <p className="serif" style={{ fontSize: 36, lineHeight: 1.18, letterSpacing: "-0.01em", textWrap: "pretty" }}>
            We are food people from Türkiye — a country where “sıcak yemek” is a daily ritual, not a luxury. {brandName} extends that ritual to anywhere a meal cannot reach a microwave: a train platform in Ankara, a relief tent after a quake, a desk during a 16-hour shift, an embassy reception, a long-haul flight.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink-soft)", marginTop: 72, maxWidth: "52ch" }}>
            Inside this catalog: how the heater works, the full menu of traditional Turkish ready-meals it can serve, packaging formats for retail and institutional buyers, technical specifications for regulators, and the logistics you need to bring it to your market.
          </p>
          <div style={{ marginTop: 36, display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="tag">REACH-compliant</span>
            <span className="tag">FDA food contact</span>
            <span className="tag">MSDS / SDS available</span>
            <span className="tag solid">Made in Türkiye</span>
          </div>
        </div>

        <div style={{ gridColumn: "8 / span 5" }}>
          <div className="small-caps" style={{ color: "var(--ink-soft)", marginBottom: 16 }}>Contents</div>
          <div style={{ borderTop: "1px solid var(--rule)" }}>
            {toc.map(t => (
              <div key={t.n} style={{ display: "grid", gridTemplateColumns: "60px 1fr auto", alignItems: "baseline", padding: "18px 0", borderBottom: "1px solid color-mix(in oklab, var(--rule) 25%, transparent)", gap: 16 }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em" }}>{t.n}</div>
                <div className="serif" style={{ fontSize: 28, letterSpacing: "-0.01em" }}>{t.title}</div>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{t.page}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
