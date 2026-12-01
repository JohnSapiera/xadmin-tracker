<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>CORE // INTELLIGENCE DIVISION — CLASSIFIED</title>
<link rel="manifest" href="manifest.json">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#050810">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
:root{
  color-scheme:dark;
  --bg:#050810;--bg-deep:#02040a;
  --panel:#0a1220;--panel-2:#0e1a2c;--panel-3:#122438;
  --line:rgba(120,180,220,.12);--line-mid:rgba(120,180,220,.22);--line-strong:rgba(120,200,240,.4);
  --text:#e6f2fb;--text-dim:#8ba5bd;--muted:#5a7a94;--muted-deep:#3a5570;
  --cyan:#3ee8f5;--cyan-glow:rgba(62,232,245,.15);--cyan-dim:rgba(62,232,245,.08);
  --green:#2fffa8;--green-glow:rgba(47,255,168,.15);
  --red:#ff3d5e;--red-glow:rgba(255,61,94,.15);
  --amber:#ffbe3d;--amber-glow:rgba(255,190,61,.15);
  --blue:#5c9dff;--violet:#a78bfa;
  --mono:'JetBrains Mono',monospace;--sans:'Inter',sans-serif;
  --scan:repeating-linear-gradient(0deg,rgba(0,0,0,.15) 0px,rgba(0,0,0,.15) 1px,transparent 1px,transparent 3px);
}
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{min-height:100%;background:var(--bg-deep)}
body{
  min-height:100vh;padding:20px 24px 110px;color:var(--text);font-family:var(--sans);
  background:
    radial-gradient(ellipse 80% 50% at 50% -10%,rgba(20,80,120,.35),transparent 60%),
    radial-gradient(ellipse 60% 40% at 100% 100%,rgba(100,50,150,.12),transparent 60%),
    radial-gradient(ellipse 60% 40% at 0% 80%,rgba(0,150,180,.08),transparent 60%),
    linear-gradient(rgba(120,180,220,.03) 1px,transparent 1px),
    linear-gradient(90deg,rgba(120,180,220,.03) 1px,transparent 1px),
    var(--bg);
  background-size:auto,auto,auto,40px 40px,40px 40px,auto;
  position:relative;overflow-x:hidden;
}
body:before{content:"";position:fixed;inset:0;pointer-events:none;z-index:1;background:var(--scan);opacity:.4;mix-blend-mode:overlay}
body:after{content:"";position:fixed;inset:0;pointer-events:none;z-index:1;background:radial-gradient(ellipse at center,transparent 40%,rgba(0,0,0,.45) 100%)}
button,input,select{font:inherit}
button{cursor:pointer}
::selection{background:var(--cyan);color:var(--bg-deep)}
::-webkit-scrollbar{width:6px;height:6px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(62,232,245,.25);border-radius:3px}
::-webkit-scrollbar-thumb:hover{background:rgba(62,232,245,.45)}

.shell{width:min(1180px,100%);margin:0 auto;position:relative;z-index:2}

