// js/jsintel.js - CORE INTEL (upgraded)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore, collection, query, where, getDocs, doc,
  addDoc, serverTimestamp, runTransaction, increment
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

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

// Optional telemetry rows (present in upgraded intel.html)
const scanTelemetry    = document.getElementById('scan-telemetry');
const expenseTelemetry = document.getElementById('expense-telemetry');

let selectedMissionDocId = null;   // Firestore DOC ID (not the missionID field)
let selectedMissionField = null;   // missionID field (for logs)
let reqSeq = 0;                    // stale-response guard
const currentAgent = localStorage.getItem("cia_agent") || "AGENT_LZ";

/* ---------- CSS-var-safe colors ---------- */
const COLOR = {
  cyan:  '#3ee8f5',
  green: '#2fffa8',
  amber: '#ffbe3d',
  red:   '#ff3d5e',
  blue:  '#5c9dff',
  muted: '#5a7a94'
};

/* ---------- ESCAPE ---------- */
const escapeHTML = (s) => String(s).replace(/[&<>"']/g, c => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[c]));

/* ---------- STATUS PILL ---------- */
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

/* ---------- TELEMETRY ---------- */
function setTelemetry(el, text, cls) {
  if (!el) return;
  el.textContent = text;
  el.className = cls; // 'ready' | 'standby' | 'locked'
}

/* ---------- LOG ---------- */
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
  if (currentAgent && currentAgent !== "AGENT_LZ") {
    authStatus.innerText = `AGENT: ${currentAgent}`;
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
    // Step 1: scoped to current agent
    const qMatch = query(
      collection(db, "mission_orders"),
      where("vAgentID", "==", vInput),
      where("agent", "==", currentAgent)
    );
    const snapMatch = await getDocs(qMatch);
    if (mySeq !== reqSeq) return; // stale

    if (snapMatch.empty) {
      // Step 2: global check → access denied log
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
      const docId = d.id; // ⚠️ actual Firestore doc ID
      const btn = document.createElement('button');
      btn.className = "dev-btn";
      btn.type = "button";

      // XSS-safe render (no innerHTML with data)
      const line1 = document.createElement('span');
      line1.style.fontSize = '9px';
      line1.style.color = COLOR.cyan;
      line1.textContent = `AUTHORIZED SYSTEM: ${data.weaponSystem || 'UNKNOWN'}`;

      const line2 = document.createElement('span');
      line2.style.fontWeight = '700';
      line2.textContent = `> ${data.weaponSystem || 'UNKNOWN'}`;

      const line3 = document.createElement('span');
      line3.style.fontSize = '10px';
      line3.style.color = '#5c7882';
      line3.style.alignSelf = 'flex-end';
      line3.textContent = `MISSION_REF: #${data.missionID || docId}`;

      btn.appendChild(line1);
      btn.appendChild(line2);
      btn.appendChild(line3);

      btn.onclick = () => {
        document.querySelectorAll('.dev-btn').forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
        selectedMissionDocId = docId;                 // ✅ use doc.id
        selectedMissionField = data.missionID || docId;
        expenseModule.style.opacity = "1";
        expenseModule.style.pointerEvents = "auto";
        expenseModule.classList.add('unlocked');
        submitBtn.classList.add('ready');
        setTelemetry(scanTelemetry, 'VERIFIED', 'ready');
        setTelemetry(expenseTelemetry, 'UNLOCKED', 'ready');
        setStatus(`[TARGET LOCKED] MISSION #${data.missionID || docId}`, COLOR.cyan);
        expenseInput.focus();
      };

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
submitBtn.onclick = async () => {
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

      const existing = snap.data().expensesBreakdown || [];
      const newEntry = {
        amount: amount,
        timestamp: new Date().toISOString(),
        injectedBy: currentAgent
      };

      // arrayUnion equivalent inside a transaction
      tx.update(ref, {
        expensesBreakdown: [...existing, newEntry],
        totalExpenses: (snap.data().totalExpenses || 0) + amount
      });
    });

    await addLog(`OVERRIDE: ₱${amount.toFixed(2)} INJECTED TO #${selectedMissionField}`, COLOR.amber);
    setStatus(`[OVERRIDE COMPLETE] ₱${amount.toFixed(2)} INJECTED`, COLOR.green);

    setTimeout(() => location.reload(), 900);
  } catch (e) {
    console.error(e);
    setStatus(`CRITICAL ERROR: ${e.message}`, COLOR.red);
    submitBtn.innerHTML = origHTML;
    submitBtn.disabled = false;
  }
};

/* ---------- BOOT ---------- */
establishSession();
