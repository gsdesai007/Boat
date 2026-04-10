import { useState, useEffect, useRef } from "react";

/* ─────────────── DESIGN TOKENS ─────────────── */
const THEME = {
  green: "#2D7A3A",
  greenLight: "#4CAF63",
  greenMuted: "#E8F5E9",
  amber: "#F9A825",
  amberLight: "#FFF8E1",
  soil: "#8D6E63",
  sky: "#1565C0",
  skyLight: "#E3F2FD",
  text: "#1A1A1A",
  muted: "#6B7280",
  bg: "#F7F9F4",
  card: "#FFFFFF",
  border: "#E0E7D8",
};

/* ─────────────── TRANSLATIONS ─────────────── */
const TRANSLATIONS = {
  EN: {
    Dashboard: "Dashboard", Analyze: "Analyze", Market: "Market", History: "History", Chatbot: "Chatbot", Calendar: "Calendar", Yield: "Yield", Profile: "Profile",
    "Analyses Done": "Analyses Done", "Diseases Found": "Diseases Found", "Crops Monitored": "Crops Monitored", "Yield Boost": "Yield Boost",
    "Farm Dashboard": "🌾 Farm Dashboard", "Disease Analyzer": "🔬 Disease Analyzer", "Market Intelligence": "💰 Market Intelligence",
    "Analysis History": "📋 Analysis History", "AI Farm Assistant": "🤖 AI Farm Assistant", "Crop Calendar": "📅 Crop Calendar", "Yield Predictor": "⚖️ Yield Predictor", "Farmer Profile": "👤 Farmer Profile",
    "Welcome Back": "Welcome Back", "Create Account": "Create Account", "Sign In": "Sign In", "Register": "Register",
    "Sign in to access your agricultural dashboard.": "Sign in to access your agricultural dashboard.",
    "Join the smart farming revolution today.": "Join the smart farming revolution today.",
    "Full Name": "Full Name", "Mobile Number": "Mobile Number", "OTP / Password": "OTP / Password",
    "Search Placeholder": "Search farm data or crop advice...", "Offline Mode": "Offline mode",
    Greeting: "Namaste, Arjun Singh", WelcomeText: "Here is what's happening on your farm today.",
    AppBase: "RAITHA", AppAccent: "MITRA", Subtitle: "RaithaMitra Platform"
  },
  KA: {
    Dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", Analyze: "ವಿಶ್ಲೇಷಿಸಿ", Market: "ಮಾರುಕಟ್ಟೆ", History: "ಇತಿಹಾಸ", Chatbot: "ಚಾಟ್ಬಾಟ್", Calendar: "ಕ್ಯಾಲೆಂಡರ್", Yield: "ಇಳುವರಿ", Profile: "ಪ್ರೊಫೈಲ್",
    "Analyses Done": "ವಿಶ್ಲೇಷಣೆಗಳು", "Diseases Found": "ರೋಗಗಳು", "Crops Monitored": "ಬೆಳೆಗಳು", "Yield Boost": "ಇಳುವರಿ",
    "Farm Dashboard": "🌾 ಕೃಷಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "Disease Analyzer": "🔬 ರೋಗ ವಿಶ್ಲೇಷಕ", "Market Intelligence": "💰 ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ",
    "Analysis History": "📋 ವಿಶ್ಲೇಷಣೆ ಇತಿಹಾಸ", "AI Farm Assistant": "🤖 ಕೃಷಿ ಸಹಾಯಕ", "Crop Calendar": "📅 ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್", "Yield Predictor": "⚖️ ಇಳುವರಿ ಮುನ್ಸೂಚನೆ", "Farmer Profile": "👤 ರೈತರ ಪ್ರೊಫೈಲ್",
    "Welcome Back": "ಮತ್ತೆ ಸ್ವಾಗತ", "Create Account": "ಖಾತೆ ರಚಿಸಿ", "Sign In": "ಸೈನ್ ಇನ್", "Register": "ನೋಂದಾಯಿಸಿ",
    "Sign in to access your agricultural dashboard.": "ನಿಮ್ಮ ಕೃಷಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪ್ರವೇಶಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ.",
    "Join the smart farming revolution today.": "ಇಂದೇ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಕ್ರಾಂತಿಗೆ ಸೇರಿ.",
    "Full Name": "ಪೂರ್ಣ ಹೆಸರು", "Mobile Number": "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", "OTP / Password": "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್",
    "Search Placeholder": "ಕೃಷಿ ಡೇಟಾ ಅಥವಾ ಬೆಳೆ ಸಲಹೆಯನ್ನು ಹುಡುಕಿ...", "Offline Mode": "ಆಫ್‌ಲೈನ್ ಮೋಡ್",
    Greeting: "ನಮಸ್ಕಾರ, ಅರ್ಜುನ್ ಸಿಂಗ್", WelcomeText: "Here is what's happening on your farm today. ನಿಮ್ಮ ಜಮೀನಿನ ಇಂದಿನ ವರದಿ ಇಲ್ಲಿದೆ.",
    AppBase: "ರೈತ", AppAccent: "ಮಿತ್ರ", Subtitle: "ರೈತಮಿತ್ರ ವೇದಿಕೆ"
  },
  HI: {
    Dashboard: "डैशबोर्ड", Analyze: "विश्लेषण", Market: "बाज़ार", History: "इतिहास", Chatbot: "चैटबॉट", Calendar: "कैलेंडर", Yield: "उपज", Profile: "प्रोफ़ाइल",
    "Analyses Done": "विश्लेषण पूर्ण", "Diseases Found": "बीमारियां", "Crops Monitored": "फसलें", "Yield Boost": "उपज वृद्धि",
    "Farm Dashboard": "🌾 कृषि डैशबोर्ड", "Disease Analyzer": "🔬 रोग विश्लेषक", "Market Intelligence": "💰 बाज़ार जानकारी",
    "Analysis History": "📋 विश्लेषण इतिहास", "AI Farm Assistant": "🤖 कृषि सहायक", "Crop Calendar": "📅 फसल कैलेंडर", "Yield Predictor": "⚖️ उपज भविष्यवाणी", "Farmer Profile": "👤 किसान प्रोफ़ाइल",
    "Welcome Back": "वापसी पर स्वागत है", "Create Account": "खाता बनाएं", "Sign In": "साइन इन", "Register": "पंजीकरण",
    "Sign in to access your agricultural dashboard.": "अपने कृषि डैशबोर्ड तक पहुंचने के लिए साइन इन करें।",
    "Join the smart farming revolution today.": "आज ही स्मार्ट कृषि क्रांति में शामिल हों।",
    "Full Name": "पूरा नाम", "Mobile Number": "मोबाइल नंबर", "OTP / Password": "पासवर्ड",
    "Search Placeholder": "खेत डेटा या फसल सलाह खोजें...", "Offline Mode": "ऑफ़लाइन मोड",
    Greeting: "नमस्ते, अर्जुन सिंह", WelcomeText: "यहाँ आपके खेत का आज का हाल है।",
    AppBase: "रैथा", AppAccent: "मित्र", Subtitle: "रैथामित्र प्लेटफॉर्म"
  }
};