/* ================= TOPBAR ================= */
.topbar{
  display:flex;align-items:center;justify-content:space-between;gap:20px;
  padding:14px 18px;margin-bottom:16px;
  border:1px solid var(--line-mid);border-radius:14px;
  background:linear-gradient(135deg,rgba(14,26,44,.9),rgba(8,16,28,.9));
  backdrop-filter:blur(12px);
  box-shadow:0 0 0 1px rgba(62,232,245,.04),0 8px 32px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.03);
  position:relative;overflow:hidden;
}
.topbar:before{content:"";position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--cyan),transparent);opacity:.6}
.brand{display:flex;align-items:center;gap:14px}
.brand-mark{
  width:46px;height:46px;display:grid;place-items:center;
  border:1px solid rgba(62,232,245,.4);border-radius:11px;
  background:radial-gradient(circle at 30% 30%,rgba(62,232,245,.2),rgba(62,232,245,.03));
  color:var(--cyan);position:relative;
  box-shadow:0 0 24px rgba(62,232,245,.15),inset 0 0 12px rgba(62,232,245,.06);
}
.brand-mark:after{content:"";position:absolute;inset:-3px;border:1px solid rgba(62,232,245,.15);border-radius:13px;animation:pulseRing 3s ease-in-out infinite}
@keyframes pulseRing{0%,100%{opacity:.3;transform:scale(1)}50%{opacity:.8;transform:scale(1.05)}}
.brand-name{font-size:15px;font-weight:900;letter-spacing:.22em;font-family:var(--sans)}
.brand-name span{color:var(--cyan)}
.brand-sub{margin-top:4px;color:var(--muted);font:9px var(--mono);letter-spacing:.22em;font-weight:500}
.top-meta{display:flex;align-items:center;gap:10px}
.chip{
  display:flex;align-items:center;gap:7px;padding:8px 12px;
  border:1px solid var(--line-mid);border-radius:8px;
  color:#a6c4d8;font:10px var(--mono);letter-spacing:.1em;font-weight:500;
  background:rgba(10,18,32,.6);white-space:nowrap;
}
.chip .dot{width:6px;height:6px;border-radius:50%;background:var(--green);box-shadow:0 0 8px var(--green);animation:blink 2s ease-in-out infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.35}}

/* ================= STATUS BAR ================= */
.status-bar{
  display:flex;justify-content:space-between;align-items:center;gap:12px;
  margin-bottom:20px;padding:10px 16px;
  border:1px solid var(--line);border-radius:10px;
  background:linear-gradient(90deg,rgba(10,18,32,.85),rgba(8,16,28,.85));
  color:var(--muted);font:10px var(--mono);letter-spacing:.12em;font-weight:500;
  position:relative;overflow:hidden;
}
.status-bar:before{content:"";position:absolute;top:0;left:0;bottom:0;width:2px;background:linear-gradient(180deg,var(--cyan),transparent)}
.status-left,.status-right{display:flex;align-items:center;gap:9px}
.status-left strong{color:var(--cyan);font-weight:600}
#auth-status{color:var(--amber) !important;font-weight:600;letter-spacing:.14em;text-shadow:0 0 8px rgba(255,190,61,.35)}

/* ================= MAIN GRID ================= */
main{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(300px,.75fr);gap:16px;align-items:start}
.main-stack,.side-stack{display:grid;gap:16px}

/* ================= SECTION KICKER ================= */
.section-kicker{
  display:flex;align-items:center;gap:10px;margin-bottom:12px;
  color:#8ba5bd;font:10px var(--mono);letter-spacing:.22em;text-transform:uppercase;font-weight:600;
}
.section-kicker:before{content:"";width:8px;height:8px;border:1px solid var(--cyan);background:var(--cyan-dim);transform:rotate(45deg);flex:none;box-shadow:0 0 8px var(--cyan-glow)}
.section-kicker:after{content:"";height:1px;flex:1;background:linear-gradient(90deg,var(--line-mid),transparent)}
.section-kicker .idx{color:var(--muted-deep);font-weight:400}

/* ================= PANELS ================= */
.intel-module,.info-panel,.side-card{
  position:relative;overflow:hidden;border:1px solid var(--line);
  border-radius:12px;
  background:linear-gradient(145deg,rgba(14,26,44,.92),rgba(6,12,22,.92));
  box-shadow:0 12px 40px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.025);
}
.intel-module,.info-panel{transition:border-color .3s}
.intel-module:hover,.info-panel:hover{border-color:var(--line-mid)}
.intel-module:after,.info-panel:after,.side-card:after{
  content:"";position:absolute;inset:0;pointer-events:none;border-radius:12px;
  background:
    linear-gradient(var(--cyan),var(--cyan)) top left/12px 1px no-repeat,
    linear-gradient(var(--cyan),var(--cyan)) top left/1px 12px no-repeat,
    linear-gradient(var(--cyan),var(--cyan)) top right/12px 1px no-repeat,
    linear-gradient(var(--cyan),var(--cyan)) top right/1px 12px no-repeat,
    linear-gradient(var(--cyan),var(--cyan)) bottom left/12px 1px no-repeat,
    linear-gradient(var(--cyan),var(--cyan)) bottom left/1px 12px no-repeat,
    linear-gradient(var(--cyan),var(--cyan)) bottom right/12px 1px no-repeat,
    linear-gradient(var(--cyan),var(--cyan)) bottom right/1px 12px no-repeat;
  opacity:.5;
}
.intel-module{padding:26px}

