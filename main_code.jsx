import { useState } from "react";

// data
const devices = [
  { id: "358612098765432", version: "2.1.0", os: "Android 11", region: "Delhi", lastSeen: "2025-02-20", status: "Up-to-date" },
  { id: "490154203237518", version: "1.9.0", os: "Android 10", region: "Mumbai", lastSeen: "2025-02-18", status: "Outdated" },
  { id: "354807456123890", version: "2.0.0", os: "iOS 15", region: "Bangalore", lastSeen: "2025-01-10", status: "Inactive" },
  { id: "012345678901234", version: "1.8.0", os: "Android 9", region: "Delhi", lastSeen: "2025-02-22", status: "Failed" },
  { id: "867583902817364", version: "2.1.0", os: "iOS 16", region: "Mumbai", lastSeen: "2025-02-23", status: "Up-to-date" },
  { id: "123456789012345", version: "1.7.0", os: "Android 8", region: "Pune", lastSeen: "2025-02-15", status: "Outdated" },
  { id: "987654321098765", version: "2.1.0", os: "Android 12", region: "Bangalore", lastSeen: "2025-02-23", status: "Up-to-date" },
  { id: "543219876543210", version: "1.9.0", os: "iOS 14", region: "Chennai", lastSeen: "2025-02-01", status: "Inactive" },
];

