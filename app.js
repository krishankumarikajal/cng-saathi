/* CNG साथी — crowdsourced pan-India CNG availability tracker */

const STR = {
  hi: {
    appName: "CNG साथी",
    appTag: "ड्राइवर से ड्राइवर तक, ताज़ा खबर",
    searchPh: "शहर या पंप खोजें…",
    geoBtn: "📍 मेरे पास के CNG पंप दिखाएँ",
    addFab: "➕ पंप जोड़ें",
    credits: "स्टेशन डेटा © OpenStreetMap contributors (ODbL) + आप जैसे ड्राइवर",
    statusYes: "🟢 CNG मिल रही है",
    statusNo: "🔴 CNG नहीं है",
    statusQueue: "🟠 लंबी लाइन है",
    statusNone: "अभी कोई रिपोर्ट नहीं — पहली रिपोर्ट आप करें",
    old: "पुरानी जानकारी",
    btnYes: "है ✅",
    btnNo: "नहीं ❌",
    btnQueue: "लाइन ⏳",
    btnNav: "रास्ता 📍",
    justNow: "अभी-अभी",
    minAgo: "मिनट पहले",
    hrAgo: "घंटे पहले",
    dayAgo: "दिन पहले",
    thanks: "धन्यवाद! 🙏 रिपोर्ट दर्ज हुई",
    addTitle: "नया CNG पंप जोड़ें",
    addSub: "जो पंप ऐप में नहीं है, उसे जोड़कर सब ड्राइवरों की मदद करें",
    addAtPump: "📍 मैं अभी पंप पर हूँ — मेरी लोकेशन लो",
    addOnMap: "🗺️ नक्शे पर जगह चुनें",
    addNameLabel: "पंप का नाम (जैसे: HP CNG, सागर रोड)",
    addNamePh: "नाम लिखें (खाली भी छोड़ सकते हैं)",
    addSave: "पंप जोड़ें ✅",
    cancel: "रद्द करें",
    mapHint: "👇 पंप की जगह पर नक्शा दबाएँ",
    firstReportQ: "वहाँ अभी CNG मिल रही है?",
    skip: "बाद में बताऊँगा",
    added: "नया पंप जुड़ गया! 🎉",
    emptyList: "कुछ नहीं मिला। खोज बदलें या ➕ से नया पंप जोड़ें।",
    showMore: "और पंप दिखाएँ ⬇",
    geoFail: "लोकेशन नहीं मिली — ऊपर खोज से अपना शहर ढूँढें",
    reports: "रिपोर्ट",
    history: "पिछली रिपोर्टें",
    locating: "लोकेशन ली जा रही है…",
    followOn: "🛰️ लाइव मोड चालू — नक्शा आपके साथ चलेगा",
    followOff: "लाइव मोड बंद",
    fuelName: "पेट्रोल पंप",
    candSub: "पेट्रोल पंप (OSM से) — CNG की पुष्टि नहीं हुई",
    candQ: "क्या यहाँ CNG मिलती है?",
    candYes: "हाँ, यहाँ CNG मिलती है ✅",
    candNo: "नहीं, सिर्फ पेट्रोल/डीज़ल ❌",
    candSkip: "पता नहीं",
    queueQ: "कितनी लंबी लाइन है?",
    mins: "मिनट",
    hourPlus: "घंटा+",
    priceUnknown: "💰 भाव पता नहीं",
    priceLabel: "💰 CNG भाव",
    setPrice: "भाव बताएँ ✏️",
    priceSave: "भाव सेव करें ✅",
    open24yes: "🌙 रात में खुला",
    open24no: "🌙 रात में बंद",
    open24unknown: "🌙 रात का पता नहीं",
    openYes: "खुला",
    openNo: "बंद",
    share: "📲 WhatsApp पर भेजें",
    shareStatus: "CNG साथी पर देखा:",
    routeHint: "पहले ऊपर मंज़िल का नाम लिखें, फिर 🛣️ दबाएँ",
    routeFail: "रास्ता नहीं मिला — शहर का नाम देखें",
    onRoute: "CNG पंप रास्ते पर",
    maxGap: "सबसे बड़ा गैप",
    routeOff: "रूट हटा दिया",
    kmUnit: "किमी",
    mUnit: "मी",
    rangeAll: "सब",
    drivers: "ड्राइवर",
    newPumpDefault: "CNG पंप (नया)",
    sideAhead: "🧭 सीधे आगे इसी रास्ते पर",
    sideLeft: "🧭 बाईं ओर — आपकी साइड ✅",
    sideRight: "🧭 दाईं ओर — उल्टी साइड, यू-टर्न लग सकता है",
    sideBehind: "🧭 आपके पीछे",
    sideSameShort: "आपकी साइड ✅",
    sideOppShort: "उल्टी साइड ↩️",
    sideBehindShort: "पीछे",
    nextPump: "अगला CNG",
    outOfRange: "रेंज से बाहर!",
  },
  en: {
    appName: "CNG Saathi",
    appTag: "Driver to driver, live CNG updates",
    searchPh: "Search city or pump…",
    geoBtn: "📍 Show CNG pumps near me",
    addFab: "➕ Add pump",
    credits: "Station data © OpenStreetMap contributors (ODbL) + drivers like you",
    statusYes: "🟢 CNG available",
    statusNo: "🔴 No CNG",
    statusQueue: "🟠 Long queue",
    statusNone: "No reports yet — be the first",
    old: "outdated info",
    btnYes: "Has ✅",
    btnNo: "No ❌",
    btnQueue: "Queue ⏳",
    btnNav: "Route 📍",
    justNow: "just now",
    minAgo: "min ago",
    hrAgo: "hr ago",
    dayAgo: "days ago",
    thanks: "Thanks! 🙏 Report saved",
    addTitle: "Add a new CNG pump",
    addSub: "Add a missing pump and help every driver",
    addAtPump: "📍 I'm at the pump — use my location",
    addOnMap: "🗺️ Pick spot on map",
    addNameLabel: "Pump name (e.g. HP CNG, Sagar Road)",
    addNamePh: "Type name (can leave empty)",
    addSave: "Add pump ✅",
    cancel: "Cancel",
    mapHint: "👇 Tap the map at the pump's spot",
    firstReportQ: "Is CNG available there right now?",
    skip: "I'll tell later",
    added: "New pump added! 🎉",
    emptyList: "Nothing found. Change search or add a pump with ➕.",
    showMore: "Show more pumps ⬇",
    geoFail: "Couldn't get location — search your city above",
    reports: "reports",
    history: "Recent reports",
    locating: "Getting location…",
    followOn: "🛰️ Live mode on — map follows you",
    followOff: "Live mode off",
    fuelName: "Fuel pump",
    candSub: "Fuel pump (from OSM) — CNG not confirmed",
    candQ: "Does this pump have CNG?",
    candYes: "Yes, it has CNG ✅",
    candNo: "No, petrol/diesel only ❌",
    candSkip: "Don't know",
    queueQ: "How long is the queue?",
    mins: "min",
    hourPlus: "hour+",
    priceUnknown: "💰 Price unknown",
    priceLabel: "💰 CNG price",
    setPrice: "Update price ✏️",
    priceSave: "Save price ✅",
    open24yes: "🌙 Open at night",
    open24no: "🌙 Closed at night",
    open24unknown: "🌙 Night hours unknown",
    openYes: "Open",
    openNo: "Closed",
    share: "📲 Share on WhatsApp",
    shareStatus: "Seen on CNG Saathi:",
    routeHint: "Type your destination above, then tap 🛣️",
    routeFail: "Route not found — check the city name",
    onRoute: "CNG pumps on route",
    maxGap: "longest gap",
    routeOff: "Route cleared",
    kmUnit: "km",
    mUnit: "m",
    rangeAll: "All",
    drivers: "drivers",
    newPumpDefault: "CNG pump (new)",
    sideAhead: "🧭 Straight ahead on this road",
    sideLeft: "🧭 On your left — your side ✅",
    sideRight: "🧭 On the right — opposite side, U-turn likely",
    sideBehind: "🧭 Behind you",
    sideSameShort: "your side ✅",
    sideOppShort: "opposite side ↩️",
    sideBehindShort: "behind",
    nextPump: "Next CNG",
    outOfRange: "Out of range!",
  },
  mr: {
    appName: "CNG साथी",
    appTag: "ड्रायव्हर ते ड्रायव्हर, ताजी खबर",
    searchPh: "शहर किंवा पंप शोधा…",
    geoBtn: "📍 माझ्याजवळचे CNG पंप दाखवा",
    addFab: "➕ पंप जोडा",
    credits: "स्टेशन डेटा © OpenStreetMap contributors (ODbL) + तुमच्यासारखे ड्रायव्हर",
    statusYes: "🟢 CNG मिळत आहे",
    statusNo: "🔴 CNG नाही",
    statusQueue: "🟠 मोठी रांग आहे",
    statusNone: "अजून एकही रिपोर्ट नाही — पहिला रिपोर्ट तुम्ही करा",
    old: "जुनी माहिती",
    btnYes: "आहे ✅",
    btnNo: "नाही ❌",
    btnQueue: "रांग ⏳",
    btnNav: "रस्ता 📍",
    justNow: "आत्ताच",
    minAgo: "मिनिटांपूर्वी",
    hrAgo: "तासांपूर्वी",
    dayAgo: "दिवसांपूर्वी",
    thanks: "धन्यवाद! 🙏 रिपोर्ट नोंदवला",
    addTitle: "नवीन CNG पंप जोडा",
    addSub: "अ‍ॅपमध्ये नसलेला पंप जोडून सर्व ड्रायव्हरांना मदत करा",
    addAtPump: "📍 मी आत्ता पंपावर आहे — माझे लोकेशन घ्या",
    addOnMap: "🗺️ नकाशावर जागा निवडा",
    addNameLabel: "पंपाचे नाव (उदा. HP CNG, सागर रोड)",
    addNamePh: "नाव लिहा (रिकामेही चालेल)",
    addSave: "पंप जोडा ✅",
    cancel: "रद्द करा",
    mapHint: "👇 पंपाच्या जागेवर नकाशा दाबा",
    firstReportQ: "तिथे आत्ता CNG मिळते आहे का?",
    skip: "नंतर सांगेन",
    added: "नवीन पंप जोडला! 🎉",
    emptyList: "काही सापडले नाही. शोध बदला किंवा ➕ ने पंप जोडा.",
    geoFail: "लोकेशन मिळाले नाही — वर शोधातून शहर शोधा",
    reports: "रिपोर्ट",
    history: "मागील रिपोर्ट",
    locating: "लोकेशन घेत आहे…",
    followOn: "🛰️ लाइव्ह मोड सुरू — नकाशा तुमच्यासोबत चालेल",
    followOff: "लाइव्ह मोड बंद",
    fuelName: "पेट्रोल पंप",
    candSub: "पेट्रोल पंप (OSM वरून) — CNG ची खात्री नाही",
    candQ: "इथे CNG मिळते का?",
    candYes: "हो, इथे CNG मिळते ✅",
    candNo: "नाही, फक्त पेट्रोल/डिझेल ❌",
    candSkip: "माहीत नाही",
    queueQ: "रांग किती मोठी आहे?",
    mins: "मिनिटे",
    hourPlus: "तास+",
    priceUnknown: "💰 भाव माहीत नाही",
    priceLabel: "💰 CNG भाव",
    setPrice: "भाव सांगा ✏️",
    priceSave: "भाव सेव्ह करा ✅",
    open24yes: "🌙 रात्री उघडा",
    open24no: "🌙 रात्री बंद",
    open24unknown: "🌙 रात्रीचे माहीत नाही",
    openYes: "उघडा",
    openNo: "बंद",
    share: "📲 WhatsApp वर पाठवा",
    shareStatus: "CNG साथी वर पाहिले:",
    routeHint: "आधी वर गंतव्याचे नाव लिहा, मग 🛣️ दाबा",
    routeFail: "रस्ता सापडला नाही — शहराचे नाव तपासा",
    onRoute: "CNG पंप रस्त्यावर",
    maxGap: "सर्वात मोठे अंतर",
    routeOff: "रूट काढला",
    kmUnit: "किमी",
    mUnit: "मी",
    rangeAll: "सर्व",
    drivers: "ड्रायव्हर",
    newPumpDefault: "CNG पंप (नवीन)",
    sideAhead: "🧭 सरळ पुढे याच रस्त्यावर",
    sideLeft: "🧭 डावीकडे — तुमची बाजू ✅",
    sideRight: "🧭 उजवीकडे — विरुद्ध बाजू, यू-टर्न लागू शकतो",
    sideBehind: "🧭 तुमच्या मागे",
    sideSameShort: "तुमची बाजू ✅",
    sideOppShort: "विरुद्ध बाजू ↩️",
    sideBehindShort: "मागे",
    nextPump: "पुढील CNG",
    outOfRange: "रेंजच्या बाहेर!",
  },
  gu: {
    appName: "CNG સાથી",
    appTag: "ડ્રાઇવરથી ડ્રાઇવર સુધી, તાજા સમાચાર",
    searchPh: "શહેર કે પંપ શોધો…",
    geoBtn: "📍 મારી નજીકના CNG પંપ બતાવો",
    addFab: "➕ પંપ ઉમેરો",
    credits: "સ્ટેશન ડેટા © OpenStreetMap contributors (ODbL) + તમારા જેવા ડ્રાઇવરો",
    statusYes: "🟢 CNG મળે છે",
    statusNo: "🔴 CNG નથી",
    statusQueue: "🟠 લાંબી લાઇન છે",
    statusNone: "હજુ કોઈ રિપોર્ટ નથી — પહેલો રિપોર્ટ તમે કરો",
    old: "જૂની માહિતી",
    btnYes: "છે ✅",
    btnNo: "નથી ❌",
    btnQueue: "લાઇન ⏳",
    btnNav: "રસ્તો 📍",
    justNow: "હમણાં જ",
    minAgo: "મિનિટ પહેલાં",
    hrAgo: "કલાક પહેલાં",
    dayAgo: "દિવસ પહેલાં",
    thanks: "આભાર! 🙏 રિપોર્ટ નોંધાયો",
    addTitle: "નવો CNG પંપ ઉમેરો",
    addSub: "એપમાં ન હોય તેવો પંપ ઉમેરી બધા ડ્રાઇવરોને મદદ કરો",
    addAtPump: "📍 હું અત્યારે પંપ પર છું — મારું લોકેશન લો",
    addOnMap: "🗺️ નકશા પર જગ્યા પસંદ કરો",
    addNameLabel: "પંપનું નામ (દા.ત. HP CNG, સાગર રોડ)",
    addNamePh: "નામ લખો (ખાલી પણ ચાલશે)",
    addSave: "પંપ ઉમેરો ✅",
    cancel: "રદ કરો",
    mapHint: "👇 પંપની જગ્યાએ નકશો દબાવો",
    firstReportQ: "ત્યાં અત્યારે CNG મળે છે?",
    skip: "પછી કહીશ",
    added: "નવો પંપ ઉમેરાયો! 🎉",
    emptyList: "કંઈ મળ્યું નહીં. શોધ બદલો કે ➕ થી પંપ ઉમેરો.",
    geoFail: "લોકેશન ન મળ્યું — ઉપર શોધમાંથી શહેર શોધો",
    reports: "રિપોર્ટ",
    history: "પાછલા રિપોર્ટ",
    locating: "લોકેશન લેવાય છે…",
    followOn: "🛰️ લાઇવ મોડ ચાલુ — નકશો તમારી સાથે ચાલશે",
    followOff: "લાઇવ મોડ બંધ",
    fuelName: "પેટ્રોલ પંપ",
    candSub: "પેટ્રોલ પંપ (OSM માંથી) — CNG ની ખાતરી નથી",
    candQ: "શું અહીં CNG મળે છે?",
    candYes: "હા, અહીં CNG મળે છે ✅",
    candNo: "ના, ફક્ત પેટ્રોલ/ડીઝલ ❌",
    candSkip: "ખબર નથી",
    queueQ: "લાઇન કેટલી લાંબી છે?",
    mins: "મિનિટ",
    hourPlus: "કલાક+",
    priceUnknown: "💰 ભાવ ખબર નથી",
    priceLabel: "💰 CNG ભાવ",
    setPrice: "ભાવ જણાવો ✏️",
    priceSave: "ભાવ સેવ કરો ✅",
    open24yes: "🌙 રાત્રે ખુલ્લું",
    open24no: "🌙 રાત્રે બંધ",
    open24unknown: "🌙 રાતની ખબર નથી",
    openYes: "ખુલ્લું",
    openNo: "બંધ",
    share: "📲 WhatsApp પર મોકલો",
    shareStatus: "CNG સાથી પર જોયું:",
    routeHint: "પહેલા ઉપર મંજિલનું નામ લખો, પછી 🛣️ દબાવો",
    routeFail: "રસ્તો ન મળ્યો — શહેરનું નામ તપાસો",
    onRoute: "CNG પંપ રસ્તા પર",
    maxGap: "સૌથી મોટો ગેપ",
    routeOff: "રૂટ કાઢી નાખ્યો",
    kmUnit: "કિમી",
    mUnit: "મી",
    rangeAll: "બધા",
    drivers: "ડ્રાઇવર",
    newPumpDefault: "CNG પંપ (નવો)",
    sideAhead: "🧭 સીધા આગળ આ જ રસ્તે",
    sideLeft: "🧭 ડાબી બાજુ — તમારી બાજુ ✅",
    sideRight: "🧭 જમણી બાજુ — સામેની બાજુ, યુ-ટર્ન લાગી શકે",
    sideBehind: "🧭 તમારી પાછળ",
    sideSameShort: "તમારી બાજુ ✅",
    sideOppShort: "સામેની બાજુ ↩️",
    sideBehindShort: "પાછળ",
    nextPump: "આગળનું CNG",
    outOfRange: "રેન્જની બહાર!",
  },
};