/* ─────────────── MOCK DATA ─────────────── */
const CROPS = ["Wheat", "Rice", "Tomato", "Maize", "Cotton", "Sugarcane", "Groundnut", "Soybean"];
const DISEASES = [
  { name: "Leaf Blight", confidence: 91, severity: "Severe", crop: "Wheat", color: "#D32F2F" },
  { name: "Powdery Mildew", confidence: 78, severity: "Moderate", crop: "Tomato", color: "#F57C00" },
  { name: "Root Rot", confidence: 65, severity: "Mild", crop: "Rice", color: "#388E3C" },
];
const MARKET = [
  { crop: "Wheat", price: 2180, change: +45, unit: "₹/qtl" },
  { crop: "Rice", price: 2060, change: -20, unit: "₹/qtl" },
  { crop: "Tomato", price: 1450, change: +120, unit: "₹/qtl" },
  { crop: "Maize", price: 1870, change: +30, unit: "₹/qtl" },
  { crop: "Cotton", price: 6200, change: -80, unit: "₹/qtl" },
];
const HISTORY = [
  { id: 1, date: "2025-04-07", crop: "Wheat", disease: "Leaf Blight", severity: "Severe", confidence: 91 },
  { id: 2, date: "2025-04-05", crop: "Tomato", disease: "Powdery Mildew", severity: "Moderate", confidence: 78 },
  { id: 3, date: "2025-04-02", crop: "Rice", disease: "Bacterial Leaf Scorch", severity: "Mild", confidence: 72 },
  { id: 4, date: "2025-03-29", crop: "Maize", disease: "Stem Borer Infestation", severity: "Moderate", confidence: 85 },
];
const CHAT_STARTERS = [
  "When should I irrigate my maize?",
  "What fertilizer for wheat?",
  "How to prevent leaf blight?",
  "Best crop for this season?",
];
const CROP_CALENDAR = {
  Wheat: ["Sow", "–", "–", "Irrigate", "Fertilize", "–", "Harvest", "–", "–", "–", "Prepare", "Prepare"],
  Rice: ["–", "–", "Nursery", "Transplant", "Irrigate", "Fertilize", "–", "Harvest", "–", "–", "–", "–"],
  Tomato: ["Sow", "Transplant", "Irrigate", "Fertilize", "Spray", "Harvest", "Harvest", "–", "–", "Sow", "Transplant", "Irrigate"],
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* ─────────────── UTILITY ─────────────── */
const severityColor = (s) =>
  s === "Severe" ? "#D32F2F" : s === "Moderate" ? "#F57C00" : "#388E3C";

const callClaudeAPI = async (messages, system = "") => {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: system || "You are an expert agricultural advisor for Indian farmers. Give concise, practical advice in English. Use ₹ for currency. Keep responses short and farmer-friendly.",
      messages,
    }),
  });
  const data = await res.json();
  return data.content?.[0]?.text || "Sorry, I could not get a response.";
};

