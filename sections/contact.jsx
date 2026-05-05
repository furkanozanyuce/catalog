// 09 — Contact / Order
function Contact({ brandName, tagline }) {
  return (
    <section className="page dark" id="contact" data-screen-label="09 Contact">
      <div className="page-header">
        <div className="num" style={{ color: "var(--accent-warm)" }}>§ 08 — Order</div>
        <h2 className="serif">Bring it<br/><em style={{color:"var(--accent-warm)"}}>to your market.</em></h2>
        <div className="meta">EXCLUSIVE TERRITORIES<br/>PRIVATE LABEL OPEN<br/>SAMPLES ON REQUEST</div>
      </div>

      <div className="grid-12" style={{ alignItems: "start", gap: 32 }}>
        <div style={{ gridColumn: "1 / span 5" }}>
          <h3 className="serif" style={{ fontSize: 64, letterSpacing: "-0.02em", lineHeight: 1 }}>Three ways<br/>to begin.</h3>
          <div style={{ marginTop: 36, display: "grid", gap: 20 }}>
            {[
              { n: "01", t: "Request samples", b: "A 12-unit assortment box across formats and menus, shipped within 14 days." },
              { n: "02", t: "Discuss exclusivity", b: "Distributor agreements by territory, with phased commitments and private-label options." },
              { n: "03", t: "Spec a custom menu", b: "Recipe development for institutional, military, airline or NGO programs." }
            ].map(i => (
              <div key={i.n} style={{ padding: "20px 0", borderTop: "1px solid color-mix(in oklab, var(--paper) 25%, transparent)", display: "grid", gridTemplateColumns: "44px 1fr", gap: 16 }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--accent-warm)" }}>{i.n}</div>
                <div>
                  <div className="serif" style={{ fontSize: 28 }}>{i.t}</div>
                  <p style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-soft)", marginTop: 6, textWrap: "pretty" }}>{i.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ gridColumn: "7 / span 6" }}>
          <h3 className="serif" style={{ fontSize: 64, letterSpacing: "-0.02em", lineHeight: 1 }}>Contact.</h3>
          <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {[
              { l: "Sales · MENA & Gulf", v: ["Ayşe Demir", "ayse@anda.foods", "+90 532 000 0001"] },
              { l: "Sales · EU & Balkans", v: ["Mehmet Karahan", "mehmet@anda.foods", "+90 532 000 0002"] },
              { l: "Institutional & MRE", v: ["Defne Yılmaz", "institutional@anda.foods", "+90 532 000 0003"] },
              { l: "Press & partnerships", v: ["press@anda.foods", "—", "—"] }
            ].map(c => (
              <div key={c.l} style={{ padding: 20, border: "1px solid color-mix(in oklab, var(--paper) 25%, transparent)" }}>
                <div className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", color: "var(--accent-warm)", textTransform: "uppercase" }}>{c.l}</div>
                <div style={{ marginTop: 12 }}>
                  {c.v.map((line, i) => (
                    <div key={i} className="serif" style={{ fontSize: 18, opacity: i === 0 ? 1 : 0.75, lineHeight: 1.4 }}>{line}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, padding: 24, background: "var(--accent)", color: "#fff" }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", opacity: 0.8, textTransform: "uppercase" }}>HQ</div>
            <div className="serif" style={{ fontSize: 32, marginTop: 8 }}>Maslak Mah. · Sarıyer · İstanbul</div>
            <div className="mono" style={{ fontSize: 11, marginTop: 8, opacity: 0.85 }}>hello@anda.foods · anda.foods</div>
          </div>
        </div>
      </div>

      {/* footer wordmark */}
      <div style={{ marginTop: 96, paddingTop: 40, borderTop: "1px solid color-mix(in oklab, var(--paper) 25%, transparent)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", opacity: 0.6, textTransform: "uppercase" }}>End of catalog · Cat.№ 001 / 2026</div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", opacity: 0.6, textTransform: "uppercase" }}>Printed in Türkiye · ©2026</div>
        </div>
        <div className="serif" style={{ fontSize: 320, lineHeight: 0.85, letterSpacing: "-0.04em", textAlign: "center", marginTop: 32, color: "var(--paper)" }}>
          {brandName}
        </div>
        <div className="serif" style={{ fontSize: 36, fontStyle: "italic", textAlign: "center", color: "var(--accent-warm)", marginTop: -16 }}>
          {tagline}
        </div>
      </div>
    </section>
  );
}