const LS = {
  reports: "cngsaathi_reports",
  userStations: "cngsaathi_user_stations",
  lang: "cngsaathi_lang",
  noCng: "cngsaathi_no_cng",
  prices: "cngsaathi_prices",
  open24: "cngsaathi_open24",
  outbox: "cngsaathi_outbox",
  addr: "cngsaathi_addr",
};

const state = {
  lang: localStorage.getItem(LS.lang) || "hi",
  reports: JSON.parse(localStorage.getItem(LS.reports) || "{}"),
  userStations: JSON.parse(localStorage.getItem(LS.userStations) || "[]"),
  pos: null,
  query: "",
  map: null,
  cluster: null,
  userMarker: null,
  pickingOnMap: false,
  watchId: null,
  follow: false,
  wakeLock: null,
  accCircle: null,
  heading: null,
  nextPumpId: null,
  noCng: JSON.parse(localStorage.getItem("cngsaathi_no_cng") || "[]"),
  prices: JSON.parse(localStorage.getItem("cngsaathi_prices") || "{}"),
  open24: JSON.parse(localStorage.getItem("cngsaathi_open24") || "{}"),
  fuelCache: new Map(FUEL_STATIONS.map(([id, lat, lon, name]) => [id, { id, lat, lon, name }])),
  fuelCluster: null,
  fuelMarkers: new Map(),
  rangeKm: 0,
  routeLine: null,
  routeSet: null,
};