/* ─────────────── GLOSSY ICONS ─────────────── */
function GlossyIcon({ id, active }) {
  const styles = {
    Dashboard: { grad: "linear-gradient(135deg, #00c6ff, #0072ff)", shadow: "rgba(0,114,255,0.4)" },
    Analyze: { grad: "linear-gradient(135deg, #ff0844, #ffb199)", shadow: "rgba(255,8,68,0.4)" },
    Market: { grad: "linear-gradient(135deg, #fceabb, #f8b500)", shadow: "rgba(248,181,0,0.4)" },
    History: { grad: "linear-gradient(135deg, #43e97b, #38f9d7)", shadow: "rgba(67,233,123,0.4)" },
    Calendar: { grad: "linear-gradient(135deg, #b224ef, #7579ff)", shadow: "rgba(117,121,255,0.4)" },
    Yield: { grad: "linear-gradient(135deg, #f09819, #edde5d)", shadow: "rgba(240,152,25,0.4)" }
  };
  const SVGS = {
    Dashboard: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>,
    Analyze: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><circle cx="12" cy="12" r="3" /><path d="m16 16-1.5-1.5" /></svg>,
    Market: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></svg>,
    History: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M15 2H9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" /><path d="M8 13h8" /><path d="M8 17h8" /></svg>,
    Calendar: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
    Yield: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18" /><path d="M3 7h18" /><path d="m5 7 4 9c0 1.1-.9 2-2 2s-2-.9-2-2L5 7Z" /><path d="m19 7-4 9c0 1.1.9 2 2 2s2-.9 2-2l4-9Z" /></svg>
  };
  return (
    <div style={{ width: 38, height: 38, borderRadius: 12, background: active ? styles[id].grad : "transparent", color: active ? "#ffffff" : THEME.muted, boxShadow: active ? `0 4px 12px ${styles[id].shadow}, inset 0 2px 4px rgba(255,255,255,0.3)` : "none", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)" }}>
      {SVGS[id]}
    </div>
  );
}

/* ─────────────── COMPONENTS ─────────────── */

// 1. Navbar
function Navbar({ page, setPage, lang, setLang }) {
  const langs = ["EN", "KA", "HI"];
  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;

  const [logoLang, setLogoLang] = useState("EN");
  useEffect(() => {
    const timer = setInterval(() => {
      setLogoLang(prev => langs[(langs.indexOf(prev) + 1) % langs.length]);
    }, 10000);
    return () => clearInterval(timer);
  }, []);
  const logoT = TRANSLATIONS[logoLang] || TRANSLATIONS.EN;

  const cycleLang = () => {
    const nextIdx = (langs.indexOf(lang) + 1) % langs.length;
    setLang(langs[nextIdx]);
  };

  return (
    <nav style={{ background: THEME.card, color: THEME.text, padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72, position: "sticky", top: 0, zIndex: 100, borderBottom: `1px solid ${THEME.border}` }}>

      <div style={{ display: "flex", alignItems: "center", gap: 32, flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 20, fontWeight: 800, color: THEME.text, transition: "color 1s ease" }}>
          <span style={{ color: THEME.green }}>🌿 {logoT.AppBase}</span>
          <span style={{ color: THEME.amber }}>{logoT.AppAccent}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", background: THEME.bg, borderRadius: 24, padding: "10px 16px", flex: 1, maxWidth: 450, border: `1px solid ${THEME.border}` }}>
          <span style={{ fontSize: 13, marginRight: 12, color: THEME.muted }}>🔍</span>
          <input type="text" placeholder={t["Search Placeholder"]} style={{ border: "none", background: "transparent", outline: "none", width: "100%", fontSize: 14, color: THEME.text }} />
        </div>
      </div>


      <div style={{ display: "flex", gap: 24, alignItems: "center" }}>

        <button style={{ background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={THEME.text} strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9z" /><path d="M13.73 21a2 2 0 01-3.46 0" /></svg>
        </button>

        <button onClick={() => setPage("Chatbot")} style={{ background: "transparent", border: "none", fontSize: 22, cursor: "pointer" }}>
          🤖
        </button>

        <div onClick={cycleLang} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", background: "rgba(0,0,0,0.04)", padding: "6px 12px", borderRadius: 20, transition: "background .2s" }} onMouseEnter={e => e.currentTarget.style.background = "rgba(0,0,0,0.08)"} onMouseLeave={e => e.currentTarget.style.background = "rgba(0,0,0,0.04)"}>
          <span style={{ fontSize: 18 }}>🌐</span>
          <span style={{ fontWeight: 700, fontSize: 13 }}>{lang}</span>
        </div>

        <div onClick={() => setPage("Profile")} style={{ width: 36, height: 36, background: "#1c2b36", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "transform .2s" }} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
          <span style={{ color: THEME.card, fontSize: 16 }}>👤</span>
        </div>
      </div>
    </nav>
  );
}

// 2. Sidebar
function Sidebar({ page, setPage, lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;
  const items = ["Dashboard", "Analyze", "Market", "History", "Calendar", "Yield"];
  return (
    <aside style={{ width: 72, background: THEME.card, borderRight: `1px solid ${THEME.border}`, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 20, gap: 8 }}>
      {items.map((id) => (
        <button key={id} onClick={() => setPage(id)} title={t[id]} style={{ width: 56, height: 56, borderRadius: 16, background: "transparent", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", outline: "none" }}>
          <GlossyIcon id={id} active={page === id} />
        </button>
      ))}
      <div style={{ flex: 1 }} />
    </aside>
  );
}

// 3. DashboardSummary
function DashboardSummary({ lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;
  const stats = [
    { label: t["Analyses Done"], value: "142", icon: "🔬", color: THEME.green },
    { label: t["Diseases Found"], value: "31", icon: "🦠", color: "#D32F2F" },
    { label: t["Crops Monitored"], value: "8", icon: "🌾", color: THEME.amber },
    { label: t["Yield Boost"], value: "+24%", icon: "📈", color: "#1565C0" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 20 }}>
      {stats.map(s => (
        <div key={s.label} style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: "18px 20px", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 28 }}>{s.icon}</div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: THEME.muted, marginTop: 2 }}>{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// 4. WeatherWidget
function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setWeather({
        temp: 28, humidity: 62, wind: 14, condition: "Partly Cloudy", icon: "⛅", forecast: [
          { day: "Today", icon: "⛅", high: 28, low: 21 },
          { day: "Tue", icon: "🌧️", high: 24, low: 19 },
          { day: "Wed", icon: "☀️", high: 32, low: 23 },
          { day: "Thu", icon: "🌤️", high: 30, low: 22 },
        ]
      });
      setLoading(false);
    }, 800);
  }, []);
  if (loading) return <SkeletonCard height={180} />;
  return (
    <div style={{ background: "linear-gradient(135deg, #1565C0 0%, #1976D2 100%)", borderRadius: 16, padding: 20, color: "#fff" }}>
      <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 4 }}>📍 Mysuru, Karnataka</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1 }}>{weather.temp}°C</div>
          <div style={{ fontSize: 14, opacity: 0.85, marginTop: 4 }}>{weather.icon} {weather.condition}</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 16px", fontSize: 13 }}>
          <div>💧 {weather.humidity}%</div>
          <div>💨 {weather.wind} km/h</div>
          <div>🌡️ Humidity</div>
          <div>🌬️ Wind</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        {weather.forecast.map(f => (
          <div key={f.day} style={{ flex: 1, background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "8px 6px", textAlign: "center", fontSize: 12 }}>
            <div style={{ opacity: 0.7 }}>{f.day}</div>
            <div style={{ fontSize: 18, margin: "4px 0" }}>{f.icon}</div>
            <div style={{ fontWeight: 700 }}>{f.high}°</div>
            <div style={{ opacity: 0.65 }}>{f.low}°</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5. SoilDiagnosticsCard
function SoilDiagnosticsCard() {
  const metrics = [
    { label: "pH Level", value: 6.8, max: 14, unit: "", color: THEME.green, ideal: "6.0–7.5" },
    { label: "Nitrogen", value: 42, max: 100, unit: "%", color: "#F57C00", ideal: "40–60%" },
    { label: "Phosphorus", value: 28, max: 100, unit: "%", color: "#1565C0", ideal: "25–45%" },
    { label: "Potassium", value: 67, max: 100, unit: "%", color: "#7B1FA2", ideal: "50–80%" },
    { label: "Moisture", value: 55, max: 100, unit: "%", color: "#00838F", ideal: "40–70%" },
  ];
  return (
    <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>🧪 Soil Diagnostics <span style={{ fontSize: 11, background: THEME.greenMuted, color: THEME.green, padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>Live</span></div>
      {metrics.map(m => (
        <div key={m.label} style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
            <span style={{ fontWeight: 600 }}>{m.label}</span>
            <span style={{ color: THEME.muted }}>{m.value}{m.unit} <span style={{ fontSize: 10 }}>(ideal: {m.ideal})</span></span>
          </div>
          <div style={{ height: 8, background: THEME.bg, borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(m.value / m.max) * 100}%`, background: m.color, borderRadius: 4, transition: "width 1s" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// 6. MLPredictionCard
function MLPredictionCard({ cropType, yieldData }) {
  const pred = { expected: 42, last: 36, boost: 16, model: "Random Forest v2.1", confidence: 87 };
  return (
    <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>🤖 ML Yield Prediction</div>
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 1, background: THEME.greenMuted, borderRadius: 12, padding: 14, textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: THEME.green }}>{pred.expected}</div>
          <div style={{ fontSize: 11, color: THEME.muted }}>qtl/acre (predicted)</div>
        </div>
        <div style={{ flex: 1, background: "#FFF3E0", borderRadius: 12, padding: 14, textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: THEME.amber }}>{pred.last}</div>
          <div style={{ fontSize: 11, color: THEME.muted }}>qtl/acre (last season)</div>
        </div>
      </div>
      <div style={{ background: THEME.bg, borderRadius: 10, padding: 12, fontSize: 13 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ color: THEME.muted }}>Model</span>
          <span style={{ fontWeight: 600 }}>{pred.model}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ color: THEME.muted }}>Confidence</span>
          <span style={{ fontWeight: 600, color: THEME.green }}>{pred.confidence}%</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: THEME.muted }}>Predicted Boost</span>
          <span style={{ fontWeight: 700, color: "#388E3C" }}>+{pred.boost}% ↑</span>
        </div>
      </div>
      <div style={{ marginTop: 12, fontSize: 11, color: THEME.muted, fontStyle: "italic" }}>Trained on 2.3M Indian farm records via Kaggle datasets</div>
    </div>
  );
}

// 7. ImageUploader
function ImageUploader({ onImageUpload }) {
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef();
  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => { setPreview(e.target.result); onImageUpload && onImageUpload(e.target.result); };
    reader.readAsDataURL(file);
  };
  return (
    <div>
      <div onDragOver={e => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }} onClick={() => fileRef.current.click()} style={{ border: `2px dashed ${dragging ? THEME.green : THEME.border}`, borderRadius: 16, padding: 32, textAlign: "center", cursor: "pointer", background: dragging ? THEME.greenMuted : THEME.bg, transition: "all .2s", minHeight: 160, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        {preview ? (
          <img src={preview} alt="crop" style={{ maxHeight: 180, maxWidth: "100%", borderRadius: 10, objectFit: "contain", pointerEvents: "none" }} />
        ) : (
          <div style={{ pointerEvents: "none" }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>📸</div>
            <div style={{ fontWeight: 600, color: THEME.green }}>Drop crop image here</div>
            <div style={{ fontSize: 12, color: THEME.muted, marginTop: 4 }}>or click to browse • JPG, PNG, WEBP</div>
          </div>
        )}
      </div>
      <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />
      {preview && <button onClick={() => { setPreview(null); onImageUpload && onImageUpload(null); }} style={{ marginTop: 8, background: "none", border: "none", color: THEME.muted, cursor: "pointer", fontSize: 13 }}>✕ Remove image</button>}
    </div>
  );
}

// 8. CropSelector
function CropSelector({ value, onChange }) {
  return (
    <div>
      <label style={{ fontSize: 13, fontWeight: 600, color: THEME.muted, display: "block", marginBottom: 6 }}>Select Crop Type</label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {CROPS.map(c => (
          <button key={c} onClick={() => onChange(c)} style={{ padding: "6px 16px", borderRadius: 20, border: `1.5px solid ${value === c ? THEME.green : THEME.border}`, background: value === c ? THEME.greenMuted : "#fff", color: value === c ? THEME.green : THEME.text, fontWeight: value === c ? 700 : 400, cursor: "pointer", fontSize: 13, transition: "all .15s" }}>{c}</button>
        ))}
      </div>
    </div>
  );
}

// 9. RegionSelector
function RegionSelector({ value, onChange }) {
  const regions = ["Karnataka", "Maharashtra", "Punjab", "Andhra Pradesh", "Tamil Nadu", "Rajasthan", "Uttar Pradesh", "Madhya Pradesh"];
  return (
    <div>
      <label style={{ fontSize: 13, fontWeight: 600, color: THEME.muted, display: "block", marginBottom: 6 }}>Region / State</label>
      <select value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${THEME.border}`, fontSize: 13, background: "#fff", color: THEME.text, cursor: "pointer" }}>
        {regions.map(r => <option key={r}>{r}</option>)}
      </select>
    </div>
  );
}

// 10. AnalysisButton + LoadingOverlay
function AnalysisButton({ loading, onClick }) {
  return (
    <button onClick={onClick} disabled={loading} style={{ width: "100%", background: loading ? THEME.muted : THEME.green, color: "#fff", border: "none", padding: "14px 0", borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "all .2s" }}>
      {loading ? <><span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⏳</span> Analyzing…</> : "🔍 Analyze Crop Disease"}
    </button>
  );
}

// 11. DiseaseResultCard + ConfidenceGauge
function DiseaseResultCard({ disease }) {
  const [expanded, setExpanded] = useState(false);
  const treatmentMap = {
    "Leaf Blight": ["Apply Mancozeb 75 WP @ 2g/L", "Remove infected leaves immediately", "Avoid overhead irrigation", "Improve air circulation"],
    "Powdery Mildew": ["Spray Sulphur 80 WP @ 3g/L", "Apply Carbendazim @ 1g/L", "Reduce humidity in field", "Use resistant varieties"],
    "Root Rot": ["Improve soil drainage", "Apply Trichoderma viride", "Avoid waterlogging", "Use Metalaxyl seed treatment"],
  };
  const treatments = treatmentMap[disease.name] || ["Consult local agronomist", "Apply broad-spectrum fungicide", "Improve crop hygiene"];
  const prevention = ["Use certified disease-free seeds", "Maintain proper plant spacing", "Regular field scouting", "Balanced fertilization"];
  return (
    <div style={{ background: THEME.card, border: `1.5px solid ${disease.color}30`, borderRadius: 16, padding: 20, boxShadow: `0 4px 20px ${disease.color}15` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18, color: THEME.text }}>{disease.name}</div>
          <div style={{ fontSize: 13, color: THEME.muted, marginTop: 2 }}>Detected in: {disease.crop}</div>
        </div>
        <SeverityBadge severity={disease.severity} />
      </div>
      <ConfidenceGauge confidence={disease.confidence} color={disease.color} />
      <button onClick={() => setExpanded(!expanded)} style={{ marginTop: 14, background: "none", border: `1px solid ${THEME.border}`, borderRadius: 8, padding: "7px 16px", cursor: "pointer", fontSize: 13, color: THEME.green, fontWeight: 600, width: "100%" }}>
        {expanded ? "▲ Hide Details" : "▼ View Treatment & Prevention"}
      </button>
      {expanded && (
        <div style={{ marginTop: 14 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8, color: THEME.green }}>💊 Treatment Recommendations</div>
          {treatments.map((t, i) => <div key={i} style={{ fontSize: 13, padding: "5px 0", borderBottom: `1px solid ${THEME.bg}`, display: "flex", gap: 8 }}><span style={{ color: THEME.green }}>✓</span>{t}</div>)}
          <div style={{ fontWeight: 700, fontSize: 13, margin: "12px 0 8px", color: "#1565C0" }}>🛡️ Prevention Tips</div>
          {prevention.map((p, i) => <div key={i} style={{ fontSize: 13, padding: "5px 0", display: "flex", gap: 8 }}><span style={{ color: "#1565C0" }}>•</span>{p}</div>)}
        </div>
      )}
    </div>
  );
}

// 12. ConfidenceGauge
function ConfidenceGauge({ confidence, color }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
        <span style={{ color: THEME.muted }}>AI Confidence</span>
        <span style={{ fontWeight: 700, color }}>{confidence}%</span>
      </div>
      <div style={{ height: 10, background: THEME.bg, borderRadius: 5, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${confidence}%`, background: `linear-gradient(90deg, ${color}80, ${color})`, borderRadius: 5, transition: "width 1.2s" }} />
      </div>
    </div>
  );
}

// 13. SeverityBadge
function SeverityBadge({ severity }) {
  const c = severityColor(severity);
  return <span style={{ background: c + "18", color: c, border: `1px solid ${c}40`, borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>{severity}</span>;
}

// 14. MultiDiseaseList
function MultiDiseaseList() {
  const [selected, setSelected] = useState(0);
  return (
    <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>🧬 Disease Possibilities</div>
      {DISEASES.map((d, i) => (
        <div key={i} onClick={() => setSelected(i)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, marginBottom: 6, cursor: "pointer", background: selected === i ? THEME.greenMuted : THEME.bg, border: `1px solid ${selected === i ? THEME.green : "transparent"}`, transition: "all .15s" }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{d.name}</div>
            <div style={{ fontSize: 11, color: THEME.muted }}>{d.crop}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
            <SeverityBadge severity={d.severity} />
            <span style={{ fontSize: 12, fontWeight: 700, color: d.color }}>{d.confidence}%</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// 15. FeedbackForm
function FeedbackForm({ onSubmit }) {
  const [correct, setCorrect] = useState(null);
  const [note, setNote] = useState("");
  return (
    <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>📝 Was this diagnosis correct?</div>
      <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
        {["Yes, correct", "Partially correct", "No, incorrect"].map(opt => (
          <button key={opt} onClick={() => setCorrect(opt)} style={{ flex: 1, padding: "8px 4px", borderRadius: 8, border: `1.5px solid ${correct === opt ? THEME.green : THEME.border}`, background: correct === opt ? THEME.greenMuted : "#fff", fontSize: 12, cursor: "pointer", color: correct === opt ? THEME.green : THEME.text, fontWeight: correct === opt ? 700 : 400 }}>{opt}</button>
        ))}
      </div>
      <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Any additional observations? (optional)" style={{ width: "100%", boxSizing: "border-box", padding: 10, borderRadius: 8, border: `1px solid ${THEME.border}`, fontSize: 13, resize: "vertical", minHeight: 60 }} />
      <button onClick={() => onSubmit && onSubmit({ correct, note })} style={{ marginTop: 10, background: THEME.green, color: "#fff", border: "none", padding: "9px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13 }}>Submit Feedback</button>
    </div>
  );
}

// 16. ShareResultButton
function ShareResultButton() {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }} style={{ flex: 1, background: "#fff", border: `1px solid ${THEME.border}`, borderRadius: 8, padding: "9px 0", cursor: "pointer", fontSize: 13, fontWeight: 600, color: THEME.text }}>
        {copied ? "✓ Copied!" : "📋 Copy Report"}
      </button>
      <button style={{ flex: 1, background: "#25D366", color: "#fff", border: "none", borderRadius: 8, padding: "9px 0", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>💬 Share via WhatsApp</button>
      <button style={{ flex: 1, background: THEME.sky, color: "#fff", border: "none", borderRadius: 8, padding: "9px 0", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>📄 Export PDF</button>
    </div>
  );
}

// 17. AnalysisHistoryTable
function AnalysisHistoryTable() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? HISTORY : HISTORY.filter(h => h.crop === filter);
  return (
    <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontWeight: 700, fontSize: 15 }}>📋 Analysis History</div>
        <HistoryFilterBar value={filter} onChange={setFilter} />
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: THEME.bg }}>
            {["Date", "Crop", "Disease", "Severity", "Confidence", "Action"].map(h => (
              <th key={h} style={{ padding: "10px 12px", textAlign: "left", color: THEME.muted, fontWeight: 600, fontSize: 12 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map(row => (
            <tr key={row.id} style={{ borderTop: `1px solid ${THEME.bg}` }}>
              <td style={{ padding: "10px 12px", color: THEME.muted }}>{row.date}</td>
              <td style={{ padding: "10px 12px", fontWeight: 600 }}>{row.crop}</td>
              <td style={{ padding: "10px 12px" }}>{row.disease}</td>
              <td style={{ padding: "10px 12px" }}><SeverityBadge severity={row.severity} /></td>
              <td style={{ padding: "10px 12px", fontWeight: 700, color: THEME.green }}>{row.confidence}%</td>
              <td style={{ padding: "10px 12px" }}><button style={{ background: THEME.greenMuted, color: THEME.green, border: "none", padding: "4px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 18. HistoryFilterBar
function HistoryFilterBar({ value, onChange }) {
  const opts = ["All", ...CROPS.slice(0, 4)];
  return (
    <div style={{ display: "flex", gap: 6 }}>
      {opts.map(o => (
        <button key={o} onClick={() => onChange(o)} style={{ padding: "4px 10px", borderRadius: 14, border: `1px solid ${value === o ? THEME.green : THEME.border}`, background: value === o ? THEME.greenMuted : "#fff", color: value === o ? THEME.green : THEME.muted, fontSize: 12, cursor: "pointer", fontWeight: value === o ? 700 : 400 }}>{o}</button>
      ))}
    </div>
  );
}

// 19. MarketIntelPanel
function MarketIntelPanel() {
  return (
    <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontWeight: 700, fontSize: 15 }}>💰 Market Intelligence</div>
        <span style={{ fontSize: 11, background: "#E8F5E9", color: THEME.green, padding: "3px 10px", borderRadius: 20, fontWeight: 600 }}>Live Prices</span>
      </div>
      {MARKET.map(m => (
        <div key={m.crop} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${THEME.bg}` }}>
          <div style={{ fontWeight: 600 }}>{m.crop}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 15, fontWeight: 700 }}>₹{m.price}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: m.change > 0 ? "#388E3C" : "#D32F2F", background: m.change > 0 ? "#E8F5E9" : "#FFEBEE", padding: "2px 8px", borderRadius: 10 }}>
              {m.change > 0 ? "▲" : "▼"} ₹{Math.abs(m.change)}
            </span>
            <span style={{ fontSize: 11, color: THEME.muted }}>{m.unit}</span>
          </div>
        </div>
      ))}
      <div style={{ fontSize: 11, color: THEME.muted, marginTop: 10 }}>📡 Source: eNAM, APMC — updated 30 min ago</div>
    </div>
  );
}