/* ================= MODULE HEAD ================= */
.module-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:22px}
.module-title{font-size:16px;font-weight:800;letter-spacing:.02em}
.module-subtitle{margin-top:5px;color:var(--muted);font:10px var(--mono);letter-spacing:.1em;font-weight:500}
.module-code{
  color:var(--cyan);font:10px var(--mono);letter-spacing:.12em;font-weight:600;
  padding:4px 8px;border:1px solid var(--line-mid);border-radius:5px;
  background:rgba(62,232,245,.05);white-space:nowrap;
}

/* ================= INPUT ================= */
.field-label{
  display:flex;align-items:center;gap:8px;margin-bottom:10px;
  color:#8ba5bd;font:10px var(--mono);letter-spacing:.18em;font-weight:600;
}
.field-label:before{content:"▸";color:var(--cyan);font-size:8px}
.input-field{
  width:100%;min-height:56px;padding:14px 16px;
  border:1px solid rgba(62,232,245,.25);border-radius:8px;outline:none;
  background:rgba(2,6,12,.85);color:var(--cyan);
  font:500 13px var(--mono);letter-spacing:.08em;transition:.2s;
  box-shadow:inset 0 2px 16px rgba(0,0,0,.4);
}
.input-field:focus{
  border-color:rgba(62,232,245,.75);
  box-shadow:inset 0 2px 16px rgba(0,0,0,.4),0 0 0 3px rgba(62,232,245,.1),0 0 24px rgba(62,232,245,.1);
}
.input-field::placeholder{color:#2a4258;opacity:1}
.input-field:disabled{opacity:.6;cursor:not-allowed}

/* ================= SCAN STATUS ================= */
#scan-status{
  min-height:46px;display:flex;align-items:center;justify-content:center;
  margin:12px 0 14px;color:var(--muted);font:11px var(--mono);
  letter-spacing:.12em;text-align:center;font-weight:500;
}
#scan-status .status-line{
  display:inline-flex;align-items:center;gap:9px;padding:8px 16px;
  border-radius:6px;border:1px solid var(--line);background:rgba(10,18,32,.6);
}
#scan-status .status-dot{width:7px;height:7px;border-radius:50%;flex:none;animation:blink 1.5s ease-in-out infinite}

/* ================= DEVICE GRID ================= */
.device-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:6px}
.device-grid:empty{display:none}
.device-grid > *{
  min-width:0;padding:14px;text-align:left;
  border:1px solid var(--line-mid);border-radius:9px;
  background:linear-gradient(135deg,rgba(16,30,50,.7),rgba(8,16,28,.7));
  color:#a9c4d8;font:11px var(--mono);letter-spacing:.05em;font-weight:500;
  position:relative;transition:.2s;
}
.device-grid > *:before{content:"◆";position:absolute;top:10px;right:12px;color:var(--cyan);font-size:8px;opacity:.7}
.device-grid > *:hover{border-color:var(--line-strong);background:linear-gradient(135deg,rgba(20,36,58,.8),rgba(10,20,34,.8))}
.device-grid > .active{
  border-color:rgba(62,232,245,.7);
  background:linear-gradient(135deg,rgba(20,50,75,.9),rgba(10,26,44,.9));
  box-shadow:0 0 20px rgba(62,232,245,.15);
}

