// 04 — Packaging Formats
const FORMATS = [
  { code: "S-01", name: "Soup Cup", portions: "1", weight: "300 g", price: "$1.35", dim: "Ø 100 × 110 mm", desc: "Single-portion soup with integrated heater. Pull-cord lid. Perfect for vending and gas stations.", color: "#d96b3a" },
  { code: "M-02", name: "Standard Bowl", portions: "1", weight: "380 g", price: "$1.90", dim: "180 × 140 × 70 mm", desc: "Workhorse format. Rice + protein + vegetable in one tray. The retail hero.", color: "#b8331f" },
  { code: "P-02", name: "Premium Bowl", portions: "2", weight: "440 g", price: "$3.00", dim: "200 × 160 × 80 mm", desc: "Two-compartment premium tray. Internal insulation. Hospitality, airline, gift.", color: "#7e2113" },
  { code: "T-03", name: "Tabldot Tray", portions: "3", weight: "560 g", price: "$2.30", dim: "240 × 180 × 70 mm", desc: "Three-compartment institutional tray. Soup + main + dessert. Cafeterias, dorms, military.", color: "#5a3018" },
  { code: "T-04", name: "Tablet Pack", portions: "4", weight: "780 g", price: "$3.40", dim: "280 × 220 × 80 mm", desc: "Family-share or four-portion crew pack. Single heater under shared tray.", color: "#2a251f" }
];

