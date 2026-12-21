const{useState,useEffect,useRef,useMemo}=React,EMAIL="tebaiwaqar@gmail.com",JSPDF_URL="https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js",prefersReducedMotion=()=>window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,canAutoplay=()=>!prefersReducedMotion()&&!(navigator.connection&&navigator.connection.saveData),eur=e=>"\u20AC"+Math.round(e).toLocaleString("en-NZ"),num=e=>Math.round(e).toLocaleString("en-NZ");function Tick(){return React.createElement("svg",{className:"tick",viewBox:"0 0 16 16","aria-hidden":"true"},React.createElement("path",{d:"M3 8.5l3.2 3.2L13 4.8"}))}function Logo({size:e=28}){return React.createElement("svg",{width:e,height:e*26/30,viewBox:"0 0 30 26","aria-hidden":"true"},React.createElement("path",{d:"M0 0h14l4 4-4 4H0z",fill:"#00965A"}),React.createElement("path",{d:"M0 9h19l4 4-4 4H0z",fill:"#4CAF4A"}),React.createElement("path",{d:"M0 18h24l4 4-4 4H0z",fill:"#B8D333"}))}const BER_COLOURS={A:["var(--ber-a)","#fff"],B:["var(--ber-b)","var(--ink)"],C:["var(--ber-c)","var(--ink)"],D:["var(--ber-d)","var(--ink)"],E:["var(--ber-e)","var(--ink)"],F:["var(--ber-f)","#fff"],G:["var(--ber-g)","#fff"]};function berStyle(e){if(!e)return null;const t=BER_COLOURS[e[0]];return t?{"--c":t[0],"--t":t[1]}:null}const PX="https://videos.pexels.com/video-files/",PI="https://images.pexels.com/videos/",POSTER_L="?auto=compress&cs=tinysrgb&w=1440",POSTER_M="?auto=compress&cs=tinysrgb&w=750",REEL=[{label:"Lifting panels onto the roof",src:PX+"8853491/8853491-hd_1280_720_24fps.mp4",poster:PI+"8853491/adult-alternative-appoint-architecture-8853491.jpeg"+POSTER_L},{label:"Fixing panels to the rails",src:PX+"8853490/8853490-hd_1280_720_24fps.mp4",poster:PI+"8853490/adult-appoint-building-construction-8853490.jpeg"+POSTER_L},{label:"Securing the array",src:PX+"8853529/8853529-hd_1280_720_24fps.mp4",poster:PI+"8853529/adult-appoint-architecture-builder-8853529.jpeg"+POSTER_L},{label:"The finished roof",src:PX+"9790190/9790190-hd_1280_720_30fps.mp4",poster:PI+"9790190/4-k-aerial-shot-alternative-alternative-energy-9790190.jpeg"+POSTER_L}],CLIPS={solar:{src:PX+"8853485/8853485-sd_960_540_24fps.mp4",poster:PI+"8853485/action-adult-airplane-appoint-8853485.jpeg"+POSTER_M},heatPump:{src:PX+"35999366/15264817_960_540_60fps.mp4",poster:PI+"35999366/pexels-photo-35999366.jpeg"+POSTER_M},insulation:{src:PX+"31466248/13416696_960_540_25fps.mp4",poster:PI+"31466248/builder-construction-nailgun-31466248.jpeg"+POSTER_M},windows:{src:PX+"32078278/13674011_960_540_60fps.mp4",poster:PI+"32078278/air-sealing-window-airtight-window-close-closing-double-pane-window-closing-glass-window-32078278.jpeg"+POSTER_M},led:{src:PX+"5391403/5391403-sd_960_540_30fps.mp4",poster:PI+"5391403/pexels-photo-5391403.jpeg"+POSTER_M},smartControls:{src:PX+"39857556/17001946_960_540_24fps.mp4",poster:PI+"39857556/action-adjusting-appliance-closeup-39857556.jpeg"+POSTER_M},audit:{src:PX+"29296279/12633832_1280_720_24fps.mp4",poster:PI+"29296279/inspection-29296279.jpeg"+POSTER_L}};function useInView(e,t){const[o,a]=useState(!1);return useEffect(()=>{const l=e.current;if(!l||!("IntersectionObserver"in window)){a(!0);return}const h=new IntersectionObserver(([p])=>a(p.isIntersecting),{threshold:t});return h.observe(l),()=>h.disconnect()},[]),o}function startVideo(e){if(!e)return;e.muted=!0;const t=e.play();t&&t.catch&&t.catch(()=>{})}const PlayIcon=()=>React.createElement("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},React.createElement("path",{d:"M4 2v12l10-6z"})),PauseIcon=()=>React.createElement("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},React.createElement("path",{d:"M3 2h3.5v12H3zM9.5 2H13v12H9.5z"}));function LoopVideo({clip:e,label:t}){const o=useRef(null),a=useRef(null),l=useInView(o,.35),[h,p]=useState(canAutoplay),[b,n]=useState(!1);useEffect(()=>{l&&h?startVideo(a.current):a.current&&a.current.pause()},[l,h]);const r=()=>{b?(p(!1),a.current.pause()):(p(!0),startVideo(a.current))};return React.createElement("div",{className:"clip",ref:o},React.createElement("video",{ref:a,src:e.src,poster:e.poster,muted:!0,loop:!0,playsInline:!0,preload:"none","aria-hidden":"true",onPlay:()=>n(!0),onPause:()=>n(!1)}),React.createElement("button",{type:"button",className:"vid-toggle",onClick:r,"aria-label":`${b?"Pause":"Play"} ${t} video`},React.createElement(b?PauseIcon:PlayIcon,null)))}function InstallReel(){const e=useRef(null),t=useRef(null),o=useRef([]),a=useInView(e,.4),[l,h]=useState(0),[p,b]=useState(canAutoplay),[n,r]=useState(!1);useEffect(()=>{a&&p?startVideo(t.current):t.current&&t.current.pause()},[a,p,l]),useEffect(()=>{const f=()=>{const w=t.current,S=w&&w.duration?Math.min(1,w.currentTime/w.duration):0;o.current.forEach((d,v)=>{d&&d.style.setProperty("--p",v<l?1:v>l?0:S)})};if(f(),!n)return;let u;const k=()=>{f(),u=requestAnimationFrame(k)};return u=requestAnimationFrame(k),()=>cancelAnimationFrame(u)},[l,n]);const c=()=>{n?(b(!1),t.current.pause()):(b(!0),startVideo(t.current))};return React.createElement("div",{ref:e},React.createElement("div",{className:"reel"},React.createElement("video",{ref:t,src:REEL[l].src,poster:REEL[l].poster,muted:!0,playsInline:!0,preload:"metadata","aria-label":"Stock footage of a rooftop solar installation",onPlay:()=>r(!0),onPause:()=>r(!1),onEnded:()=>h(f=>(f+1)%REEL.length)}),React.createElement("button",{type:"button",className:"vid-toggle",onClick:c},React.createElement(n?PauseIcon:PlayIcon,null),n?"Pause":"Play")),React.createElement("ol",{className:"chapters"},REEL.map((f,u)=>React.createElement("li",{key:f.label},React.createElement("button",{type:"button",className:"chapter","aria-current":u===l?"step":void 0,onClick:()=>{b(!0),h(u)}},React.createElement("div",{className:"chapter-track"},React.createElement("div",{className:"chapter-fill",ref:k=>o.current[u]=k})),React.createElement("div",{className:"chapter-label"},React.createElement("b",null,u+1),React.createElement("span",null,f.label)))))),React.createElement("p",{className:"credit"},"Stock footage from ",React.createElement("a",{href:"https://www.pexels.com/@los-muertos-crew/",target:"_blank",rel:"noopener"},"Los Muertos Crew")," and ",React.createElement("a",{href:"https://www.pexels.com/@kindelmedia/",target:"_blank",rel:"noopener"},"Kindel Media")," on Pexels, shown for illustration."))};
function Field({label:e,optional:t,hint:o,error:a,full:l,children:h}){return React.createElement("label",{className:`field ${l?"field-full":""}`},React.createElement("span",{className:"field-label"},e,t&&React.createElement("span",{className:"opt"},"(optional)")),h,a?React.createElement("span",{className:"field-error"},a):o?React.createElement("span",{className:"field-hint"},o):null)}
let jspdfPromise=null;function loadJsPDF(){return window.jspdf?Promise.resolve(window.jspdf):(jspdfPromise||(jspdfPromise=new Promise((e,t)=>{const o=document.createElement("script");o.src=JSPDF_URL,o.onload=()=>e(window.jspdf),o.onerror=()=>{jspdfPromise=null,t(new Error("Could not load the PDF library"))},document.head.appendChild(o)})),jspdfPromise)}