const t = (k) => STR[state.lang]?.[k] ?? STR.hi[k] ?? k;
const $ = (id) => document.getElementById(id);

if (!localStorage.getItem("cngsaathi_device")) {
  localStorage.setItem("cngsaathi_device", crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
}
const DEVICE = localStorage.getItem("cngsaathi_device");

function allStations() {
  return SEED_STATIONS.concat(state.userStations);
}
function stationById(id) {
  return allStations().find((s) => s.id === id);
}

function saveReports() { localStorage.setItem(LS.reports, JSON.stringify(state.reports)); }
function saveUserStations() { localStorage.setItem(LS.userStations, JSON.stringify(state.userStations)); }

/* ---------- server sync (offline-first) ---------- */

const API_BASE = window.CNG_API_BASE || "";
let outbox = JSON.parse(localStorage.getItem(LS.outbox) || "[]");

function apiPost(pathname, payload) {
  fetch(API_BASE + pathname, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
    .then((r) => { if (!r.ok) throw 0; })
    .catch(() => {
      outbox.push([pathname, payload]);
      localStorage.setItem(LS.outbox, JSON.stringify(outbox));
    });
}

function flushOutbox() {
  if (!outbox.length) return;
  const items = outbox;
  outbox = [];
  localStorage.setItem(LS.outbox, "[]");
  items.forEach(([p, pl]) => apiPost(p, pl));
}

async function syncPull() {
  let d;
  try {
    d = await (await fetch(API_BASE + "/api/data")).json();
  } catch { return; }
  Object.entries(d.reports || {}).forEach(([id, arr]) => {
    const seen = new Set((state.reports[id] || []).map((r) => r.t + "|" + r.s));
    const merged = (state.reports[id] || []).concat(arr.filter((r) => !seen.has(r.t + "|" + r.s)));
    merged.sort((a, b) => a.t - b.t);
    state.reports[id] = merged.slice(-20);
  });
  saveReports();
  let newStations = false;
  (d.stations || []).forEach((s) => {
    if (!stationById(s.id)) { state.userStations.push(s); newStations = true; removeCandidate(s.id); }
  });
  if (newStations) saveUserStations();
  (d.nocng || []).forEach((id) => {
    if (!state.noCng.includes(id)) { state.noCng.push(id); removeCandidate(id); }
  });
  localStorage.setItem(LS.noCng, JSON.stringify(state.noCng));
  Object.entries(d.prices || {}).forEach(([id, p]) => {
    if (!state.prices[id] || p.t > state.prices[id].t) state.prices[id] = p;
  });
  localStorage.setItem(LS.prices, JSON.stringify(state.prices));
  state.open24 = Object.assign({}, state.open24, d.open24 || {});
  localStorage.setItem(LS.open24, JSON.stringify(state.open24));
  refresh();
}

window.addEventListener("online", () => { flushOutbox(); syncPull(); });
setInterval(() => { flushOutbox(); syncPull(); }, 60000);

function latestReport(id) {
  const r = state.reports[id];
  return r && r.length ? r[r.length - 1] : null;
}

function addReport(id, status, q) {
  if (!state.reports[id]) state.reports[id] = [];
  const rep = { s: status, t: Date.now(), d: DEVICE.slice(0, 6) };
  if (q) rep.q = q;
  state.reports[id].push(rep);
  if (state.reports[id].length > 20) state.reports[id] = state.reports[id].slice(-20);
  saveReports();
  apiPost("/api/report", { station: id, s: status, q: q || null, t: rep.t, d: DEVICE });
  toast(t("thanks"));
  refresh();
}

/* ---------- formatting ---------- */

function ageText(ts) {
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 2) return t("justNow");
  if (m < 60) return `${m} ${t("minAgo")}`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} ${t("hrAgo")}`;
  return `${Math.round(h / 24)} ${t("dayAgo")}`;
}

function bearingDeg(a, b) {
  const d = Math.PI / 180;
  const y = Math.sin((b.lon - a.lon) * d) * Math.cos(b.lat * d);
  const x = Math.cos(a.lat * d) * Math.sin(b.lat * d) -
    Math.sin(a.lat * d) * Math.cos(b.lat * d) * Math.cos((b.lon - a.lon) * d);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

/* Which side of the (left-hand-traffic) road a pump is on, relative to travel heading */
function sideOf(s) {
  if (state.heading == null || !state.pos) return null;
  const rel = (bearingDeg(state.pos, s) - state.heading + 360) % 360;
  if (rel < 30 || rel > 330) return "ahead";
  if (rel < 150) return "right";
  if (rel <= 210) return "behind";
  return "left";
}

function haversineKm(a, b) {
  const R = 6371, d = Math.PI / 180;
  const dLat = (b.lat - a.lat) * d, dLon = (b.lon - a.lon) * d;
  const x = Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * d) * Math.cos(b.lat * d) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

function distText(s) {
  if (!state.pos) return "";
  const km = haversineKm(state.pos, s);
  if (km < 1) return `${Math.round(km * 1000)} ${t("mUnit")}`;
  return `${km < 10 ? km.toFixed(1) : Math.round(km)} ${t("kmUnit")}`;
}

const STATUS_KEY = { yes: "statusYes", no: "statusNo", queue: "statusQueue" };
const STATUS_EMOJI = { yes: "🟢", no: "🔴", queue: "🟠" };
const FRESH_MS = 24 * 3600 * 1000;

function statusInfo(id) {
  const r = latestReport(id);
  if (!r) return { cls: "none", html: `<span class="s-none">${t("statusNone")}</span>` };
  const stale = Date.now() - r.t > FRESH_MS;
  const fresh = state.reports[id].filter((x) => Date.now() - x.t < FRESH_MS);
  const nDrivers = new Set(fresh.map((x) => x.d || "x" + x.t)).size;
  const cls = stale ? "none" : r.s;
  const qtxt = r.s === "queue" && r.q ? ` (~${r.q === 60 ? "1 " + t("hourPlus") : r.q + " " + t("mins")})` : "";
  const trust = nDrivers ? ` · ${nDrivers} ${t("drivers")}` : " · " + t("old");
  return {
    cls,
    html: `<span class="s-${r.s}">${t(STATUS_KEY[r.s])}${qtxt}</span>` +
      ` <span class="age">· ${ageText(r.t)}${trust}</span>`,
  };
}

/* ---------- list ---------- */

function visibleStations() {
  let list = allStations();
  if (state.query) {
    const q = state.query.toLowerCase();
    list = list.filter((s) =>
      (s.name + " " + s.brand + " " + s.place).toLowerCase().includes(q));
  }
  if (state.pos) {
    list.sort((a, b) => haversineKm(state.pos, a) - haversineKm(state.pos, b));
  } else {
    list.sort((a, b) => {
      const ra = latestReport(a.id), rb = latestReport(b.id);
      if (!!ra !== !!rb) return ra ? -1 : 1;
      if (ra && rb && ra.t !== rb.t) return rb.t - ra.t;
      return a.name.localeCompare(b.name);
    });
  }
  return list;
}

function esc(x) {
  return String(x).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- map ---------- */

function ensureMap() {
  if (state.map) return;
  state.map = L.map("map", { zoomControl: true }).setView(
    state.pos ? [state.pos.lat, state.pos.lon] : [22.8, 79.5],
    state.pos ? 12 : 5);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(state.map);
  state.cluster = L.markerClusterGroup({ maxClusterRadius: 45 });
  state.map.addLayer(state.cluster);
  state.map.on("click", (e) => {
    if (!state.pickingOnMap) return;
    state.pickingOnMap = false;
    document.querySelector(".map-hint")?.remove();
    openAddNameSheet({ lat: e.latlng.lat, lon: e.latlng.lng });
  });
  state.map.on("dragstart", () => { if (state.follow) stopFollow(false); });
  rebuildMarkers();
  buildFuelLayer();
}

/* ---------- unverified fuel pumps (bundled OSM snapshot) ---------- */

function buildFuelLayer(filterSet) {
  if (state.fuelCluster) state.map.removeLayer(state.fuelCluster);
  state.fuelMarkers = new Map();
  state.fuelCluster = L.markerClusterGroup({
    chunkedLoading: true,
    maxClusterRadius: 55,
    iconCreateFunction: (cluster) => L.divIcon({
      className: "",
      html: `<div class="fuel-cluster">${cluster.getChildCount()}</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    }),
  });
  const known = new Set(allStations().map((s) => s.id));
  const hidden = new Set(state.noCng);
  const icon = L.divIcon({ className: "", html: '<div class="fuel-dot">?</div>', iconSize: [16, 16], iconAnchor: [8, 8] });
  const markers = [];
  state.fuelCache.forEach((c) => {
    if (known.has(c.id) || hidden.has(c.id)) return;
    if (filterSet && !filterSet.has(c.id)) return;
    const m = L.marker([c.lat, c.lon], { icon });
    m.on("click", () => openCandidateSheet(c.id));
    state.fuelMarkers.set(c.id, m);
    markers.push(m);
  });
  state.fuelCluster.addLayers(markers);
  state.map.addLayer(state.fuelCluster);
}

