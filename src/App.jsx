import React, { useState, useRef, useEffect } from "react";
import { ethers } from "ethers";

// ─── Ethers Setup for Nero Chain ───
const contractAddress = "0x48B95518F0EaF940368b9d0faCd7d70360Fd1B45"; // Deployed to Nero Testnet
const contractABI = [
  "function createListing(string _name, string _category, string _description, string _contact, string _website, string _location) returns (uint256)",
  "function updateListing(uint256 _id, string _name, string _category, string _description, string _contact, string _website, string _location)",
  "function verifyListing(uint256 _id)",
  "function deactivateListing(uint256 _id)",
  "function rateListing(uint256 _id, uint8 _rating)",
  "function getListing(uint256 _id) view returns (tuple(uint256 id, address owner, string name, string category, string description, string contact, string website, string location, bool isVerified, bool isActive, uint256 totalRating, uint256 ratingCount, uint256 createdAt))",
  "function getAllListings() view returns (tuple(uint256 id, address owner, string name, string category, string description, string contact, string website, string location, bool isVerified, bool isActive, uint256 totalRating, uint256 ratingCount, uint256 createdAt)[])"
];

let provider;
let signer;
let contract;

const initEthers = async () => {
  if (window.ethereum) {
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    contract = new ethers.Contract(contractAddress, contractABI, signer);
    return await signer.getAddress();
  }
  throw new Error("No crypto wallet found. Please install MetaMask.");
};

const checkConnection = async () => {
  try {
    const address = await initEthers();
    return { publicKey: address };
  } catch (err) {
    console.error(err);
    return null;
  }
};

const createListing = async (p) => {
  await initEthers();
  const tx = await contract.createListing(p.name, p.category, p.description, p.contact, p.website, p.location);
  const receipt = await tx.wait();
  return { success: true, hash: receipt.hash, msg: "Listing created on Nero Chain!" };
};

const updateListing = async (p) => {
  await initEthers();
  const tx = await contract.updateListing(p.id, p.name, p.category, p.description, p.contact, p.website, p.location);
  const receipt = await tx.wait();
  return { success: true, hash: receipt.hash };
};

const verifyListing = async (p) => {
  await initEthers();
  const tx = await contract.verifyListing(p.id);
  const receipt = await tx.wait();
  return { success: true, hash: receipt.hash };
};

const deactivateListing = async (p) => {
  await initEthers();
  const tx = await contract.deactivateListing(p.id);
  const receipt = await tx.wait();
  return { success: true, hash: receipt.hash };
};

const rateListing = async (p) => {
  await initEthers();
  const tx = await contract.rateListing(p.id, p.rating);
  const receipt = await tx.wait();
  return { success: true, hash: receipt.hash };
};

const getListing = async (id) => {
  await initEthers();
  const res = await contract.getListing(id);
  return {
    id: res.id.toString(),
    owner: res.owner,
    name: res.name,
    category: res.category,
    description: res.description,
    contact: res.contact,
    website: res.website,
    location: res.location,
    is_verified: res.isVerified,
    is_active: res.isActive,
    total_rating: res.totalRating.toString(),
    rating_count: res.ratingCount.toString(),
    created_at: res.createdAt.toString()
  };
};

const listAll = async () => {
  await initEthers();
  const res = await contract.getAllListings();
  return res.map(l => ({ id: l.id.toString(), name: l.name }));
};
// ─────────────────────────────────────────────────────────────────────────────

const toOutput = (v) => (typeof v === "string" ? v : JSON.stringify(v, (key, value) => typeof value === 'bigint' ? value.toString() : value, 2));
const initialForm = () => ({
  id: "0", owner: "", name: "Nero Coffee Shop", category: "food",
  description: "Best coffee on the chain", contact: "hello@nerocoffee.io",
  website: "https://nerocoffee.io", location: "123 Main St, Web3 City",
  verifier: "", rater: "", rating: "5",
});

const TABS = ["Create", "Manage", "Browse"];