/* ---------- New Zealand version: data ---------- */
const h = React.createElement;
const SITE = "Retrofit Estimate NZ";
const nzd = (v) => (v < 0 ? "-$" : "$") + Math.round(Math.abs(v)).toLocaleString("en-NZ");

/* kg CO2-e per kWh. Ministry for the Environment, Measuring Emissions Catalogue 2026.
   Electricity: 2025 annual average 0.0786625 plus transmission and distribution losses 0.00595616.
   Natural gas: 0.19543 plus distribution losses 0.00582364.
   Diesel, LPG and wood pellets are published per litre or kg and converted with the catalogue's energy content. */
const EF = {
  electricity: 0.0786625 + 0.00595616,
  gas: 0.19543 + 0.00582364,
  lpg: 2.97164 / (50 / 3.6),
  diesel: 2.6759 / (38.492092 / 3.6),
  pellets: 0.143701 / (18.988 / 3.6)
};

const HEATING = [
  ["resistance", "Electric heaters", null],
  ["heatpump", "Heat pump already installed", null],
  ["gas", "Natural gas", "gas"],
  ["lpg", "LPG", "lpg"],
  ["diesel", "Diesel", "diesel"],
  ["pellets", "Wood pellets", "pellets"]
];
const fuelOf = (id) => { const x = HEATING.find((o) => o[0] === id); return x ? x[2] : null; };
const heatingName = (id) => { const x = HEATING.find((o) => o[0] === id); return x ? x[1] : ""; };