function removeCandidate(id) {
  const m = state.fuelMarkers.get(id);
  if (m) { state.fuelCluster.removeLayer(m); state.fuelMarkers.delete(id); }
}

function openCandidateSheet(id) {
  const c = state.fuelCache.get(id);
  if (!c) return;
  openSheet(`
    <h2>${esc(c.name || t("fuelName"))}</h2>
    <p class="sub" id="addrLine" data-for="${id}">📍 …</p>
    <p class="sub">${t("candSub")}</p>
    <p class="sheet-status">${t("candQ")}</p>
    <div class="big-btns">
      <button class="btn-yes" data-act="cand-yes" data-id="${id}">${t("candYes")}</button>
      <button class="btn-no" data-act="cand-no" data-id="${id}">${t("candNo")}</button>
      <button class="btn-plain" data-act="close">${t("candSkip")}</button>
    </div>
  `);
  fillAddress(id, c.lat, c.lon);
}

const DOT_COLOR = { yes: "#2ecc71", no: "#ff5d52", queue: "#f5a623", none: "#ffd23f" };

function rebuildMarkers() {
  if (!state.cluster) return;
  state.cluster.clearLayers();
  visibleStations().forEach((s) => {
    if (state.routeSet && !state.routeSet.has(s.id)) return;
    const st = statusInfo(s.id);
    const dim = state.rangeKm && state.pos && haversineKm(state.pos, s) > state.rangeKm;
    const icon = L.divIcon({
      className: "",
      html: `<div class="dot-icon" style="width:18px;height:18px;background:${DOT_COLOR[st.cls]};opacity:${dim ? 0.3 : 1}"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });
    const m = L.marker([s.lat, s.lon], { icon });
    m.on("click", () => openStationSheet(s.id));
    state.cluster.addLayer(m);
  });
}

function updateUserMarker(coords) {
  const ll = [coords.latitude, coords.longitude];
  if (!state.userMarker) {
    state.userMarker = L.circleMarker(ll, {
      radius: 8, color: "#fff", weight: 2, fillColor: "#2f80ed", fillOpacity: 1,
    }).addTo(state.map);
    state.accCircle = L.circle(ll, {
      radius: coords.accuracy || 0, color: "#2f80ed", weight: 1, fillColor: "#2f80ed", fillOpacity: 0.12,
    }).addTo(state.map);
  } else {
    state.userMarker.setLatLng(ll);
    state.accCircle.setLatLng(ll).setRadius(coords.accuracy || 0);
  }
}

const addrCache = JSON.parse(localStorage.getItem(LS.addr) || "{}");

async function fillAddress(id, lat, lon) {
  const set = (txt) => {
    const el = document.getElementById("addrLine");
    if (el && el.dataset.for === id) el.textContent = "📍 " + txt;
  };
  if (addrCache[id]) { set(addrCache[id]); return; }
  try {
    const r = await (await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=16&accept-language=${state.lang === "hi" ? "hi,en" : "en"}`
    )).json();
    const a = r.address || {};
    const parts = [...new Set([
      a.road, a.neighbourhood || a.suburb || a.village || a.town,
      a.city || a.town || a.state_district || a.county, a.state,
    ].filter(Boolean))].slice(0, 3);
    const txt = parts.join(", ") || (r.display_name || "").split(",").slice(0, 3).join(",");
    if (!txt) return;
    addrCache[id] = txt;
    localStorage.setItem(LS.addr, JSON.stringify(addrCache));
    set(txt);
  } catch {}
}

async function geocode(q) {
  try {
    const res = await (await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&q=${encodeURIComponent(q)}`)).json();
    return res.length ? { lat: +res[0].lat, lon: +res[0].lon } : null;
  } catch { return null; }
}

async function flyToSearch(q) {
  const hits = visibleStations();
  if (state.query && hits.length) {
    state.map.flyTo([hits[0].lat, hits[0].lon], 13, { duration: 1.2 });
    return;
  }
  if (!q) return;
  const g = await geocode(q);
  if (!g) { toast(t("emptyList")); return; }
  state.query = "";
  $("searchInput").value = "";
  refresh();
  state.map.flyTo([g.lat, g.lon], 12, { duration: 1.2 });
}

/* ---------- route mode ---------- */

function clearRoute() {
  if (state.routeLine) { state.map.removeLayer(state.routeLine); state.routeLine = null; }
  const had = !!state.routeSet;
  state.routeSet = null;
  $("routeBtn").classList.remove("active");
  if (had) { buildFuelLayer(); refresh(); }
}

async function routeTo(q) {
  const from = state.pos || { lat: state.map.getCenter().lat, lon: state.map.getCenter().lng };
  const g = await geocode(q);
  if (!g) { toast(t("routeFail")); return; }
  let r;
  try {
    r = await (await fetch(`https://router.project-osrm.org/route/v1/driving/${from.lon},${from.lat};${g.lon},${g.lat}?overview=full&geometries=geojson`)).json();
  } catch { toast(t("routeFail")); return; }
  if (!r.routes?.length) { toast(t("routeFail")); return; }
  clearRoute();
  const coords = r.routes[0].geometry.coordinates.map(([lo, la]) => [la, lo]);
  const stride = Math.max(1, Math.floor(coords.length / 500));
  const pts = coords.filter((_, i) => i % stride === 0);
  const cosLat = Math.cos((pts[0][0] * Math.PI) / 180);
  const TH = 4 / 111, TH2 = TH * TH;
  let minLa = Infinity, maxLa = -Infinity, minLo = Infinity, maxLo = -Infinity;
  pts.forEach(([la, lo]) => {
    minLa = Math.min(minLa, la); maxLa = Math.max(maxLa, la);
    minLo = Math.min(minLo, lo); maxLo = Math.max(maxLo, lo);
  });
  const nearIdx = (lat, lon) => {
    if (lat < minLa - TH || lat > maxLa + TH || lon < minLo - TH || lon > maxLo + TH) return -1;
    let best = Infinity, bi = -1;
    for (let i = 0; i < pts.length; i++) {
      const dla = lat - pts[i][0], dlo = (lon - pts[i][1]) * cosLat;
      const d2 = dla * dla + dlo * dlo;
      if (d2 < best) { best = d2; bi = i; }
    }
    return best < TH2 ? bi : -1;
  };
  const cngSet = new Set(), fuelSet = new Set(), idxs = [];
  allStations().forEach((s) => {
    const i = nearIdx(s.lat, s.lon);
    if (i >= 0) { cngSet.add(s.id); idxs.push(i); }
  });
  state.fuelCache.forEach((c) => {
    if (nearIdx(c.lat, c.lon) >= 0) fuelSet.add(c.id);
  });
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum[i] = cum[i - 1] + haversineKm({ lat: pts[i - 1][0], lon: pts[i - 1][1] }, { lat: pts[i][0], lon: pts[i][1] });
  }
  let maxGap = 0, prev = 0;
  [...new Set(idxs)].sort((a, b) => a - b).forEach((i) => {
    maxGap = Math.max(maxGap, cum[i] - prev);
    prev = cum[i];
  });
  maxGap = Math.max(maxGap, cum[cum.length - 1] - prev);
  state.routeSet = cngSet;
  state.routeLine = L.polyline(coords, { color: "#2f80ed", weight: 5, opacity: 0.85 }).addTo(state.map);
  state.map.fitBounds(state.routeLine.getBounds(), { padding: [40, 40] });
  buildFuelLayer(fuelSet);
  refresh();
  $("routeBtn").classList.add("active");
  toast(`${cngSet.size} ${t("onRoute")} · ${t("maxGap")} ${Math.round(maxGap)} ${t("kmUnit")}`);
}

/* ---------- bottom sheet ---------- */

function openSheet(html) {
  $("sheet").innerHTML = html;
  $("sheet").classList.remove("hidden");
  $("sheetBackdrop").classList.remove("hidden");
}
function closeSheet() {
  $("sheet").classList.add("hidden");
  $("sheetBackdrop").classList.add("hidden");
}

function openStationSheet(id) {
  const s = stationById(id);
  if (!s) return;
  const st = statusInfo(id);
  const hist = (state.reports[id] || []).slice(-5).reverse();
  const p = state.prices[id];
  const priceTxt = p ? `${t("priceLabel")}: ₹${p.price}/kg <span class="age">· ${ageText(p.t)}</span>` : t("priceUnknown");
  const v = state.open24[id];
  const nightTxt = !v || v.yes + v.no === 0 ? t("open24unknown")
    : v.yes >= v.no ? `${t("open24yes")} <span class="age">(${v.yes}✓)</span>`
    : `${t("open24no")} <span class="age">(${v.no}✓)</span>`;
  openSheet(`
    <h2>${esc(s.name)}</h2>
    <p class="sub" id="addrLine" data-for="${id}">${esc(s.place) || "📍 …"} ${distText(s) ? "· " + distText(s) : ""}</p>
    <p class="sheet-status">${st.html}</p>
    ${(() => { const sd = sideOf(s); return sd ? `<p class="side-line">${t({ ahead: "sideAhead", left: "sideLeft", right: "sideRight", behind: "sideBehind" }[sd])}</p>` : ""; })()}
    <div class="big-btns">
      <button class="btn-yes" data-act="yes" data-id="${id}">${t("statusYes")}</button>
      <button class="btn-no" data-act="no" data-id="${id}">${t("statusNo")}</button>
      <button class="btn-queue" data-act="queue" data-id="${id}">${t("statusQueue")}</button>
    </div>
    <div class="row-btns">
      <button class="btn-nav" data-act="nav" data-id="${id}">${t("btnNav")}</button>
      <button class="btn-share" data-act="share" data-id="${id}">${t("share")}</button>
    </div>
    <div class="info-row">
      <span>${priceTxt}</span>
      <button class="mini-btn" data-act="price-edit" data-id="${id}">${t("setPrice")}</button>
    </div>
    <div class="info-row">
      <span>${nightTxt}</span>
      <span class="mini-group">
        <button class="mini-btn" data-act="o24-yes" data-id="${id}">${t("openYes")}</button>
        <button class="mini-btn" data-act="o24-no" data-id="${id}">${t("openNo")}</button>
      </span>
    </div>
    ${hist.length ? `<div class="report-history"><h3>${t("history")}</h3><ul>` +
      hist.map((r) => `<li>${STATUS_EMOJI[r.s]} ${t(STATUS_KEY[r.s]).replace(/^..\s*/, "")}${r.q ? ` (~${r.q} ${t("mins")})` : ""} · ${ageText(r.t)}</li>`).join("") +
      `</ul></div>` : ""}
  `);
  if (!s.place) fillAddress(id, s.lat, s.lon);
}

function openQueueSheet(id) {
  const s = stationById(id);
  openSheet(`
    <h2>${esc(s ? s.name : "")}</h2>
    <p class="sheet-status">${t("queueQ")}</p>
    <div class="big-btns">
      <button class="btn-queue" data-act="queue-q" data-id="${id}" data-q="15">~15 ${t("mins")}</button>
      <button class="btn-queue" data-act="queue-q" data-id="${id}" data-q="30">~30 ${t("mins")}</button>
      <button class="btn-queue" data-act="queue-q" data-id="${id}" data-q="60">1 ${t("hourPlus")}</button>
      <button class="btn-plain" data-act="queue-q" data-id="${id}" data-q="">${t("candSkip")}</button>
    </div>
  `);
}

function openPriceSheet(id) {
  const s = stationById(id);
  openSheet(`
    <h2>${esc(s ? s.name : "")}</h2>
    <label>${t("priceLabel")} (₹/kg)</label>
    <input type="number" id="priceInput" inputmode="decimal" min="30" max="200" step="0.01" placeholder="94.50">
    <div class="big-btns" style="margin-top:14px">
      <button class="btn-yes" data-act="price-save" data-id="${id}">${t("priceSave")}</button>
      <button class="btn-plain" data-act="close">${t("cancel")}</button>
    </div>
  `);
  setTimeout(() => $("priceInput")?.focus(), 100);
}

/* ---------- add station ---------- */

function openAddSheet() {
  openSheet(`
    <h2>${t("addTitle")}</h2>
    <p class="sub">${t("addSub")}</p>
    <div class="big-btns">
      <button class="btn-yes" data-act="add-gps">${t("addAtPump")}</button>
      <button class="btn-plain" data-act="add-map">${t("addOnMap")}</button>
      <button class="btn-plain" data-act="close">${t("cancel")}</button>
    </div>
  `);
}

function openAddNameSheet(loc) {
  openSheet(`
    <h2>${t("addTitle")}</h2>
    <label>${t("addNameLabel")}</label>
    <input type="text" id="newPumpName" placeholder="${t("addNamePh")}" maxlength="60">
    <div class="big-btns" style="margin-top:14px">
      <button class="btn-yes" data-act="add-save" data-lat="${loc.lat}" data-lon="${loc.lon}">${t("addSave")}</button>
      <button class="btn-plain" data-act="close">${t("cancel")}</button>
    </div>
  `);
  setTimeout(() => $("newPumpName")?.focus(), 100);
}

function saveNewStation(lat, lon, name, id) {
  const s = {
    id: id || "u" + Date.now(),
    name: name || t("newPumpDefault"),
    brand: "",
    lat: +(+lat).toFixed(6),
    lon: +(+lon).toFixed(6),
    place: "",
    src: "user",
  };
  state.userStations.push(s);
  saveUserStations();
  apiPost("/api/station", s);
  toast(t("added"));
  openSheet(`
    <h2>${esc(s.name)}</h2>
    <p class="sheet-status">${t("firstReportQ")}</p>
    <div class="big-btns">
      <button class="btn-yes" data-act="yes" data-id="${s.id}">${t("statusYes")}</button>
      <button class="btn-no" data-act="no" data-id="${s.id}">${t("statusNo")}</button>
      <button class="btn-queue" data-act="queue" data-id="${s.id}">${t("statusQueue")}</button>
      <button class="btn-plain" data-act="close">${t("skip")}</button>
    </div>
  `);
  refresh();
}

/* ---------- geolocation ---------- */

function requestLocation(fromButton) {
  if (!navigator.geolocation) { $("geoBanner").classList.remove("hidden"); return; }
  if (fromButton) toast(t("locating"));
  navigator.geolocation.getCurrentPosition(
    (p) => {
      state.pos = { lat: p.coords.latitude, lon: p.coords.longitude };
      $("geoBanner").classList.add("hidden");
      if (state.map) {
        updateUserMarker(p.coords);
        state.map.setView([state.pos.lat, state.pos.lon], 12);
      }
      refresh();
    },
    () => {
      $("geoBanner").classList.remove("hidden");
      if (fromButton) toast(t("geoFail"));
    },
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 120000 }
  );
}