// 20. CropCalendar
function CropCalendarView() {
  const [crop, setCrop] = useState("Wheat");
  const cal = CROP_CALENDAR[crop] || Array(12).fill("–");
  return (
    <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontWeight: 700, fontSize: 15 }}>📅 Crop Calendar</div>
        <select value={crop} onChange={e => setCrop(e.target.value)} style={{ padding: "6px 12px", borderRadius: 8, border: `1px solid ${THEME.border}`, fontSize: 13, cursor: "pointer" }}>
          {Object.keys(CROP_CALENDAR).map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(12,1fr)", gap: 4 }}>
        {MONTHS.map((m, i) => (
          <div key={m} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 10, color: THEME.muted, marginBottom: 4 }}>{m}</div>
            <div style={{ padding: "8px 4px", borderRadius: 8, background: cal[i] !== "–" ? THEME.greenMuted : THEME.bg, border: `1px solid ${cal[i] !== "–" ? THEME.greenLight : THEME.border}`, fontSize: 9, fontWeight: cal[i] !== "–" ? 700 : 400, color: cal[i] !== "–" ? THEME.green : THEME.muted, minHeight: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {cal[i]}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, background: THEME.bg, borderRadius: 10, padding: 12, fontSize: 12, color: THEME.muted }}>
        💡 Tip: Best sowing window for {crop} in Karnataka is October–November. Ensure soil moisture &gt; 50% before sowing.
      </div>
    </div>
  );
}