const MODEL = {
  hvacShare: 0.40, lightShare: 0.20, ledSaving: 0.40, controlsSaving: 0.10,
  insulationSaving: 0.15, windowSaving: 0.10, boilerEff: 0.85, cop: 3,
  selfUse: 0.75, solarCap: 0.30, exportRate: 0.10, contingency: 0.10
};

/* Default prices. Only solar comes from a published NZ source. */
const RATES = [
  ["solar", "Solar PV", "$ per kW", 2000, "EECA guide: $1,500 to $2,000 per kW"],
  ["heatPump", "Heat pump", "$ per kW", 1800, "Placeholder: use your quote"],
  ["insulation", "Insulation", "$ per m\u00B2 insulated", 80, "Placeholder: use your quote"],
  ["windows", "Windows and doors", "$ per m\u00B2 of floor", 400, "Placeholder: use your quote"],
  ["led", "LED lighting", "$ per m\u00B2 of floor", 35, "Placeholder: use your quote"],
  ["controls", "Smart controls", "$ fixed", 7000, "Placeholder: use your quote"]
];
const OPTIONS = RATES.map((r) => [r[0], r[1]]);

const UPGRADES = [
  ["solar", "Solar PV", "Rooftop panels that supply part of the building's own electricity during the day.", "solar"],
  ["heatPump", "Heat pumps", "Efficient electric heating that can replace gas, LPG or diesel boilers and electric heaters.", "heatPump"],
  ["insulation", "Insulation", "Roof and wall insulation that cuts the heating and cooling a building needs.", "insulation"],
  ["windows", "Windows and doors", "Better glazing and seals that reduce heat loss and draughts.", "audit"],
  ["led", "LED lighting", "EECA says LEDs can use around 40% to 70% less energy than older lighting.", "led"],
  ["controls", "Smart controls", "EECA says better timing can save 10% to 30% of heating and cooling energy.", "smartControls"]
];

const STEPS = [
  ["Enter the building", "Floor area, heating type and the last 12 months of electricity and fuel bills."],
  ["Choose the upgrades", "Pick any mix of six upgrades and replace the default prices with real quotes."],
  ["Check the result", "See cost, yearly saving, payback and carbon, with every assumption listed."]
];

const SUPPORT = [
  ["EECA energy audits", "Up to 40% of audit cost, capped at $20,000",
    "For private businesses that spend more than $3 million a year on stationary energy, and for public organisations. Covers detailed (Type 2) and precision (Type 3) audits.",
    "https://www.eeca.govt.nz/co-funding-and-support/products/energy-audits/", "EECA details"],
  ["EECA audits for gas users", "Up to 40% of audit cost, capped at $20,000",
    "For New Zealand registered businesses that spend more than $250,000 a year on piped natural gas.",
    "https://www.eeca.govt.nz/co-funding-and-support/products/full-energy-audits-piped-natural-gas-users/", "EECA details"],
  ["EECA monitoring and targeting", "Up to 40% of system cost, capped at $100,000",
    "For businesses and public organisations that spend more than $3 million a year on stationary energy. Projects that pay back in under 2 years are not eligible.",
    "https://www.eeca.govt.nz/co-funding-and-support/products/monitoring-and-targeting/", "EECA details"],
  ["Investment Boost", "Deduct 20% of the cost of new business assets",
    "A tax deduction, not a grant. For qualifying new assets bought, or finished being built, on or after 22 May 2025. Check with Inland Revenue or an accountant whether an upgrade qualifies.",
    "https://www.ird.govt.nz/income-tax/income-tax-for-businesses-and-organisations/types-of-business-expenses/new-assets---investment-boost/what--you-can-claim-with-investment-boost", "Inland Revenue details"],
  ["NABERSNZ", "Energy rating from 0 to 6 stars",
    "Not funding, but a recognised way to measure an office building's energy performance before and after an upgrade.",
    "https://www.nabersnz.govt.nz/", "NABERSNZ website"]
];

const SOURCES = [
  ["Emission factors", "Ministry for the Environment, Measuring Emissions Catalogue 2026", "https://measuringemissionsguide.environment.govt.nz/"],
  ["Solar cost", "EECA, commercial-scale solar guide", "https://www.eeca.govt.nz/insights/eeca-insights/commercial-scale-solar-in-new-zealand"],
  ["Solar output in Wellington", "Selectra, citing NIWA SolarView and PVGIS (household guide)", "https://selectra.nz/energy/renewable-energy/solar-power"],
  ["Solar self-use and export price", "EECA, on-farm solar assumptions", "https://www.eeca.govt.nz/co-funding-and-support/products/solar-on-farms/solar-on-farms/on-farm-solar-costs-and-savings/"],
  ["Lighting savings", "EECA, workplace lighting", "https://www.eeca.govt.nz/for-businesses/energy-saving-technology/efficient-lighting-for-the-workplace/"],
  ["Heating, cooling and controls", "EECA, workplace heating and cooling", "https://www.eeca.govt.nz/for-businesses/energy-saving-technology/efficient-heating-and-cooling-for-the-workplace/"]
];