/* ---------- live follow mode ---------- */

async function requestWakeLock() {
  try { state.wakeLock = await navigator.wakeLock?.request("screen"); } catch {}
}
function releaseWakeLock() {
  try { state.wakeLock?.release(); } catch {}
  state.wakeLock = null;
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && state.follow) requestWakeLock();
});

function onWatchPos(p) {
  const first = !state.pos;
  state.pos = { lat: p.coords.latitude, lon: p.coords.longitude };
  if (p.coords.speed > 2 && p.coords.heading != null && !isNaN(p.coords.heading)) {
    state.heading = p.coords.heading;
  }
  $("geoBanner").classList.add("hidden");
  updateUserMarker(p.coords);
  if (state.follow) {
    if (first) state.map.setView([state.pos.lat, state.pos.lon], Math.max(state.map.getZoom(), 14));
    else state.map.panTo([state.pos.lat, state.pos.lon]);
  }
  updateNextPump();
}

function updateNextPump() {
  const el = $("nextPump");
  if (!el) return;
  if (!state.follow || !state.pos) { el.classList.add("hidden"); state.nextPumpId = null; return; }
  let best = null, bestScore = Infinity;
  allStations().forEach((s) => {
    const r = latestReport(s.id);
    if (r && r.s === "no" && Date.now() - r.t < FRESH_MS) return;
    const d = haversineKm(state.pos, s);
    if (d > 100) return;
    const side = sideOf(s);
    const penalty = side === "right" ? 1.6 : side === "behind" ? 2.5 : 1;
    const score = d * penalty;
    if (score < bestScore) { bestScore = score; best = { s, d, side }; }
  });
  if (!best) { el.classList.add("hidden"); state.nextPumpId = null; return; }
  state.nextPumpId = best.s.id;
  const sideTxt = best.side == null ? "" :
    best.side === "right" ? " · " + t("sideOppShort") :
    best.side === "behind" ? " · " + t("sideBehindShort") : " · " + t("sideSameShort");
  const over = state.rangeKm && best.d > state.rangeKm ? " ⚠️ " + t("outOfRange") : "";
  const km = best.d < 10 ? best.d.toFixed(1) : Math.round(best.d);
  el.innerHTML = `⛽ ${t("nextPump")}: <b>${esc(best.s.name)}</b> · ${km} ${t("kmUnit")}${sideTxt}${over}`;
  el.classList.remove("hidden");
}