// 21. Multilingual Chatbot
function ChatbotView({ lang }) {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "🌾 Namaste! I'm your AI farming assistant. Ask me anything about your crops, soil, weather, or market prices. I support English, Kannada, and Hindi." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef();
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput("");
    const newMsgs = [...messages, { role: "user", text: msg }];
    setMessages(newMsgs);
    setLoading(true);
    try {
      const apiMsgs = newMsgs.map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.text }));
      const reply = await callClaudeAPI(apiMsgs, `You are an expert agricultural advisor for Indian farmers. The user's preferred language is ${lang === "KA" ? "Kannada" : lang === "HI" ? "Hindi" : "English"}. Give practical, concise advice. Use ₹ for currency. Be friendly and farmer-focused.`);
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "Sorry, I'm having trouble connecting. Please try again." }]);
    }
    setLoading(false);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 160px)", background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, overflow: "hidden" }}>
      <div style={{ padding: "14px 20px", background: THEME.green, color: "#fff", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 22 }}>🤖</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Farm AI Chatbot</div>
          <div style={{ fontSize: 11, opacity: 0.8 }}>Kannada • Hindi • English — Powered by Claude</div>
        </div>
        <span style={{ marginLeft: "auto", fontSize: 11, background: "rgba(255,255,255,0.2)", padding: "3px 10px", borderRadius: 20 }}>● Online</span>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: "75%", padding: "10px 14px", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: m.role === "user" ? THEME.green : THEME.bg, color: m.role === "user" ? "#fff" : THEME.text, fontSize: 14, lineHeight: 1.6 }}>{m.text}</div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 6, padding: "10px 14px", background: THEME.bg, borderRadius: "16px 16px 16px 4px", width: 60 }}>
            {[0, 1, 2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: THEME.muted, animation: `bounce 1.2s ${i * 0.2}s infinite` }} />)}
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div style={{ padding: "8px 12px", borderTop: `1px solid ${THEME.border}`, display: "flex", flexWrap: "wrap", gap: 6 }}>
        {CHAT_STARTERS.map(s => <button key={s} onClick={() => send(s)} style={{ padding: "4px 10px", borderRadius: 14, background: THEME.amberLight, border: `1px solid ${THEME.amber}40`, color: THEME.text, fontSize: 12, cursor: "pointer" }}>{s}</button>)}
      </div>
      <div style={{ padding: "10px 16px", borderTop: `1px solid ${THEME.border}`, display: "flex", gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Type in English, ಕನ್ನಡ or हिंदी…" style={{ flex: 1, padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${THEME.border}`, fontSize: 14, outline: "none" }} />
        <button onClick={() => send()} disabled={!input.trim() || loading} style={{ background: THEME.green, color: "#fff", border: "none", padding: "0 18px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 16 }}>→</button>
      </div>
    </div>
  );
}

// 22. DiseaseFrequencyChart (simple bar chart)
function DiseaseFrequencyChart() {
  const data = [
    { name: "Leaf Blight", count: 28, color: "#D32F2F" },
    { name: "Powdery Mildew", count: 21, color: "#F57C00" },
    { name: "Root Rot", count: 16, color: "#388E3C" },
    { name: "Stem Borer", count: 14, color: "#1565C0" },
    { name: "Rust", count: 11, color: "#7B1FA2" },
  ];
  const max = Math.max(...data.map(d => d.count));
  return (
    <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>📊 Disease Frequency</div>
      {data.map(d => (
        <div key={d.name} style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
            <span style={{ fontWeight: 600 }}>{d.name}</span>
            <span style={{ fontWeight: 700, color: d.color }}>{d.count} cases</span>
          </div>
          <div style={{ height: 10, background: THEME.bg, borderRadius: 5, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(d.count / max) * 100}%`, background: d.color, borderRadius: 5, transition: "width 1s" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// 23. OfflineModeIndicator
function OfflineModeIndicator() {
  const [offline, setOffline] = useState(false);
  return (
    <div style={{ background: offline ? "#FFF3E0" : THEME.greenMuted, border: `1px solid ${offline ? THEME.amber : THEME.greenLight}`, borderRadius: 10, padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 18 }}>{offline ? "⚡" : "🌐"}</span>
        <span style={{ fontWeight: 600, color: offline ? "#F57C00" : THEME.green }}>{offline ? "Offline Mode Active" : "Online — Real-time Sync"}</span>
        {offline && <span style={{ fontSize: 11, color: "#F57C00" }}>Local ML model running</span>}
      </div>
      <button onClick={() => setOffline(!offline)} style={{ padding: "4px 14px", borderRadius: 8, background: offline ? THEME.amber : THEME.green, color: "#fff", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
        {offline ? "Go Online" : "Test Offline"}
      </button>
    </div>
  );
}

// 24. NotificationToast
function NotificationToast({ notifications, removeNotif }) {
  return (
    <div style={{ position: "fixed", top: 70, right: 20, display: "flex", flexDirection: "column", gap: 8, zIndex: 999 }}>
      {notifications.map(n => (
        <div key={n.id} style={{ background: n.type === "success" ? THEME.green : n.type === "error" ? "#D32F2F" : "#1565C0", color: "#fff", padding: "10px 16px", borderRadius: 10, fontSize: 13, fontWeight: 500, maxWidth: 300, display: "flex", alignItems: "center", gap: 10, boxShadow: "0 4px 16px rgba(0,0,0,0.15)", animation: "slideIn .3s" }}>
          <span>{n.type === "success" ? "✓" : n.type === "error" ? "✕" : "ℹ"}</span>
          <span style={{ flex: 1 }}>{n.message}</span>
          <button onClick={() => removeNotif(n.id)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: 16, padding: 0 }}>×</button>
        </div>
      ))}
    </div>
  );
}

// 25. EmptyState
function EmptyState({ icon, title, subtitle, action, onAction }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px", color: THEME.muted }}>
      <div style={{ fontSize: 60, marginBottom: 16 }}>{icon || "🌱"}</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: THEME.text, marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 14, marginBottom: 20 }}>{subtitle}</div>
      {action && <button onClick={onAction} style={{ background: THEME.green, color: "#fff", border: "none", padding: "10px 24px", borderRadius: 10, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>{action}</button>}
    </div>
  );
}

// 26. SkeletonCard
function SkeletonCard({ height = 120 }) {
  return (
    <div style={{ background: THEME.bg, borderRadius: 16, height, animation: "pulse 1.5s infinite" }}>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }`}</style>
    </div>
  );
}

// 27. AnalyzePage (main analysis workflow)
function AnalyzePage({ addNotif }) {
  const [image, setImage] = useState(null);
  const [crop, setCrop] = useState("Wheat");
  const [region, setRegion] = useState("Karnataka");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const analyze = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2500));
    setResults(DISEASES);
    setLoading(false);
    addNotif({ type: "success", message: "Analysis complete — 3 potential diseases found!" });
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>🔬 Upload Crop Image</div>
          <ImageUploader onImageUpload={setImage} />
          <div style={{ marginTop: 16 }}><CropSelector value={crop} onChange={setCrop} /></div>
          <div style={{ marginTop: 12 }}><RegionSelector value={region} onChange={setRegion} /></div>
          <div style={{ marginTop: 16 }}><AnalysisButton loading={loading} onClick={analyze} /></div>
        </div>
        <OfflineModeIndicator />
        {results && <FeedbackForm onSubmit={(f) => addNotif({ type: "success", message: "Feedback submitted! Thank you." })} />}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {!results && !loading && <EmptyState icon="🌿" title="Ready to Analyze" subtitle="Upload a crop image and click Analyze to detect diseases using our AI model" />}
        {loading && <div style={{ display: "flex", flexDirection: "column", gap: 12 }}><SkeletonCard height={140} /><SkeletonCard height={140} /><SkeletonCard height={100} /></div>}
        {results && (
          <>
            <MultiDiseaseList />
            {results.map((d, i) => <DiseaseResultCard key={i} disease={d} />)}
            <ShareResultButton />
          </>
        )}
      </div>
    </div>
  );
}
// 27B. YieldPredictionPage
function YieldPredictionPage({ lang }) {
  const [crop, setCrop] = useState("Wheat");
  const [acres, setAcres] = useState(10);
  const [soil, setSoil] = useState("Black Cotton Soil");
  const [simulated, setSimulated] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 900, margin: "0 auto" }}>
      <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: "32px 40px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginTop: 0, marginBottom: 28, color: THEME.green }}>🌾 Crop Harvest Estimation</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 8, color: THEME.muted, textTransform: "uppercase", letterSpacing: 1 }}>Target Crop</label>
            <select value={crop} onChange={e => { setCrop(e.target.value); setSimulated(false); }} style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: `1.5px solid ${THEME.border}`, fontSize: 16, cursor: "pointer", background: THEME.bg }}>
              {CROPS.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 8, color: THEME.muted, textTransform: "uppercase", letterSpacing: 1 }}>Farm Size (Acres)</label>
            <input type="number" value={acres} onChange={e => { setAcres(e.target.value); setSimulated(false); }} style={{ width: "100%", boxSizing: "border-box", padding: "14px 16px", borderRadius: 12, border: `1.5px solid ${THEME.border}`, fontSize: 16, background: THEME.bg }} min="1" max="500" />
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 8, color: THEME.muted, textTransform: "uppercase", letterSpacing: 1 }}>Analysis Profile (Soil Type)</label>
            <select value={soil} onChange={e => { setSoil(e.target.value); setSimulated(false); }} style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: `1.5px solid ${THEME.border}`, fontSize: 16, cursor: "pointer", background: THEME.bg }}>
              {["Black Cotton Soil", "Red Soils", "Alluvial Soil", "Laterite Soil"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <button onClick={() => setSimulated(true)} style={{ marginTop: 32, padding: "18px", width: "100%", background: THEME.amber, color: "#222", border: "none", borderRadius: 14, fontSize: 16, fontWeight: 800, cursor: "pointer", boxShadow: "0 6px 16px rgba(249,168,37,0.3)", transition: "transform .2s" }} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
          Run Random Forest Simulation →
        </button>
      </div>

      {simulated && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, animation: "slideIn 0.3s ease-out" }}>
          <MLPredictionCard cropType={crop} yieldData={{}} />
          <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: "28px 32px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 20, color: THEME.text }}>📊 Harvest Projections</div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderBottom: `1px solid ${THEME.border}` }}>
              <span style={{ color: THEME.muted, fontSize: 15, fontWeight: 600 }}>Expected Total Yield</span>
              <span style={{ fontWeight: 800, fontSize: 18, color: THEME.green }}>{Math.round(42 * acres)} Quintals</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderBottom: `1px solid ${THEME.border}` }}>
              <span style={{ color: THEME.muted, fontSize: 15, fontWeight: 600 }}>Market Value Estimate (At MSP)</span>
              <span style={{ fontWeight: 800, fontSize: 18, color: "#1565C0" }}>₹{Math.round(42 * acres * 6500).toLocaleString("en-IN")}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0" }}>
              <span style={{ color: THEME.muted, fontSize: 15, fontWeight: 600 }}>Region Benchmark (Last Year)</span>
              <span style={{ fontWeight: 700, fontSize: 16, color: THEME.text }}>{Math.round(36 * acres)} Quintals</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// 28. DashboardPage
