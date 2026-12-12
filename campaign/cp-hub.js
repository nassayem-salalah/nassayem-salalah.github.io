/* cp-hub.js — قوالب الأسابيع الأربعة (الموظفون + الإدارة) */
(function () {
  const WEEKS = [
    { k: "w1", from: "2026-12-01", to: "2026-12-06" },
    { k: "w2", from: "2026-12-07", to: "2026-12-13" },
    { k: "w3", from: "2026-12-14", to: "2026-12-20" },
    { k: "w4", from: "2026-12-21", to: "2026-12-31" }
  ];
  const TX = {
    ar: {
      w1: ["أسبوع الانطلاق", "1 – 6 ديسمبر", "بداية قوية، وأساس نبني عليه", "انتهى · مغلق"],
      w2: ["أسبوع الحسم", "7 – 13 ديسمبر", "كل يوم مهمة، وكل مهمة حسم", "مفتوح الآن"],
      w3: ["المواجهة الكبرى", "14 – 20 ديسمبر", "فروع تتواجه، ونجوم تُولد", "يفتح الاثنين"],
      all: ["حصاد ختامها مسك", "كل الأسابيع", "كل رقم يحكي قصة", "الأداء الكلي"],
      opens: "يفتح بعد", d: "يوم", h: "ساعة", m: "دقيقة", open: "مفتوح الآن", closed: "هذا الأسبوع انتهى ونتائجه محفوظة في «حصاد ختامها مسك».",
      teaserT: "المواجهة الكبرى", teaser: "الأسبوع الثالث يختلف عن كل ما سبق: الفروع تتواجه وجهاً لوجه، وكل يوم يُولد نجم جديد. افتح التطبيق صباح الاثنين وستعرف كل شيء. استعدوا! 🔥",
      close: "إغلاق", wk: ["أ1", "أ2", "أ3", "أ4"], tot: "المجموع", br: "الفرع", pts: "⭐ النقاط حسب الأسبوع", rev: "💰 الإيراد حسب الأسبوع (ر.ع)", hint: "الأسبوع الثالث والرابع يظهران بالأرقام عند بدئهما."
    },
    en: {
      w1: ["Launch Week", "1 – 6 Dec", "A strong start to build on", "Finished · Locked"],
      w2: ["Decisive Week", "7 – 13 Dec", "A mission a day, a decision each time", "Open now"],
      w3: ["The Grand Showdown", "14 – 20 Dec", "Branches face off, stars are born", "Opens Monday"],
      all: ["Khitamuha Misk Harvest", "All weeks", "Every number tells a story", "Overall results"],
      opens: "Opens in", d: "d", h: "h", m: "m", open: "Open now", closed: "This week is over. Its results are kept in the Harvest.",
      teaserT: "The Grand Showdown", teaser: "Week 3 is different from everything so far: branches face each other head to head, and a new star is born every day. Open the app on Monday morning and see. Get ready! 🔥",
      close: "Close", wk: ["W1", "W2", "W3", "W4"], tot: "Total", br: "Branch", pts: "⭐ Points by week", rev: "💰 Revenue by week (OMR)", hint: "Weeks 3 and 4 fill in when they start."
    },
    bn: {
      w1: ["যাত্রা সপ্তাহ", "১ – ৬ ডিসেম্বর", "শক্ত শুরু, এর ওপরেই গড়ব", "শেষ · বন্ধ"],
      w2: ["নিষ্পত্তি সপ্তাহ", "৭ – ১৩ ডিসেম্বর", "প্রতিদিন একটি মিশন", "এখন চালু"],
      w3: ["মহা মোকাবিলা", "১৪ – ২০ ডিসেম্বর", "শাখায় শাখায় লড়াই, জন্ম নেবে তারকা", "সোমবার খুলবে"],
      all: ["খিতামুহা মিস্ক ফলাফল", "সব সপ্তাহ", "প্রতিটি সংখ্যা একটি গল্প", "সামগ্রিক ফলাফল"],
      opens: "খুলতে বাকি", d: "দিন", h: "ঘণ্টা", m: "মিনিট", open: "এখন চালু", closed: "এই সপ্তাহ শেষ। ফলাফল «ফলাফল» ট্যাবে সংরক্ষিত।",
      teaserT: "মহা মোকাবিলা", teaser: "তৃতীয় সপ্তাহ আগের সবকিছু থেকে আলাদা: শাখাগুলো সরাসরি মুখোমুখি হবে, আর প্রতিদিন একজন নতুন তারকা জন্ম নেবে। সোমবার সকালে অ্যাপ খুলুন। তৈরি থাকুন! 🔥",
      close: "বন্ধ", wk: ["স১", "স২", "স৩", "স৪"], tot: "মোট", br: "শাখা", pts: "⭐ সপ্তাহ অনুযায়ী পয়েন্ট", rev: "💰 সপ্তাহ অনুযায়ী আয় (OMR)", hint: "সপ্তাহ ৩ ও ৪ শুরু হলে সংখ্যা আসবে।"
    }
  };
  const ICON = { w1: "🌱", w2: "⚡", w3: "🥊", all: "📊" };
  const GRAD = { w1: "linear-gradient(135deg,#6b7f7e,#9fb4b2)", w2: "linear-gradient(135deg,#155e5c,#2a9d9b)", w3: "linear-gradient(135deg,#8a3b12,#e08a2d)", all: "linear-gradient(135deg,#1e3a6e,#3d7fd1)" };
  const css = `.hb{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:-46px 0 14px;position:relative;z-index:5}
.hb.cp{margin:8px 0 12px}
.hb .t{position:relative;border:0;color:#fff;border-radius:20px;padding:16px 14px 14px;text-align:start;cursor:pointer;min-height:158px;display:flex;flex-direction:column;gap:4px;overflow:hidden;box-shadow:0 10px 24px rgba(16,48,47,.18);font-family:inherit;transition:transform .15s}
.hb .t:active{transform:scale(.97)}
.hb.cp .t{min-height:92px;padding:10px 12px;border-radius:14px}
.hb .t .ic{font-size:30px;line-height:1}.hb.cp .t .ic{font-size:20px}
.hb .t b{font-size:16.5px;font-weight:800;line-height:1.25}.hb.cp .t b{font-size:13.5px}
.hb .t small{opacity:.92;font-size:12.5px}.hb.cp .t small{font-size:11px}
.hb .t em{font-style:normal;font-size:12px;opacity:.95;margin-top:2px;line-height:1.45}.hb.cp .t em{display:none}
.hb .t .chip{margin-top:auto;align-self:flex-start;background:rgba(255,255,255,.22);padding:3px 10px;border-radius:99px;font-size:11.5px;font-weight:800}
.hb .t.lock{filter:saturate(.55) brightness(.92)}
.hb .t.lock::after{content:"🔒";position:absolute;top:10px;inset-inline-end:12px;font-size:22px}
.hb.cp .t.lock::after{font-size:15px;top:7px}
.hb .t.on{outline:3px solid var(--acc,#f2b544);outline-offset:2px}
.hb .t.glow{animation:hbg 2.2s ease-in-out infinite}
@keyframes hbg{0%,100%{box-shadow:0 10px 24px rgba(16,48,47,.18)}50%{box-shadow:0 0 0 4px rgba(255,214,120,.55),0 12px 28px rgba(16,48,47,.25)}}
.hbm{position:fixed;inset:0;background:rgba(10,25,25,.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:18px}
.hbm>div{background:#fff;color:#10302f;border-radius:22px;max-width:420px;width:100%;padding:22px 20px;text-align:center;line-height:1.9}
.hbm h3{font-size:19px;margin:6px 0 8px}.hbm button{margin-top:12px;border:0;background:#155e5c;color:#fff;padding:9px 22px;border-radius:12px;font-weight:800;font-family:inherit;cursor:pointer}
.hvt{width:100%;border-collapse:collapse;font-size:13px}.hvt th,.hvt td{padding:7px 6px;border-bottom:1px solid var(--line,#d6e9e7);text-align:center}.hvt th:first-child,.hvt td:first-child{text-align:start}.hvt th{background:var(--soft,#e7f4f3);font-weight:800}.hvt tr.tt td{font-weight:800;background:var(--soft,#e7f4f3)}.hvt tr.me td{background:#fff6dc;font-weight:800}`;
  function inject() { if (document.getElementById("cphcss")) return; const s = document.createElement("style"); s.id = "cphcss"; s.textContent = css; document.head.appendChild(s); }
  const L = lang => TX[lang] || TX.ar;
  function w3open(D) { const o = (D && D.config && D.config.w3open) || "2026-12-14T08:00:00+04:00"; return Date.now() >= Date.parse(o); }
  function w3ms(D) { const o = (D && D.config && D.config.w3open) || "2026-12-14T08:00:00+04:00"; return Date.parse(o) - Date.now(); }
  function cd(lang, ms) { const x = L(lang); if (ms <= 0) return x.open; const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), mm = m % 60; return `${x.opens} ${d ? d + " " + x.d + " " : ""}${h} ${x.h} ${mm} ${x.m}`; }
  function tiles(lang, D, o) {
    inject(); o = o || {}; const x = L(lang), op3 = w3open(D);
    const one = k => {
      const t = x[k], lock = k === "w1" || (k === "w3" && !op3), status = k === "w3" ? (op3 ? x.open : cd(lang, w3ms(D))) : t[3];
      return `<button class="t ${lock ? "lock" : ""} ${o.cur === k ? "on" : ""} ${k === "w2" || (k === "w3" && op3) ? "glow" : ""}" data-hub="${k}" style="background:${GRAD[k]}"><span class="ic">${ICON[k]}</span><b>${t[0]}</b><small>${t[1]}</small><em>${t[2]}</em><span class="chip" ${k === "w3" && !op3 ? 'data-cd="1"' : ""}>${status}</span></button>`;
    };
    return `<div class="hb ${o.compact ? "cp" : ""}">${["w1", "w2", "w3", "all"].map(one).join("")}</div>`;
  }
  function modal(html, lang) { const x = L(lang), m = document.createElement("div"); m.className = "hbm"; m.innerHTML = `<div>${html}<button>${x.close}</button></div>`; m.onclick = e => { if (e.target === m || e.target.tagName === "BUTTON") m.remove(); }; document.body.appendChild(m); }
  let tm;
  function bind(root, lang, D, h) {
    const x = L(lang);
    (root || document).querySelectorAll("[data-hub]").forEach(b => b.onclick = () => {
      const k = b.dataset.hub;
      if (k === "w1") return modal(`<div style="font-size:42px">🔒</div><h3>${x.w1[0]}</h3><p>${x.closed}</p>`, lang);
      if (k === "w3" && !w3open(D)) return modal(`<div style="font-size:42px">🥊</div><h3>${x.teaserT}</h3><p>${x.teaser}</p><p style="font-weight:800;color:#8a3b12">${cd(lang, w3ms(D))}</p>`, lang);
      (h[k] || h.w2)();
    });
    clearInterval(tm); tm = setInterval(() => { const c = document.querySelector("[data-cd]"); if (c) c.textContent = cd(lang, w3ms(D)); }, 30000);
  }
  function harvest(D, lang, myId, nameOf) {
    inject(); const x = L(lang), C = CP.calc(D), SS = CP.salesStats(D, CP.today()), R = SS.R, td = CP.today();
    const days = (w) => CP.range(w.from, w.to).filter(d => d <= td), f = v => Math.round(v).toLocaleString("en-US");
    const brs = (D.branches || []); const by = id => (C.byId && C.byId[id]) || (C.branches || []).find(b => b.id === id) || { byDay: {} };
    const nm = b => nameOf ? nameOf(b) : (b["name_" + lang] || b.name_ar || b.id);
    const row = (b, kind) => { const vals = WEEKS.map(w => days(w).reduce((s, d) => s + (kind === "p" ? ((by(b.id).byDay || {})[d] || 0) : (R.rev[b.id + "|" + d] || 0)), 0)); return { b, vals, tot: vals.reduce((a, c) => a + c, 0) }; };
    const table = kind => { const rs = brs.map(b => row(b, kind)).sort((a, c) => c.tot - a.tot); const colT = WEEKS.map((w, i) => rs.reduce((s, r) => s + r.vals[i], 0));
      return `<div style="overflow-x:auto"><table class="hvt"><tr><th>${x.br}</th>${x.wk.map(w => `<th>${w}</th>`).join("")}<th>${x.tot}</th></tr>${rs.map(r => `<tr class="${r.b.id === myId ? "me" : ""}"><td>${nm(r.b)}</td>${r.vals.map((v, i) => `<td>${WEEKS[i].from > td || (kind === "p" && !v) ? "—" : f(v)}</td>`).join("")}<td><b>${f(r.tot)}</b></td></tr>`).join("")}<tr class="tt"><td>${x.tot}</td>${colT.map((v, i) => `<td>${WEEKS[i].from > td || (kind === "p" && !v) ? "—" : f(v)}</td>`).join("")}<td>${f(colT.reduce((a, c) => a + c, 0))}</td></tr></table></div>`; };
    return `<div class="card"><h2>${x.pts}</h2>${table("p")}</div><div class="card"><h2>${x.rev}</h2>${table("r")}<p class="mut" style="margin:8px 0 0;font-size:12px">${x.hint}</p></div>`;
  }
  window.CPH = { tiles, bind, harvest, modal, w3open, WEEKS };
})();
