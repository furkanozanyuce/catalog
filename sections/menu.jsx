// 03 — Menu
const MENU = [
  {
    catEn: "Soups", catTr: "Çorbalar", color: "#c44a26",
    items: [
      { name: "Mercimek", descEn: "Red lentil, lemon, mint butter", descTr: "Kırmızı mercimek, limon, naneli tereyağı", kcal: 240, w: "300 g" },
      { name: "Ezogelin", descEn: "Lentil, bulgur, tomato, dried mint", descTr: "Mercimek, bulgur, domates, kuru nane", kcal: 270, w: "300 g" },
      { name: "Tarhana", descEn: "Fermented yogurt grain, tomato", descTr: "Mayalı yoğurtlu tahıl, domates", kcal: 220, w: "300 g" },
      { name: "İşkembe", descEn: "Tripe, garlic vinegar, paprika oil", descTr: "İşkembe, sarımsaklı sirke, pul biber yağı", kcal: 310, w: "300 g" }
    ]
  },
  {
    catEn: "Rice bowls", catTr: "Pilav kâseleri", color: "#b8331f",
    items: [
      { name: "Tavuk Pilav", descEn: "Shredded chicken on butter rice, chickpeas", descTr: "Tereyağlı pilav üzerine didilmiş tavuk, nohut", kcal: 540, w: "380 g" },
      { name: "Kuru Fasulye + Pilav", descEn: "Stewed white beans, tomato, rice", descTr: "Domatesli kuru fasulye, pilav", kcal: 580, w: "400 g" },
      { name: "Nohut Pilav", descEn: "Chickpeas, lamb broth rice", descTr: "Nohut, kuzu suyuyla pilav", kcal: 510, w: "380 g" },
      { name: "Etli Bulgur", descEn: "Cracked wheat, beef, onion, paprika", descTr: "Bulgur, dana eti, soğan, pul biber", kcal: 560, w: "380 g" }
    ]
  },
  {
    catEn: "Hearty mains", catTr: "Etli yemekler", color: "#7e2113",
    items: [
      { name: "Kuzu Güveç", descEn: "Lamb stew, peppers, eggplant", descTr: "Kuzu güveç, biber, patlıcan", kcal: 620, w: "420 g" },
      { name: "Tas Kebabı", descEn: "Slow-cooked beef, tomato, onion", descTr: "Yavaş pişmiş dana, domates, soğan", kcal: 590, w: "400 g" },
      { name: "İmam Bayıldı", descEn: "Stuffed eggplant, olive oil, herbs", descTr: "Zeytinyağlı dolma patlıcan, otlar", kcal: 410, w: "400 g" },
      { name: "Karnıyarık", descEn: "Eggplant, minced beef, tomato", descTr: "Patlıcan, kıyma, domates", kcal: 540, w: "400 g" }
    ]
  },
  {
    catEn: "Breakfast", catTr: "Kahvaltı", color: "#d96b3a",
    items: [
      { name: "Sucuklu Yumurta", descEn: "Eggs scrambled with sucuk, tomato", descTr: "Sucuklu çırpılmış yumurta, domates", kcal: 480, w: "260 g" },
      { name: "Menemen", descEn: "Eggs, peppers, tomato, white cheese", descTr: "Yumurta, biber, domates, beyaz peynir", kcal: 420, w: "280 g" },
      { name: "Pastırmalı Yumurta", descEn: "Pastırma, eggs, butter", descTr: "Pastırma, yumurta, tereyağı", kcal: 510, w: "260 g" }
    ]
  },
  {
    catEn: "Noodle / quick", catTr: "Hızlı kâse", color: "#9a3a14",
    items: [
      { name: "Erişte Tavuk", descEn: "Hand-cut noodles, chicken broth", descTr: "El kesimi erişte, tavuk suyu", kcal: 460, w: "320 g" },
      { name: "Mantı", descEn: "Lamb dumplings, yogurt, paprika butter", descTr: "Kuzu mantısı, yoğurt, pul biber yağı", kcal: 580, w: "340 g" }
    ]
  },
  {
    catEn: "Premium tabldot", catTr: "Premium menü", color: "#5a3018",
    items: [
      { name: "Ali Nazik", descEn: "Smoked eggplant purée, lamb, yogurt", descTr: "Közlenmiş patlıcan püresi, kuzu, yoğurt", kcal: 640, w: "440 g" },
      { name: "Hünkar Beğendi", descEn: "Roast lamb on aubergine béchamel", descTr: "Patlıcan beşamel üzerine fırın kuzu", kcal: 680, w: "440 g" },
      { name: "İçli Köfte", descEn: "Bulgur shells, walnut beef filling", descTr: "Bulgur kabuklu, cevizli dana iç harçlı", kcal: 600, w: "400 g" }
    ]
  },
  {
    catEn: "MRE / institutional", catTr: "Askeri / kurumsal", color: "#2a251f",
    items: [
      { name: "Field Stew", descEn: "High-protein beef stew, fortified", descTr: "Yüksek proteinli dana yahnisi, takviyeli", kcal: 720, w: "420 g" },
      { name: "Disaster Hot Pack", descEn: "Lentil dal, rice, halal certified", descTr: "Mercimekli yemek, pilav, helal sertifikalı", kcal: 640, w: "400 g" },
      { name: "Ramazan Iftar", descEn: "Date, soup, main, dessert pack", descTr: "Hurma, çorba, ana yemek, tatlı paketi", kcal: 880, w: "560 g" }
    ]
  }
];