const TYPES = ["Office", "Retail", "Warehouse", "Hotel or hospitality", "School or college", "Healthcare", "Community building", "Other"];

/* ---------- Calculator ---------- */
function calcNZ(f) {
  const n = (v) => { const x = parseFloat(v); return isFinite(x) && x > 0 ? x : 0; };
  const area = n(f.area), elec = n(f.elecKwh), elecCost = n(f.elecCost);
  const fuel = fuelOf(f.heating), fuelKwh = fuel ? n(f.fuelKwh) : 0, fuelCost = fuel ? n(f.fuelCost) : 0;
  const chosen = OPTIONS.map((o) => o[0]).filter((k) => f.measures[k] && !(k === "heatPump" && f.heating === "heatpump"));
  if (!area || !elec || !elecCost || !f.heating || (fuel && (!fuelKwh || !fuelCost)) || !chosen.length) return { ready: false, chosen };
  const on = (k) => chosen.includes(k), m = MODEL, rate = (k) => n(f.rates[k]);

  let heatE = fuel ? 0 : elec * m.hvacShare, light = elec * m.lightShare;
  const other = elec - heatE - light;
  let heatF = fuelKwh;
  const cut = (on("insulation") ? 1 - m.insulationSaving : 1) * (on("windows") ? 1 - m.windowSaving : 1) * (on("controls") ? 1 - m.controlsSaving : 1);
  heatE *= cut; heatF *= cut;
  if (on("led")) light *= 1 - m.ledSaving;
  if (on("heatPump")) {
    if (fuel) { heatE = heatF * m.boilerEff / m.cop; heatF = 0; }
    else heatE = heatE / m.cop;
  }
  const elecAfter = other + heatE + light;

  const kw = Math.max(5, Math.round(area / 50)), hpKw = Math.max(6, Math.round(area / 15)), insArea = Math.round(area * 1.3);
  const gen = on("solar") ? kw * n(f.solarYield) : 0;
  const self = Math.min(gen * m.selfUse, elecAfter * m.solarCap), exported = gen - self;

  const cost = {
    solar: [`Solar PV, ${kw} kW`, kw * rate("solar")],
    heatPump: [`Heat pump, ${hpKw} kW`, hpKw * rate("heatPump")],
    insulation: [`Insulation, ${num(insArea)} m\u00B2`, insArea * rate("insulation")],
    windows: ["Windows and doors", area * rate("windows")],
    led: ["LED lighting", area * rate("led")],
    controls: ["Smart controls", rate("controls")]
  };
  const lines = chosen.map((k) => ({ key: k, label: cost[k][0], cost: cost[k][1] }));
  const sub = lines.reduce((a, l) => a + l.cost, 0), contingency = sub * m.contingency, total = sub + contingency;
  const funding = Math.min(total, n(f.funding)), net = total - funding;

  const gridAfter = elecAfter - self;
  const pe = elecCost / elec, pf = fuel ? fuelCost / fuelKwh : 0;
  const saving = (elec - gridAfter) * pe + (fuelKwh - heatF) * pf + exported * m.exportRate;
  const efF = fuel ? EF[fuel] : 0;
  const co2Before = (elec * EF.electricity + fuelKwh * efF) / 1000;
  const co2After = (gridAfter * EF.electricity + heatF * efF) / 1000;
  const before = elec + fuelKwh, after = gridAfter + heatF;
  return {
    ready: true, chosen, lines, contingency, total, funding, net, saving,
    payback: saving > 0 ? net / saving : null, before, after, energyPct: (before - after) / before,
    co2Before, co2After, co2Saved: co2Before - co2After, gen, self, exported, area, bill: elecCost + fuelCost
  };
}
const co2Text = (t) => Math.abs(t) < 0.05 ? "under 0.1 t" : `${t.toFixed(1)} t`;
const paybackText = (r) => r.payback === null ? "No saving" : `${r.payback.toFixed(1)} years`;

const assumptions = (f) => [
  `Carbon uses Ministry for the Environment 2026 factors in kg CO2-e per kWh: electricity ${EF.electricity.toFixed(3)}, natural gas ${EF.gas.toFixed(3)} (both including network losses), LPG ${EF.lpg.toFixed(3)}, diesel ${EF.diesel.toFixed(3)}, wood pellets ${EF.pellets.toFixed(3)}. The pellet figure leaves out biogenic CO2, as the guide does in its totals.`,
  `Solar is sized at 1 kW per 50 m\u00B2 of floor area (minimum 5 kW) and makes ${num(parseFloat(f.solarYield) || 0)} kWh per kW a year. Up to 75% is used on site, limited to 30% of the building's electricity. The rest is sold at 10 cents per kWh.`,
  "LED lighting saves 40% of lighting energy and controls save 10% of heating and cooling energy. These are the low ends of EECA's published ranges.",
  "In buildings heated by electricity, heating and cooling is taken as 40% of electricity use, based on EECA's figure for a typical commercial energy bill. For fuel-heated buildings, only the heating fuel is counted as heating.",
  "Project assumptions without a published source: lighting is 20% of electricity use, insulation saves 15% and windows 10% of heating and cooling energy, boilers are 85% efficient and heat pumps deliver 3 units of heat per unit of electricity.",
  "Heat pumps are sized at 1 kW per 15 m\u00B2 (minimum 6 kW). Insulation area is 1.3 times the floor area.",
  "Default prices for everything except solar are placeholders. A 10% contingency is added. Costs exclude GST, consents, structural work and grid connection upgrades.",
  "Savings use average prices from your bills, so fixed daily charges make real savings lower. Funding and tax relief are not calculated."
];