function startFollow() {
  if (!navigator.geolocation) { toast(t("geoFail")); return; }
  state.follow = true;
  $("locateBtn").classList.add("active");
  toast(t("followOn"));
  requestWakeLock();
  if (state.watchId == null) {
    state.watchId = navigator.geolocation.watchPosition(
      onWatchPos,
      () => { toast(t("geoFail")); stopFollow(true); },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 20000 }
    );
  }
  if (state.pos) state.map.setView([state.pos.lat, state.pos.lon], Math.max(state.map.getZoom(), 14));
}

function stopFollow(full) {
  state.follow = false;
  $("locateBtn").classList.remove("active");
  releaseWakeLock();
  updateNextPump();
  if (full && state.watchId != null) {
    navigator.geolocation.clearWatch(state.watchId);
    state.watchId = null;
  }
}

/* ---------- misc UI ---------- */

let toastTimer;
function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
}

const LANGS = [["hi", "हिन्दी", "हिं"], ["en", "English", "EN"], ["mr", "मराठी", "मरा"], ["gu", "ગુજરાતી", "ગુજ"]];

function applyLang() {
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  $("langBtn").textContent = (LANGS.find(([c]) => c === state.lang) || LANGS[0])[2];
  document.documentElement.lang = state.lang;
}

function openLangSheet() {
  openSheet(`
    <h2>भाषा / Language</h2>
    <div class="big-btns">
      ${LANGS.map(([c, n]) => `<button class="${c === state.lang ? "btn-yes" : "btn-plain"}" data-act="lang" data-lang="${c}">${n}</button>`).join("")}
    </div>
  `);
}

