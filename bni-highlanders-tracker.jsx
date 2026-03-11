import { useState, useEffect } from "react";

const LAUNCH_DATES = ["17th March – Grand Launch", "24th March – Second Launch"];

const CATEGORIES = [
  "Accounting & Finance", "Advertising & Marketing", "Architecture", "Automotive",
  "Banking", "Construction & Engineering", "Consulting", "Education & Training",
  "Electronics & Technology", "Events & Entertainment", "Fashion & Apparel",
  "Food & Beverage", "Healthcare & Medical", "Hotels & Hospitality",
  "Insurance", "Interior Design", "IT & Software", "Jewellery & Accessories",
  "Legal Services", "Logistics & Transport", "Manufacturing", "Media & Publishing",
  "Photography & Videography", "Printing & Stationery", "Real Estate & Property",
  "Retail & Trading", "Security Services", "Spa & Wellness", "Textiles",
  "Tourism & Travel", "Other"
];

const BNI_MEMBERS = [
  "Albin (CA)", "Member 2", "Member 3", "Member 4", "Member 5",
  "Member 6", "Member 7", "Member 8", "Member 9", "Member 10",
  "Member 11", "Member 12", "Member 13", "Member 14", "Member 15",
  "Member 16", "Member 17", "Member 18", "Member 19", "Member 20",
  "Member 21", "Member 22", "Member 23", "Member 24", "Member 25",
  "Member 26", "Member 27", "Member 28", "Member 29", "Member 30"
];

const ACCENT = "#C8963E";
const DARK = "#1A1A2E";
const CARD = "#16213E";
const SOFT = "#0F3460";

function Badge({ children, color }) {
  return (
    <span style={{
      background: color || SOFT,
      color: "#fff",
      borderRadius: 6,
      padding: "2px 10px",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 0.5,
      whiteSpace: "nowrap"
    }}>{children}</span>
  );
}

