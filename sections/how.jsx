// 02 — How it works (animated pull-string + cutaway)
function HowItWorks({ brandName }) {
  const [pulled, setPulled] = React.useState(false);
  const [phase, setPhase] = React.useState(0); // 0 idle, 1 reacting, 2 hot, 3 done

  React.useEffect(() => {
    if (!pulled) { setPhase(0); return; }
    setPhase(1);
    const t1 = setTimeout(() => setPhase(2), 1800);
    const t2 = setTimeout(() => setPhase(3), 4500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pulled]);

  const steps = [
    { n: "01", title: "Pull the cord.", body: "A single tug on the kraft tab releases water from a sealed reservoir into the heater chamber below the meal tray." },
    { n: "02", title: "Water meets quicklime.", body: "Calcium oxide (CaO) reacts with water, producing calcium hydroxide and a controlled exothermic release of heat." },
    { n: "03", title: "Steam heats the meal.", body: "Heat rises through a sealed metal barrier. The food never touches the chemistry. Outer surface stays safe to handle." },
    { n: "04", title: "Open & eat.", body: "Roughly five minutes after the pull, the meal is at serving temperature. Stays hot for up to thirty." }
  ];

  return (
    <section className="page" id="how" data-screen-label="02 How it works">
      <div className="page-header">
        <div className="num">§ 01 — Mechanism</div>
        <h2 className="serif">How it<br/><em style={{color:"var(--accent)"}}>heats itself.</em></h2>
        <div className="meta">PROCESS DIAGRAM<br/>EXOTHERMIC · CaO + H₂O<br/>5 MIN · 80–100 °C</div>
      </div>

      <div className="grid-12" style={{ alignItems: "stretch", gap: 32 }}>
        {/* INTERACTIVE BOX */}
        <div style={{ gridColumn: "1 / span 7", background: "var(--bg-card)", border: "1px solid var(--rule)", padding: 36, position: "relative", minHeight: 560 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div className="small-caps">Live demo · pull the string</div>
            <button onClick={() => setPulled(p => !p)} style={{
              fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase",
              padding: "8px 14px", border: "1px solid var(--rule)", background: "transparent", color: "var(--ink)", cursor: "pointer", borderRadius: 999
            }}>{pulled ? "Reset" : "Activate"}</button>
          </div>

          <BentoDemo phase={phase} pulled={pulled} setPulled={setPulled} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 28 }}>
            {["Idle","Reacting","Steaming","Ready"].map((label, i) => (
              <div key={label} style={{
                padding: "10px 12px",
                border: "1px solid var(--rule)",
                background: phase === i ? "var(--accent)" : "transparent",
                color: phase === i ? "#fff" : "var(--ink)",
                fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase",
                transition: "all 0.3s"
              }}>
                {String(i).padStart(2, "0")} · {label}
              </div>
            ))}
          </div>
        </div>

        {/* STEPS */}
        <div style={{ gridColumn: "8 / span 5" }}>
          {steps.map((s, i) => (
            <div key={s.n} style={{
              padding: "20px 0",
              borderTop: "1px solid var(--rule)",
              borderBottom: i === steps.length - 1 ? "1px solid var(--rule)" : "none",
              display: "grid", gridTemplateColumns: "48px 1fr", gap: 16
            }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--accent)" }}>{s.n}</div>
              <div>
                <div className="serif" style={{ fontSize: 28, letterSpacing: "-0.01em" }}>{s.title}</div>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-soft)", marginTop: 6, textWrap: "pretty" }}>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CUTAWAY DIAGRAM */}
      <div style={{ marginTop: 80, paddingTop: 56, borderTop: "1px solid var(--rule)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 32 }}>
          <h3 className="serif" style={{ fontSize: 56, letterSpacing: "-0.02em" }}>Anatomy of the box.</h3>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-soft)" }}>Cross-section · 1:1 · all dims mm</div>
        </div>
        <Cutaway />
      </div>
    </section>
  );
}

function BentoDemo({ phase, pulled, setPulled }) {
  const stringDown = pulled ? 80 : 0;
  return (
    <div style={{ position: "relative", width: "100%", height: 380, display: "flex", justifyContent: "center", alignItems: "center" }}>
      <svg viewBox="0 0 600 380" width="100%" height="380">
        <defs>
          <linearGradient id="boxg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#d6c9a8"/>
            <stop offset="1" stopColor="#b39a6e"/>
          </linearGradient>
          <linearGradient id="lidg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#e8dcbe"/>
            <stop offset="1" stopColor="#c8b384"/>
          </linearGradient>
          <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ff5a26" stopOpacity="0.85"/>
            <stop offset="1" stopColor="#ff5a26" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* steam */}
        {phase >= 2 && [0,1,2,3,4].map(i => (
          <circle key={i} cx={220 + i*40} cy={120} r="22" fill="#fff" opacity="0.6">
            <animate attributeName="cy" values="160;60;160" dur={`${2.5 + i*0.3}s`} repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;0.6;0" dur={`${2.5 + i*0.3}s`} repeatCount="indefinite"/>
            <animate attributeName="r" values="14;30;14" dur={`${2.5 + i*0.3}s`} repeatCount="indefinite"/>
          </circle>
        ))}

        {/* glow under box when reacting */}
        {phase >= 1 && (
          <ellipse cx="300" cy="290" rx="220" ry="40" fill="url(#glow)">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="1.6s" repeatCount="indefinite"/>
          </ellipse>
        )}

        {/* bento body */}
        <g>
          {/* lid (hidden when phase 3) */}
          {phase < 3 && (
            <rect x="120" y="170" width="360" height="40" rx="3" fill="url(#lidg)" stroke="#7a6a48" strokeWidth="1.5"/>
          )}
          {/* tray */}
          <rect x="120" y="200" width="360" height="80" rx="3" fill="url(#boxg)" stroke="#7a6a48" strokeWidth="1.5"/>
          {/* heater base */}
          <rect x="130" y="280" width="340" height="30" rx="2" fill={phase >= 1 ? "#c8331a" : "#8a7a58"} stroke="#5a4a30" strokeWidth="1.5" style={{transition:"fill 0.6s"}}/>

          {/* food shapes — visible after open */}
          {phase >= 3 && (
            <g>
              <rect x="140" y="210" width="160" height="60" rx="3" fill="#e8c878" />
              <circle cx="220" cy="240" r="14" fill="#a83820"/>
              <circle cx="260" cy="232" r="10" fill="#5a8a3a"/>
              <rect x="310" y="210" width="160" height="60" rx="3" fill="#d8a058"/>
              <rect x="320" y="220" width="50" height="40" rx="2" fill="#7a4a20"/>
            </g>
          )}

          {/* pull string */}
          <g transform={`translate(0, ${stringDown})`} style={{transition:"transform 0.6s cubic-bezier(.2,.8,.2,1)"}}>
            <line x1="500" y1="180" x2="540" y2={pulled ? 320 : 240} stroke="#7a2113" strokeWidth="3" strokeLinecap="round"/>
            <rect x="520" y={pulled ? 318 : 238} width="40" height="22" rx="3" fill="#b8331f" stroke="#7a2113" strokeWidth="1.5" onClick={() => setPulled(!pulled)} style={{cursor:"pointer"}}/>
            <text x="540" y={pulled ? 332 : 252} textAnchor="middle" fill="#fff" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="0.1em">PULL</text>
          </g>
        </g>

        {/* label */}
        <text x="120" y="350" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="0.14em" fill="#5a544a">
          {phase === 0 ? "ANDA-001 · STANDARD · 320 G · IDLE" :
           phase === 1 ? "REACTION ACTIVE · CaO + H₂O → Ca(OH)₂ + heat" :
           phase === 2 ? "TEMP RISING · ≈80°C · STEAM CYCLE" :
                        "READY TO SERVE · OPEN LID · BON APPÉTIT"}
        </text>
      </svg>
    </div>
  );
}

function Cutaway() {
  const callouts = [
    "01 · Kraft outer · FSC chipboard 350 gsm",
    "02 · Lid · peel seal + vapour vent",
    "03 · Heat-conducting metal barrier (food never contacts chemistry)",
    "04 · Heater chamber · isolated · pellet bed",
    "05 · Water reservoir · activated by pull-cord"
  ];
  return (
    <div style={{ background: "var(--paper)", border: "1px solid var(--rule)", padding: 48, position: "relative" }}>
      <svg viewBox="0 0 1200 380" width="100%" height="380">
        {/* outer kraft */}
        <rect x="200" y="80" width="800" height="240" fill="none" stroke="var(--ink)" strokeWidth="1.5"/>
        {/* lid line */}
        <line x1="200" y1="120" x2="1000" y2="120" stroke="var(--ink)" strokeWidth="1.5"/>
        {/* food tray */}
        <rect x="220" y="135" width="760" height="80" fill="none" stroke="var(--ink)" strokeWidth="1.2"/>
        <line x1="600" y1="135" x2="600" y2="215" stroke="var(--ink)" strokeWidth="1"/>
        <text x="380" y="180" fontFamily="JetBrains Mono" fontSize="11" textAnchor="middle" fill="var(--ink)">FOOD COMPARTMENT A</text>
        <text x="800" y="180" fontFamily="JetBrains Mono" fontSize="11" textAnchor="middle" fill="var(--ink)">FOOD COMPARTMENT B</text>
        {/* metal barrier */}
        <rect x="220" y="218" width="760" height="6" fill="var(--ink)"/>
        {/* heater */}
        <rect x="220" y="228" width="760" height="60" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3"/>
        <text x="600" y="263" fontFamily="JetBrains Mono" fontSize="11" textAnchor="middle" fill="var(--accent)">EXOTHERMIC CHAMBER · CaO PELLETS</text>
        {/* water reservoir */}
        <rect x="950" y="290" width="50" height="20" fill="none" stroke="var(--ink)" strokeWidth="1"/>

        {/* callouts */}
        {[
          { x: 220, y: 80 },
          { x: 220, y: 120 },
          { x: 220, y: 218 },
          { x: 220, y: 288 },
          { x: 950, y: 310 }
        ].map((p, i) => (
          <g key={i}>
            <line x1={p.x} y1={p.y} x2={p.x - 30} y2={p.y} stroke="var(--ink)" strokeWidth="0.8"/>
            <line x1={p.x - 30} y1={p.y} x2={p.x - 30} y2={40 + i * 8} stroke="var(--ink)" strokeWidth="0.8"/>
            <line x1={p.x - 30} y1={40 + i * 8} x2={40} y2={40 + i * 8} stroke="var(--ink)" strokeWidth="0.8"/>
            <text x={36} y={43 + i * 8} fontFamily="JetBrains Mono" fontSize="9" textAnchor="end" fill="var(--ink)">{callouts[i]}</text>
          </g>
        ))}

        {/* corner ticks */}
        {[[200,80],[1000,80],[200,320],[1000,320]].map(([x,y],i) => (
          <g key={i} stroke="var(--accent)" strokeWidth="1.5">
            <line x1={x-6} y1={y} x2={x+6} y2={y}/>
            <line x1={x} y1={y-6} x2={x} y2={y+6}/>
          </g>
        ))}
      </svg>
    </div>
  );
}
