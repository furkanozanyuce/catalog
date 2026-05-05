// 00 — Cover
function Cover({ brandName, tagline, showTagline }) {
  return (
    <section className="page" id="cover" data-screen-label="00 Cover" style={{ paddingTop: 64, paddingBottom: 64, minHeight: 920 }}>
      <div className="grid-12" style={{ marginBottom: 56 }}>
        <div className="mono" style={{ gridColumn: "1 / span 4", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
          Cat. № 001 / 2026
        </div>
        <div className="mono" style={{ gridColumn: "5 / span 4", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-soft)", textAlign: "center" }}>
          Self-heating meal system · 加熱式弁当
        </div>
        <div className="mono" style={{ gridColumn: "9 / span 4", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-soft)", textAlign: "right" }}>
          Made in Türkiye · Edition I
        </div>
      </div>

      <div style={{ position: "relative", padding: "60px 0 0", borderTop: "1px solid var(--rule)" }}>
        <div className="mono" style={{ position: "absolute", top: 16, left: 0, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase" }}>
          Volume 01 — Catalog
        </div>
        <div className="mono" style={{ position: "absolute", top: 16, right: 0, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase" }}>
          Pull. Wait 5 min. Eat.
        </div>

        <h1 className="serif" style={{ fontSize: 360, lineHeight: 0.88, letterSpacing: "-0.04em", textAlign: "center", marginTop: 40, color: "var(--ink)" }}>
          {brandName}
        </h1>

        {showTagline && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase" }}>
              The hot meal,<br/>reinvented.
            </div>
            <div className="serif" style={{ fontSize: 56, fontStyle: "italic", color: "var(--accent)", letterSpacing: "-0.02em" }}>
              {tagline}
            </div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", textAlign: "right" }}>
              No microwave.<br/>No flame. No outlet.
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: 96, display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 24, alignItems: "stretch" }}>
        <div style={{ padding: "24px 0", borderTop: "1px solid var(--rule)" }}>
          <div className="small-caps" style={{ color: "var(--ink-soft)" }}>What is it</div>
          <p className="serif" style={{ fontSize: 28, lineHeight: 1.2, marginTop: 12, letterSpacing: "-0.01em" }}>
            A complete ready-meal in a box that heats itself when you pull a string. Hot food, anywhere — no electricity, no microwave, no flame.
          </p>
        </div>
        <CoverStat label="Heat-up" value="≈ 5" unit="min" />
        <CoverStat label="Stays hot" value="30" unit="min" />
        <CoverStat label="Reach temp" value="80–100" unit="°C" />
      </div>
    </section>
  );
}

function CoverStat({ label, value, unit }) {
  return (
    <div style={{ padding: "24px 0", borderTop: "1px solid var(--rule)" }}>
      <div className="small-caps" style={{ color: "var(--ink-soft)" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 12 }}>
        <div className="serif" style={{ fontSize: 96, lineHeight: 0.9, letterSpacing: "-0.03em" }}>{value}</div>
        <div className="mono" style={{ fontSize: 14, color: "var(--ink-soft)" }}>{unit}</div>
      </div>
    </div>
  );
}