/* ================= EXPENSE MODULE ================= */
#expense-module{transition:opacity .5s,border-color .3s,box-shadow .3s}
#expense-module.unlocked{border-color:rgba(47,255,168,.35);box-shadow:0 12px 40px rgba(0,0,0,.3),0 0 30px rgba(47,255,168,.08)}
#expense-input{margin-bottom:14px}

.btn-save{
  width:100%;min-height:48px;display:flex;align-items:center;justify-content:center;gap:10px;
  padding:13px 16px;border:1px solid rgba(47,255,168,.45);border-radius:8px;
  background:rgba(47,255,168,.07);color:var(--green);
  font:700 10px var(--mono);letter-spacing:.16em;transition:.2s;
  position:relative;overflow:hidden;
}
.btn-save:before{
  content:"";position:absolute;inset:0;
  background:linear-gradient(90deg,transparent,rgba(47,255,168,.15),transparent);
  transform:translateX(-100%);transition:transform .5s;
}
.btn-save:hover:before{transform:translateX(100%)}
.btn-save:hover{background:rgba(47,255,168,.14);transform:translateY(-1px);box-shadow:0 0 24px rgba(47,255,168,.15)}
.btn-save:active{transform:translateY(0)}
.btn-save:disabled{opacity:.5;cursor:not-allowed;transform:none}
.btn-save:disabled:before{display:none}