function Formats() {
  return (
    <section className="page" id="formats" data-screen-label="04 Formats">
      <div className="page-header">
        <div className="num">§ 03 — Packaging</div>
        <h2 className="serif">Five formats,<br/><em style={{color:"var(--accent)"}}>one mechanism.</em></h2>
        <div className="meta">FSC KRAFT / CHIPBOARD<br/>FDA FOOD CONTACT<br/>EXT. + INT. INSULATION</div>
      </div>

      {/* 5 cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
        {FORMATS.map(f => (
          <div key={f.code} style={{ border: "1px solid var(--rule)", padding: 20, background: "var(--bg-card)", display: "flex", flexDirection: "column", minHeight: 480 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", color: "var(--ink-soft)" }}>{f.code}</span>
              <span className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", color: f.color, padding: "2px 6px", border: `1px solid ${f.color}`, borderRadius: 999 }}>{f.portions} PORT.</span>
            </div>
            <div style={{ marginTop: 16, height: 160 }}>
              <FormatGlyph code={f.code} color={f.color} />
            </div>
            <h4 className="serif" style={{ fontSize: 30, letterSpacing: "-0.01em", marginTop: 16 }}>{f.name}</h4>
            <p style={{ fontSize: 12, lineHeight: 1.5, color: "var(--ink-soft)", marginTop: 8, flex: 1 }}>{f.desc}</p>
            <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid color-mix(in oklab, var(--rule) 30%, transparent)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              <Spec label="Weight" value={f.weight} />
              <Spec label="Cost" value={f.price} />
              <Spec label="Dimensions" value={f.dim} full />
            </div>
          </div>
        ))}
      </div>

      {/* materials matrix */}
      <div style={{ marginTop: 80, paddingTop: 56, borderTop: "1px solid var(--rule)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 32 }}>
          <h3 className="serif" style={{ fontSize: 56, letterSpacing: "-0.02em" }}>Material options.</h3>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-soft)" }}>Indicative cost · USD per unit</div>
        </div>
        <CostMatrix />
      </div>
    </section>
  );
}

function Spec({ label, value, full }) {
  return (
    <div style={{ gridColumn: full ? "1 / -1" : "auto" }}>
      <div className="mono" style={{ fontSize: 9, letterSpacing: "0.14em", color: "var(--ink-soft)", textTransform: "uppercase" }}>{label}</div>
      <div className="mono" style={{ fontSize: 12, marginTop: 2 }}>{value}</div>
    </div>
  );
}

function FormatGlyph({ code, color }) {
  // Simple isometric-ish line drawings
  const drawings = {
    "S-01": <g>
      <ellipse cx="100" cy="120" rx="48" ry="14" fill="none" stroke={color} strokeWidth="1.4"/>
      <line x1="52" y1="120" x2="60" y2="60" stroke={color} strokeWidth="1.4"/>
      <line x1="148" y1="120" x2="140" y2="60" stroke={color} strokeWidth="1.4"/>
      <ellipse cx="100" cy="60" rx="40" ry="12" fill="none" stroke={color} strokeWidth="1.4"/>
      <line x1="100" y1="48" x2="100" y2="20" stroke={color} strokeWidth="1.4"/>
      <circle cx="100" cy="20" r="5" fill={color}/>
    </g>,
    "M-02": <g>
      <rect x="40" y="50" width="120" height="80" fill="none" stroke={color} strokeWidth="1.4"/>
      <line x1="40" y1="80" x2="160" y2="80" stroke={color} strokeWidth="1"/>
      <rect x="50" y="60" width="50" height="14" fill="none" stroke={color} strokeWidth="0.8"/>
      <rect x="105" y="60" width="50" height="14" fill="none" stroke={color} strokeWidth="0.8"/>
      <line x1="160" y1="60" x2="180" y2="40" stroke={color} strokeWidth="1.4"/>
      <circle cx="180" cy="40" r="5" fill={color}/>
    </g>,
    "P-02": <g>
      <rect x="30" y="40" width="140" height="90" fill="none" stroke={color} strokeWidth="1.4"/>
      <line x1="100" y1="40" x2="100" y2="130" stroke={color} strokeWidth="1.4"/>
      <line x1="30" y1="80" x2="170" y2="80" stroke={color} strokeWidth="1"/>
      <line x1="30" y1="40" x2="50" y2="20" stroke={color} strokeWidth="1.4"/>
      <line x1="170" y1="40" x2="190" y2="20" stroke={color} strokeWidth="1.4"/>
      <line x1="50" y1="20" x2="190" y2="20" stroke={color} strokeWidth="1.4"/>
    </g>,
    "T-03": <g>
      <rect x="20" y="50" width="160" height="90" fill="none" stroke={color} strokeWidth="1.4"/>
      <line x1="73" y1="50" x2="73" y2="140" stroke={color} strokeWidth="1.4"/>
      <line x1="127" y1="50" x2="127" y2="140" stroke={color} strokeWidth="1.4"/>
      <line x1="20" y1="80" x2="180" y2="80" stroke={color} strokeWidth="1"/>
      <text x="46" y="115" fontFamily="JetBrains Mono" fontSize="9" textAnchor="middle" fill={color}>SOUP</text>
      <text x="100" y="115" fontFamily="JetBrains Mono" fontSize="9" textAnchor="middle" fill={color}>MAIN</text>
      <text x="153" y="115" fontFamily="JetBrains Mono" fontSize="9" textAnchor="middle" fill={color}>DESS.</text>
    </g>,
    "T-04": <g>
      <rect x="20" y="40" width="160" height="100" fill="none" stroke={color} strokeWidth="1.4"/>
      <line x1="100" y1="40" x2="100" y2="140" stroke={color} strokeWidth="1.4"/>
      <line x1="20" y1="90" x2="180" y2="90" stroke={color} strokeWidth="1.4"/>
      <line x1="20" y1="40" x2="40" y2="20" stroke={color} strokeWidth="1.4"/>
      <line x1="180" y1="40" x2="200" y2="20" stroke={color} strokeWidth="1.4"/>
    </g>
  };
  return (
    <svg viewBox="0 0 200 160" width="100%" height="100%">
      {drawings[code] || drawings["M-02"]}
    </svg>
  );
}

function CostMatrix() {
  const rows = [
    { name: "Soup (1 portion)", plastic: "1.35", paperExt: "1.90", paperInt: "1.60" },
    { name: "Standard (2 portion)", plastic: "2.05", paperExt: "3.00", paperInt: "2.30" },
    { name: "Premium (2 portion)", plastic: "3.15", paperExt: "5.50", paperInt: "3.40" },
    { name: "Tabldot (3 portion)", plastic: "2.15", paperExt: "3.50", paperInt: "2.40" },
    { name: "Tablet (4 portion)", plastic: "2.15", paperExt: "3.25", paperInt: "2.40" }
  ];
  return (
    <div style={{ background: "var(--bg-card)", border: "1px solid var(--rule)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", padding: "14px 24px", borderBottom: "1px solid var(--rule)" }}>
        <div className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase" }}>Format</div>
        <div className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", textAlign: "right" }}>Plastic</div>
        <div className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", textAlign: "right" }}>Paper · ext. ins.</div>
        <div className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", textAlign: "right" }}>Paper · int. ins.</div>
      </div>
      {rows.map((r, i) => (
        <div key={r.name} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", padding: "18px 24px", borderBottom: i < rows.length-1 ? "1px solid color-mix(in oklab, var(--rule) 25%, transparent)" : "none", alignItems: "baseline" }}>
          <div className="serif" style={{ fontSize: 22 }}>{r.name}</div>
          <div className="mono" style={{ fontSize: 14, textAlign: "right" }}>${r.plastic}</div>
          <div className="mono" style={{ fontSize: 14, textAlign: "right" }}>${r.paperExt}</div>
          <div className="mono" style={{ fontSize: 14, textAlign: "right", color: "var(--accent)" }}>${r.paperInt}</div>
        </div>
      ))}
      <div style={{ padding: "14px 24px", display: "flex", justifyContent: "space-between" }}>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", letterSpacing: "0.12em" }}>Heater kit · $0.70 / unit · Heater bag (MRE) · $0.90 / unit</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--accent)", letterSpacing: "0.12em" }}>Recommended →</div>
      </div>
    </div>
  );
}