function refresh() {
  rebuildMarkers();
}

/* ---------- events ---------- */

function handleAction(btn) {
  const act = btn.dataset.act, id = btn.dataset.id;
  if (act === "yes" || act === "no") {
    addReport(id, act);
    closeSheet();
  } else if (act === "queue") {
    openQueueSheet(id);
  } else if (act === "queue-q") {
    addReport(id, "queue", +btn.dataset.q || null);
    closeSheet();
  } else if (act === "share") {
    const s = stationById(id);
    const st = latestReport(id);
    const line = st ? t(STATUS_KEY[st.s]) : t("statusNone");
    const txt = `${t("shareStatus")}\n⛽ ${s.name}\n${line}\nhttps://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, "_blank");
  } else if (act === "price-edit") {
    openPriceSheet(id);
  } else if (act === "price-save") {
    const val = +$("priceInput").value;
    if (val > 30 && val < 200) {
      state.prices[id] = { price: val, t: Date.now() };
      localStorage.setItem(LS.prices, JSON.stringify(state.prices));
      apiPost("/api/price", { station: id, price: val, t: Date.now(), d: DEVICE });
      toast(t("thanks"));
    }
    closeSheet();
  } else if (act === "o24-yes" || act === "o24-no") {
    const v = (state.open24[id] ||= { yes: 0, no: 0 });
    act === "o24-yes" ? v.yes++ : v.no++;
    localStorage.setItem(LS.open24, JSON.stringify(state.open24));
    apiPost("/api/open24", { station: id, val: act === "o24-yes", t: Date.now(), d: DEVICE });
    toast(t("thanks"));
    openStationSheet(id);
  } else if (act === "nav") {
    const s = stationById(id);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}`, "_blank");
  } else if (act === "add-gps") {
    if (!navigator.geolocation) { toast(t("geoFail")); return; }
    toast(t("locating"));
    navigator.geolocation.getCurrentPosition(
      (p) => openAddNameSheet({ lat: p.coords.latitude, lon: p.coords.longitude }),
      () => toast(t("geoFail")),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  } else if (act === "add-map") {
    closeSheet();
    state.pickingOnMap = true;
    const hint = document.createElement("div");
    hint.className = "map-hint";
    hint.textContent = t("mapHint");
    $("mapView").appendChild(hint);
  } else if (act === "add-save") {
    saveNewStation(btn.dataset.lat, btn.dataset.lon, $("newPumpName").value.trim());
  } else if (act === "cand-yes") {
    const c = state.fuelCache.get(id);
    if (c) { saveNewStation(c.lat, c.lon, c.name, c.id); removeCandidate(id); }
  } else if (act === "cand-no") {
    if (!state.noCng.includes(id)) state.noCng.push(id);
    localStorage.setItem(LS.noCng, JSON.stringify(state.noCng));
    apiPost("/api/nocng", { station: id, t: Date.now(), d: DEVICE });
    toast(t("thanks"));
    closeSheet();
    removeCandidate(id);
  } else if (act === "lang") {
    state.lang = btn.dataset.lang;
    localStorage.setItem(LS.lang, state.lang);
    applyLang();
    refresh();
    closeSheet();
  } else if (act === "close") {
    closeSheet();
  }
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (btn) { handleAction(btn); return; }
});