function Menu({ brandName }) {
  const [active, setActive] = React.useState(0);
  const cat = MENU[active];
  return (
    <section className="page alt" id="menu" data-screen-label="03 Menu">
      <div className="page-header">
        <div className="num">§ 02 — The menu</div>
        <h2 className="serif">A Turkish<br/><em style={{color:"var(--accent)"}}>sofra in a box.</em></h2>
        <div className="meta">7 CATEGORIES<br/>22 SKU · 2026 ED.<br/>HALAL · VEG · MRE</div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 36, borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)", padding: "16px 0" }}>
        {MENU.map((m, i) => (
          <button key={m.catEn} onClick={() => setActive(i)} style={{
            padding: "8px 14px",
            border: "1px solid var(--rule)",
            background: i === active ? "var(--ink)" : "transparent",
            color: i === active ? "var(--paper)" : "var(--ink)",
            fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase",
            cursor: "pointer", borderRadius: 999
          }}>
            {String(i+1).padStart(2,"0")} · {m.catEn}
          </button>
        ))}
      </div>

      <div className="grid-12" style={{ alignItems: "start", gap: 32 }}>
        <div style={{ gridColumn: "1 / span 5" }}>
          <div className="small-caps" style={{ color: "var(--ink-soft)" }}>{cat.catTr}</div>
          <h3 className="serif" style={{ fontSize: 96, lineHeight: 0.95, letterSpacing: "-0.03em", marginTop: 12, color: cat.color }}>{cat.catEn}</h3>
          <p style={{ marginTop: 20, fontSize: 16, lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "44ch" }}>
            Each meal is filled hot, sealed under steam, and matched to a heater dose calibrated to its mass. Five minutes from cord-pull to serve.
          </p>
          <div style={{ marginTop: 32 }}>
            <div className="ph" style={{ aspectRatio: "4 / 3", width: "100%" }}>
              <div className="corner">PRODUCT SHOT — {cat.catEn.toUpperCase()}</div>
              <span>drop-in: 4:3 hero · top-down · steam visible</span>
            </div>
          </div>
        </div>

        <div style={{ gridColumn: "7 / span 6" }}>
          <div style={{ borderTop: "1px solid var(--rule)" }}>
            {cat.items.map((it, i) => (
              <div key={it.name} style={{
                display: "grid",
                gridTemplateColumns: "44px 1fr 80px 80px",
                gap: 16,
                padding: "22px 0",
                borderBottom: "1px solid color-mix(in oklab, var(--rule) 25%, transparent)",
                alignItems: "baseline"
              }}>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{String(i+1).padStart(2,"0")}</div>
                <div>
                  <div className="serif" style={{ fontSize: 32, letterSpacing: "-0.01em" }}>{it.name}</div>
                  <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4 }}>{it.descEn}</div>
                </div>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textAlign: "right" }}>{it.kcal} kcal</div>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textAlign: "right" }}>{it.w}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28, display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="tag">Halal</span>
            <span className="tag">Vegetarian options</span>
            <span className="tag">No-pork SKUs</span>
            <span className="tag">Allergen labelled</span>
          </div>
        </div>
      </div>
    </section>
  );
}