export default function App() {
  const [tab, setTab] = useState("inventory");
  const [search, setSearch] = useState("");

  const [role, setRole] = useState("ops");
  const [step, setStep] = useState(1);
  const [fromV, setFromV] = useState("");
  const [toV, setToV] = useState("");
  const [region2, setRegion2] = useState("");
  const [rolloutType, setRolloutType] = useState("immediate");
  const [submitted, setSubmitted] = useState(false);

  const filtered = devices.filter(d =>
    d.id.includes(search) || d.region.toLowerCase().includes(search.toLowerCase())
  );

  const regionCounts = {};
  devices.forEach(d => {
    regionCounts[d.region] = (regionCounts[d.region] || 0) + 1;
  });

  const total = devices.length;
  const uptodate = devices.filter(d => d.status === "Up-to-date").length;
  const outdated = devices.filter(d => d.status === "Outdated").length;
  const inactive = devices.filter(d => d.status === "Inactive").length;
  const failed = devices.filter(d => d.status === "Failed").length;

  return (
    <div style={{ fontFamily: "Arial", padding: "10px 20px" }}>

      {/* header */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <h2 style={{ margin: 0 }}>MDM Dashboard</h2>
        <div>
          Role: <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="analyst">analyst</option>
            <option value="ops">ops</option>
            <option value="admin">admin</option>
          </select>
        </div>
      </div>

      {/* tabs */}
      <div style={{ marginBottom: 15 }}>
        <button onClick={() => setTab("inventory")} style={{ marginRight: 5, backgroundColor: tab === "inventory" ? "#0078d4" : "white", color: tab === "inventory" ? "white" : "black", border: "1px solid #ccc", padding: "5px 10px" }}>
          Inventory
        </button>
        <button onClick={() => setTab("schedule")} style={{ marginRight: 5, background: tab === "schedule" ? "green" : "#eee", color: tab === "schedule" ? "#fff" : "#333", padding: "4px 12px", border: "1px solid #aaa", borderRadius: 3 }}>
          Schedule Update
        </button>
      </div>

      {/* ===== INVENTORY ===== */}
      {tab === "inventory" && (
        <div>
          {/* KPI cards - inconsistent sizing and styling */}
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            <div style={{ border: "1px solid #ccc", padding: "10px 15px", minWidth: 100 }}>
              <div style={{ fontSize: 11, color: "gray" }}>Total</div>
              <div style={{ fontSize: 28, fontWeight: "bold" }}>{total}</div>
            </div>
            <div style={{ border: "1px solid green", padding: 10, minWidth: 130, background: "#f0fff0" }}>
              <div style={{ fontSize: 11 }}>Up to date</div>
              <div style={{ fontSize: 24, color: "green" }}>{uptodate}</div>
              <div style={{ fontSize: 11, color: "gray" }}>({Math.round(uptodate/total*100)}%)</div>
            </div>
            <div style={{ background: "#fff8e1", border: "1px solid orange", padding: "8px" }}>
              <small>Outdated</small><br />
              <b style={{ fontSize: 20 }}>{outdated}</b>
            </div>
            <div style={{ border: "1px solid gray", padding: "10px 15px", opacity: 0.7 }}>
              <div style={{ fontSize: 10 }}>INACTIVE (&gt;7 days)</div>
              <div style={{ fontSize: 22 }}>{inactive} ⚠️</div>
            </div>
            <div style={{ border: "1px solid red", padding: 10, color: "red" }}>
              <div style={{ fontSize: 11 }}>Failed</div>
              <div style={{ fontSize: 24 }}>{failed}</div>
            </div>
          </div>

          {/* "Region breakdown" - table with block chars instead of actual chart */}
          <div style={{ marginBottom: 20 }}>
            <h4 style={{ marginBottom: 6 }}>Region Breakdown</h4>
            <table style={{ borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr>
                  <th style={{ border: "1px solid #ddd", padding: "4px 10px", background: "#f5f5f5" }}>Region</th>
                  <th style={{ border: "1px solid #ddd", padding: "4px 10px", background: "#f5f5f5" }}>Count</th>
                  <th style={{ border: "1px solid #ddd", padding: "4px 10px", background: "#f5f5f5" }}>Chart</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(regionCounts).map(([region, count]) => (
                  <tr key={region}>
                    <td style={{ border: "1px solid #ddd", padding: "4px 10px" }}>{region}</td>
                    <td style={{ border: "1px solid #ddd", padding: "4px 10px" }}>{count}</td>
                    <td style={{ border: "1px solid #ddd", padding: "4px 10px", color: "#0078d4", letterSpacing: 1 }}>
                      {"█".repeat(count * 3)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: 11, color: "gray", marginTop: 4 }}>* Click region to filter — coming soon</p>
          </div>

          {/* Device table - missing status/version filter dropdowns from spec */}
          <div>
            <div style={{ marginBottom: 8 }}>
              <input
                placeholder="Search IMEI or region"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ padding: "5px 8px", border: "1px solid #ccc", width: 240 }}
              />
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#f0f0f0" }}>
                  <th style={{ border: "1px solid #ddd", padding: "6px 8px", textAlign: "left" }}>IMEI</th>
                  <th style={{ border: "1px solid #ddd", padding: "6px 8px", textAlign: "left" }}>Version</th>
                  <th style={{ border: "1px solid #ddd", padding: "6px 8px", textAlign: "left" }}>OS</th>
                  <th style={{ border: "1px solid #ddd", padding: "6px 8px", textAlign: "left" }}>Region</th>
                  <th style={{ border: "1px solid #ddd", padding: "6px 8px", textAlign: "left" }}>Last Seen</th>
                  <th style={{ border: "1px solid #ddd", padding: "6px 8px", textAlign: "left" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d, i) => (
                  <tr
                    key={i}
                    onClick={() => {}}
                    style={{ cursor: "pointer", background: i % 2 === 0 ? "#fff" : "#fafafa" }}
                  >
                    <td style={{ border: "1px solid #eee", padding: "5px 8px" }}>{d.id}</td>
                    <td style={{ border: "1px solid #eee", padding: "5px 8px" }}>{d.version}</td>
                    <td style={{ border: "1px solid #eee", padding: "5px 8px" }}>{d.os}</td>
                    <td style={{ border: "1px solid #eee", padding: "5px 8px" }}>{d.region}</td>
                    <td style={{ border: "1px solid #eee", padding: "5px 8px" }}>{d.lastSeen}</td>
                    <td style={{ border: "1px solid #eee", padding: "5px 8px" }}>
                      {/* status text color only — no badges as in spec */}
                      <span style={{
                        color: d.status === "Up-to-date" ? "darkgreen" : d.status === "Outdated" ? "darkorange" : d.status === "Failed" ? "crimson" : "#777",
                        fontWeight: "bold",
                        fontSize: 12
                      }}>
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} style={{ padding: 12, textAlign: "center", color: "#999" }}>No results found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ===== SCHEDULE ===== */}
      {tab === "schedule" && (
        <div>
          <h3>Schedule Update</h3>

          {role === "analyst" && <p style={{ color: "red" }}>Access denied.</p>}

          {role !== "analyst" && !submitted && (
            <div>
              <p style={{ color: "#555", fontSize: 13 }}>Step {step} of 4</p>

              {step === 1 && (
                <div>
                  <p><b>Version Selection</b></p>
                  <div style={{ marginBottom: 8 }}>
                    From version:{" "}
                    <select value={fromV} onChange={e => setFromV(e.target.value)}>
                      <option value="">--select--</option>
                      <option>1.7.0</option>
                      <option>1.8.0</option>
                      <option>1.9.0</option>
                      <option>2.0.0</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    To version:{" "}
                    <select value={toV} onChange={e => setToV(e.target.value)}>
                      <option value="">--select--</option>
                      <option>1.8.0</option>
                      <option>1.9.0</option>
                      <option>2.0.0</option>
                      <option>2.1.0</option>
                    </select>
                  </div>
                  {fromV && toV && toV <= fromV && (
                    <p style={{ color: "red", fontSize: 12 }}>Target version should be greater.</p>
                  )}
                  <button disabled={!fromV || !toV || toV <= fromV} onClick={() => setStep(2)}>Next</button>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p><b>Target Region</b></p>
                  <select value={region2} onChange={e => setRegion2(e.target.value)}>
                    <option value="">-- pick one --</option>
                    <option>Delhi</option>
                    <option>Mumbai</option>
                    <option>Bangalore</option>
                    <option>Pune</option>
                    <option>Chennai</option>
                  </select>
                  {/* device group + client tag from spec just left out */}
                  <br /><br />
                  <button onClick={() => setStep(1)} style={{ marginRight: 6 }}>Back</button>
                  <button onClick={() => setStep(3)} disabled={!region2}>Next</button>
                </div>
              )}

              {step === 3 && (
                <div>
                  <p><b>Rollout Type</b></p>
                  <label style={{ display: "block", marginBottom: 4 }}>
                    <input type="radio" name="rt" value="immediate" checked={rolloutType === "immediate"} onChange={e => setRolloutType(e.target.value)} /> Immediate
                  </label>
                  <label style={{ display: "block", marginBottom: 4 }}>
                    <input type="radio" name="rt" value="scheduled" checked={rolloutType === "scheduled"} onChange={e => setRolloutType(e.target.value)} /> Scheduled
                  </label>
                  <label style={{ display: "block" }}>
                    <input type="radio" name="rt" value="phased" checked={rolloutType === "phased"} onChange={e => setRolloutType(e.target.value)} /> Phased
                  </label>
                  {/* datetime picker and phased config just not implemented */}
                  {(rolloutType === "scheduled" || rolloutType === "phased") && (
                    <p style={{ fontSize: 12, color: "#888", marginTop: 6 }}>Configuration for this option coming soon.</p>
                  )}
                  <br />
                  <button onClick={() => setStep(2)} style={{ marginRight: 6 }}>Back</button>
                  <button onClick={() => setStep(4)}>Next</button>
                </div>
              )}

              {step === 4 && (
                <div>
                  <p><b>Review & Confirm</b></p>
                  <p style={{ fontSize: 13 }}>From: {fromV} → To: {toV}</p>
                  <p style={{ fontSize: 13 }}>Region: {region2}</p>
                  <p style={{ fontSize: 13 }}>Type: {rolloutType}</p>
                  {/* no confirm dialog for >1000 devices as per spec */}
                  <br />
                  <button onClick={() => setStep(3)} style={{ marginRight: 6 }}>Back</button>
                  <button
                    onClick={() => setSubmitted(true)}
                    style={{ background: "green", color: "white", border: "none", padding: "6px 16px", cursor: "pointer" }}
                  >
                    Submit
                  </button>
                </div>
              )}
            </div>
          )}

          {submitted && (
            <div style={{ marginTop: 10, padding: 12, background: "#e8f5e9", border: "1px solid green" }}>
              Update scheduled successfully.{" "}
              <span
                style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
                onClick={() => { setSubmitted(false); setStep(1); setFromV(""); setToV(""); setRegion2(""); setRolloutType("immediate"); }}
              >
                Schedule another
              </span>
            </div>
          )}
        </div>
      )}



      <div style={{ marginTop: 40, borderTop: "1px solid #eee", paddingTop: 8, fontSize: 11, color: "#ccc" }}>
        MDM Dashboard v0.1
      </div>
    </div>
  );
}