function StatBox({ label, value, accent }) {
  return (
    <div style={{
      background: CARD,
      borderRadius: 14,
      padding: "18px 20px",
      textAlign: "center",
      border: `1px solid ${accent ? ACCENT : "#ffffff18"}`,
      flex: 1,
      minWidth: 90
    }}>
      <div style={{ fontSize: 30, fontWeight: 800, color: accent ? ACCENT : "#fff", fontFamily: "Georgia, serif" }}>{value}</div>
      <div style={{ fontSize: 11, color: "#aaa", marginTop: 2, letterSpacing: 0.5 }}>{label}</div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("dashboard"); // "form" | "dashboard"
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [filterDate, setFilterDate] = useState("All");
  const [filterMember, setFilterMember] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const [form, setForm] = useState({
    memberName: "",
    visitorName: "",
    businessName: "",
    category: "",
    launchDate: ""
  });
  const [errors, setErrors] = useState({});

  const loadEntries = async () => {
    try {
      const result = await window.storage.get("bni_highlanders_visitors", true);
      if (result && result.value) {
        setEntries(JSON.parse(result.value));
      }
    } catch (e) {
      setEntries([]);
    }
    setLoading(false);
  };

  useEffect(() => { loadEntries(); }, []);

  const validate = () => {
    const e = {};
    if (!form.memberName) e.memberName = "Required";
    if (!form.visitorName.trim()) e.visitorName = "Required";
    if (!form.businessName.trim()) e.businessName = "Required";
    if (!form.category) e.category = "Required";
    if (!form.launchDate) e.launchDate = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      const current = await window.storage.get("bni_highlanders_visitors", true);
      const existing = current ? JSON.parse(current.value) : [];
      const newEntry = {
        id: Date.now(),
        ...form,
        timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
      };
      const updated = [newEntry, ...existing];
      await window.storage.set("bni_highlanders_visitors", JSON.stringify(updated), true);
      setEntries(updated);
      setForm({ memberName: form.memberName, visitorName: "", businessName: "", category: "", launchDate: "" });
      setSuccess(true);
      setTimeout(() => { setSuccess(false); setView("dashboard"); }, 2000);
    } catch (e) {
      alert("Error saving. Please try again.");
    }
    setSubmitting(false);
  };

  const filtered = entries.filter(e => {
    const matchDate = filterDate === "All" || e.launchDate === filterDate;
    const matchMember = filterMember === "All" || e.memberName === filterMember;
    const matchSearch = !searchTerm ||
      e.visitorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchDate && matchMember && matchSearch;
  });

  const count17 = entries.filter(e => e.launchDate === LAUNCH_DATES[0]).length;
  const count24 = entries.filter(e => e.launchDate === LAUNCH_DATES[1]).length;
  const uniqueMembers = [...new Set(entries.map(e => e.memberName))].length;

  const inputStyle = {
    width: "100%", background: "#0d1b2a", border: "1px solid #ffffff22",
    borderRadius: 10, color: "#fff", padding: "12px 14px", fontSize: 14,
    outline: "none", boxSizing: "border-box", appearance: "none"
  };
  const labelStyle = { fontSize: 12, color: "#aaa", marginBottom: 5, display: "block", letterSpacing: 0.5 };
  const errorStyle = { color: "#ff6b6b", fontSize: 11, marginTop: 3 };

  return (
    <div style={{
      minHeight: "100vh",
      background: DARK,
      fontFamily: "'Segoe UI', sans-serif",
      color: "#fff",
      paddingBottom: 40
    }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, ${CARD} 0%, ${SOFT} 100%)`,
        borderBottom: `3px solid ${ACCENT}`,
        padding: "20px 20px 16px",
        position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <div style={{
              background: ACCENT, borderRadius: "50%",
              width: 36, height: 36, display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: 18, flexShrink: 0
            }}>🏔️</div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: 0.5 }}>BNI Highlanders</div>
              <div style={{ fontSize: 11, color: ACCENT, letterSpacing: 1 }}>LAUNCH VISITOR TRACKER</div>
            </div>
          </div>

          {/* Tab switcher */}
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            {["dashboard", "form"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                flex: 1, padding: "9px 0", borderRadius: 10, border: "none",
                background: view === v ? ACCENT : "#ffffff15",
                color: view === v ? "#fff" : "#aaa",
                fontWeight: 700, fontSize: 13, cursor: "pointer",
                transition: "all 0.2s"
              }}>
                {v === "dashboard" ? "📊 Live Dashboard" : "➕ Add Visitor"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 520, margin: "0 auto", padding: "20px 16px 0" }}>

        {/* FORM VIEW */}
        {view === "form" && (
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 18, color: ACCENT }}>
              Register a Confirmed Visitor
            </div>

            {success && (
              <div style={{
                background: "#1a4a2e", border: "1px solid #2ecc71",
                borderRadius: 12, padding: "14px 18px", marginBottom: 18,
                color: "#2ecc71", fontWeight: 600, textAlign: "center"
              }}>
                ✅ Visitor added successfully!
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

              <div>
                <label style={labelStyle}>YOUR NAME (BNI Member) *</label>
                <select value={form.memberName}
                  onChange={e => setForm(f => ({ ...f, memberName: e.target.value }))}
                  style={inputStyle}>
                  <option value="">Select your name...</option>
                  {BNI_MEMBERS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
                {errors.memberName && <div style={errorStyle}>{errors.memberName}</div>}
              </div>

              <div>
                <label style={labelStyle}>LAUNCH DATE *</label>
                <select value={form.launchDate}
                  onChange={e => setForm(f => ({ ...f, launchDate: e.target.value }))}
                  style={inputStyle}>
                  <option value="">Select launch date...</option>
                  {LAUNCH_DATES.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.launchDate && <div style={errorStyle}>{errors.launchDate}</div>}
              </div>

              <div>
                <label style={labelStyle}>VISITOR'S NAME *</label>
                <input value={form.visitorName}
                  onChange={e => setForm(f => ({ ...f, visitorName: e.target.value }))}
                  placeholder="Full name of the visitor"
                  style={inputStyle} />
                {errors.visitorName && <div style={errorStyle}>{errors.visitorName}</div>}
              </div>

              <div>
                <label style={labelStyle}>BUSINESS NAME *</label>
                <input value={form.businessName}
                  onChange={e => setForm(f => ({ ...f, businessName: e.target.value }))}
                  placeholder="Name of their business"
                  style={inputStyle} />
                {errors.businessName && <div style={errorStyle}>{errors.businessName}</div>}
              </div>

              <div>
                <label style={labelStyle}>BUSINESS CATEGORY *</label>
                <select value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  style={inputStyle}>
                  <option value="">Select category...</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.category && <div style={errorStyle}>{errors.category}</div>}
              </div>

              <button onClick={handleSubmit} disabled={submitting} style={{
                background: submitting ? "#555" : ACCENT,
                color: "#fff", border: "none", borderRadius: 12,
                padding: "15px 0", fontWeight: 800, fontSize: 15,
                cursor: submitting ? "not-allowed" : "pointer",
                marginTop: 4, letterSpacing: 0.5, transition: "all 0.2s"
              }}>
                {submitting ? "Saving..." : "✅ Confirm Visitor"}
              </button>
            </div>
          </div>
        )}

        {/* DASHBOARD VIEW */}
        {view === "dashboard" && (
          <div>
            {/* Stats */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              <StatBox label="TOTAL CONFIRMED" value={entries.length} accent />
              <StatBox label="17th MARCH" value={count17} />
              <StatBox label="24th MARCH" value={count24} />
              <StatBox label="MEMBERS ACTIVE" value={uniqueMembers} />
            </div>

            {/* Progress bar */}
            <div style={{ background: CARD, borderRadius: 14, padding: "16px 18px", marginBottom: 20, border: "1px solid #ffffff12" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 12, color: "#aaa" }}>Chapter Target</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: ACCENT }}>{entries.length} / 1200</span>
              </div>
              <div style={{ background: "#ffffff15", borderRadius: 99, height: 8 }}>
                <div style={{
                  background: `linear-gradient(90deg, ${ACCENT}, #e8b86d)`,
                  borderRadius: 99, height: 8,
                  width: `${Math.min((entries.length / 1200) * 100, 100)}%`,
                  transition: "width 0.5s ease"
                }} />
              </div>
            </div>

            {/* Filters */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
              <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                placeholder="🔍 Search visitor, business, or category..."
                style={{ ...inputStyle, padding: "11px 14px" }} />
              <div style={{ display: "flex", gap: 8 }}>
                <select value={filterDate} onChange={e => setFilterDate(e.target.value)} style={{ ...inputStyle, flex: 1 }}>
                  <option value="All">All Dates</option>
                  {LAUNCH_DATES.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <select value={filterMember} onChange={e => setFilterMember(e.target.value)} style={{ ...inputStyle, flex: 1 }}>
                  <option value="All">All Members</option>
                  {[...new Set(entries.map(e => e.memberName))].map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </div>

            {/* Count */}
            <div style={{ fontSize: 12, color: "#888", marginBottom: 12 }}>
              Showing {filtered.length} of {entries.length} entries
            </div>

            {/* Entries */}
            {loading ? (
              <div style={{ textAlign: "center", color: "#888", padding: 40 }}>Loading...</div>
            ) : filtered.length === 0 ? (
              <div style={{
                background: CARD, borderRadius: 14, padding: 32,
                textAlign: "center", color: "#888", border: "1px dashed #ffffff20"
              }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>🏔️</div>
                <div style={{ fontWeight: 600 }}>No visitors yet</div>
                <div style={{ fontSize: 12, marginTop: 4 }}>Be the first to add a confirmed visitor!</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {filtered.map(entry => (
                  <div key={entry.id} style={{
                    background: CARD, borderRadius: 14, padding: "14px 16px",
                    border: "1px solid #ffffff12",
                    borderLeft: `4px solid ${entry.launchDate === LAUNCH_DATES[0] ? ACCENT : "#5a9fd4"}`
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{entry.visitorName}</div>
                        <div style={{ fontSize: 13, color: "#ccc", marginBottom: 6 }}>{entry.businessName}</div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <Badge>{entry.category}</Badge>
                          <Badge color={entry.launchDate === LAUNCH_DATES[0] ? "#7a4e2d" : "#1a5276"}>
                            {entry.launchDate === LAUNCH_DATES[0] ? "17 Mar" : "24 Mar"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div style={{ marginTop: 10, paddingTop: 8, borderTop: "1px solid #ffffff10", display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 11, color: "#888" }}>Added by <span style={{ color: ACCENT }}>{entry.memberName}</span></span>
                      <span style={{ fontSize: 10, color: "#666" }}>{entry.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
