// 06 — Technical & Safety
function Tech() {
  return (
    <section className="page" id="tech" data-screen-label="06 Technical">
      <div className="page-header">
        <div className="num">§ 05 — Technical</div>
        <h2 className="serif">The science<br/><em style={{color:"var(--accent)"}}>of safe heat.</em></h2>
        <div className="meta">CaO + H₂O → Ca(OH)₂<br/>+ ENERGY · 65 kJ/mol<br/>FOOD-CONTACT ISOLATED</div>
      </div>

      {/* equation block */}
      <div style={{ background: "var(--ink)", color: "var(--paper)", padding: "56px 48px", marginBottom: 56 }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.16em", opacity: 0.6 }}>The reaction</div>
        <div className="serif" style={{ fontSize: 96, lineHeight: 1.05, marginTop: 16, letterSpacing: "-0.02em" }}>
          CaO + H₂O <span style={{color: "var(--accent-warm)"}}>→</span> Ca(OH)₂ + heat
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32, marginTop: 56, paddingTop: 32, borderTop: "1px solid color-mix(in oklab, var(--paper) 30%, transparent)" }}>
          {[
            { k: "Activation", v: "Add water" },
            { k: "Peak temp", v: "80–100 °C" },
            { k: "Time to peak", v: "15–25 min" },
            { k: "Hold time", v: "≈ 30 min" }
          ].map(s => (
            <div key={s.k}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", opacity: 0.6, textTransform: "uppercase" }}>{s.k}</div>
              <div className="serif" style={{ fontSize: 40, letterSpacing: "-0.01em", marginTop: 8 }}>{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* safety conditions */}
      <div className="grid-12" style={{ alignItems: "start", gap: 32 }}>
        <div style={{ gridColumn: "1 / span 6" }}>
          <h3 className="serif" style={{ fontSize: 48, letterSpacing: "-0.02em" }}>Safety by design.</h3>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink-soft)", marginTop: 16, maxWidth: "52ch", textWrap: "pretty" }}>
            The chemical never meets the food. The user never meets the chemical. A correctly engineered system makes calcium oxide as routine as a rechargeable battery.
          </p>

          <div style={{ marginTop: 32, borderTop: "1px solid var(--rule)" }}>
            {[
              { t: "Fully isolated chamber", b: "Heater compartment is sealed; no physical contact with food." },
              { t: "Metal heat barrier", b: "Heat transfers through a metal/plastic barrier to the meal tray." },
              { t: "Controlled water activation", b: "User adds water only via the cord. No access to chemical components." },
              { t: "No tampering required", b: "No puncturing or opening of the heater chamber by user." },
              { t: "Outer surface stays touchable", b: "Insulation keeps the kraft outer below burn threshold." }
            ].map((s, i) => (
              <div key={s.t} style={{ padding: "18px 0", borderBottom: "1px solid color-mix(in oklab, var(--rule) 25%, transparent)", display: "grid", gridTemplateColumns: "32px 1fr", gap: 12 }}>
                <div style={{ width: 18, height: 18, border: "1.5px solid var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", fontFamily: "JetBrains Mono", fontSize: 11 }}>✓</div>
                <div>
                  <div className="serif" style={{ fontSize: 22 }}>{s.t}</div>
                  <p style={{ fontSize: 13, lineHeight: 1.5, color: "var(--ink-soft)", marginTop: 4 }}>{s.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ gridColumn: "8 / span 5" }}>
          <h3 className="serif" style={{ fontSize: 48, letterSpacing: "-0.02em" }}>Compliance.</h3>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink-soft)", marginTop: 16, maxWidth: "44ch", textWrap: "pretty" }}>
            Calcium oxide is not on restricted hazardous chemical lists. Export is permitted with proper classification, labelling, and SDS.
          </p>

          <div style={{ marginTop: 32, display: "grid", gap: 12 }}>
            {[
              { c: "EU", t: "REACH", b: "Registered & compliant" },
              { c: "US", t: "FDA", b: "Food-contact materials approved" },
              { c: "INT.", t: "MSDS / SDS", b: "Documentation issued per shipment" },
              { c: "TR", t: "Türk Gıda Kodeksi", b: "Aligned with national food code" },
              { c: "INT.", t: "Halal certified", b: "Per market — TS OIC/SMIIC 1" }
            ].map(s => (
              <div key={s.t} style={{ display: "grid", gridTemplateColumns: "60px 1fr auto", gap: 14, padding: "16px 0", borderBottom: "1px solid color-mix(in oklab, var(--rule) 25%, transparent)", alignItems: "baseline" }}>
                <span className="mono" style={{ fontSize: 9, letterSpacing: "0.16em", padding: "3px 6px", border: "1px solid var(--rule)", textAlign: "center" }}>{s.c}</span>
                <div>
                  <div className="serif" style={{ fontSize: 24 }}>{s.t}</div>
                  <p style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 2 }}>{s.b}</p>
                </div>
                <span className="mono" style={{ fontSize: 10, color: "var(--accent)" }}>✓</span>
              </div>
            ))}
          </div>

          {/* warning callout */}
          <div style={{ marginTop: 32, padding: 20, border: "1px solid var(--accent)", background: "color-mix(in oklab, var(--accent) 6%, transparent)" }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", color: "var(--accent)", textTransform: "uppercase" }}>Carrier note</div>
            <p style={{ fontSize: 13, lineHeight: 1.5, marginTop: 8 }}>Air freight may classify pre-activated heater units. Confirm IATA dangerous-goods status per route. Sea freight unrestricted with SDS.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