/* ---------- PDF ---------- */
async function makePdf(f, r) {
  const { jsPDF } = await loadJsPDF();
  const d = new jsPDF({ unit: "mm", format: "a4" }), L = 18, R = 192;
  const clean = (s) => String(s).replace(/ ?m\u00B2/g, " sq m");
  let y = 0;
  const font = (s, st, c) => { d.setFont("helvetica", st || "normal"); d.setFontSize(s); const k = c || [18, 48, 42]; d.setTextColor(k[0], k[1], k[2]); };
  const room = (v) => { if (y + v > 274) { d.addPage(); y = 22; } };
  const head = (t) => { room(20); y += 5; font(13, "bold"); d.text(t, L, y); y += 2.5; d.setDrawColor(18, 48, 42); d.line(L, y, R, y); y += 6.5; };
  const row = (a, b, bold) => { room(7); font(10, bold ? "bold" : "normal"); d.text(clean(a), L, y); d.text(clean(b), R, y, { align: "right" }); y += 6.3; };
  const para = (t, s) => { font(s || 9.5, "normal", [61, 81, 75]); const a = d.splitTextToSize(clean(t), R - L); room(a.length * 4.6 + 2); d.text(a, L, y); y += a.length * 4.6 + 2; };

  d.setFillColor(18, 48, 42); d.rect(0, 0, 210, 36, "F");
  font(20, "bold", [255, 255, 255]); d.text("Energy retrofit estimate", L, 18);
  font(10, "normal", [196, 211, 205]); d.text(`${SITE}: a portfolio project by Waqar Lund`, L, 27);
  d.text(new Date().toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric" }), R, 27, { align: "right" });
  y = 46;
  para("For demonstration only. This is not a quote, an energy audit or financial advice. Get a site assessment and installer quotes before making a decision.", 9.5);

  head("Building");
  row("Building name", f.name.trim() || "Not provided");
  row("Type", f.type || "Not provided");
  row("Floor area", `${num(r.area)} m\u00B2`);
  row("Main heating", heatingName(f.heating));
  row("Energy use now", `${num(r.before)} kWh a year`);
  row("Energy cost now", `${nzd(r.bill)} a year`);

  head("Estimated cost (excluding GST)");
  r.lines.forEach((l) => row(l.label, nzd(l.cost)));
  row("Contingency, 10%", nzd(r.contingency));
  row("Total", nzd(r.total), true);
  if (r.funding > 0) { row("Less confirmed funding", nzd(-r.funding)); row("Net cost", nzd(r.net), true); }

  head("Results");
  row("Yearly saving", nzd(r.saving), true);
  row("Simple payback", paybackText(r), true);
  row("Energy bought from the grid or fuel supplier", `${Math.round(r.energyPct * 100)}% lower`);
  row("Carbon now", `${co2Text(r.co2Before)} CO2-e a year`);
  row("Carbon after the upgrades", `${co2Text(r.co2After)} CO2-e a year`);
  if (r.gen > 0) row("Solar output", `${num(r.gen)} kWh a year`);

  head("How this was worked out");
  assumptions(f).forEach((a) => para("- " + a, 9));
  head("Sources");
  SOURCES.forEach((s) => para(`${s[0]}: ${s[1]}. ${s[2]}`, 8.5));

  const pages = d.internal.getNumberOfPages();
  for (let i = 1; i <= pages; i++) { d.setPage(i); font(8, "normal", [102, 119, 114]); d.text(`${SITE}, demonstration only`, L, 288); d.text(`Page ${i} of ${pages}`, R, 288, { align: "right" }); }
  d.save("retrofit-estimate-nz.pdf");
}

/* ---------- Pages ---------- */
const Head = (id, title, text) => h("div", { className: "section-head" }, h("h2", { className: "h2", id }, title), h("p", null, text));

function StarScale() {
  const letters = ["A", "B", "C", "D", "E", "F", "G"], widths = [34, 42, 50, 58, 68, 80, 92];
  const mark = (i) => ({ top: i * 50 + "px" });
  return h("figure", { className: "ladder-fig" },
    h("div", { className: "ladder-end ladder-end-top" }, "Best performance"),
    h("div", { className: "ladder", role: "img", "aria-label": "NABERSNZ style scale from 6 stars to 0 stars, showing an example office at 3 stars today with a target of 5 stars." },
      letters.map((l, i) => h("div", { className: "ladder-row", key: l },
        h("div", { className: "ber", style: { ...berStyle(l), "--w": widths[i] + "%", "--i": i } }, 6 - i))),
      h("div", { className: "marker marker-now", style: mark(3), "aria-hidden": "true" }, h("small", null, "Today"), h("strong", null, "3")),
      h("div", { className: "marker marker-target", style: mark(1), "aria-hidden": "true" }, h("small", null, "Target"), h("strong", null, "5"))),
    h("div", { className: "ladder-end ladder-end-bottom" }, "Lowest performance"),
    h("figcaption", { className: "ladder-caption" }, "NABERSNZ rates office energy use from 0 to 6 stars. This example is illustrative, and the tool does not calculate a rating."));
}

function Home() {
  return h(React.Fragment, null,
    h("section", { className: "hero", "aria-labelledby": "hero-title" }, h("div", { className: "wrap hero-grid" },
      h("div", null,
        h("h1", { id: "hero-title" }, "See what a retrofit could save."),
        h("p", { className: "hero-lede" }, "An estimate tool for New Zealand commercial buildings. Enter your energy bills, choose upgrades, and see the cost, yearly saving, payback and carbon."),
        h("div", { className: "hero-actions" },
          h("a", { className: "btn btn-ink", href: "#estimate" }, "Open the estimate tool"),
          h("a", { className: "btn btn-line", href: "#method" }, "See the method")),
        h("ul", { className: "hero-points" }, ["NZ dollars", "NZ emission factors", "Sources listed"].map((t) => h("li", { key: t }, h(Tick, null), t)))),
      h(StarScale, null))),

    h("section", { className: "section section-surface", id: "how", "aria-labelledby": "how-title" }, h("div", { className: "wrap" },
      Head("how-title", "How it works", "Three steps, using figures from your own bills. Everything runs in your browser, and the details you enter are not sent anywhere."),
      h("div", { className: "services" }, STEPS.map((s, i) => h("div", { className: "service", key: s[0] },
        h("div", { className: "service-num" }, i + 1), h("h3", null, s[0]), h("p", null, s[1])))))),

    h("section", { className: "section", id: "upgrades", "aria-labelledby": "up-title" }, h("div", { className: "wrap" },
      Head("up-title", "Six upgrades", "The right mix depends on the building. Reducing heating demand first usually means a smaller heat pump will do the job."),
      h(InstallReel, null),
      h("div", { className: "measures" }, UPGRADES.map((u) => h("div", { className: "measure", key: u[0] },
        h(LoopVideo, { clip: CLIPS[u[3]], label: u[1] }), h("h3", null, u[1]), h("p", null, u[2])))))),

    h("section", { className: "section section-surface", id: "support", "aria-labelledby": "sup-title" }, h("div", { className: "wrap" },
      Head("sup-title", "NZ support", "EECA's audit and monitoring support is aimed at large energy users, so many small businesses won't meet the thresholds. The tool never assumes funding."),
      h("div", { className: "schemes" }, SUPPORT.map((s) => h("div", { className: "scheme", key: s[0] },
        h("div", null, h("h3", null, s[0]), h("div", { className: "scheme-key" }, s[1])),
        h("p", null, s[2]),
        h("a", { className: "link link-ext", href: s[3], target: "_blank", rel: "noopener", "aria-label": `${s[0]}: ${s[4]} (opens in a new tab)` }, s[4])))),
      h("p", { className: "note" }, "Checked on 21 December 2026. Terms change, so confirm them with EECA or Inland Revenue. This is general information, not tax or financial advice."))),

    h("section", { className: "section", id: "method", "aria-labelledby": "met-title" }, h("div", { className: "wrap" },
      Head("met-title", "Method and sources", "Every assumption is listed here, including the ones that don't have a published source yet."),
      h("ul", { className: "aside-list", style: { maxWidth: 820, gap: 14 } }, assumptions({ solarYield: 1150 }).map((a) => h("li", { key: a }, h(Tick, null), h("span", null, a)))),
      h("h3", { style: { margin: "40px 0 6px" } }, "Sources"),
      h("ul", { className: "aside-list", style: { maxWidth: 820 } }, SOURCES.map((s) => h("li", { key: s[0] }, h(Tick, null),
        h("span", null, s[0] + ": ", h("a", { className: "link", href: s[2], target: "_blank", rel: "noopener" }, s[1]))))))),

    h("section", { className: "section section-surface", id: "about", "aria-labelledby": "ab-title" }, h("div", { className: "wrap" },
      h("div", { className: "about" },
        h("div", { className: "about-text" },
          h("h2", { className: "h2", id: "ab-title" }, "About this project"),
          h("p", null, "This is a portfolio project by Waqar Lund, who is studying a Master of Sustainable Development Goals at Massey University in Wellington."),
          h("p", null, "It is not a trading business and does not offer audits, quotes or installation. Feedback is welcome at ", h("a", { className: "link", href: `mailto:${EMAIL}` }, EMAIL), ".")),
        h("div", { className: "principles" }, [
          ["Honest about uncertainty", "Prices without a New Zealand source are marked as placeholders and can be changed."],
          ["Each fuel counted separately", "Gas, LPG, diesel, pellets and electricity have their own prices and emission factors."],
          ["Easy to check", "The method, sources and limits are on the page and in the PDF."]
        ].map((p) => h("div", { className: "principle", key: p[0] }, h("h3", null, p[0]), h("p", null, p[1]))))))));
}

function Estimate() {
  const [f, setF] = useState({
    name: "", type: "", area: "", heating: "", elecKwh: "", elecCost: "", fuelKwh: "", fuelCost: "", funding: "0", solarYield: "1150",
    rates: Object.fromEntries(RATES.map((r) => [r[0], String(r[3])])),
    measures: Object.fromEntries(RATES.map((r) => [r[0], true]))
  });
  const [err, setErr] = useState(""), [busy, setBusy] = useState(false), [done, setDone] = useState(false);
  const set = (k) => (e) => { const v = e.target.value; setDone(false); setF((s) => ({ ...s, [k]: v })); };
  const setRate = (k) => (e) => { const v = e.target.value; setF((s) => ({ ...s, rates: { ...s.rates, [k]: v } })); };
  const toggle = (k) => (e) => { const v = e.target.checked; setF((s) => ({ ...s, measures: { ...s.measures, [k]: v } })); };
  const r = useMemo(() => calcNZ(f), [f]);
  const fuel = fuelOf(f.heating), hasHp = f.heating === "heatpump";
  const number = (k, ph) => h("input", { className: "input", type: "number", min: "0", step: "any", inputMode: "decimal", placeholder: ph, value: f[k], onChange: set(k) });
  const group = (n, title, hint, ...kids) => h("fieldset", { className: "fieldset" },
    h("legend", { className: "fieldset-title" }, h("span", null, n), title), hint && h("p", { className: "hint" }, hint), ...kids);
  const pdf = async () => {
    if (!r.ready) { setErr("Fill in the floor area, main heating and energy bills, and choose at least one upgrade."); return; }
    setErr(""); setBusy(true);
    try { await makePdf(f, r); setDone(true); }
    catch (e) { console.error(e); setErr("The PDF could not be created. Check your internet connection and try again."); }
    finally { setBusy(false); }
  };
  const fig = (k, v, big) => h("div", { className: "figure" + (big ? " figure-total" : ""), key: k }, h("dt", null, k), h("dd", null, v));

  return h(React.Fragment, null,
    h("div", { className: "wrap page-head" }, h("h1", null, "Retrofit estimate"),
      h("p", null, "Enter your building and energy bills to see indicative costs, savings, payback and carbon in New Zealand dollars.")),
    h("div", { className: "wrap page-body" }, h("div", { className: "est-layout" },
      h("div", { className: "panel" },
        group("1", "Your building", null, h("div", { className: "fields" },
          h(Field, { label: "Building name", optional: true }, h("input", { className: "input", value: f.name, onChange: set("name") })),
          h(Field, { label: "Building type", optional: true }, h("select", { className: "input", value: f.type, onChange: set("type") },
            h("option", { value: "" }, "Select a type"), TYPES.map((t) => h("option", { key: t }, t)))),
          h(Field, { label: "Floor area (m\u00B2)" }, number("area", "e.g. 450")),
          h(Field, { label: "Main heating" }, h("select", { className: "input", value: f.heating, onChange: set("heating") },
            h("option", { value: "" }, "Select heating"), HEATING.map((x) => h("option", { key: x[0], value: x[0] }, x[1])))))),
        group("2", "Energy bills", "Use totals from the last 12 months, excluding GST.", h("div", { className: "fields" },
          h(Field, { label: "Electricity use (kWh a year)" }, number("elecKwh", "e.g. 50000")),
          h(Field, { label: "Electricity cost ($ a year)" }, number("elecCost", "e.g. 12500")),
          fuel && h(Field, { label: `${heatingName(f.heating)} use (kWh a year)`, hint: fuel === "diesel" ? "1 litre is about 10.7 kWh" : fuel === "lpg" ? "1 kg is about 13.9 kWh" : fuel === "pellets" ? "1 kg is about 5.3 kWh" : "Shown on your gas bill" }, number("fuelKwh", "e.g. 40000")),
          fuel && h(Field, { label: `${heatingName(f.heating)} cost ($ a year)` }, number("fuelCost", "e.g. 6000")))),
        group("3", "Upgrades to include", hasHp ? "The building already has a heat pump, so that upgrade is left out." : null,
          h("div", { className: "chips" }, OPTIONS.map(([k, t]) => { const off = k === "heatPump" && hasHp, on = f.measures[k] && !off;
            return h("label", { key: k, className: "chip" + (on ? " is-on" : "") }, h("input", { type: "checkbox", checked: on, disabled: off, onChange: toggle(k) }), h("span", null, t)); }))),
        group("4", "Prices and solar output", "Change these to match your quotes. Only the solar price is based on published NZ guidance.", h("div", { className: "fields" },
          RATES.map((x) => h(Field, { key: x[0], label: `${x[1]} (${x[2]})`, hint: x[4] },
            h("input", { className: "input", type: "number", min: "0", step: "any", inputMode: "decimal", value: f.rates[x[0]], onChange: setRate(x[0]) }))),
          h(Field, { label: "Solar output (kWh per kW a year)", hint: "1,150 is for Wellington. Change it for other places." }, number("solarYield")),
          h(Field, { label: "Funding already confirmed ($)", hint: "Leave at 0 unless you have an approval." }, number("funding")))),
        h("button", { type: "button", className: "btn btn-ink generate", onClick: pdf, disabled: busy }, busy ? "Creating your PDF\u2026" : "Download PDF estimate"),
        done && h("div", { className: "status", role: "status" }, h("strong", null, "Your estimate has downloaded"), "Compare it with installer quotes before making a decision."),
        err && h("p", { className: "field-error", role: "alert", style: { marginTop: 14 } }, err)),
      h("aside", { className: "est-aside" },
        h("div", { className: "panel", "aria-live": "polite" }, h("h2", { className: "summary-title" }, "Your estimate"), h("p", { className: "summary-sub" }, "Updates as you type"),
          r.ready ? h("dl", { className: "figures" },
            fig("Estimated cost", nzd(r.total), true),
            r.funding > 0 && fig("Net cost", nzd(r.net)),
            fig("Yearly saving", nzd(r.saving)),
            fig("Simple payback", paybackText(r)),
            fig("Purchased energy", `${Math.round(r.energyPct * 100)}% lower`),
            fig("CO\u2082-e now", co2Text(r.co2Before)),
            fig("CO\u2082-e after", co2Text(r.co2After)))
            : h("p", { className: "summary-empty" }, "Fill in the floor area, main heating and energy bills to see your figures.")),
        r.ready && h("div", { className: "panel" }, h("h2", { className: "summary-title" }, "Cost breakdown"),
          h("dl", { className: "figures" }, r.lines.map((l) => fig(l.label, nzd(l.cost))), fig("Contingency, 10%", nzd(r.contingency)))),
        h("p", { className: "aside-note" }, "For demonstration only. Not a quote, energy audit or financial advice. Your details stay on your device.")))));
}

const LINKS = [["#how", "How it works"], ["#upgrades", "Upgrades"], ["#support", "NZ support"], ["#method", "Method"], ["#about", "About"], ["#estimate", "Estimate tool"]];
const IDS = ["how", "upgrades", "support", "method", "about"];

function App() {
  const read = () => window.location.hash.replace("#", "");
  const [hash, setHash] = useState(read), [open, setOpen] = useState(false);
  const page = hash === "estimate" ? "estimate" : "home", last = useRef(null);
  useEffect(() => { const f = () => { setHash(read()); setOpen(false); }; window.addEventListener("hashchange", f); return () => window.removeEventListener("hashchange", f); }, []);
  useEffect(() => {
    const changed = last.current !== page; last.current = page;
    document.title = page === "estimate" ? `Estimate tool | ${SITE}` : `${SITE} | Portfolio project by Waqar Lund`;
    if (!changed) return;
    if (page === "home" && IDS.includes(hash)) requestAnimationFrame(() => { const e = document.getElementById(hash); e && e.scrollIntoView({ behavior: "instant" }); });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash, page]);
  const nav = LINKS.map(([u, t]) => h("a", { key: u, href: u, "aria-current": u === "#estimate" && page === "estimate" ? "page" : undefined, onClick: () => setOpen(false) }, t));
  return h(React.Fragment, null,
    h("a", { className: "skip", href: "#main", onClick: (e) => { e.preventDefault(); const m = document.getElementById("main"); m && m.focus(); } }, "Skip to content"),
    h("div", { className: "demo-note" }, h("strong", null, "Portfolio project by Waqar Lund."), " For demonstration only. Not a trading business."),
    h("header", { className: "topbar" },
      h("div", { className: "wrap topbar-inner" },
        h("a", { className: "brand", href: "#", "aria-label": `${SITE} home` }, h(Logo, null), h("span", { className: "brand-name" }, SITE)),
        h("nav", { className: "nav", "aria-label": "Main" }, nav),
        h("button", { className: "menu-btn", style: { marginLeft: "auto" }, "aria-expanded": open, onClick: () => setOpen((o) => !o) },
          h("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, h("path", { d: open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16" })), open ? "Close" : "Menu")),
      open && h("nav", { className: "mobile-nav", "aria-label": "Main" }, nav)),
    h("main", { id: "main", tabIndex: "-1" }, h(page === "estimate" ? Estimate : Home, null)),
    h("footer", { className: "footer" }, h("div", { className: "wrap" },
      h("div", { className: "footer-brand" }, h(Logo, { size: 22 }), " ", SITE),
      h("p", { className: "footer-about" }, "A demonstration energy retrofit calculator for New Zealand commercial buildings."),
      h("div", { className: "footer-base" },
        h("span", null, "\u00A9 2026 Waqar Lund. ", h("a", { href: `mailto:${EMAIL}` }, EMAIL)),
        h("span", null, "Stock video from ", h("a", { href: "https://www.pexels.com", target: "_blank", rel: "noopener" }, "Pexels"), " by Los Muertos Crew, Kindel Media, UrbanGrid, Daniel Coetsee, Rec Everywhere, Gustavo Fring, Jakub Bukowski and Frank Schrader.")))));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App, null));