function DashboardPage({ lang }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <DashboardSummary lang={lang} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
        <WeatherWidget />
        <SoilDiagnosticsCard />
        <MLPredictionCard />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <DiseaseFrequencyChart />
        <MarketIntelPanel />
      </div>
      <CropCalendarView />
    </div>
  );
}

// 29. MarketPage
function MarketPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <MarketIntelPanel />
      <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>📈 Price Trend (Last 7 Days)</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 }}>
          {MARKET.map(m => {
            const bars = [65, 72, 68, 80, 76, 85, m.change > 0 ? 92 : 58].map((h, i) => ({ h, i }));
            return (
              <div key={m.crop} style={{ background: THEME.bg, borderRadius: 12, padding: 14 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>{m.crop}</div>
                <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 50 }}>
                  {bars.map(b => <div key={b.i} style={{ flex: 1, height: `${b.h}%`, background: b.i === 6 ? THEME.green : THEME.greenLight, borderRadius: "2px 2px 0 0", transition: "height .5s" }} />)}
                </div>
                <div style={{ fontSize: 12, marginTop: 8, color: m.change > 0 ? "#388E3C" : "#D32F2F", fontWeight: 700 }}>₹{m.price} {m.change > 0 ? "▲" : "▼"}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 30. Footer
function Footer({ lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;
  return (
    <footer style={{ background: THEME.text, color: "#ccc", padding: "24px 32px", marginTop: 40, display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 32, fontSize: 13 }}>
      <div>
        <div style={{ fontWeight: 800, fontSize: 18, color: "#fff", marginBottom: 8 }}>🌿 {t.AppBase}<span style={{ color: THEME.amber }}>{t.AppAccent}</span></div>
        <div style={{ lineHeight: 1.8 }}>AI-powered agricultural platform helping Indian farmers achieve food security and economic growth.</div>
        <div style={{ marginTop: 10, fontSize: 11 }}>Aligned with SDG 2: Zero Hunger | SDG 8: Economic Growth</div>
      </div>
      {[
        { title: "Platform", links: ["Dashboard", "Disease Analyzer", "Market Intel", "Crop Calendar"] },
        { title: "Support", links: ["Help Center", "API Docs", "Report Bug", "Feedback"] },
        { title: "Connect", links: ["VVCE Mysuru", "Infothon 6.0", "GitHub", "Kaggle"] },
      ].map(col => (
        <div key={col.title}>
          <div style={{ fontWeight: 700, color: "#fff", marginBottom: 10 }}>{col.title}</div>
          {col.links.map(l => <div key={l} style={{ padding: "3px 0", cursor: "pointer", transition: "color .2s" }}>{l}</div>)}
        </div>
      ))}
    </footer>
  );
}

// 31. AuthPage
function AuthPage({ onLogin, lang, setLang }) {
  const [isLogin, setIsLogin] = useState(true);
  const langs = ["EN", "KA", "HI"];
  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", position: "relative" }}>
      <div style={{ position: "absolute", top: 24, right: 24, display: "flex", gap: 6, zIndex: 10 }}>
        {langs.map(l => (
          <button key={l} onClick={() => setLang(l)} style={{ background: lang === l ? THEME.green : "rgba(0,0,0,0.05)", color: lang === l ? "#fff" : THEME.text, border: "none", width: 36, height: 28, borderRadius: 14, cursor: "pointer", fontWeight: 700, fontSize: 12 }}>{l}</button>
        ))}
      </div>
      <div style={{ flex: 1, backgroundImage: "url(/ai_farming_hero.png)", backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(135deg, rgba(45,122,58,0.7) 0%, rgba(20,60,30,0.9) 100%)" }} />
        <div style={{ position: "absolute", bottom: 60, left: 60, right: 60, color: "#fff" }}>
          <h1 style={{ fontSize: 48, fontWeight: 800, marginBottom: 16 }}>Empowering<br />Agriculture with AI</h1>
          <p style={{ fontSize: 18, opacity: 0.9, lineHeight: 1.6 }}>Join thousands of farmers using CONNECT+ to maximize crop yields, detect diseases instantly, and monitor real-time market data.</p>
          <div style={{ marginTop: 24, fontSize: 14, fontWeight: 700, background: "rgba(255,255,255,0.2)", padding: "8px 16px", borderRadius: 20, display: "inline-block", backdropFilter: "blur(10px)" }}>SDG 2: Zero Hunger Initiative</div>
        </div>
      </div>
      <div style={{ width: 500, background: THEME.bg, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 60px" }}>
        <div style={{ marginBottom: 40 }}>
          <span style={{ fontSize: 28, fontWeight: 800, color: THEME.green, letterSpacing: -1 }}>🌿 {t.AppBase}<span style={{ color: THEME.amber }}>{t.AppAccent}</span></span>
        </div>
        <h2 style={{ fontSize: 32, fontWeight: 800, color: THEME.text, margin: "0 0 8px 0" }}>{isLogin ? t["Welcome Back"] : t["Create Account"]}</h2>
        <p style={{ color: THEME.muted, fontSize: 15, marginBottom: 32 }}>{isLogin ? t["Sign in to access your agricultural dashboard."] : t["Join the smart farming revolution today."]}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {!isLogin && (
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: THEME.text, display: "block", marginBottom: 6 }}>{t["Full Name"]}</label>
              <input type="text" placeholder="Ramesh Kumar" style={{ width: "100%", boxSizing: "border-box", padding: "14px 16px", borderRadius: 12, border: `1px solid ${THEME.border}`, fontSize: 15 }} />
            </div>
          )}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: THEME.text, display: "block", marginBottom: 6 }}>{t["Mobile Number"]}</label>
            <input type="tel" placeholder="+91 98765 43210" style={{ width: "100%", boxSizing: "border-box", padding: "14px 16px", borderRadius: 12, border: `1px solid ${THEME.border}`, fontSize: 15 }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: THEME.text, display: "block", marginBottom: 6 }}>{t["OTP / Password"]}</label>
            <input type="password" placeholder="••••••••" style={{ width: "100%", boxSizing: "border-box", padding: "14px 16px", borderRadius: 12, border: `1px solid ${THEME.border}`, fontSize: 15 }} />
          </div>
        </div>
        <button onClick={onLogin} style={{ width: "100%", background: THEME.green, color: "#fff", border: "none", padding: "16px 0", borderRadius: 12, fontWeight: 700, fontSize: 16, marginTop: 32, cursor: "pointer", boxShadow: "0 4px 14px rgba(45,122,58,0.3)" }}>
          {isLogin ? t["Sign In"] : t["Register"]} →
        </button>
        <div style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: THEME.muted }}>
          <span onClick={() => setIsLogin(!isLogin)} style={{ color: THEME.green, fontWeight: 700, cursor: "pointer" }}>{isLogin ? t["Create Account"] : t["Sign In"]}</span>
        </div>
      </div>
    </div>
  );
}

// 32. ProfilePage
function ProfilePage({ onLogout }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Overview Card */}
      <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: "30px 40px", display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ width: 100, height: 100, borderRadius: "50%", background: THEME.amber, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800, color: "#222", boxShadow: "0 4px 20px rgba(249,168,37,0.3)" }}>
          F
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: THEME.text }}>Ramesh Kumar</h2>
            <span style={{ fontSize: 11, background: THEME.greenMuted, color: THEME.green, padding: "4px 10px", borderRadius: 20, fontWeight: 700 }}>✓ Verified KYC</span>
          </div>
          <p style={{ margin: 0, fontSize: 15, color: THEME.muted }}>ID: FRM-2026-9812 • +91 98765 43210</p>
        </div>
        <button style={{ background: "#fff", border: `1.5px solid ${THEME.border}`, padding: "10px 20px", borderRadius: 10, fontWeight: 600, cursor: "pointer" }}>Edit Profile</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Farm Specs */}
        <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: "0 0 20px 0", fontSize: 18, fontWeight: 700 }}>🌾 Agricultural Metadata</h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 12, borderBottom: `1px solid ${THEME.bg}` }}>
              <span style={{ color: THEME.muted, fontWeight: 600 }}>Total Cultivable Land</span>
              <span style={{ fontWeight: 700 }}>12 Acres</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 12, borderBottom: `1px solid ${THEME.bg}` }}>
              <span style={{ color: THEME.muted, fontWeight: 600 }}>Primary Crops</span>
              <span style={{ fontWeight: 700 }}>Wheat, Tomato, Rice</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 12, borderBottom: `1px solid ${THEME.bg}` }}>
              <span style={{ color: THEME.muted, fontWeight: 600 }}>Irrigation Type</span>
              <span style={{ fontWeight: 700 }}>Drip / Canal System</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 12, borderBottom: `1px solid ${THEME.bg}` }}>
              <span style={{ color: THEME.muted, fontWeight: 600 }}>Soil Profile</span>
              <span style={{ fontWeight: 700 }}>Red Loamy / Alluvial</span>
            </div>
          </div>
        </div>

        {/* System Settings */}
        <div style={{ background: THEME.card, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: "0 0 20px 0", fontSize: 18, fontWeight: 700 }}>⚙️ System Settings</h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Offline Predictive Caching</div>
                <div style={{ fontSize: 12, color: THEME.muted }}>Automatically download structural AI models offline</div>
              </div>
              <div style={{ width: 44, height: 24, background: THEME.green, borderRadius: 12, position: "relative" }}>
                <div style={{ width: 20, height: 20, background: "#fff", borderRadius: "50%", position: "absolute", top: 2, right: 2 }} />
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Market SMS Alerts</div>
                <div style={{ fontSize: 12, color: THEME.muted }}>Receive daily price shifts via Text Message</div>
              </div>
              <div style={{ width: 44, height: 24, background: THEME.green, borderRadius: 12, position: "relative" }}>
                <div style={{ width: 20, height: 20, background: "#fff", borderRadius: "50%", position: "absolute", top: 2, right: 2 }} />
              </div>
            </div>

            <button onClick={onLogout} style={{ marginTop: 20, width: "100%", background: "#FFF0F0", color: "#D32F2F", border: "1px solid #FFCDD2", padding: "14px 0", borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: "pointer", transition: "background .2s" }} onMouseEnter={e => e.currentTarget.style.background = "#FFCDD2"} onMouseLeave={e => e.currentTarget.style.background = "#FFF0F0"}>
              Disconnect & Secure Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── ROOT APP ─────────────── */
