// Main app — composes all sections, wires Tweaks panel
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "default",
  "brandName": "ANDA",
  "tagline": "Sıcak, anında.",
  "showTagline": true
}/*EDITMODE-END*/;

const THEMES = [
  { id: "default", label: "Ember & cream" },
  { id: "charcoal", label: "Charcoal & flame" },
  { id: "anatolian", label: "Anatolian earth" }
];

const NAME_OPTIONS = [
  { name: "ANDA", tagline: "Sıcak, anında." },
  { name: "OCAK", tagline: "Bring the hearth." },
  { name: "DEMLI", tagline: "Hot meals, anywhere." },
  { name: "KANTO", tagline: "Pull. Heat. Eat." },
  { name: "SOFRA GO", tagline: "The table, in a box." }
];

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", tweaks.theme === "default" ? "" : tweaks.theme);
  }, [tweaks.theme]);

  const ctx = { brandName: tweaks.brandName, tagline: tweaks.tagline, showTagline: tweaks.showTagline };

  return (
    <>
      <Cover {...ctx} />
      <Intro {...ctx} />
      <HowItWorks {...ctx} />
      <Menu {...ctx} />
      <Formats {...ctx} />
      <UseCases {...ctx} />
      <Tech {...ctx} />
      <Logistics {...ctx} />
      <About {...ctx} />
      <Contact {...ctx} />

      <TweaksPanel title="Tweaks" defaultPosition={{ right: 24, bottom: 24 }}>
        <TweakSection title="Theme">
          <TweakRadio
            value={tweaks.theme}
            onChange={(v) => setTweak("theme", v)}
            options={THEMES.map(t => ({ value: t.id, label: t.label }))}
          />
        </TweakSection>
        <TweakSection title="Brand name">
          <div style={{ display: "grid", gap: 6 }}>
            {NAME_OPTIONS.map(o => (
              <button key={o.name}
                onClick={() => setTweak({ brandName: o.name, tagline: o.tagline })}
                style={{
                  textAlign: "left",
                  padding: "8px 10px",
                  border: tweaks.brandName === o.name ? "1px solid #b8331f" : "1px solid rgba(0,0,0,0.15)",
                  background: tweaks.brandName === o.name ? "rgba(184,51,31,0.08)" : "transparent",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontFamily: "inherit"
                }}>
                <div style={{ fontFamily: "Instrument Serif, serif", fontSize: 18 }}>{o.name}</div>
                <div style={{ fontSize: 11, opacity: 0.6 }}>{o.tagline}</div>
              </button>
            ))}
          </div>
        </TweakSection>
        <TweakSection title="Cover">
          <TweakToggle label="Show tagline" value={tweaks.showTagline} onChange={(v) => setTweak("showTagline", v)} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);