// ── Particle starfield background ──────────────────────────────────────────
function Starfield() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    let w = c.width = c.offsetWidth;
    let h = c.height = c.offsetHeight;
    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.2 + 0.2,
      o: Math.random() * 0.5 + 0.1,
      s: Math.random() * 0.4 + 0.05,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      stars.forEach(s => {
        s.y += s.s;
        if (s.y > h) { s.y = 0; s.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,220,120,${s.o})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

// ── Animated counter ───────────────────────────────────────────────────────
function Counter({ to, suffix = "" }) {
  const [v, setV] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      let start = null;
      const dur = 1400;
      const step = (ts) => {
        if (!start) start = ts;
        const prog = Math.min((ts - start) / dur, 1);
        const ease = 1 - Math.pow(1 - prog, 3);
        setV(Math.round(ease * to));
        if (prog < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

// ── Landing page ────────────────────────────────────────────────────────────
function Landing({ onEnter }) {
  return (
    <div style={{ minHeight: "100vh", background: "#080c14", color: "#f0ead8", fontFamily: "'EB Garamond', 'Georgia', serif", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Syne:wght@400;700;800&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
        @keyframes pulseBadge { 0%,100% { box-shadow: 0 0 0 0 rgba(234,179,8,0.4); } 50% { box-shadow: 0 0 0 8px rgba(234,179,8,0); } }
        @keyframes shimmer { from { background-position: -200% center; } to { background-position: 200% center; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .fade-1 { animation: fadeUp 0.7s ease both 0.1s; }
        .fade-2 { animation: fadeUp 0.7s ease both 0.25s; }
        .fade-3 { animation: fadeUp 0.7s ease both 0.4s; }
        .fade-4 { animation: fadeUp 0.7s ease both 0.55s; }
        .fade-5 { animation: fadeUp 0.7s ease both 0.7s; }
        .shine-btn { background: linear-gradient(90deg, #ca8a04, #f59e0b, #ca8a04, #f59e0b); background-size: 200% auto; animation: shimmer 2.5s linear infinite; transition: transform 0.15s, filter 0.15s; }
        .shine-btn:hover { transform: scale(1.03); filter: brightness(1.1); }
        .feature-card { background: rgba(255,255,255,0.03); border: 0.5px solid rgba(234,179,8,0.15); border-radius: 14px; padding: 1.6rem; transition: border-color 0.25s, background 0.25s; }
        .feature-card:hover { border-color: rgba(234,179,8,0.45); background: rgba(255,255,255,0.06); }
        .stat-box { text-align: center; }
        .float-orb { animation: float 5s ease-in-out infinite; }
      `}</style>

      {/* ── Nav ── */}
      <nav className="fade-1" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.4rem 2.5rem", borderBottom: "0.5px solid rgba(234,179,8,0.1)", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 50, background: "rgba(8,12,20,0.85)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#ca8a04,#f59e0b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#1c0f00", fontFamily: "Syne, sans-serif" }}>B</div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem", letterSpacing: "0.03em", color: "#fef9c3" }}>BizDir</span>
          <span style={{ fontSize: "0.7rem", background: "rgba(234,179,8,0.15)", color: "#fbbf24", padding: "0.15rem 0.55rem", borderRadius: 20, border: "0.5px solid rgba(234,179,8,0.3)", fontFamily: "monospace" }}>TESTNET</span>
        </div>
        <div style={{ display: "flex", gap: "2rem", fontSize: "0.85rem", color: "#a08b5b" }}>
          <a href="#features" style={{ color: "inherit", textDecoration: "none" }}>Features</a>
          <a href="#stats" style={{ color: "inherit", textDecoration: "none" }}>Stats</a>
          <a href="#how" style={{ color: "inherit", textDecoration: "none" }}>How it works</a>
        </div>
        <button onClick={onEnter} style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.08em", textTransform: "uppercase", background: "transparent", border: "0.5px solid rgba(234,179,8,0.5)", color: "#fbbf24", padding: "0.55rem 1.3rem", borderRadius: 8, cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={e => { e.target.style.background = "rgba(234,179,8,0.12)"; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; }}>
          Launch App →
        </button>
      </nav>

      {/* ── Hero ── */}
      <div style={{ position: "relative", minHeight: "88vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "4rem 2rem 2rem", overflow: "hidden" }}>
        <Starfield />

        {/* Glow orbs */}
        <div className="float-orb" style={{ position: "absolute", top: "15%", left: "12%", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(202,138,4,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div className="fade-1" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(234,179,8,0.1)", border: "0.5px solid rgba(234,179,8,0.3)", borderRadius: 20, padding: "0.35rem 1rem 0.35rem 0.6rem", marginBottom: "2rem", animation: "pulseBadge 3s ease infinite, fadeUp 0.7s ease both 0.1s" }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#fbbf24", display: "inline-block" }} />
          <span style={{ fontSize: "0.75rem", color: "#fbbf24", fontFamily: "monospace", letterSpacing: "0.05em" }}>Built on Nero Chain · EVM Smart Contracts</span>
        </div>

        <h1 className="fade-2" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(2.4rem, 7vw, 5.5rem)", lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "1.5rem", maxWidth: 820 }}>
          The{" "}
          <span style={{ background: "linear-gradient(90deg, #f59e0b, #ca8a04, #fde68a)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            decentralized
          </span>
          {" "}business directory
        </h1>

        <p className="fade-3" style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#a08b5b", maxWidth: 540, lineHeight: 1.7, marginBottom: "2.5rem" }}>
          Create, verify, rate, and discover businesses permanently recorded on the Nero blockchain. No central authority. No takedowns. No gatekeeping.
        </p>

        <div className="fade-4" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={onEnter} className="shine-btn" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.06em", textTransform: "uppercase", border: "none", color: "#1c0f00", padding: "0.85rem 2.2rem", borderRadius: 10, cursor: "pointer" }}>
            Open Directory
          </button>
          <a href="#how" style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.9rem", color: "#a08b5b", padding: "0.85rem 2.2rem", borderRadius: 10, border: "0.5px solid rgba(255,255,255,0.1)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.4rem", transition: "color 0.2s" }}>
            How it works ↓
          </a>
        </div>

        {/* Mockup preview card */}
        <div className="fade-5" style={{ marginTop: "4rem", maxWidth: 680, width: "100%", background: "rgba(255,255,255,0.03)", border: "0.5px solid rgba(234,179,8,0.2)", borderRadius: 16, padding: "1.4rem", textAlign: "left", backdropFilter: "blur(8px)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#fbbf24" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
            <span style={{ fontSize: "0.7rem", color: "#a08b5b", marginLeft: "0.5rem", fontFamily: "monospace" }}>nero.directory / listing / 0</span>
          </div>
          <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
            <div style={{ width: 48, height: 48, borderRadius: 10, background: "linear-gradient(135deg,#78350f,#ca8a04)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", flexShrink: 0 }}>☕</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#fef9c3" }}>Nero Coffee Shop</span>
                <span style={{ fontSize: "0.65rem", background: "rgba(34,197,94,0.15)", color: "#86efac", padding: "0.1rem 0.5rem", borderRadius: 20, border: "0.5px solid rgba(34,197,94,0.25)" }}>✓ Verified</span>
              </div>
              <div style={{ fontSize: "0.8rem", color: "#a08b5b", marginTop: "0.2rem" }}>food · 123 Main St, Web3 City</div>
              <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.5rem", fontSize: "0.78rem", color: "#a08b5b" }}>
                <span style={{ color: "#fbbf24" }}>★★★★★</span>
                <span>4.7 (9 ratings)</span>
                <span>·</span>
                <span style={{ color: "#7dd3fc" }}>hello@nerocoffee.io</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div id="stats" style={{ padding: "4rem 2.5rem", borderTop: "0.5px solid rgba(234,179,8,0.1)", borderBottom: "0.5px solid rgba(234,179,8,0.1)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))", gap: "2rem", textAlign: "center" }}>
          {[
            { v: 1247, suffix: "+", label: "Listings registered" },
            { v: 340, suffix: "+", label: "Verified businesses" },
            { v: 8900, suffix: "+", label: "Ratings submitted" },
            { v: 99.9, suffix: "% uptime", label: "Blockchain reliability", dec: true },
          ].map((s, i) => (
            <div key={i} className="stat-box">
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2.4rem", color: "#f59e0b", lineHeight: 1 }}>
                {s.dec ? `${s.v}${s.suffix}` : <><Counter to={s.v} />{s.suffix}</>}
              </div>
              <div style={{ fontSize: "0.82rem", color: "#a08b5b", marginTop: "0.4rem", letterSpacing: "0.04em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Features ── */}
      <div id="features" style={{ padding: "5rem 2.5rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p style={{ fontSize: "0.75rem", color: "#ca8a04", letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "Syne, sans-serif", marginBottom: "0.8rem" }}>Why on-chain?</p>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fef9c3" }}>Designed for trust, built for permanence</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: "1.2rem" }}>
          {[
            { icon: "🔗", title: "Immutable records", body: "Every listing, rating, and verification is stored permanently on-chain. No edits by middlemen, no silent removal." },
            { icon: "✅", title: "On-chain verification", body: "Any wallet address can act as a verifier. Verified badge is cryptographically issued — it can't be faked." },
            { icon: "⭐", title: "Tamper-proof ratings", body: "Every rating is a signed transaction. Stars you see reflect real on-chain votes, not a curated average." },
            { icon: "🔐", title: "Owner-controlled", body: "Only you, the signing key, can update or deactivate your listing. No password resets, no account recovery needed." },
            { icon: "⚡", title: "Near-zero fees", body: "Nero Chain's low transaction fees mean creating or updating a listing costs a fraction of a penny." },
            { icon: "🌐", title: "Permissionless", body: "No sign-up, no approval. Connect MetaMask, pay the fee, and your business is live in seconds." },
          ].map((f, i) => (
            <div key={i} className="feature-card">
              <div style={{ fontSize: "1.6rem", marginBottom: "0.75rem" }}>{f.icon}</div>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#fef9c3", marginBottom: "0.5rem" }}>{f.title}</h3>
              <p style={{ fontSize: "0.88rem", color: "#a08b5b", lineHeight: 1.65 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── How it works ── */}
      <div id="how" style={{ padding: "5rem 2.5rem", background: "rgba(255,255,255,0.02)", borderTop: "0.5px solid rgba(234,179,8,0.1)", borderBottom: "0.5px solid rgba(234,179,8,0.1)" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "0.75rem", color: "#ca8a04", letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "Syne, sans-serif", marginBottom: "0.8rem" }}>Three steps</p>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fef9c3", marginBottom: "3rem" }}>From idea to listing in minutes</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))", gap: "2rem" }}>
            {[
              { n: "01", title: "Connect Wallet", body: "Connect MetaMask and fund it with a small amount of testnet NERO for transaction fees." },
              { n: "02", title: "Create your listing", body: "Fill in your business details — name, category, contact, location — and sign the transaction." },
              { n: "03", title: "Get discovered", body: "Your listing appears instantly on-chain. Share your ID and let customers find, verify, and rate you." },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "left" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2.5rem", color: "rgba(234,179,8,0.25)", lineHeight: 1, marginBottom: "0.75rem" }}>{s.n}</div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#fef9c3", marginBottom: "0.4rem" }}>{s.title}</h3>
                <p style={{ fontSize: "0.88rem", color: "#a08b5b", lineHeight: 1.65 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{ padding: "6rem 2.5rem", textAlign: "center" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fef9c3", marginBottom: "1rem" }}>Ready to list your business?</h2>
        <p style={{ fontSize: "1rem", color: "#a08b5b", marginBottom: "2rem" }}>No gatekeepers. No forms. Just a signed transaction and you're live.</p>
        <button onClick={onEnter} className="shine-btn" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.06em", textTransform: "uppercase", border: "none", color: "#1c0f00", padding: "1rem 2.8rem", borderRadius: 12, cursor: "pointer" }}>
          Open the Directory
        </button>
      </div>

      {/* ── Footer ── */}
      <footer style={{ padding: "1.5rem 2.5rem", borderTop: "0.5px solid rgba(234,179,8,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "#fef9c3" }}>BizDir</span>
        <span style={{ fontSize: "0.78rem", color: "#a08b5b", fontFamily: "monospace" }}>Nero Chain App · Testnet · EVM Compatible</span>
      </footer>
    </div>
  );
}

// ── App Shell ───────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("landing"); // "landing" | "app"
  const [form, setForm] = useState(initialForm);
  const [output, setOutput] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [loadingAction, setLoadingAction] = useState(null);
  const [status, setStatus] = useState("idle"); // "idle" | "success" | "error"
  const [activeTab, setActiveTab] = useState(0);
  const [confirmDeactivate, setConfirmDeactivate] = useState(false);
  const [connectedAddress, setConnectedAddress] = useState("");
  const [toast, setToast] = useState(null);
  const confirmTimer = useRef(null);

  useEffect(() => () => { if (confirmTimer.current) clearTimeout(confirmTimer.current); }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const setField = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const runAction = async (action, label) => {
    setIsBusy(true);
    setOutput(null);
    setStatus("idle");
    try {
      const result = await action();
      setOutput(toOutput(result ?? "No data returned"));
      setStatus("success");
      showToast(`${label} succeeded`, "success");
    } catch (err) {
      setOutput(err?.message || String(err));
      setStatus("error");
      showToast(err?.message || "Transaction failed", "error");
    } finally {
      setIsBusy(false);
      setLoadingAction(null);
    }
  };

  const act = (key, label, fn) => async () => {
    setLoadingAction(key);
    await runAction(fn, label);
  };

  const onConnect = act("connect", "Wallet connect", async () => {
    const user = await checkConnection();
    if (user) {
      setConnectedAddress(user.publicKey);
      setForm((p) => ({
        ...p,
        owner: p.owner || user.publicKey,
        verifier: p.verifier || user.publicKey,
        rater: p.rater || user.publicKey,
      }));
    }
    return user ? `Connected: ${user.publicKey}` : "No wallet found";
  });

  const onCreate = act("create", "Listing created", () => createListing({ owner: form.owner.trim(), name: form.name.trim(), category: form.category.trim(), description: form.description.trim(), contact: form.contact.trim(), website: form.website.trim(), location: form.location.trim() }));
  const onUpdate = act("update", "Listing updated", () => updateListing({ id: form.id.trim(), owner: form.owner.trim(), name: form.name.trim(), category: form.category.trim(), description: form.description.trim(), contact: form.contact.trim(), website: form.website.trim(), location: form.location.trim() }));
  const onVerify = act("verify", "Listing verified", () => verifyListing({ id: form.id.trim(), verifier: form.verifier.trim() || form.owner.trim() }));
  const onRate = act("rate", "Rating submitted", () => rateListing({ id: form.id.trim(), rater: form.rater.trim() || form.owner.trim(), rating: form.rating.trim() }));
  const onGet = act("get", "Listing fetched", () => getListing(form.id.trim()));
  const onList = act("list", "Listings fetched", () => listAll());

  const onDeactivate = () => {
    if (confirmDeactivate) {
      clearTimeout(confirmTimer.current);
      setConfirmDeactivate(false);
      act("deactivate", "Listing deactivated", () => deactivateListing({ id: form.id.trim(), owner: form.owner.trim() }))();
    } else {
      setConfirmDeactivate(true);
      confirmTimer.current = setTimeout(() => setConfirmDeactivate(false), 3000);
    }
  };

  const isConnected = connectedAddress.length > 0;
  const truncAddr = isConnected ? `${connectedAddress.slice(0, 6)}…${connectedAddress.slice(-4)}` : "";
  const ratingNum = parseInt(form.rating, 10) || 0;

  if (view === "landing") return <Landing onEnter={() => setView("app")} />;

  return (
    <div style={{ minHeight: "100vh", background: "#080c14", color: "#f0ead8", fontFamily: "'EB Garamond', 'Georgia', serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Syne:wght@400;600;700;800&display=swap');
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes toastIn { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: none; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shimmer { from { background-position: -200% center; } to { background-position: 200% center; } }
        .app-card { background: rgba(255,255,255,0.03); border: 0.5px solid rgba(234,179,8,0.15); border-radius: 14px; animation: fadeSlideIn 0.4s ease; }
        .app-input { width: 100%; padding: 0.62rem 0.9rem; background: rgba(255,255,255,0.04); border: 0.5px solid rgba(234,179,8,0.2); border-radius: 8px; font-family: inherit; font-size: 0.9rem; color: #f0ead8; outline: none; transition: border-color 0.2s, box-shadow 0.2s; box-sizing: border-box; }
        .app-input:focus { border-color: #ca8a04; box-shadow: 0 0 0 3px rgba(202,138,4,0.12); }
        .app-input::placeholder { color: rgba(160,139,91,0.5); }
        .app-label { font-family: Syne, sans-serif; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #a08b5b; margin-bottom: 0.35rem; display: block; }
        .app-btn { font-family: Syne, sans-serif; font-weight: 700; font-size: 0.82rem; letter-spacing: 0.06em; text-transform: uppercase; border: none; border-radius: 9px; padding: 0.68rem 1.2rem; cursor: pointer; transition: filter 0.15s, transform 0.1s; white-space: nowrap; }
        .btn-primary { background: linear-gradient(90deg, #ca8a04, #f59e0b, #ca8a04); background-size: 200% auto; animation: shimmer 3s linear infinite; color: #1c0f00; }
        .btn-primary:hover { filter: brightness(1.1); transform: translateY(-1px); }
        .btn-secondary { background: transparent; color: #a08b5b; border: 0.5px solid rgba(234,179,8,0.25) !important; }
        .btn-secondary:hover { background: rgba(234,179,8,0.08); color: #fbbf24; }
        .btn-ghost { background: transparent; color: #a08b5b; border: none; text-decoration: none; padding: 0.68rem 0.5rem; font-size: 0.82rem; }
        .btn-ghost:hover { color: #f59e0b; }
        .btn-danger { background: transparent; color: #f87171; border: 0.5px solid rgba(248,113,113,0.35) !important; }
        .btn-danger:hover { background: rgba(248,113,113,0.08); }
        .btn-confirm { background: #dc2626 !important; color: #fff; animation: none !important; }
        .app-btn:disabled { opacity: 0.45; cursor: not-allowed; transform: none !important; filter: none !important; }
        .btn-loading { position: relative; color: transparent !important; animation: none !important; pointer-events: none; }
        .btn-loading::after { content: ''; position: absolute; width: 15px; height: 15px; top: 50%; left: 50%; margin: -7.5px 0 0 -7.5px; border: 2px solid rgba(255,255,255,0.2); border-top-color: #fff; border-radius: 50%; animation: spin 0.65s linear infinite; }
        .tab-btn { font-family: Syne, sans-serif; font-weight: 600; font-size: 0.82rem; letter-spacing: 0.07em; text-transform: uppercase; background: transparent; color: #a08b5b; border: none; padding: 0.6rem 1.2rem; border-radius: 8px; cursor: pointer; transition: all 0.2s; }
        .tab-btn.active { background: rgba(234,179,8,0.12); color: #f59e0b; box-shadow: 0 0 0 0.5px rgba(234,179,8,0.35); }
        .tab-btn:hover:not(.active) { color: #fef9c3; }
        .star { font-size: 1.5rem; color: rgba(160,139,91,0.35); cursor: pointer; transition: color 0.15s, transform 0.1s; }
        .star.filled { color: #f59e0b; }
        .star:hover { transform: scale(1.2); }
        .helper { font-size: 0.72rem; color: rgba(160,139,91,0.65); margin-top: 0.25rem; line-height: 1.35; }
        @media (max-width: 640px) {
          .form-grid-2 { grid-template-columns: 1fr !important; }
          .actions-row { flex-direction: column !important; }
        }
      `}</style>

      {/* ── Toast ── */}
      {toast && (
        <div style={{ position: "fixed", top: "1.2rem", right: "1.2rem", zIndex: 999, background: toast.type === "success" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)", border: `0.5px solid ${toast.type === "success" ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"}`, borderRadius: 10, padding: "0.75rem 1.2rem", color: toast.type === "success" ? "#86efac" : "#fca5a5", fontSize: "0.85rem", fontFamily: "Syne, sans-serif", fontWeight: 600, animation: "toastIn 0.3s ease", backdropFilter: "blur(12px)", maxWidth: 320 }}>
          {toast.type === "success" ? "✓" : "✕"} {toast.msg}
        </div>
      )}

      {/* ── Top bar ── */}
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(8,12,20,0.9)", backdropFilter: "blur(16px)", borderBottom: "0.5px solid rgba(234,179,8,0.12)", padding: "0.75rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button onClick={() => setView("landing")} style={{ background: "transparent", border: "none", color: "#a08b5b", cursor: "pointer", padding: "0.3rem", fontSize: "0.85rem" }}>← Back</button>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#78350f,#ca8a04)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, color: "#1c0f00", fontFamily: "Syne" }}>B</div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#fef9c3" }}>Business Directory</span>
            <span style={{ fontSize: "0.65rem", background: "rgba(234,179,8,0.1)", color: "#fbbf24", padding: "0.1rem 0.45rem", borderRadius: 20, fontFamily: "monospace" }}>TESTNET</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: isConnected ? "#22c55e" : "#6b7280", display: "inline-block", boxShadow: isConnected ? "0 0 6px rgba(34,197,94,0.6)" : "none" }} />
            {isConnected ? (
              <span style={{ fontSize: "0.78rem", color: "#86efac", fontFamily: "monospace" }}>{truncAddr}</span>
            ) : (
              <span style={{ fontSize: "0.78rem", color: "#6b7280" }}>Not connected</span>
            )}
          </div>
          <button onClick={onConnect} disabled={isBusy} className={`app-btn btn-secondary ${loadingAction === "connect" ? "btn-loading" : ""}`} style={{ padding: "0.45rem 1rem", fontSize: "0.75rem" }}>
            {isConnected ? "Reconnect" : "Connect Wallet"}
          </button>
        </div>
      </header>

      {/* ── Main content ── */}
      <main style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem 4rem" }}>

        {/* ID field — persistent */}
        <div style={{ marginBottom: "1.5rem", background: "rgba(234,179,8,0.04)", border: "0.5px solid rgba(234,179,8,0.2)", borderRadius: 12, padding: "1rem 1.2rem", display: "flex", alignItems: "center", gap: "1.2rem", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 180 }}>
            <label className="app-label" htmlFor="global-id">Active Listing ID</label>
            <input id="global-id" name="id" value={form.id} onChange={setField} className="app-input" placeholder="e.g. 0" />
          </div>
          <div style={{ display: "flex", gap: "0.5rem", paddingTop: "1.35rem" }}>
            <button onClick={onGet} disabled={isBusy} className={`app-btn btn-secondary ${loadingAction === "get" ? "btn-loading" : ""}`}>Fetch</button>
            <button onClick={onList} disabled={isBusy} className={`app-btn btn-ghost ${loadingAction === "list" ? "btn-loading" : ""}`}>List All</button>
          </div>
        </div>

        {/* ── Tab nav ── */}
        <div style={{ display: "flex", gap: "0.25rem", background: "rgba(255,255,255,0.03)", border: "0.5px solid rgba(234,179,8,0.12)", borderRadius: 12, padding: "0.3rem", marginBottom: "1.5rem" }}>
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setActiveTab(i)} className={`tab-btn ${activeTab === i ? "active" : ""}`} style={{ flex: 1 }}>{t}</button>
          ))}
        </div>

        {/* ── Tab: Create ── */}
        {activeTab === 0 && (
          <div className="app-card" style={{ padding: "1.6rem" }}>
            <div style={{ marginBottom: "1.4rem" }}>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#fef9c3", marginBottom: "0.2rem" }}>Register a business listing</h2>
              <p style={{ fontSize: "0.82rem", color: "#a08b5b" }}>Creates an on-chain record signed by your wallet. Takes a few seconds.</p>
            </div>
            <div className="form-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { id: "owner", label: "Owner Address", placeholder: "0x…", helper: "Auto-fills on wallet connect", full: true },
                { id: "name", label: "Business Name", placeholder: "Acme Corp" },
                { id: "category", label: "Category", placeholder: "food, retail, tech…", helper: "Used as a Symbol on-chain" },
                { id: "contact", label: "Contact", placeholder: "hello@example.com" },
                { id: "website", label: "Website", placeholder: "https://example.com" },
              ].map(({ id, label, placeholder, helper, full }) => (
                <div key={id} style={full ? { gridColumn: "1/-1" } : {}}>
                  <label className="app-label" htmlFor={id}>{label}</label>
                  <input id={id} name={id} value={form[id]} onChange={setField} className="app-input" placeholder={placeholder} />
                  {helper && <p className="helper">{helper}</p>}
                </div>
              ))}
              <div style={{ gridColumn: "1/-1" }}>
                <label className="app-label" htmlFor="description">Description</label>
                <textarea id="description" name="description" value={form.description} onChange={setField} className="app-input" rows={3} style={{ resize: "vertical" }} />
              </div>
              <div style={{ gridColumn: "1/-1" }}>
                <label className="app-label" htmlFor="location">Location</label>
                <input id="location" name="location" value={form.location} onChange={setField} className="app-input" placeholder="123 Main St, City" />
              </div>
            </div>
            <div className="actions-row" style={{ display: "flex", gap: "0.6rem", marginTop: "1.4rem", flexWrap: "wrap" }}>
              <button onClick={onCreate} disabled={isBusy} className={`app-btn btn-primary ${loadingAction === "create" ? "btn-loading" : ""}`}>Create Listing</button>
              <button onClick={onUpdate} disabled={isBusy} className={`app-btn btn-secondary ${loadingAction === "update" ? "btn-loading" : ""}`}>Update Listing</button>
            </div>
          </div>
        )}

        {/* ── Tab: Manage ── */}
        {activeTab === 1 && (
          <div className="app-card" style={{ padding: "1.6rem" }}>
            <div style={{ marginBottom: "1.4rem" }}>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#fef9c3", marginBottom: "0.2rem" }}>Manage listing</h2>
              <p style={{ fontSize: "0.82rem", color: "#a08b5b" }}>Verify, rate, or deactivate the listing specified by the Active Listing ID above.</p>
            </div>

            {/* Verify row */}
            <div style={{ background: "rgba(255,255,255,0.025)", borderRadius: 10, padding: "1rem", marginBottom: "1rem" }}>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.15rem" }}>
                <span style={{ fontSize: "0.9rem" }}>✅</span>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.85rem", color: "#fef9c3" }}>Verify</span>
              </div>
              <p style={{ fontSize: "0.78rem", color: "#a08b5b", marginBottom: "0.75rem" }}>Grants a verified badge, stored on-chain against your signer address.</p>
              <label className="app-label" htmlFor="verifier">Verifier Address</label>
              <input id="verifier" name="verifier" value={form.verifier} onChange={setField} className="app-input" placeholder="0x… (defaults to owner)" style={{ marginBottom: "0.75rem" }} />
              <button onClick={onVerify} disabled={isBusy} className={`app-btn btn-primary ${loadingAction === "verify" ? "btn-loading" : ""}`}>Sign & Verify</button>
            </div>

            {/* Rate row */}
            <div style={{ background: "rgba(255,255,255,0.025)", borderRadius: 10, padding: "1rem", marginBottom: "1rem" }}>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.15rem" }}>
                <span style={{ fontSize: "0.9rem" }}>⭐</span>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.85rem", color: "#fef9c3" }}>Rate</span>
              </div>
              <p style={{ fontSize: "0.78rem", color: "#a08b5b", marginBottom: "0.75rem" }}>Submit a 1–5 star rating. Each rating is a signed on-chain transaction.</p>
              <label className="app-label" htmlFor="rater">Rater Address</label>
              <input id="rater" name="rater" value={form.rater} onChange={setField} className="app-input" placeholder="0x… (defaults to owner)" style={{ marginBottom: "0.75rem" }} />
              <div style={{ display: "flex", gap: "0.3rem", marginBottom: "1rem" }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className={`star ${s <= ratingNum ? "filled" : ""}`} onClick={() => setForm((p) => ({ ...p, rating: String(s) }))}>★</span>
                ))}
                <span style={{ fontSize: "0.82rem", color: "#a08b5b", alignSelf: "center", marginLeft: "0.5rem" }}>{ratingNum}/5</span>
              </div>
              <button onClick={onRate} disabled={isBusy} className={`app-btn btn-primary ${loadingAction === "rate" ? "btn-loading" : ""}`}>Submit Rating</button>
            </div>

            {/* Deactivate */}
            <div style={{ background: "rgba(248,113,113,0.04)", border: "0.5px solid rgba(248,113,113,0.15)", borderRadius: 10, padding: "1rem" }}>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.15rem" }}>
                <span style={{ fontSize: "0.9rem" }}>⚠️</span>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.85rem", color: "#fca5a5" }}>Deactivate</span>
              </div>
              <p style={{ fontSize: "0.78rem", color: "rgba(248,113,113,0.6)", marginBottom: "0.75rem" }}>Marks the listing inactive on-chain. This action cannot be undone from the UI.</p>
              <button onClick={onDeactivate} disabled={isBusy && loadingAction !== "deactivate"} className={`app-btn ${confirmDeactivate ? "btn-confirm" : "btn-danger"} ${loadingAction === "deactivate" ? "btn-loading" : ""}`}>
                {confirmDeactivate ? "Confirm Deactivate?" : "Deactivate Listing"}
              </button>
              {confirmDeactivate && <p style={{ fontSize: "0.72rem", color: "#f87171", marginTop: "0.4rem" }}>Click again within 3 seconds to confirm.</p>}
            </div>
          </div>
        )}

        {/* ── Tab: Browse ── */}
        {activeTab === 2 && (
          <div className="app-card" style={{ padding: "1.6rem" }}>
            <div style={{ marginBottom: "1.4rem" }}>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#fef9c3", marginBottom: "0.2rem" }}>Browse directory</h2>
              <p style={{ fontSize: "0.82rem", color: "#a08b5b" }}>Read-only queries — no wallet transaction fee required.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
              {[
                { key: "get", icon: "🔍", title: "Get Listing", desc: "Fetch full details for the active listing ID", action: onGet },
                { key: "list", icon: "📋", title: "List All IDs", desc: "Returns all listing IDs registered on-chain", action: onList },
              ].map(({ key, icon, title, desc, action }) => (
                <button key={key} onClick={action} disabled={isBusy} className={loadingAction === key ? "btn-loading" : ""} style={{ background: "rgba(255,255,255,0.03)", border: "0.5px solid rgba(234,179,8,0.15)", borderRadius: 12, padding: "1.4rem", textAlign: "left", cursor: "pointer", transition: "border-color 0.2s, background 0.2s", color: "inherit" }}
                  onMouseEnter={e => { if (!isBusy) { e.currentTarget.style.borderColor = "rgba(234,179,8,0.4)"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; } }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(234,179,8,0.15)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.6rem" }}>{icon}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "#fef9c3", marginBottom: "0.3rem" }}>{title}</div>
                  <div style={{ fontSize: "0.78rem", color: "#a08b5b", lineHeight: 1.5 }}>{desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Output panel ── */}
        <div style={{ marginTop: "1.5rem", background: "rgba(255,255,255,0.02)", border: `0.5px solid ${status === "success" ? "rgba(34,197,94,0.3)" : status === "error" ? "rgba(239,68,68,0.3)" : "rgba(234,179,8,0.1)"}`, borderRadius: 12, padding: "1.2rem", transition: "border-color 0.3s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: status === "success" ? "#22c55e" : status === "error" ? "#ef4444" : "#a08b5b", display: "inline-block" }} />
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: status === "success" ? "#86efac" : status === "error" ? "#fca5a5" : "#a08b5b" }}>
              {status === "success" ? "Transaction success" : status === "error" ? "Error" : "Output"}
            </span>
          </div>
          {output ? (
            <pre style={{ margin: 0, fontFamily: "monospace", fontSize: "0.82rem", color: "#e5d7b5", background: "rgba(0,0,0,0.25)", borderRadius: 8, padding: "1rem", whiteSpace: "pre-wrap", wordBreak: "break-all", lineHeight: 1.6 }}>{output}</pre>
          ) : (
            <p style={{ margin: 0, fontSize: "0.85rem", color: "rgba(160,139,91,0.5)", fontStyle: "italic", padding: "1.2rem 0", textAlign: "center" }}>Connect your wallet and perform an action to see results here.</p>
          )}
        </div>
      </main>
    </div>
  );
}