export default function ConnectPlusApp() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [page, setPage] = useState("Dashboard");
  const [lang, setLang] = useState("EN");
  const [notifications, setNotifications] = useState([]);
  const addNotif = ({ type, message }) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, type, message }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 4000);
  };
  const removeNotif = (id) => setNotifications(prev => prev.filter(n => n.id !== id));

  const renderPage = () => {
    switch (page) {
      case "Dashboard": return <DashboardPage lang={lang} />;
      case "Analyze": return <AnalyzePage addNotif={addNotif} />;
      case "Market": return <MarketPage />;
      case "History": return <AnalysisHistoryTable />;
      case "Chatbot": return <ChatbotView lang={lang} />;
      case "Calendar": return <CropCalendarView />;
      case "Yield": return <YieldPredictionPage lang={lang} />;
      case "Profile": return <ProfilePage onLogout={() => setIsAuthenticated(false)} />;
      default: return <DashboardPage lang={lang} />;
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onLogin={() => setIsAuthenticated(true)} lang={lang} setLang={setLang} />;
  }

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: THEME.bg, minHeight: "100vh", color: THEME.text }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-8px)} }
        @keyframes slideIn { from{transform:translateX(50px);opacity:0} to{transform:translateX(0);opacity:1} }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${THEME.border}; border-radius: 3px; }
      `}</style>
      <Navbar page={page} setPage={setPage} lang={lang} setLang={setLang} />
      <div style={{ display: "flex" }}>
        <Sidebar page={page} setPage={setPage} />
        <main style={{ flex: 1, padding: "24px 28px", overflowX: "hidden", maxWidth: "calc(100vw - 72px)" }}>
          <div style={{ marginBottom: 20 }}>
            {page === "Dashboard" ? (
              <div style={{ padding: "8px 0" }}>
                <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#012a20" }}>
                  {TRANSLATIONS[lang]?.Greeting || "Namaste, Arjun Singh"}
                </h1>
                <p style={{ margin: "6px 0 0", fontSize: 16, color: THEME.muted }}>
                  {TRANSLATIONS[lang]?.WelcomeText || "Here is what's happening on your farm today."}
                </p>
              </div>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
                    {TRANSLATIONS[lang]?.[{ Dashboard: "Farm Dashboard", Analyze: "Disease Analyzer", Market: "Market Intelligence", History: "Analysis History", Chatbot: "AI Farm Assistant", Calendar: "Crop Calendar", Yield: "Yield Predictor", Profile: "Farmer Profile" }[page]] || page}
                  </h1>
                  <p style={{ margin: "4px 0 0", fontSize: 13, color: THEME.muted }}>{TRANSLATIONS[lang]?.Subtitle || "RaithaMitra Platform"} • VVCE Infothon 6.0 • SDG: Zero Hunger</p>
                </div>
                <div style={{ fontSize: 13, color: THEME.muted, background: THEME.card, padding: "6px 14px", borderRadius: 20, border: `1px solid ${THEME.border}` }}>📍 Mysuru, Karnataka</div>
              </div>
            )}
          </div>
          {renderPage()}
        </main>
      </div>
      <Footer lang={lang} />
      <NotificationToast notifications={notifications} removeNotif={removeNotif} />
    </div>
  );
}
