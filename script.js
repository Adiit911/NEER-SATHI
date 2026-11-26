// Neer Sathi: beginner-friendly JavaScript for the frontend prototype.
// Browser localStorage stores demo data on this device and browser only.

// ---- Styles (injected here so the project uses only HTML and JavaScript) ----
const APP_CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{--navy:#102a43;--blue:#1479b8;--blue2:#0e639b;--cyan:#dff4fb;--ink:#172b3a;--muted:#667987;--line:#e2eaf0;--bg:#f7fafc;--white:#fff;--green:#16845b;--shadow:0 14px 38px rgba(17,52,76,.08)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--white);color:var(--ink);font-family:'DM Sans',Arial,sans-serif;line-height:1.6}a{color:inherit;text-decoration:none}button,input,select,textarea{font:inherit}button{cursor:pointer}
.site-header{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.95);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.nav-inner{max-width:1160px;margin:auto;padding:13px 24px;display:flex;align-items:center;gap:30px}
.brand{display:flex;align-items:center;gap:9px;font:800 22px Manrope,sans-serif;color:var(--navy);letter-spacing:-.8px}
.brand-mark{display:grid;place-items:center;width:35px;height:35px;border-radius:11px;background:#e2f5fc;font-size:20px;overflow:hidden}
/* Header water droplet specific styles */
.header-droplet-svg{width:22px;height:28px;display:block;transition:transform 0.15s ease}
.header-droplet-fill{transition:y 0.45s cubic-bezier(.34,1.2,.64,1)}
.confetti-burst{animation:burst .5s ease-out}
@keyframes burst{0%{transform:scale(1)}50%{transform:scale(1.3)}100%{transform:scale(1)}}

.nav-links{display:flex;align-items:center;gap:25px;margin-left:auto}.nav-links a{font-size:14px;color:#5e7180;font-weight:600}.nav-links a:hover,.nav-links a.active{color:var(--blue)}.nav-actions{margin-left:4px}.cart-link{font-size:13px;font-weight:700;background:#eff8fc;padding:10px 13px;border-radius:10px;white-space:nowrap}.cart-count{display:inline-grid;place-items:center;background:var(--blue);color:#fff;width:21px;height:21px;border-radius:50%;font-size:11px;margin-left:4px}.menu-toggle{display:none;background:none;border:0;font-size:23px;color:var(--navy)}
.hero{max-width:1160px;margin:0 auto;padding:76px 24px 80px;display:grid;grid-template-columns:1.08fr .92fr;align-items:center;gap:45px;min-height:520px}.eyebrow{font-size:11px;letter-spacing:2px;color:var(--blue);font-weight:800}.hero h1,.page-intro h1{font:800 clamp(38px,5vw,59px)/1.12 Manrope,sans-serif;letter-spacing:-2.4px;color:var(--navy);margin:15px 0 18px}.hero h1 span{color:var(--blue)}.hero-content>p{font-size:16px;color:var(--muted);max-width:560px;line-height:1.8}.hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin:27px 0}.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;border:0;border-radius:10px;padding:12px 18px;font-weight:700;font-size:14px;transition:.2s}.btn:hover{transform:translateY(-1px)}.btn-primary{background:var(--blue);color:white;box-shadow:0 7px 16px #1479b82b}.btn-primary:hover{background:var(--blue2)}.btn-outline{border:1px solid #cbd9e2;color:var(--navy);background:white}.btn-light{background:#eef6fa;color:var(--navy)}.btn-white{background:white;color:var(--blue)}.btn-small{padding:7px 10px;font-size:12px}.hero-trust{display:flex;gap:18px;flex-wrap:wrap;color:#58717f;font-size:12px;font-weight:600}.hero-visual{height:350px;position:relative;display:grid;place-items:center;background:linear-gradient(140deg,#e8f8fc,#d8eff8);border-radius:36px;overflow:hidden}.hero-circle{position:absolute;border:1px solid #b9e2f0;border-radius:50%}.circle-one{width:330px;height:330px}.circle-two{width:250px;height:250px}.water-card{position:relative;width:210px;height:235px;border-radius:32px 32px 42px 42px;background:linear-gradient(155deg,#fff,#c7eaf6);box-shadow:0 25px 40px #246b8b28;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;border:7px solid #f8fdff}.water-drop{font-size:67px;filter:drop-shadow(0 7px 6px #1977a333)}.water-card-title{font:800 26px Manrope;color:var(--navy);letter-spacing:-1px}.water-card-sub{font-size:9px;letter-spacing:2px;color:var(--blue);font-weight:800}.water-wave{position:absolute;bottom:-25px;left:-10%;width:120%;height:65px;background:#6bc5e5;border-radius:50% 50% 0 0;opacity:.65}.floating-note{position:absolute;bottom:37px;right:18px;background:white;border-radius:13px;padding:12px 16px;box-shadow:var(--shadow);display:flex;align-items:center;gap:10px}.floating-note>span{font-size:25px}.floating-note b,.floating-note small{display:block}.floating-note b{font-size:12px}.floating-note small{font-size:10px;color:var(--muted)}
.section{max-width:1160px;margin:auto;padding:58px 24px}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:25px}.section-heading h2,.cta-section h2{font:800 clamp(25px,3vw,34px)/1.2 Manrope,sans-serif;letter-spacing:-1px;color:var(--navy);margin:8px 0}.section-heading p{color:var(--muted);margin:5px 0}.text-link{font-size:13px;color:var(--blue);font-weight:700;white-space:nowrap}.product-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:19px}.product-card{border:1px solid var(--line);border-radius:17px;padding:19px;background:white;transition:.2s}.product-card:hover{transform:translateY(-4px);box-shadow:var(--shadow)}.product-visual{height:145px;background:linear-gradient(135deg,#e8f7fb,#f5fbfd);border-radius:12px;display:grid;place-items:center;margin-bottom:16px}.truck-emoji{font-size:68px;filter:drop-shadow(0 8px 5px #173c4a20)}.product-card h3{font:700 17px Manrope;color:var(--navy);margin:0 0 4px}.muted{color:var(--muted);font-size:13px}.product-meta{display:flex;justify-content:space-between;align-items:center;margin:17px 0}.price{font:800 23px Manrope;color:var(--navy)}.price small{font:500 11px 'DM Sans';color:var(--muted)}.product-card .btn{width:100%}.how-section{padding-top:35px;padding-bottom:75px}.steps-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.step-card{position:relative;border:1px solid var(--line);border-radius:16px;padding:23px}.step-number{font:800 12px Manrope;color:#8ebfd5;letter-spacing:1px}.step-icon{font-size:28px;margin:13px 0 5px}.step-card h3{font:700 17px Manrope;color:var(--navy);margin:4px 0}.step-card p{font-size:13px;color:var(--muted);margin:5px 0}.cta-section{max-width:1112px;margin:15px auto 45px;padding:34px 38px;background:linear-gradient(110deg,#126fa9,#0c527f);border-radius:20px;color:white;display:flex;align-items:center;justify-content:space-between;gap:20px}.cta-section .eyebrow{color:#aee7fb}.cta-section h2{color:white;max-width:600px}.cta-section p{color:#d7edf7;margin:4px 0 0}.prototype-note{text-align:center;font-size:11px;color:#81919b;padding:0 20px 22px}
.page-wrap{max-width:1120px;margin:auto;padding:44px 24px 75px;min-height:65vh}.page-intro{margin-bottom:28px}.page-intro h1{font-size:43px;margin:9px 0}.page-intro p{color:var(--muted);margin:0}.page-intro.compact{margin-bottom:25px}.page-intro.compact h1{font-size:37px}.toolbar{display:flex;justify-content:space-between;align-items:center;margin:22px 0}.search-box{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:10px;padding:0 13px;width:min(380px,100%);color:#81919b}.search-box input{border:0;outline:0;padding:12px 0;width:100%}
.panel{background:white;border:1px solid var(--line);border-radius:16px;padding:22px;box-shadow:0 5px 20px #16394c08}.cart-layout,.checkout-layout{display:grid;grid-template-columns:1.5fr .8fr;gap:20px;align-items:start}.cart-item{display:grid;grid-template-columns:65px 1fr auto;gap:15px;padding:17px 0;border-bottom:1px solid var(--line)}.cart-item:first-child{padding-top:0}.cart-item:last-child{border:0;padding-bottom:0}.mini-visual{width:62px;height:62px;border-radius:12px;background:#eaf7fb;display:grid;place-items:center;font-size:28px}.cart-item h3{margin:0;color:var(--navy);font:700 15px Manrope}.qty-control{display:flex;align-items:center;gap:12px;margin:9px 0 4px}.qty-control button{border:1px solid var(--line);background:#f6fafc;width:26px;height:26px;border-radius:7px}.remove-btn{border:0;background:none;color:#c24e4e;font-size:11px;padding:0}.summary-panel h2,.panel h2{font:800 19px Manrope;color:var(--navy);margin:0 0 13px}.summary-line{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line);font-size:13px}.summary-total{border:0;margin-top:5px;align-items:center}.summary-total strong{font:800 24px Manrope;color:var(--navy)}.summary-panel .btn{width:100%;margin-top:10px}.small-note{font-size:11px;color:#81919b;line-height:1.6}.empty-state{text-align:center;padding:55px 20px;border:1px dashed #cbdce5;border-radius:16px;background:#fbfdfe}.empty-state h2{font:800 22px Manrope;color:var(--navy);margin:8px}.empty-state p{color:var(--muted);font-size:13px}.empty-icon{font-size:45px}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px;margin:17px 0}.form-grid label,.admin-form label,.login-panel label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:700;color:#405565}.form-grid input,.form-grid select,.form-grid textarea,.admin-form input,.login-panel input,.search-input,.track-row input{width:100%;padding:11px 12px;border:1px solid #dce6ec;border-radius:9px;outline:0;background:white;color:var(--ink);font-size:13px}.form-grid input:focus,.form-grid select:focus,.form-grid textarea:focus,.admin-form input:focus,.track-row input:focus{border-color:#63acd0;box-shadow:0 0 0 3px #dff3fa}.form-grid .full{grid-column:1/-1}.form-grid textarea{resize:vertical}.checkout-layout .panel>.btn{width:100%}.delivery-choice{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0}.delivery-option{border:1px solid var(--line);border-radius:11px;padding:13px;cursor:pointer;display:block}.delivery-option:has(input:checked){border-color:var(--blue);background:#f0f9fd;box-shadow:0 0 0 2px #d8f0fa}.delivery-option input{accent-color:var(--blue)}.delivery-option b,.delivery-option span{display:block}.delivery-option b{font-size:13px;color:var(--navy)}.delivery-option span{font-size:11px;color:var(--muted)}.delivery-option strong{display:block;color:var(--blue);font-size:13px;margin-top:6px}.delivery-summary{background:#f3f9fc;border-radius:10px;padding:12px;margin:10px 0;font-size:13px}.success-box{text-align:center;padding:45px 20px;border:1px solid #cde9dd;background:#f5fcf8;border-radius:17px}.success-box h2{color:#176d4e}.success-box p{color:#4c665b;font-size:13px}.success-box .btn{margin-top:12px}
.track-search{max-width:760px;margin-bottom:22px}.track-search label{font-size:12px;font-weight:700;display:block;margin-bottom:8px}.track-row{display:flex;gap:10px}.track-row input{flex:1}.order-card{border:1px solid var(--line);border-radius:15px;padding:19px;margin:14px 0}.order-top{display:flex;justify-content:space-between;align-items:center;gap:15px;padding-bottom:13px;border-bottom:1px solid var(--line)}.order-id{font:800 14px Manrope;color:var(--navy)}.status{display:inline-block;border-radius:30px;padding:5px 10px;font-size:10px;font-weight:800;background:#fff4dd;color:#956100}.status.confirmed,.status.scheduled{background:#e8f3ff;color:#2165a2}.status.out-for-delivery{background:#e9f7fb;color:#08718b}.status.delivered{background:#e8f7ef;color:#16734d}.status.cancelled{background:#fceeee;color:#a33c3c}.order-details{display:grid;grid-template-columns:1.2fr 1fr auto;gap:15px;padding:15px 0;font-size:12px;color:#526775}.order-actions{display:flex;gap:8px}
.login-panel{max-width:420px;display:grid;gap:10px}.login-panel small{color:var(--muted);font-size:11px}.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:13px;margin:20px 0}.stat-card{border:1px solid var(--line);border-radius:13px;padding:16px;background:white}.stat-card span{display:block;color:var(--muted);font-size:11px}.stat-card strong{display:block;font:800 25px Manrope;color:var(--navy);margin-top:6px}.tabs{display:flex;gap:8px;margin:20px 0}.tab-button{border:1px solid var(--line);background:white;color:#617482;padding:9px 14px;border-radius:9px;font-size:12px;font-weight:700}.tab-button.active{background:#eaf6fb;border-color:#b9deed;color:var(--blue)}.admin-panel{margin-bottom:20px}.panel-heading{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-bottom:15px}.panel-heading h2{margin:0}.panel-heading p{margin:3px 0}.search-input{max-width:230px}.table-wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:760px;text-align:left}th,td{padding:12px 10px;border-bottom:1px solid var(--line);font-size:11px;vertical-align:middle}th{color:#657986;background:#f7fafc;font-weight:800}td select{padding:7px;border:1px solid var(--line);border-radius:7px;font-size:11px}.admin-form{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-items:end;margin:18px 0}.admin-form .btn{min-height:40px}.admin-list{margin-top:15px}.admin-list-row{display:flex;justify-content:space-between;align-items:center;gap:15px;padding:13px 0;border-top:1px solid var(--line)}.admin-list-row strong,.admin-list-row small{display:block}.admin-list-row small{color:var(--muted)}.row-actions{display:flex;gap:6px}
.site-footer{background:#102b41;color:#d5e5ed;padding:28px 24px}.footer-inner{max-width:1120px;margin:auto;display:flex;justify-content:space-between;gap:25px;align-items:center}.site-footer .brand{color:white}.site-footer p{font-size:11px;color:#a9c0ce;margin:6px 0}.footer-admin{display:inline-block;margin-top:8px;padding:7px 14px;border:1px solid #3a5a73;border-radius:8px;font-size:12px;font-weight:700;color:#d5e5ed;transition:.2s}.footer-admin:hover{background:var(--blue);border-color:var(--blue);color:white}.toast{position:fixed;z-index:50;right:22px;bottom:22px;background:#102b41;color:white;padding:12px 18px;border-radius:10px;box-shadow:var(--shadow);font-size:13px;max-width:calc(100% - 44px)}
@media(max-width:800px){.nav-inner{gap:12px}.menu-toggle{display:block;margin-left:auto}.nav-links{display:none;position:absolute;top:62px;left:0;right:0;background:white;border-bottom:1px solid var(--line);padding:18px 24px;flex-direction:column;align-items:flex-start;gap:16px}.nav-links.open{display:flex}.nav-actions{margin-left:0}.hero{grid-template-columns:1fr;padding-top:48px;gap:25px}.hero-visual{height:300px}.product-grid{grid-template-columns:repeat(2,1fr)}.cart-layout,.checkout-layout{grid-template-columns:1fr}.stats-grid{grid-template-columns:repeat(2,1fr)}.admin-form{grid-template-columns:repeat(2,1fr)}.cta-section{margin-left:20px;margin-right:20px}}
@media(max-width:560px){.nav-inner{padding:11px 15px}.brand{font-size:19px}.cart-text{display:none}.cart-link{padding:9px}.cart-count{font-size:11px}.hero{padding:40px 19px 55px}.hero h1{font-size:39px;letter-spacing:-1.8px}.hero-visual{height:260px}.section{padding:42px 19px}.section-heading{align-items:flex-start;flex-direction:column}.product-grid,.steps-grid{grid-template-columns:1fr}.product-visual{height:125px}.cta-section{margin:5px 15px 30px;padding:25px;align-items:flex-start;flex-direction:column}.page-wrap{padding:33px 17px 55px}.page-intro h1{font-size:34px}.form-grid{grid-template-columns:1fr}.form-grid .full{grid-column:auto}.delivery-choice{grid-template-columns:1fr}.track-row{flex-direction:column}.order-details{grid-template-columns:1fr}.order-top{align-items:flex-start;flex-direction:column}.stats-grid{gap:8px}.stat-card{padding:12px}.stat-card strong{font-size:21px}.admin-form{grid-template-columns:1fr}.panel{padding:17px}.footer-inner{align-items:flex-start;flex-direction:column}}

[hidden]{display:none!important}
.dash-top{display:flex;justify-content:flex-end;margin-top:-6px}
.modal-backdrop{position:fixed;inset:0;z-index:60;background:rgba(16,42,67,.55);display:grid;place-items:center;padding:20px}
.modal{background:white;border-radius:16px;padding:24px;width:min(460px,100%);max-height:90vh;overflow:auto;box-shadow:var(--shadow)}
.modal h2{font:800 20px Manrope;color:var(--navy);margin:0 0 12px}
.modal .btn{width:100%;margin-top:14px}
.modal .summary-line b{text-align:right}
.product-visual{place-items:end center;padding-bottom:12px;overflow:hidden}
.tank-icon{display:block;height:auto;max-width:100%;filter:drop-shadow(0 6px 4px #173c4a22)}
.cart-item{grid-template-columns:92px 1fr auto}.mini-visual{width:88px;place-items:center;padding:0 3px;overflow:hidden}
.btn:disabled,.btn[disabled]{opacity:.55;cursor:not-allowed;transform:none}
`;
(function injectStyles() {
  const style = document.createElement("style");
  style.textContent = APP_CSS;
  document.head.appendChild(style);
})();

const KEYS = {
  tankers: "neerSathiTankers",
  cart: "neerSathiCart",
  bookings: "neerSathiBookings",
  admin: "neerSathiAdminLoggedIn",
  seeded: "neerSathiDemoSeeded"
};

const DEFAULT_TANKERS = [
  { id: "t2000", name: "2,000 Litre Water Tanker", capacity: 2000, price: 1200, stock: 5 },
  { id: "t3000", name: "3,000 Litre Water Tanker", capacity: 3000, price: 1800, stock: 5 },
  { id: "t5000", name: "5,000 Litre Water Tanker", capacity: 5000, price: 2800, stock: 4 },
  { id: "t10000", name: "10,000 Litre Water Tanker", capacity: 10000, price: 5000, stock: 3 }
];

const DELIVERY_OPTIONS = {
  normal: { label: "Normal Delivery", fee: 0, description: "Standard requested schedule" },
  fast: { label: "Fast Delivery", fee: 100, description: "Priority handling" },
  emergency: { label: "Emergency Delivery", fee: 500, description: "Urgent priority handling" }
};

function tankIcon(capacity, maxWidth = 230) {
  const cap = Number(capacity) || 0;
  const s = Math.min(1, Math.max(0.45, Math.sqrt(cap / 10000)));
  const g = (s - 0.45) / 0.55;

  const tankLen = Math.round(70 + 90 * g);
  const tankDia = Math.round(26 + 12 * g);
  const r = +(8 + 2 * g).toFixed(1);
  const cabW = 34, cabH = Math.round(30 + 5 * g);
  const rearAxles = cap < 4000 ? 1 : cap < 8000 ? 2 : 3;

  const x0 = 4, groundY = 66, cy = groundY - r;
  const railTop = cy - 4;
  const tankX = x0 + 2, tankEnd = tankX + tankLen;
  const tankY = railTop - tankDia;
  const cabX = tankEnd + 3, cabBottom = cy - 1, cabTop = cabBottom - cabH;
  const W = tankEnd + 3 + cabW + 4, H = 70;
  const px = maxWidth / 207;
  const label = cap.toLocaleString("en-IN") + " litre water tanker";

  const wheel = x => `<circle cx="${x}" cy="${cy}" r="${r}" fill="#1f2d36"/><circle cx="${x}" cy="${cy}" r="${(r * 0.45).toFixed(1)}" fill="#cfd8dc"/><circle cx="${x}" cy="${cy}" r="${(r * 0.15).toFixed(1)}" fill="#5b6b75"/>`;
  let wheels = wheel(cabX + 22);
  for (let i = 0; i < rearAxles; i++) wheels += wheel(x0 + 14 + i * (2 * r + 3));

  const cx = tankX + tankLen / 2;
  const dropY = tankY + tankDia / 2;
  const dropS = tankDia / 38;

  return `<svg class="tank-icon" viewBox="0 0 ${W} ${H}" style="width:${Math.round(W * px)}px" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="${W / 2}" cy="${groundY + 1.5}" rx="${W / 2 - 3}" ry="2.5" fill="#173c4a" opacity=".13"/>
    <rect x="${x0}" y="${railTop}" width="${W - x0 - 4}" height="5" rx="1.5" fill="#0b4d75"/>
    <rect x="${tankX}" y="${tankY}" width="${tankLen}" height="${tankDia}" rx="${tankDia / 2}" fill="#1479b8"/>
    <rect x="${tankX + 8}" y="${tankY + 3}" width="${tankLen - 16}" height="${(tankDia * 0.14).toFixed(1)}" rx="2" fill="#fff" opacity=".28"/>
    <path d="M${tankX + tankLen * 0.34} ${tankY + 3}V${railTop - 3}M${tankX + tankLen * 0.68} ${tankY + 3}V${railTop - 3}" stroke="#0e639b" stroke-width="1.6" opacity=".8"/>
    <rect x="${cx - 6}" y="${tankY - 4}" width="12" height="5" rx="1.5" fill="#0e639b"/><rect x="${cx - 8}" y="${tankY - 5.5}" width="16" height="2.5" rx="1.2" fill="#0b4d75"/>
    <path d="M${cx} ${dropY - 9 * dropS}c-${5 * dropS} ${6.5 * dropS}-${7 * dropS} ${10 * dropS}-${7 * dropS} ${13 * dropS}a${7 * dropS} ${7 * dropS} 0 0 0 ${14 * dropS} 0c0-${3 * dropS}-${2 * dropS}-${6.5 * dropS}-${7 * dropS}-${13 * dropS}Z" fill="#fff" opacity=".92"/>
    <rect x="${x0 - 3}" y="${railTop - 2}" width="6" height="4" rx="1.5" fill="#0b4d75"/><rect x="${x0 - 3}" y="${railTop + 1}" width="3" height="6" rx="1" fill="#0b4d75"/>
    <path d="M${cabX} ${cabBottom}V${cabTop}H${cabX + 19}L${cabX + 26} ${cabTop + 13}H${cabX + cabW}V${cabBottom}Z" fill="#0b4d75"/>
    <path d="M${cabX + 4} ${cabTop + 4}H${cabX + 17}L${cabX + 22} ${cabTop + 13}H${cabX + 4}Z" fill="#bfe8f7"/>
    <rect x="${cabX + cabW - 3}" y="${cabBottom - 12}" width="3" height="5" rx="1" fill="#ffd45e"/>
    <rect x="${cabX + cabW - 2}" y="${cabBottom - 2}" width="5" height="4" rx="1.5" fill="#0b4d75"/>
    ${wheels}
  </svg>`;
}

function getData(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getTankers() {
  let list = getData(KEYS.tankers, null);
  if (!Array.isArray(list)) {
    list = DEFAULT_TANKERS;
    saveData(KEYS.tankers, list);
  }
  return list;
}

function getCart() {
  const list = getData(KEYS.cart, []);
  return Array.isArray(list) ? list : [];
}

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getCartLines() {
  const tankers = getTankers();
  const stored = getCart();
  const lines = [];
  stored.forEach(entry => {
    const tanker = tankers.find(item => item.id === entry.tankerId);
    if (!tanker || tanker.stock <= 0) return;
    const wanted = Math.floor(Number(entry.quantity)) || 1;
    const quantity = Math.min(Math.max(1, wanted), tanker.stock);
    lines.push({
      tankerId: tanker.id, quantity, name: tanker.name, capacity: tanker.capacity,
      price: tanker.price, stock: tanker.stock
    });
  });
  const clean = lines.map(line => ({ tankerId: line.tankerId, quantity: line.quantity }));
  if (JSON.stringify(clean) !== JSON.stringify(stored)) saveData(KEYS.cart, clean);
  return lines;
}

function selectedQuantity(tankerId) {
  return getCartLines().filter(line => line.tankerId === tankerId).reduce((sum, line) => sum + line.quantity, 0);
}

function getBookings() {
  const list = getData(KEYS.bookings, []);
  return Array.isArray(list) ? list : [];
}

function money(amount) {
  return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

function showToast(message) {
  const oldToast = document.querySelector(".toast");
  if (oldToast) oldToast.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function cartCount() {
  return getCartLines().reduce((total, line) => total + line.quantity, 0);
}

function cartSubtotal() {
  return getCartLines().reduce((total, line) => total + line.price * line.quantity, 0);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = cartCount();
}

// ---------------------------------------------------------
// NEW GLOBAL DROPLET LOGIC (Header Logo)
// ---------------------------------------------------------
function updateHeaderDroplet(stepOverride) {
  const fill = document.getElementById("header-droplet-fill");
  if (!fill) return;

  let step = Number(stepOverride);
  if (!Number.isFinite(step)) {
    const page = document.body.dataset.page;
    const cartQty = cartCount();
    const hasConfirmed = document.body.dataset.bookingConfirmed === "true";

    if (hasConfirmed) step = 4;
    else if (page === "checkout" && cartQty > 0) step = 2;
    else if (cartQty > 0) step = 1;
    else step = 0;
  }

  step = Math.min(4, Math.max(0, step));

  // The SVG viewBox is 0 0 60 74. The droplet path starts at top Y=6 and bottom Y=64.
  // Fillable height = 64 - 6 = 58.
  const FULL_TOP = 6, FULL_BOTTOM = 64, FULL_HEIGHT = FULL_BOTTOM - FULL_TOP;
  const filledHeight = Math.round((step / 4) * FULL_HEIGHT);
  const newY = FULL_BOTTOM - filledHeight;

  fill.setAttribute("y", String(newY));
  fill.setAttribute("height", String(filledHeight));
}

function pulseDroplet() {
  const svg = document.querySelector(".header-droplet-svg");
  if (!svg) return;
  svg.classList.remove("confetti-burst");
  void svg.offsetWidth;
  svg.classList.add("confetti-burst");
}

// ---------------------------------------------------------

function buildHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;
  const currentPage = document.body.dataset.page;
  header.className = "site-header";
  
  // Inject the water droplet SVG directly into the brand-mark area
  header.innerHTML = `
    <div class="nav-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark">
          <svg class="header-droplet-svg" viewBox="0 0 60 74" aria-label="Water droplet progress" role="img">
            <path d="M30 6 C30 6 12 26 12 44 C12 55 20 64 30 64 C40 64 48 55 48 44 C48 26 30 6 30 6 Z" fill="#f0f9fd" stroke="#1479b8" stroke-width="4" stroke-linejoin="round"/>
            <clipPath id="header-droplet-clip">
              <path d="M30 6 C30 6 12 26 12 44 C12 55 20 64 30 64 C40 64 48 55 48 44 C48 26 30 6 30 6 Z"/>
            </clipPath>
            <rect id="header-droplet-fill" class="header-droplet-fill" x="8" y="64" width="44" height="0" fill="#1479b8" opacity="0.9" clip-path="url(#header-droplet-clip)"/>
            <ellipse cx="23" cy="30" rx="5" ry="9" fill="white" opacity="0.2" clip-path="url(#header-droplet-clip)"/>
          </svg>
        </span>Neer Sathi
      </a>
      <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
      <nav class="nav-links" id="nav-links">
        <a class="${currentPage === "tankers" ? "active" : ""}" href="tankers.html">Tankers</a>
        <a class="${currentPage === "orders" ? "active" : ""}" href="orders.html">Track Booking</a>
      </nav>
      <div class="nav-actions"><a class="cart-link" href="cart.html" aria-label="Selected tankers">📋 <span class="cart-text">Selected Tankers</span> <span class="cart-count" id="cart-count">0</span></a></div>
    </div>`;
    
  document.getElementById("menu-toggle").addEventListener("click", event => {
    const open = document.getElementById("nav-links").classList.toggle("open");
    event.currentTarget.setAttribute("aria-expanded", String(open));
  });
  updateCartBadge();
  updateHeaderDroplet(); // Set the correct fill level on page load
}

function buildFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="footer-inner">
      <div><a class="brand" href="index.html"><span class="brand-mark">💧</span>Neer Sathi</a><p>Emergency Drinking Water Tanker Supply Booking System</p></div>
      <div><p>Built using HTML5 and JavaScript</p><p>Educational frontend prototype · © ${new Date().getFullYear()}</p><a class="footer-admin" href="admin.html">🔒 Admin Login</a></div>
    </div>`;
}

function tankerCard(tanker) {
  const selected = selectedQuantity(tanker.id);
  const left = Math.max(0, tanker.stock - selected);
  let label = "Select tanker";
  if (tanker.stock <= 0) label = "Unavailable";
  else if (left <= 0) label = "All available selected";
  else if (selected > 0) label = "Add another";
  const availability = tanker.stock <= 0 ? "Unavailable" : left <= 0 ? "None left" : left + " available";
  return `
    <article class="product-card">
      <div class="product-visual">${tankIcon(tanker.capacity)}</div>
      <h3>${escapeHTML(tanker.name)}</h3>
      <div class="muted">${Number(tanker.capacity).toLocaleString("en-IN")} litres capacity</div>
      <div class="product-meta"><span class="price">${money(tanker.price)} <small>/ tanker</small></span><span class="muted">${availability}</span></div>
      ${selected > 0 ? `<div class="small-note">${selected} selected for your booking</div>` : ""}
      <button class="btn btn-primary" onclick="addToCart('${escapeHTML(tanker.id)}')" ${left <= 0 ? "disabled" : ""}>${label}</button>
    </article>`;
}

function refreshTankerViews() {
  const search = document.getElementById("tanker-search");
  showHomeTankers();
  showTankerCatalogue(search ? search.value : "");
  updateHeaderDroplet(); // Drop fills when tankers are added
}

function showHomeTankers() {
  const area = document.getElementById("home-products");
  if (area) area.innerHTML = getTankers().slice(0, 3).map(tankerCard).join("");
}

function showTankerCatalogue(searchText = "") {
  const area = document.getElementById("tanker-products");
  if (!area) return;
  const matching = getTankers().filter(tanker =>
    tanker.name.toLowerCase().includes(searchText.toLowerCase()) ||
    String(tanker.capacity).includes(searchText)
  );
  area.innerHTML = matching.length
    ? matching.map(tankerCard).join("")
    : `<div class="empty-state"><h2>No tanker found</h2><p>Try searching another capacity.</p></div>`;
  const count = document.getElementById("tanker-count");
  if (count) count.textContent = `${matching.length} tanker option(s)`;
}

function addToCart(tankerId) {
  const tanker = getTankers().find(item => item.id === tankerId);
  if (!tanker || tanker.stock <= 0) return showToast("This tanker is not available.");
  const list = getCart();
  const existing = list.find(item => item.tankerId === tankerId);
  if (existing) {
    if (existing.quantity >= tanker.stock) return showToast("Maximum available quantity reached.");
    existing.quantity += 1;
  } else {
    list.push({ tankerId: tanker.id, quantity: 1 });
  }
  saveData(KEYS.cart, list);
  updateCartBadge();
  refreshTankerViews();
  showToast("Tanker added to your selection.");
}

function changeCartQuantity(tankerId, change) {
  const list = getCart();
  const item = list.find(entry => entry.tankerId === tankerId);
  const tanker = getTankers().find(entry => entry.id === tankerId);
  if (!item) return;
  const nextQuantity = item.quantity + change;
  if (nextQuantity < 1) return;
  if (tanker && nextQuantity > tanker.stock) return showToast("Maximum available quantity reached.");
  item.quantity = nextQuantity;
  saveData(KEYS.cart, list);
  renderCart();
  updateCartBadge();
}

function removeCartItem(tankerId) {
  if (!confirm("Remove this tanker from your selection?")) return;
  saveData(KEYS.cart, getCart().filter(item => item.tankerId !== tankerId));
  renderCart();
  updateCartBadge();
}

function renderCart() {
  const area = document.getElementById("cart-area");
  if (!area) return;
  const list = getCartLines();
  if (!list.length) {
    area.innerHTML = `<div class="empty-state"><div class="empty-icon">💧</div><h2>No tankers selected yet</h2><p>Choose a tanker capacity to start a booking.</p><a class="btn btn-primary" href="tankers.html">Browse tankers</a></div>`;
    updateHeaderDroplet();
    return;
  }
  const totalCapacity = list.reduce((sum, item) => sum + item.capacity * item.quantity, 0);
  area.innerHTML = `
    <div class="cart-layout">
      <section class="panel">
        ${list.map(item => `
          <div class="cart-item">
            <div class="mini-visual">${tankIcon(item.capacity, 82)}</div>
            <div><h3>${escapeHTML(item.name)}</h3><span class="muted">${Number(item.capacity).toLocaleString("en-IN")} L · ${money(item.price)} each · ${item.stock - item.quantity} more available</span>
              <div class="qty-control"><button onclick="changeCartQuantity('${escapeHTML(item.tankerId)}', -1)" aria-label="Decrease quantity">−</button><b>${item.quantity}</b><button onclick="changeCartQuantity('${escapeHTML(item.tankerId)}', 1)" aria-label="Increase quantity">+</button></div>
              <button class="remove-btn" onclick="removeCartItem('${escapeHTML(item.tankerId)}')">Remove</button>
            </div><b>${money(item.price * item.quantity)}</b>
          </div>`).join("")}
      </section>
      <aside class="panel summary-panel"><h2>Booking summary</h2>
        <div class="summary-line"><span>Number of tankers</span><b>${cartCount()}</b></div>
        <div class="summary-line"><span>Total water capacity</span><b>${totalCapacity.toLocaleString("en-IN")} L</b></div>
        <div class="summary-line summary-total"><span>Subtotal</span><strong>${money(cartSubtotal())}</strong></div>
        <p class="small-note">Delivery charge will be calculated after you choose Normal, Fast or Emergency delivery.</p>
        <a class="btn btn-primary" href="checkout.html">Continue to booking →</a><a class="btn btn-light" href="tankers.html">Add more tankers</a>
      </aside>
    </div>`;
  updateHeaderDroplet();
}

function createBookingId() {
  const datePart = localDateString().replaceAll("-", "");
  const existing = getBookings().map(booking => booking.id);
  let id;
  do {
    id = `NS-${datePart}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  } while (existing.includes(id));
  return id;
}

function showCheckout() {
  const area = document.getElementById("checkout-area");
  if (!area) return;
  const list = getCartLines();
  if (!list.length) {
    area.innerHTML = `<div class="empty-state"><h2>No tanker selected</h2><p>Select a tanker before scheduling delivery.</p><a class="btn btn-primary" href="tankers.html">Choose a tanker</a></div>`;
    updateHeaderDroplet(0);
    return;
  }
  area.innerHTML = `
    <div class="checkout-layout">
      <form class="panel" id="booking-form">
        <h2>Customer information</h2>
        <div class="form-grid">
          <label>Full name<input name="name" required placeholder="Enter your name"></label>
          <label>Email address<input name="email" type="email" required placeholder="you@example.com"></label>
          <label>Mobile number<input name="phone" type="tel" pattern="[0-9]{10}" required placeholder="10-digit mobile number"></label>
          <label>Booking type<select name="bookingType"><option>Individual home</option><option>Apartment society</option><option>Hostel / institution</option><option>Business</option></select></label>
          <label class="full">Complete delivery address<textarea name="address" rows="3" required placeholder="House / society, street, city and PIN code"></textarea></label>
          <label>Preferred delivery date<input type="date" id="delivery-date" name="deliveryDate" required></label>
          <label>Preferred time slot<select name="timeSlot" required><option value="">Select time slot</option><option>Morning (7 AM – 11 AM)</option><option>Afternoon (11 AM – 3 PM)</option><option>Evening (3 PM – 7 PM)</option><option>Urgent – earliest available</option></select></label>
          <label class="full">Additional instructions (optional)<textarea name="notes" rows="2" placeholder="Landmark, access details or other instructions"></textarea></label>
        </div>
        <h2>Choose delivery speed</h2>
        <div class="delivery-choice">
          <label class="delivery-option"><input type="radio" name="delivery" value="normal" checked><b>Normal</b><span>Standard schedule</span><strong>Free</strong></label>
          <label class="delivery-option"><input type="radio" name="delivery" value="fast"><b>Fast</b><span>Priority handling</span><strong>+ ₹100</strong></label>
          <label class="delivery-option"><input type="radio" name="delivery" value="emergency"><b>Emergency</b><span>Urgent priority</span><strong>+ ₹500</strong></label>
        </div>
        <p class="small-note">The date and time are requested preferences in this demo. This website does not contact a real tanker operator.</p>
        <button class="btn btn-primary" type="submit">Confirm booking</button>
      </form>
      <aside class="panel summary-panel" id="checkout-summary"></aside>
    </div>`;
  const dateInput = document.getElementById("delivery-date");
  dateInput.min = localDateString();
  dateInput.value = dateInput.min;
  document.querySelectorAll('input[name="delivery"]').forEach(radio => radio.addEventListener("change", updateCheckoutSummary));
  updateCheckoutSummary();
  document.getElementById("booking-form").addEventListener("submit", submitBooking);
  updateHeaderDroplet(2); // Reaching checkout means step 2 of 4
}

function selectedDelivery() {
  const chosen = document.querySelector('input[name="delivery"]:checked');
  return DELIVERY_OPTIONS[chosen ? chosen.value : "normal"];
}

function updateCheckoutSummary() {
  const area = document.getElementById("checkout-summary");
  if (!area) return;
  const delivery = selectedDelivery();
  const lines = getCartLines();
  const base = lines.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = base + delivery.fee;
  area.innerHTML = `<h2>Price breakdown</h2>
    ${lines.map(item => `<div class="summary-line"><span>${escapeHTML(item.name)} × ${item.quantity}</span><b>${money(item.price * item.quantity)}</b></div>`).join("")}
    <div class="summary-line"><span>Tanker subtotal</span><b>${money(base)}</b></div>
    <div class="summary-line"><span>${delivery.label}</span><b>${delivery.fee === 0 ? "Free" : money(delivery.fee)}</b></div>
    <div class="summary-line summary-total"><span>Total payable</span><strong>${money(total)}</strong></div>
    <div class="delivery-summary"><b>${delivery.label}</b><br>${delivery.description}. ${delivery.fee === 0 ? "No extra charge." : "Additional charge: " + money(delivery.fee) + "."}</div>
    <p class="small-note">Sample educational pricing. Actual supplier charges may differ.</p>`;
}

function submitBooking(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const formData = new FormData(form);

  const requestedCount = getCart().reduce((sum, item) => sum + Number(item.quantity), 0);
  const lines = getCartLines();
  if (!lines.length) return showToast("No tankers are selected.");
  if (lines.reduce((sum, item) => sum + item.quantity, 0) !== requestedCount) {
    showToast("Availability changed, so your selection was updated. Please review it.");
    showCheckout();
    return;
  }

  const deliveryDate = formData.get("deliveryDate");
  if (deliveryDate < localDateString()) return showToast("Please choose today or a future date.");

  const deliveryKey = formData.get("delivery");
  const delivery = DELIVERY_OPTIONS[deliveryKey];
  const subtotal = lines.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const email = formData.get("email").trim().toLowerCase();
  const booking = {
    id: createBookingId(),
    customer: {
      name: formData.get("name").trim(),
      email,
      phone: formData.get("phone").trim(),
      bookingType: formData.get("bookingType"),
      address: formData.get("address").trim()
    },
    items: lines.map(line => ({
      tankerId: line.tankerId, name: line.name, capacity: line.capacity,
      price: line.price, quantity: line.quantity
    })),
    capacity: lines.reduce((sum, item) => sum + item.capacity * item.quantity, 0),
    subtotal,
    deliveryType: deliveryKey,
    deliveryLabel: delivery.label,
    deliveryFee: delivery.fee,
    total: subtotal + delivery.fee,
    deliveryDate,
    timeSlot: formData.get("timeSlot"),
    notes: formData.get("notes"),
    status: "Pending",
    stockReserved: true,
    createdAt: new Date().toISOString()
  };

  const tankers = getTankers();
  lines.forEach(line => {
    const tanker = tankers.find(item => item.id === line.tankerId);
    if (tanker) tanker.stock -= line.quantity;
  });
  saveData(KEYS.tankers, tankers);

  const allBookings = getBookings();
  allBookings.push(booking);
  saveData(KEYS.bookings, allBookings);
  saveData(KEYS.cart, []);
  updateCartBadge();

  // Mark that a booking was just confirmed, so the droplet jumps to 100%
  document.body.dataset.bookingConfirmed = "true";
  updateHeaderDroplet(4);
  pulseDroplet();

  const trackLink = `orders.html?email=${encodeURIComponent(email)}&id=${encodeURIComponent(booking.id)}`;
  document.getElementById("checkout-area").innerHTML = `
    <div class="success-box"><div style="font-size:44px">✓</div><h2>Booking submitted successfully!</h2>
      <p>Your demo booking ID is <b>${escapeHTML(booking.id)}</b></p>
      <p>Delivery: <b>${escapeHTML(booking.deliveryLabel)}</b> · ${money(booking.deliveryFee)} extra charge</p>
      <p>Requested schedule: <b>${escapeHTML(booking.deliveryDate)} · ${escapeHTML(booking.timeSlot)}</b></p>
      <p>Total: <b>${money(booking.total)}</b> · Status: <b>Pending</b></p>
      <p class="small-note">Remember your booking email and ID to track this request.</p>
      <a class="btn btn-primary" href="${escapeHTML(trackLink)}">Track booking</a>
    </div>`;
}

function renderCustomerBookings(email, bookingId = "") {
  const area = document.getElementById("orders-area");
  if (!area) return;
  const cleanedEmail = email.trim().toLowerCase();
  const cleanedId = bookingId.trim().toLowerCase();
  if (!cleanedId) {
    area.innerHTML = `<p class="muted">Enter your booking ID to track your booking. Email is optional.</p>`;
    return;
  }
  const list = getBookings().filter(booking =>
    booking.id.toLowerCase() === cleanedId &&
    (!cleanedEmail || booking.customer.email.toLowerCase() === cleanedEmail)
  );
  if (!list.length) {
    area.innerHTML = `<div class="empty-state"><h2>No bookings found</h2><p>Check your booking ID${cleanedEmail ? " and email address" : ""}, or make a new tanker booking.</p><a class="btn btn-primary" href="tankers.html">Book a tanker</a></div>`;
    return;
  }
  area.innerHTML = list.slice().reverse().map(booking => `
    <article class="order-card">
      <div class="order-top"><div><div class="order-id">${escapeHTML(booking.id)}</div><span class="muted">Booked ${new Date(booking.createdAt).toLocaleString("en-IN")}</span></div><span class="status ${booking.status.toLowerCase().replaceAll(" ", "-")}">${escapeHTML(booking.status)}</span></div>
      <div class="order-details"><span>${booking.items.map(item => `${escapeHTML(item.name)} × ${item.quantity}`).join("<br>")}<br>Total capacity: ${Number(booking.capacity).toLocaleString("en-IN")} L</span><span>${escapeHTML(booking.deliveryLabel)}<br>Requested: ${escapeHTML(booking.deliveryDate)}<br>${escapeHTML(booking.timeSlot)}</span><b>${money(booking.total)}</b></div>
      <div class="order-actions">${booking.status === "Pending" ? `<button class="btn btn-light btn-small" onclick="cancelBooking('${escapeHTML(booking.id)}')">Cancel booking</button>` : ""}<button class="btn btn-outline btn-small" onclick="viewBooking('${escapeHTML(booking.id)}')">View details</button></div>
    </article>`).join("");
}

function runTrack() {
  renderCustomerBookings(
    document.getElementById("track-email").value,
    document.getElementById("track-id").value
  );
}

function releaseStock(booking) {
  if (!booking.stockReserved) return;
  const tankers = getTankers();
  booking.items.forEach(item => {
    const tanker = tankers.find(entry => entry.id === item.tankerId);
    if (tanker) tanker.stock += Number(item.quantity);
  });
  saveData(KEYS.tankers, tankers);
  booking.stockReserved = false;
}

function cancelBooking(bookingId) {
  if (!confirm("Are you sure you want to cancel this pending booking?")) return;
  const list = getBookings();
  const booking = list.find(item => item.id === bookingId);
  if (!booking || booking.status !== "Pending") return showToast("Only pending bookings can be cancelled.");
  releaseStock(booking);
  booking.status = "Cancelled";
  saveData(KEYS.bookings, list);
  runTrack();
  showToast("Booking cancelled.");
}

function closeModal() {
  const modal = document.getElementById("booking-modal");
  if (modal) modal.remove();
}

function viewBooking(bookingId) {
  const booking = getBookings().find(item => item.id === bookingId);
  if (!booking) return;
  closeModal();
  const row = (label, value) => `<div class="summary-line"><span>${label}</span><b>${value}</b></div>`;
  const overlay = document.createElement("div");
  overlay.className = "modal-backdrop";
  overlay.id = "booking-modal";
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="Booking details">
      <h2>Booking details</h2>
      ${row("Booking ID", escapeHTML(booking.id))}
      ${row("Customer", escapeHTML(booking.customer.name))}
      ${row("Address", escapeHTML(booking.customer.address))}
      ${row("Tankers", booking.items.map(item => `${escapeHTML(item.name)} × ${item.quantity}`).join("<br>"))}
      ${row("Capacity", Number(booking.capacity).toLocaleString("en-IN") + " L")}
      ${row("Delivery", escapeHTML(booking.deliveryLabel))}
      ${row("Requested", escapeHTML(booking.deliveryDate) + " · " + escapeHTML(booking.timeSlot))}
      ${booking.notes ? row("Notes", escapeHTML(booking.notes)) : ""}
      ${row("Total", money(booking.total))}
      ${row("Status", escapeHTML(booking.status))}
      <button class="btn btn-primary" id="modal-close">Close</button>
    </div>`;
  overlay.addEventListener("click", event => { if (event.target === overlay) closeModal(); });
  document.body.appendChild(overlay);
  document.getElementById("modal-close").addEventListener("click", closeModal);
}

function seedDemoBookings() {
  if (getData(KEYS.seeded, false)) return;
  saveData(KEYS.seeded, true);
  const today = new Date();
  const date = localDateString(today);
  const examples = [
    { id: "NS-DEMO-1001", customer: { name: "Rahul Sharma", email: "rahul@example.com", phone: "9876543210", bookingType: "Apartment society", address: "Sample Apartment, Phagwara" }, items: [{ name: "5,000 Litre Water Tanker", capacity: 5000, price: 2800, quantity: 1 }], capacity: 5000, subtotal: 2800, deliveryType: "emergency", deliveryLabel: "Emergency Delivery", deliveryFee: 500, total: 3300, deliveryDate: date, timeSlot: "Urgent – earliest available", status: "Pending", createdAt: today.toISOString() },
    { id: "NS-DEMO-1002", customer: { name: "Priya Singh", email: "priya@example.com", phone: "9876501234", bookingType: "Individual home", address: "Sample Street, Phagwara" }, items: [{ name: "2,000 Litre Water Tanker", capacity: 2000, price: 1200, quantity: 1 }], capacity: 2000, subtotal: 1200, deliveryType: "fast", deliveryLabel: "Fast Delivery", deliveryFee: 100, total: 1300, deliveryDate: date, timeSlot: "Morning (7 AM – 11 AM)", status: "Scheduled", createdAt: new Date(today.getTime() - 86400000).toISOString() }
  ];
  saveData(KEYS.bookings, getBookings().concat(examples));
}

function showAdminStats() {
  const area = document.getElementById("admin-stats");
  if (!area) return;
  const bookings = getBookings();
  const stats = [
    ["Total bookings", bookings.length, "📋"],
    ["Pending", bookings.filter(item => item.status === "Pending").length, "⏳"],
    ["Scheduled", bookings.filter(item => item.status === "Scheduled").length, "🗓️"],
    ["Delivered value", money(bookings.filter(item => item.status === "Delivered").reduce((sum, item) => sum + item.total, 0)), "₹"]
  ];
  area.innerHTML = stats.map(item => `<div class="stat-card"><span>${item[2]} ${item[0]}</span><strong>${item[1]}</strong></div>`).join("");
}

function showAdminBookings(search = "") {
  const area = document.getElementById("admin-bookings");
  if (!area) return;
  const bookings = getBookings().filter(item => `${item.id} ${item.customer.name} ${item.customer.phone}`.toLowerCase().includes(search.toLowerCase()));
  area.innerHTML = bookings.length ? bookings.map(booking => `
    <tr><td><b>${escapeHTML(booking.id)}</b></td><td>${escapeHTML(booking.customer.name)}<br><span class="muted">${escapeHTML(booking.customer.phone)}</span></td>
    <td>${Number(booking.capacity).toLocaleString("en-IN")} L<br><span class="muted">${escapeHTML(booking.deliveryLabel)}</span></td>
    <td>${escapeHTML(booking.deliveryDate)}<br>${escapeHTML(booking.timeSlot)}</td><td>${money(booking.total)}</td>
    <td><span class="status ${booking.status.toLowerCase().replaceAll(" ", "-")}">${escapeHTML(booking.status)}</span></td>
    <td><select onchange="updateBookingStatus('${escapeHTML(booking.id)}', this.value)" ${["Delivered", "Cancelled"].includes(booking.status) ? "disabled" : ""}>${["Pending", "Confirmed", "Scheduled", "Out for Delivery", "Delivered", "Cancelled"].map(status => `<option ${booking.status === status ? "selected" : ""}>${status}</option>`).join("")}</select></td></tr>`).join("") : `<tr><td colspan="7">No bookings found.</td></tr>`;
}

function updateBookingStatus(bookingId, newStatus) {
  const list = getBookings();
  const booking = list.find(item => item.id === bookingId);
  if (!booking) return;
  const allowed = {
    Pending: ["Confirmed", "Cancelled"],
    Confirmed: ["Scheduled", "Cancelled"],
    Scheduled: ["Out for Delivery", "Cancelled"],
    "Out for Delivery": ["Delivered"],
    Delivered: [],
    Cancelled: []
  };
  if (!allowed[booking.status].includes(newStatus)) {
    showToast("That status change is not allowed.");
    renderAdmin();
    return;
  }
  if (newStatus === "Cancelled") releaseStock(booking);
  booking.status = newStatus;
  saveData(KEYS.bookings, list);
  renderAdmin();
  showToast("Booking status updated.");
}

function showAdminTankers() {
  const area = document.getElementById("admin-tanker-list");
  if (!area) return;
  area.innerHTML = getTankers().map(tanker => `
    <div class="admin-list-row"><div><strong>${escapeHTML(tanker.name)}</strong><small>${Number(tanker.capacity).toLocaleString("en-IN")} L · ${money(tanker.price)} per tanker · ${tanker.stock} available</small></div>
    <div class="row-actions"><button class="btn btn-light btn-small" onclick="editTanker('${escapeHTML(tanker.id)}')">Edit</button><button class="btn btn-outline btn-small" onclick="deleteTanker('${escapeHTML(tanker.id)}')">Delete</button></div></div>`).join("");
}

function saveTanker(event) {
  event.preventDefault();
  const id = document.getElementById("edit-tanker-id").value;
  const list = getTankers();
  const index = list.findIndex(item => item.id === id);
  const tanker = {
    id: id || "tanker-" + Date.now(),
    name: document.getElementById("admin-tanker-name").value.trim(),
    capacity: Number(document.getElementById("admin-tanker-capacity").value),
    price: Number(document.getElementById("admin-tanker-price").value),
    stock: Number(document.getElementById("admin-tanker-stock").value)
  };
  if (!tanker.name || tanker.capacity <= 0 || tanker.price <= 0 || tanker.stock < 0) return showToast("Enter valid tanker details.");
  if (index >= 0) list[index] = tanker;
  else list.push(tanker);
  saveData(KEYS.tankers, list);
  document.getElementById("tanker-form").reset();
  document.getElementById("edit-tanker-id").value = "";
  showAdminTankers();
  showToast("Tanker details saved.");
}

function editTanker(id) {
  const tanker = getTankers().find(item => item.id === id);
  if (!tanker) return;
  document.getElementById("edit-tanker-id").value = tanker.id;
  document.getElementById("admin-tanker-name").value = tanker.name;
  document.getElementById("admin-tanker-capacity").value = tanker.capacity;
  document.getElementById("admin-tanker-price").value = tanker.price;
  document.getElementById("admin-tanker-stock").value = tanker.stock;
  window.scrollTo({ top: document.getElementById("tanker-form").offsetTop - 100, behavior: "smooth" });
}

function deleteTanker(id) {
  if (!confirm("Delete this tanker option?")) return;
  saveData(KEYS.tankers, getTankers().filter(item => item.id !== id));
  saveData(KEYS.cart, getCart().filter(item => item.tankerId !== id));
  showAdminTankers();
  updateCartBadge();
  showToast("Tanker option deleted.");
}

function showAdminCustomers() {
  const area = document.getElementById("admin-customers");
  if (!area) return;
  const customers = {};
  getBookings().forEach(booking => {
    const email = booking.customer.email;
    if (!customers[email]) customers[email] = { ...booking.customer, count: 0 };
    customers[email].count += 1;
  });
  area.innerHTML = Object.values(customers).map(customer => `<tr><td>${escapeHTML(customer.name)}</td><td>${escapeHTML(customer.email)}</td><td>${escapeHTML(customer.phone)}</td><td>${customer.count}</td></tr>`).join("") || `<tr><td colspan="4">No customers found.</td></tr>`;
}

function renderAdmin() {
  showAdminStats();
  showAdminBookings(document.getElementById("admin-search")?.value || "");
  showAdminTankers();
  showAdminCustomers();
}

function setupAdmin() {
  const login = document.getElementById("admin-login");
  const dashboard = document.getElementById("admin-dashboard");
  const passwordInput = document.getElementById("admin-password");
  if (getData(KEYS.admin, false)) {
    login.hidden = true;
    dashboard.hidden = false;
    renderAdmin();
  }
  function tryLogin() {
    if (passwordInput.value === "admin123") {
      saveData(KEYS.admin, true);
      login.hidden = true;
      dashboard.hidden = false;
      passwordInput.value = "";
      renderAdmin();
    } else {
      showToast("Incorrect demo password.");
    }
  }
  document.getElementById("admin-login-button").addEventListener("click", tryLogin);
  passwordInput.addEventListener("keydown", event => { if (event.key === "Enter") tryLogin(); });
  document.getElementById("admin-logout-button").addEventListener("click", () => {
    saveData(KEYS.admin, false);
    dashboard.hidden = true;
    login.hidden = false;
    passwordInput.value = "";
    showToast("Logged out.");
  });
  document.getElementById("admin-search").addEventListener("input", event => showAdminBookings(event.target.value));
  document.getElementById("tanker-form").addEventListener("submit", saveTanker);
  document.getElementById("clear-tanker-form").addEventListener("click", () => {
    document.getElementById("tanker-form").reset();
    document.getElementById("edit-tanker-id").value = "";
  });
  document.querySelectorAll(".tab-button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab-button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      ["bookings", "tankers", "customers"].forEach(tab => {
        document.getElementById("tab-" + tab).hidden = tab !== button.dataset.tab;
      });
    });
  });
}

function initializePage() {
  buildHeader();
  buildFooter();
  getTankers();
  seedDemoBookings();

  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
  const page = document.body.dataset.page;
  if (page === "home") showHomeTankers();
  if (page === "tankers") {
    showTankerCatalogue();
    document.getElementById("tanker-search").addEventListener("input", event => showTankerCatalogue(event.target.value));
  }
  if (page === "cart") renderCart();
  if (page === "checkout") showCheckout();
  if (page === "orders") {
    document.getElementById("track-button").addEventListener("click", runTrack);
    ["track-email", "track-id"].forEach(id => {
      document.getElementById(id).addEventListener("keydown", event => {
        if (event.key === "Enter") runTrack();
      });
    });
    const params = new URLSearchParams(window.location.search);
    if (params.get("id")) {
      document.getElementById("track-email").value = params.get("email") || "";
      document.getElementById("track-id").value = params.get("id");
      runTrack();
    }
  }
  if (page === "admin") setupAdmin();
}

document.addEventListener("DOMContentLoaded", initializePage);