/* ================= SIDE CARDS ================= */
.side-card{padding:18px}
.side-title{
  margin-bottom:14px;color:#a9c4d8;font:11px var(--mono);letter-spacing:.18em;
  font-weight:700;display:flex;align-items:center;gap:8px;
}
.side-title:before{content:"◆";color:var(--cyan);font-size:8px}
.telemetry-row{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:11px 0;border-top:1px solid rgba(120,180,220,.07);
  color:var(--text-dim);font-size:11px;font-weight:500;
}
.telemetry-row:first-of-type{border-top:none;padding-top:0}
.telemetry-row:last-child{padding-bottom:0}
.telemetry-row strong{color:#c8daea;font:10px var(--mono);font-weight:600;letter-spacing:.08em}
.telemetry-row .ready{color:var(--green);text-shadow:0 0 8px rgba(47,255,168,.4)}
.telemetry-row .locked{color:var(--amber);text-shadow:0 0 8px rgba(255,190,61,.35)}
.telemetry-row .standby{color:var(--blue);text-shadow:0 0 8px rgba(92,157,255,.35)}
.side-copy{color:#6d8aa4;font:10px/1.8 var(--mono);font-weight:400}

/* ================= BOTTOM NAV ================= */
.bottom-nav{
  position:fixed;z-index:50;bottom:0;left:0;right:0;
  display:flex;justify-content:center;gap:6px;
  padding:12px 18px calc(12px + env(safe-area-inset-bottom));
  border-top:1px solid var(--line-mid);
  background:linear-gradient(180deg,rgba(5,10,20,.85),rgba(3,6,12,.95));
  backdrop-filter:blur(20px);
  box-shadow:0 -8px 32px rgba(0,0,0,.5);
}
.nav-item{
  min-width:118px;display:flex;align-items:center;justify-content:center;gap:9px;
  padding:12px 16px;border:1px solid transparent;border-radius:8px;
  color:#6d8aa4;text-decoration:none;font:600 10px var(--mono);
  letter-spacing:.14em;transition:.2s;position:relative;
}
.nav-item:hover{color:var(--text);background:rgba(255,255,255,.03)}
.nav-item.active{
  border-color:rgba(62,232,245,.35);background:rgba(62,232,245,.08);
  color:var(--cyan);box-shadow:0 0 20px rgba(62,232,245,.1);
}
.nav-item.active:before{
  content:"";position:absolute;top:-1px;left:20%;right:20%;height:2px;
  background:linear-gradient(90deg,transparent,var(--cyan),transparent);box-shadow:0 0 12px var(--cyan);
}
svg{display:block;flex:none}

/* ================= RESPONSIVE ================= */
@media(max-width:820px){
  body{padding:14px 14px 100px}
  .topbar{padding:12px 14px;margin-bottom:12px}
  .brand-mark{width:42px;height:42px}
  .brand-name{font-size:13px}
  .brand-sub{font-size:8px}
  .chip{padding:7px 10px;font-size:9px}
  .status-bar{padding:9px 13px;font-size:9px;margin-bottom:14px}
  main{grid-template-columns:1fr;gap:12px}
  .side-stack{grid-template-columns:1fr 1fr;gap:10px}
  .intel-module{padding:20px}
  .info-panel{padding:16px}
}
@media(max-width:520px){
  .top-meta .chip:last-child{display:none}
  .side-stack{grid-template-columns:1fr}
  .device-grid{grid-template-columns:1fr}
  .nav-item{min-width:0;flex:1;padding:10px 6px;font-size:9px;gap:6px}
  .status-bar{flex-direction:column;align-items:flex-start;gap:6px}
  .module-title{font-size:14px}
}
</style>
</head>
<body>

<header class="topbar">
  <div class="brand">
    <div class="brand-mark" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2.8 20 6v5.2c0 5-3.3 8.2-8 10-4.7-1.8-8-5-8-10V6l8-3.2Z"/>
        <path d="m8.5 12 2.2 2.2 4.8-5"/>
        <circle cx="12" cy="11.5" r="6.8" opacity=".25"/>
      </svg>
    </div>
    <div>
      <div class="brand-name">CORE<span> / </span>INTEL</div>
      <div class="brand-sub">INTELLIGENCE &amp; FIELD ANALYSIS DIVISION</div>
    </div>
  </div>
  <div class="top-meta">
    <div class="chip"><span class="dot"></span><span>SECURE INTEL CHANNEL</span></div>
    <div class="chip">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8m0-12.8L5.6 18.4"/></svg>
      <span>NODE 02</span>
    </div>
  </div>
</header>

<div class="shell">
  <div class="status-bar">
    <div class="status-left"><strong>SYSTEM TIME</strong><span id="clock">00:00:00</span></div>
    <div class="status-right" id="auth-status">[ OFFLINE ]</div>
  </div>

  <main>
    <div class="main-stack">
      <section>
        <div class="section-kicker">IDENTITY &amp; DEVICE VERIFICATION <span class="idx">/ 01</span></div>
        <div class="intel-module">
          <div class="module-heading">
            <div>
              <div class="module-title">Identity Verification</div>
              <div class="module-subtitle">AGENT CREDENTIALS &amp; REGISTERED FIELD ASSETS</div>
            </div>
            <div class="module-code">INTEL-01</div>
          </div>

          <label class="field-label" for="vagent-input">vAGENT IDENTIFIER</label>
          <input type="text" id="vagent-input" class="input-field" placeholder="ENTER vAGENT#" autocomplete="off" disabled>
          <div id="scan-status">WAITING FOR DASHBOARD UPLINK...</div>
          <div id="device-list" class="device-grid"></div>
        </div>
      </section>

      <section>
        <div class="section-kicker">AUTHORIZED FINANCIAL ACTION <span class="idx">/ 02</span></div>
        <div class="intel-module" id="expense-module" style="opacity:0.1;pointer-events:none;transition:0.5s;">
          <div class="module-heading">
            <div>
              <div class="module-title">Expense Injection</div>
              <div class="module-subtitle">CONTROLLED EXPENSE SUBMISSION INTERFACE</div>
            </div>
            <div class="module-code">FIN-02</div>
          </div>
          <label class="field-label" for="expense-input">EXPENSE AMOUNT</label>
          <input type="number" id="expense-input" class="input-field" placeholder="0.00" inputmode="decimal">
          <button id="submit-btn" class="btn-save" type="button">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 3v12m-5-5 5 5 5-5"/><path d="M5 17v4h14v-4"/>
            </svg>
            <span>EXECUTE OVERRIDE</span>
          </button>
        </div>
      </section>
    </div>

    <aside class="side-stack">
      <section class="side-card">
        <div class="side-title">INTELLIGENCE SYSTEM STATUS</div>
        <div class="telemetry-row"><span>Agent uplink</span><strong class="ready">MONITORED</strong></div>
        <div class="telemetry-row"><span>Identity scan</span><strong class="standby" id="scan-telemetry">STANDBY</strong></div>
        <div class="telemetry-row"><span>Device registry</span><strong class="ready">READY</strong></div>
        <div class="telemetry-row"><span>Expense module</span><strong class="locked" id="expense-telemetry">LOCKED</strong></div>
      </section>

      <section class="side-card">
        <div class="side-title">OPERATIONAL SECURITY</div>
        <div class="side-copy">
          Identity verification is required before protected financial actions become available. Confirm the active agent profile and assigned device details before proceeding.
        </div>
      </section>
    </aside>
  </main>
</div>

<nav class="bottom-nav">
  <a href="dashboard.html" class="nav-item">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/></svg>
    DASHBOARD
  </a>
  <a href="#" class="nav-item active">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5M10.8 7.5v3.8l2.5 1.5"/></svg>
    INTEL
  </a>
  <a href="profile.html" class="nav-item">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>
    PROFILE
  </a>
</nav>

<!-- ===================== FIREBASE IMPORTMAP ===================== -->
<script type="importmap">
{
  "imports": {
    "firebase/app": "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js",
    "firebase/firestore": "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"
  }
}
</script>

<!-- ===================== SESSION GUARD ===================== -->
<script>
  (function() {
    const agent = localStorage.getItem('cia_agent');
    const verified = localStorage.getItem('agent_verified');
    if (!agent || !verified) {
      window.location.replace('index.html');
    }
  })();
</script>

<!-- ===================== INLINE CLOCK ===================== -->
<script>
  setInterval(() => {
    const el = document.getElementById('clock');
    if (el) el.textContent = new Date().toLocaleTimeString('en-GB');
  }, 1000);
</script>

<!-- ===================== MAIN APP (MODULE) ===================== -->
<script type="module">
import { initializeApp } from "firebase/app";
import {
  getFirestore, collection, query, where, getDocs, doc,
  addDoc, serverTimestamp, runTransaction
} from "firebase/firestore";

/* ---------- FIREBASE ---------- */
const firebaseConfig = {
  apiKey: "AIzaSyD7SFXKTIx3ocIBD9B5JfWiI_sJmZPpbAI",
  authDomain: "my-admin-portal-12691.firebaseapp.com",
  projectId: "my-admin-portal-12691",
  storageBucket: "my-admin-portal-12691.firebasestorage.app",
  messagingSenderId: "317015091563",
  appId: "1:317015091563:web:baab5171d8e0a58acd442e"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* ---------- DOM ---------- */
const vAgentInput   = document.getElementById('vagent-input');
const scanStatus    = document.getElementById('scan-status');
const deviceList    = document.getElementById('device-list');
const authStatus    = document.getElementById('auth-status');
const expenseModule = document.getElementById('expense-module');
const submitBtn     = document.getElementById('submit-btn');
const expenseInput  = document.getElementById('expense-input');
const scanTelemetry    = document.getElementById('scan-telemetry');
const expenseTelemetry = document.getElementById('expense-telemetry');

/* ---------- STATE ---------- */
let selectedMissionDocId = null;   // Firestore DOC ID (d.id) — the safe write target
let selectedMissionField = null;   // missionID field — for display only
let reqSeq = 0;                    // stale-response guard

const currentAgent = localStorage.getItem("cia_agent") || "";
const COLOR = {
  cyan:'#3ee8f5', green:'#2fffa8', amber:'#ffbe3d', red:'#ff3d5e',
  blue:'#5c9dff', muted:'#5a7a94'
};

/* ---------- HELPERS ---------- */
const escapeHTML = (s) => String(s).replace(/[&<>"']/g, c => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[c]));

function setStatus(text, color) {
  scanStatus.innerHTML = '';
  const line = document.createElement('div');
  line.className = 'status-line';
  line.style.color = color;
  line.style.borderColor = color + '55';
  line.style.background = color + '11';

  const dot = document.createElement('span');
  dot.className = 'status-dot';
  dot.style.background = color;
  dot.style.boxShadow = `0 0 8px ${color}`;
  line.appendChild(dot);

  const span = document.createElement('span');
  span.textContent = text;
  line.appendChild(span);

  scanStatus.appendChild(line);
}

function setTelemetry(el, text, cls) {
  if (!el) return;
  el.textContent = text;
  el.className = cls;
}

async function addLog(msg, color) {
  try {
    await addDoc(collection(db, "terminal_logs"), {
      agent: currentAgent,
      message: msg,
      color: color,
      timestamp: serverTimestamp()
    });
  } catch (e) { console.error("Log error:", e); }
}

/* ---------- SESSION ---------- */
function establishSession() {
  if (currentAgent) {
    authStatus.textContent = `AGENT: ${currentAgent}`;
    authStatus.style.color = COLOR.green;
    vAgentInput.disabled = false;
    setStatus("INPUT TARGET vAGENT# FOR VERIFICATION", COLOR.muted);
  } else {
    authStatus.innerHTML = `<span style="color:${COLOR.red}">[ UNAUTHORIZED ]</span>`;
    setStatus("ACCESS DENIED: REDIRECTING TO DASHBOARD...", COLOR.red);
    setTimeout(() => location.href = "dashboard.html", 3000);
  }
}

/* ---------- UI RESET ---------- */
function resetUI() {
  deviceList.innerHTML = "";
  expenseModule.style.opacity = "0.1";
  expenseModule.style.pointerEvents = "none";
  expenseModule.classList.remove('unlocked');
  submitBtn.classList.remove('ready');
  selectedMissionDocId = null;
  selectedMissionField = null;
  expenseInput.value = "";
  setTelemetry(scanTelemetry, 'STANDBY', 'standby');
  setTelemetry(expenseTelemetry, 'LOCKED', 'locked');
}

/* ---------- INPUT HANDLER ---------- */
let typingTimer;
vAgentInput.addEventListener('input', () => {
  clearTimeout(typingTimer);
  const vInput = vAgentInput.value.trim();
  resetUI();

  if (vInput.length > 0 && currentAgent) {
    setStatus(`[VERIFYING IDENTITY] ${vInput}...`, COLOR.cyan);
    typingTimer = setTimeout(() => performHierarchySearch(vInput), 800);
  } else {
    setStatus("INPUT TARGET vAGENT# FOR VERIFICATION", COLOR.muted);
  }
});

/* ---------- HIERARCHY SEARCH ---------- */
async function performHierarchySearch(vInput) {
  const mySeq = ++reqSeq;
  try {
    const qMatch = query(
      collection(db, "mission_orders"),
      where("vAgentID", "==", vInput),
      where("agent", "==", currentAgent)
    );
    const snapMatch = await getDocs(qMatch);
    if (mySeq !== reqSeq) return;

    if (snapMatch.empty) {
      const qGlobal = query(collection(db, "mission_orders"), where("vAgentID", "==", vInput));
      const snapGlobal = await getDocs(qGlobal);
      if (mySeq !== reqSeq) return;

      if (!snapGlobal.empty) {
        setStatus(`[ACCESS DENIED] UNAUTHORIZED TARGET DETECTED`, COLOR.red);
        addLog(`SECURITY ALERT: ${currentAgent} ACCESSED FOREIGN TARGET ${vInput}`, COLOR.red);
      } else {
        setStatus(`[ERROR] vAGENT# ${vInput} NOT FOUND`, COLOR.amber);
      }
      return;
    }

    setStatus(`[IDENTITY MATCH] RETRIEVING WEAPON SYSTEM...`, COLOR.green);

    snapMatch.forEach(d => {
      const data = d.data();
      const docId = d.id;
      const btn = document.createElement('button');
      btn.className = "dev-btn";
      btn.type = "button";

      const line1 = document.createElement('span');
      line1.style.display = 'block';
      line1.style.fontSize = '9px';
      line1.style.color = COLOR.cyan;
      line1.textContent = `AUTHORIZED SYSTEM: ${data.weaponSystem || 'UNKNOWN'}`;

      const line2 = document.createElement('span');
      line2.style.display = 'block';
      line2.style.fontWeight = '700';
      line2.style.marginTop = '6px';
      line2.textContent = `> ${data.weaponSystem || 'UNKNOWN'}`;

      const line3 = document.createElement('span');
      line3.style.display = 'block';
      line3.style.fontSize = '10px';
      line3.style.color = '#5c7882';
      line3.style.marginTop = '6px';
      line3.textContent = `MISSION_REF: #${data.missionID || docId}`;

      btn.appendChild(line1);
      btn.appendChild(line2);
      btn.appendChild(line3);

      btn.addEventListener('click', () => {
        document.querySelectorAll('.dev-btn').forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
        selectedMissionDocId = docId;
        selectedMissionField = data.missionID || docId;
        expenseModule.style.opacity = "1";
        expenseModule.style.pointerEvents = "auto";
        expenseModule.classList.add('unlocked');
        submitBtn.classList.add('ready');
        setTelemetry(scanTelemetry, 'VERIFIED', 'ready');
        setTelemetry(expenseTelemetry, 'UNLOCKED', 'ready');
        setStatus(`[TARGET LOCKED] MISSION #${data.missionID || docId}`, COLOR.cyan);
        expenseInput.focus();
      });

      deviceList.appendChild(btn);
    });

    setTelemetry(scanTelemetry, 'VERIFIED', 'ready');
  } catch (e) {
    if (mySeq !== reqSeq) return;
    setStatus(`[FAILURE] SYSTEM_ACCESS_TIMED_OUT`, COLOR.red);
    console.error(e);
  }
}

/* ---------- EXECUTE OVERRIDE (transaction-safe) ---------- */
submitBtn.addEventListener('click', async () => {
  const amount = parseFloat(expenseInput.value);
  if (!selectedMissionDocId || isNaN(amount) || amount <= 0) {
    setStatus("CRITICAL ERROR: DATA MISMATCH OR INVALID AMOUNT", COLOR.red);
    expenseInput.focus();
    return;
  }

  const origHTML = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>INJECTING…</span>';

  try {
    await runTransaction(db, async (tx) => {
      const ref = doc(db, "mission_orders", selectedMissionDocId);
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new Error("MISSION DOC NOT FOUND");
      if (snap.data().agent !== currentAgent) throw new Error("AUTHORIZATION REVOKED");

      const existing = Array.isArray(snap.data().expensesBreakdown) ? snap.data().expensesBreakdown : [];
      const newEntry = {
        amount: amount,
        timestamp: new Date().toISOString(),
        injectedBy: currentAgent
      };

      tx.update(ref, {
        expensesBreakdown: [...existing, newEntry],
        totalExpenses: (snap.data().totalExpenses || 0) + amount
      });
    });

    await addLog(`OVERRIDE: ₱${amount.toFixed(2)} INJECTED TO #${selectedMissionField}`, COLOR.amber);
    setStatus(`[OVERRIDE COMPLETE] ₱${amount.toFixed(2)} INJECTED`, COLOR.green);
    setTelemetry(expenseTelemetry, 'COMPLETE', 'ready');

    setTimeout(() => location.reload(), 900);
  } catch (e) {
    console.error(e);
    setStatus(`CRITICAL ERROR: ${e.message}`, COLOR.red);
    submitBtn.innerHTML = origHTML;
    submitBtn.disabled = false;
  }
});

/* ---------- BOOT ---------- */
establishSession();
</script>

</body>
</html>