$("searchInput").addEventListener("input", (e) => {
  state.query = e.target.value.trim();
  refresh();
});

$("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.target.blur();
    flyToSearch(e.target.value.trim());
  }
});

$("geoBtn").addEventListener("click", () => requestLocation(true));
$("routeBtn").addEventListener("click", () => {
  if (state.routeSet || state.routeLine) { clearRoute(); toast(t("routeOff")); return; }
  const q = $("searchInput").value.trim();
  if (!q) { toast(t("routeHint")); return; }
  state.query = "";
  $("searchInput").value = "";
  routeTo(q);
});
$("rangeChips").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const km = +b.dataset.km;
  if (km && !state.pos) requestLocation(true);
  state.rangeKm = km;
  [...$("rangeChips").children].forEach((c) => c.classList.toggle("active", c === b));
  refresh();
});
$("locateBtn").addEventListener("click", () => {
  if (state.follow) { stopFollow(true); toast(t("followOff")); }
  else startFollow();
});
$("addFab").addEventListener("click", openAddSheet);
$("sheetBackdrop").addEventListener("click", closeSheet);
$("nextPump").addEventListener("click", () => { if (state.nextPumpId) openStationSheet(state.nextPumpId); });
$("langBtn").addEventListener("click", openLangSheet);

/* ---------- init ---------- */

applyLang();
ensureMap();
flushOutbox();
syncPull();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
if (navigator.permissions?.query) {
  navigator.permissions.query({ name: "geolocation" }).then(
    (st) => { st.state === "granted" ? requestLocation(false) : $("geoBanner").classList.remove("hidden"); },
    () => $("geoBanner").classList.remove("hidden")
  );
} else {
  $("geoBanner").classList.remove("hidden");
}
