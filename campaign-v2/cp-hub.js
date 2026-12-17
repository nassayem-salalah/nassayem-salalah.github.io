/* cp-hub.js — قوالب الأسابيع (الموظفون + الإدارة) بتصميم ورسمة لكل قالب */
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
      w3: ["الدوري الكبير", "14 – 20 ديسمبر", "نادٍ لكل فرع، ومباراة كل يوم", "يفتح الاثنين"],
      w4: ["أسبوع الحصاد الكبير", "21 – 31 ديسمبر", "الختام الذي يليق بإنجازاتكم", "مغلق مؤقتاً · ترقبوا"],
      all: ["كل الأسابيع", "الشهر كاملاً", "الإيراد والأداء، رقم يحكي قصة", "لوحة الشهر"],
      opens: "يفتح بعد", d: "يوم", h: "ساعة", m: "دقيقة", open: "مفتوح الآن", closed: "هذا الأسبوع انتهى، وحكايته محفوظة في صندوق مغلق 🎁\nسيُفتح في الحفل الختامي… انتظروا المفاجأة!",
      teaserT: "الدوري الكبير", teaser: "شيء كبير قادم قريباً جداً! 🔥\nاللعبة كلها تتغير: منافسة جديدة، وكل يوم له معركة.\nجهّز فريقك ولا تفوّت اللحظة!",
      harvestT: "الحصاد الكبير يقترب 🌟", harvest: "من 21 إلى 31 ديسمبر… نصل معاً إلى خط النهاية.\nتحديات ومفاجآت وختام يليق بجهودكم.\nالتفاصيل ستُكشف قريباً… استعدوا!",
      w2c: ["انتهى · النتائج قريباً", "انتهى أسبوع الحسم 🔒\nنراجع كل الأرقام والتقرير بدقة،\nوتُعلن النتائج هنا قريباً. ترقبوها!"],
      close: "إغلاق", wk: ["أ1", "أ2", "أ3", "أ4"], tot: "المجموع", br: "الفرع", pts: "⭐ النقاط حسب الأسبوع", rev: "💰 الإيراد حسب الأسبوع (ر.ع)", hint: "الأسبوع الثالث والرابع يظهران بالأرقام عند بدئهما."
    },
    en: {
      w1: ["Launch Week", "1 – 6 Dec", "A strong start to build on", "Finished · Locked"],
      w2: ["Decisive Week", "7 – 13 Dec", "A mission a day, a decision each time", "Open now"],
      w3: ["The Grand League", "14 – 20 Dec", "A club for every branch, a match every day", "Opens Monday"],
      w4: ["The Grand Harvest", "21 – 31 Dec", "A finale worthy of your achievements", "Temporarily locked · Stay tuned"],
      all: ["All Weeks", "Whole month", "Revenue and results, every number tells a story", "Month board"],
      opens: "Opens in", d: "d", h: "h", m: "m", open: "Open now", closed: "This week is over, and its story is sealed in a locked box 🎁\nIt opens at the final celebration. Wait for the surprise!",
      teaserT: "The Grand League", teaser: "Something big is arriving very soon! 🔥\nThe whole game changes: a new competition, and every day is a battle.\nGet your team ready and do not miss the moment!",
      harvestT: "The Grand Harvest is near 🌟", harvest: "December 21–31… together, we reach the finish line.\nChallenges, surprises, and a finale worthy of your effort.\nDetails will be revealed soon. Get ready!",
      w2c: ["Over · results soon", "Decisive Week is over 🔒\nWe are checking every number and report,\nand the results will be announced here soon. Stay tuned!"],
      close: "Close", wk: ["W1", "W2", "W3", "W4"], tot: "Total", br: "Branch", pts: "⭐ Points by week", rev: "💰 Revenue by week (OMR)", hint: "Weeks 3 and 4 fill in when they start."
    },
    bn: {
      w1: ["যাত্রা সপ্তাহ", "১ – ৬ ডিসেম্বর", "শক্ত শুরু, এর ওপরেই গড়ব", "শেষ · বন্ধ"],
      w2: ["নিষ্পত্তি সপ্তাহ", "৭ – ১৩ ডিসেম্বর", "প্রতিদিন একটি মিশন", "এখন চালু"],
      w3: ["মহা লিগ", "১৪ – ২০ ডিসেম্বর", "প্রতি শাখা একটি ক্লাব, প্রতিদিন একটি ম্যাচ", "সোমবার খুলবে"],
      w4: ["মহা ফসল সপ্তাহ", "২১ – ৩১ ডিসেম্বর", "আপনাদের অর্জনের উপযুক্ত সমাপ্তি", "সাময়িকভাবে বন্ধ · অপেক্ষা করুন"],
      all: ["সব সপ্তাহ", "পুরো মাস", "আয় ও ফলাফল, প্রতিটি সংখ্যা একটি গল্প", "মাসের বোর্ড"],
      opens: "খুলতে বাকি", d: "দিন", h: "ঘণ্টা", m: "মিনিট", open: "এখন চালু", closed: "এই সপ্তাহ শেষ, তার গল্প একটি তালাবদ্ধ বাক্সে 🎁\nশেষ উৎসবে খুলবে। চমকের অপেক্ষায় থাকুন!",
      teaserT: "মহা লিগ", teaser: "খুব শিগগিরই বড় কিছু আসছে! 🔥\nপুরো খেলা বদলে যাবে: নতুন প্রতিযোগিতা, প্রতিদিন একটি লড়াই।\nদল তৈরি রাখুন, সকালটা মিস করবেন না!",
      harvestT: "মহা ফসলের সময় আসছে 🌟", harvest: "২১–৩১ ডিসেম্বর… একসাথে আমরা শেষ সীমায় পৌঁছাব।\nচ্যালেঞ্জ, চমক এবং আপনাদের প্রচেষ্টার যোগ্য সমাপ্তি।\nবিস্তারিত শীঘ্রই প্রকাশ করা হবে!",
      w2c: ["শেষ · ফল শিগগিরই", "নিষ্পত্তি সপ্তাহ শেষ 🔒\nআমরা সব সংখ্যা ও প্রতিবেদন যাচাই করছি,\nফল শিগগিরই এখানে ঘোষণা হবে। অপেক্ষায় থাকুন!"],
      close: "বন্ধ", wk: ["স১", "স২", "স৩", "স৪"], tot: "মোট", br: "শাখা", pts: "⭐ সপ্তাহ অনুযায়ী পয়েন্ট", rev: "💰 সপ্তাহ অনুযায়ী আয় (OMR)", hint: "সপ্তাহ ৩ ও ৪ শুরু হলে সংখ্যা আসবে।"
    }
  };
  /* رسومات SVG لكل قالب */
  const ART = {
    w1: `<svg class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="hs1" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
      <circle cx="176" cy="62" r="46" fill="url(#hs1)"/><circle cx="176" cy="62" r="19" fill="#fff1b8"/>
      <ellipse cx="60" cy="44" rx="34" ry="8" fill="#fff" opacity=".45"/><ellipse cx="84" cy="52" rx="26" ry="6" fill="#fff" opacity=".35"/><ellipse cx="205" cy="30" rx="22" ry="5" fill="#fff" opacity=".4"/>
      <path d="M0 110 Q40 78 85 100 T170 92 T240 104 V150 H0Z" fill="#5f9b8d" opacity=".75"/><path d="M0 124 Q50 98 100 118 T200 112 T240 120 V150 H0Z" fill="#2f6f66"/>
      <path d="M52 140 V118" stroke="#d9f2c4" stroke-width="3" stroke-linecap="round"/><path d="M52 124 C40 122 36 112 40 106 C50 106 54 114 52 124Z" fill="#9fdc7a"/><path d="M52 120 C64 118 68 108 64 102 C54 102 50 110 52 120Z" fill="#c4f08f"/></svg>`,
    w2: `<svg class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#fff"><circle cx="176" cy="64" r="56" opacity=".13" stroke-width="10"/><circle cx="176" cy="64" r="40" opacity=".2" stroke-width="8"/><circle cx="176" cy="64" r="24" opacity=".3" stroke-width="6"/></g><circle cx="176" cy="64" r="9" fill="#ffd36b"/>
      <path d="M0 40 L70 40 M0 58 L52 58 M0 76 L84 76 M10 94 L58 94" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".18"/>
      <polygon class="bolt" points="156,18 126,76 150,76 138,126 192,56 164,56 182,18" fill="#ffd36b"/><polygon points="156,18 126,76 150,76 138,126 192,56 164,56 182,18" fill="none" stroke="#fff3c4" stroke-width="2" opacity=".7"/></svg>`,
    w3: `<svg class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="hb3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient><linearGradient id="hc3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe083"/><stop offset="1" stop-color="#e7a21f"/></linearGradient></defs>
      <polygon points="30,0 8,110 70,110" fill="url(#hb3)"/><polygon points="210,0 170,110 232,110" fill="url(#hb3)"/>
      <g stroke="#fff" stroke-width="2" fill="none" opacity=".3"><rect x="14" y="108" width="212" height="46" rx="4"/><line x1="120" y1="108" x2="120" y2="154"/><circle cx="120" cy="131" r="14"/></g>
      <g class="cup"><path d="M96 34 H144 V56 C144 74 132 84 120 84 C108 84 96 74 96 56Z" fill="url(#hc3)"/><path d="M96 40 H82 C82 58 90 62 98 62 M144 40 H158 C158 58 150 62 142 62" fill="none" stroke="#f3b93a" stroke-width="5" stroke-linecap="round"/><rect x="114" y="84" width="12" height="14" fill="#e7a21f"/><rect x="100" y="98" width="40" height="9" rx="3" fill="#c98a1b"/><path d="M110 44 V62" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/></g>
      <path d="M52 96 V70 M52 70 L74 78 L52 86" stroke="#fff" stroke-width="2.5" fill="#ff8a65" opacity=".85"/><path d="M188 96 V70 M188 70 L166 78 L188 86" stroke="#fff" stroke-width="2.5" fill="#64b5f6" opacity=".85"/></svg>`,
    all: `<svg class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#8fb6ff" opacity=".28"><rect x="14" y="98" width="18" height="52" rx="3"/><rect x="40" y="84" width="18" height="66" rx="3"/><rect x="66" y="70" width="18" height="80" rx="3"/><rect x="92" y="90" width="18" height="60" rx="3"/><rect x="118" y="60" width="18" height="90" rx="3"/><rect x="144" y="48" width="18" height="102" rx="3"/><rect x="170" y="66" width="18" height="84" rx="3"/><rect x="196" y="38" width="18" height="112" rx="3"/></g>
      <polyline points="23,92 49,78 75,64 101,84 127,54 153,42 179,60 205,30" fill="none" stroke="#ffd36b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><g fill="#ffd36b"><circle cx="23" cy="92" r="4"/><circle cx="75" cy="64" r="4"/><circle cx="127" cy="54" r="4"/><circle cx="205" cy="30" r="5"/></g>
      <g fill="#fff" opacity=".22"><circle cx="30" cy="22" r="2.5"/><circle cx="46" cy="22" r="2.5"/><circle cx="62" cy="22" r="2.5"/><circle cx="30" cy="36" r="2.5"/><circle cx="46" cy="36" r="2.5"/><circle cx="62" cy="36" r="2.5"/></g></svg>`,
    w4: `<svg class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="harvestGlow"><stop stop-color="#ffe6a6" stop-opacity=".9"/><stop offset="1" stop-color="#ffe6a6" stop-opacity="0"/></radialGradient></defs><circle cx="184" cy="38" r="62" fill="url(#harvestGlow)"/><circle cx="184" cy="38" r="18" fill="#ffe3a0" opacity=".9"/><path d="M0 115 Q48 82 95 110 T190 96 T240 105 V150 H0Z" fill="#315f49"/><path d="M0 130 Q70 102 130 126 T240 118 V150 H0Z" fill="#173f36"/><g fill="#e8c77f"><path d="M42 132 Q50 100 68 82 Q71 111 55 133Z"/><path d="M58 133 Q65 104 88 92 Q84 119 65 135Z"/><path d="M185 130 Q191 96 211 78 Q214 109 198 132Z"/></g><g fill="#fff" opacity=".35"><circle cx="35" cy="34" r="2"/><circle cx="58" cy="22" r="3"/><circle cx="93" cy="45" r="2"/><circle cx="220" cy="70" r="2"/></g></svg>`
  };
  const SKIN = {
    w4: "background:linear-gradient(145deg,#173d34 0%,#397a58 48%,#c49a4d 100%)",
    w1: "background:linear-gradient(160deg,#f4b983 0%,#df8f78 38%,#4d8a83 100%)",
    w2: "background:linear-gradient(150deg,#0c4543 0%,#16817d 55%,#35b5a8 100%)",
    w3: "background:linear-gradient(155deg,#2c0f22 0%,#7b2a2a 45%,#d6741f 100%)",
    all: "background:linear-gradient(150deg,#0e1f45 0%,#244a9a 55%,#4a86e0 100%)"
  };
  const css = `.hb{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px 0 16px;position:relative;z-index:5}
.hb.big{margin:0;width:100%;max-width:980px}.hb.big .t{min-height:210px}
.hb.adm{margin:12px 0 14px;grid-template-columns:repeat(5,minmax(0,1fr))}
@media(max-width:820px){.hb.adm{grid-template-columns:repeat(2,minmax(0,1fr))}}
.hb .t{position:relative;isolation:isolate;border:0;color:#fff;border-radius:22px;padding:16px 15px 14px;text-align:start;cursor:pointer;min-height:176px;display:flex;flex-direction:column;gap:3px;overflow:hidden;box-shadow:0 12px 28px rgba(16,32,48,.22);font-family:inherit;transition:transform .18s,box-shadow .18s}
.hb .t::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(0,0,0,0) 30%,rgba(0,0,0,.55) 100%)}
.hb .t>*{position:relative;z-index:2}.hb .t>.art{position:absolute;z-index:0;inset:0;width:100%;height:100%}
.hb .t:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(16,32,48,.3)}.hb .t:active{transform:scale(.97)}
.hb.adm .t{min-height:128px;padding:11px 12px;border-radius:18px}
.hb .t b{font-size:18px;font-weight:800;line-height:1.25;margin-top:auto;text-shadow:0 2px 8px rgba(0,0,0,.35)}.hb.adm .t b{font-size:15px}
.hb .t small{opacity:.95;font-size:12.5px;text-shadow:0 1px 5px rgba(0,0,0,.4)}.hb.adm .t small{font-size:11px}
.hb .t em{font-style:normal;font-size:12px;opacity:.95;line-height:1.45;text-shadow:0 1px 5px rgba(0,0,0,.4)}.hb.adm .t em{display:none}
.hb .t .chip{align-self:flex-start;margin-top:6px;background:rgba(0,0,0,.42);color:#fff;backdrop-filter:blur(6px);padding:3px 11px;border-radius:99px;font-size:11.5px;font-weight:800;border:1px solid rgba(255,255,255,.4)}
.hb .t.lock::after{content:"🔒";position:absolute;z-index:4;top:9px;inset-inline-end:10px;width:34px;height:34px;border-radius:50%;background:rgba(0,0,0,.38);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;font-size:17px}
.hb .t.lock .art{filter:saturate(.75) brightness(.9)}
.hb .t.on{outline:3px solid #ffd36b;outline-offset:2px}
.hb .t.glow{animation:hbg 2.4s ease-in-out infinite}
@keyframes hbg{0%,100%{box-shadow:0 12px 28px rgba(16,32,48,.22)}50%{box-shadow:0 0 0 4px rgba(255,214,120,.5),0 14px 32px rgba(16,32,48,.3)}}
.hb .bolt{animation:hbf 1.8s ease-in-out infinite}@keyframes hbf{0%,100%{opacity:1}50%{opacity:.75}}
.hb .cup{animation:hbc 3s ease-in-out infinite}@keyframes hbc{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.hbm{position:fixed;inset:0;background:rgba(10,25,25,.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:18px}
.hbm>div{background:#fff;color:#10302f;border-radius:22px;max-width:420px;width:100%;padding:22px 20px;text-align:center;line-height:1.9}
.hbm h3{font-size:19px;margin:6px 0 8px}.hbm button{margin-top:12px;border:0;background:#155e5c;color:#fff;padding:9px 22px;border-radius:12px;font-weight:800;font-family:inherit;cursor:pointer}
.hvt{width:100%;border-collapse:collapse;font-size:13px}.hvt th,.hvt td{padding:7px 6px;border-bottom:1px solid var(--line,#d6e9e7);text-align:center}.hvt th:first-child,.hvt td:first-child{text-align:start}.hvt th{background:var(--soft,#e7f4f3);font-weight:800}.hvt tr.tt td{font-weight:800;background:var(--soft,#e7f4f3)}.hvt tr.me td{background:#fff6dc;font-weight:800}`;
  function inject() { if (document.getElementById("cphcss")) return; const s = document.createElement("style"); s.id = "cphcss"; s.textContent = css; document.head.appendChild(s); }
  const L = lang => TX[lang] || TX.ar;
  /* لا فتح تلقائي أبداً: الدوري يفتح فقط حين تضغط الإدارة «فتح الدوري للكل» (يُخزَّن في صف lgcfg) */
  const isOpen = D => String(CP.lgCfg(D).open) === "1";
  function w3open(D) { return isOpen(D); }
  function w3ms(D) { return isOpen(D) ? 0 : Infinity; }
  function cd(lang, ms) { const x = L(lang); if (ms <= 0) return x.open; if (ms === Infinity) return ({ ar: "ينتظر إشارة البداية ⏳", en: "Waiting for the start signal ⏳", bn: "শুরুর সংকেতের অপেক্ষায় ⏳" })[lang] || "⏳"; const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), mm = m % 60; return `${x.opens} ${d ? d + " " + x.d + " " : ""}${h} ${x.h} ${mm} ${x.m}`; }
  function tiles(lang, D, o) {
    inject(); o = o || {}; const x = L(lang), op3 = w3open(D);
    const w2done = CP.today() > "2026-12-13" && !o.adminOpenW2;
    const one = k => {
      const t = x[k], lock = k === "w1" && !o.adminOpenW1 || (k === "w2" && w2done) || (k === "w3" && !op3 && !o.adminOpenW3) || (k === "w4" && !o.adminOpenW4), status = k === "w3" ? (op3 ? x.open : cd(lang, w3ms(D))) : k === "w2" && w2done ? x.w2c[0] : t[3];
      return `<button class="t ${k} ${lock ? "lock" : ""} ${o.cur === k ? "on" : ""} ${(k === "w2" && !w2done) || (k === "w3" && op3) ? "glow" : ""}" data-hub="${k}" style="${SKIN[k]}">${ART[k]}<b>${t[0]}</b><small>${t[1]}</small><em>${t[2]}</em><span class="chip" ${k === "w3" && !op3 ? 'data-cd="1"' : ""}>${status}</span></button>`;
    };
    return `<div class="hb ${o.compact ? "adm" : ""} ${o.adm ? "big" : ""}">${(o.adm ? ["all", "w1", "w2", "w3", "w4"] : ["w1", "w2", "w3", "w4", "all"]).map(one).join("")}</div>`;
  }
  function modal(html, lang) { const x = L(lang), m = document.createElement("div"); m.className = "hbm"; m.innerHTML = `<div>${html}<button>${x.close}</button></div>`; m.onclick = e => { if (e.target === m || e.target.tagName === "BUTTON") m.remove(); }; document.body.appendChild(m); }
  let tm;
  function bind(root, lang, D, h) {
    const x = L(lang);
    (root || document).querySelectorAll("[data-hub]").forEach(b => b.onclick = () => {
      const k = b.dataset.hub;
      if (k === "w1" && !h.w1) return modal(`<div style="font-size:42px">🔒</div><h3>${x.w1[0]}</h3><p style="white-space:pre-line">${x.closed}</p>`, lang);
      if (k === "w2" && CP.today() > "2026-12-13" && !h.w3preview) return modal(`<div style="font-size:42px">🔒</div><h3>${x.w2[0]}</h3><p style="white-space:pre-line">${x.w2c[1]}</p>`, lang);
      if (k === "w3" && !w3open(D) && !h.w3preview) return modal(`<div style="font-size:46px">🏆🔥</div><h3>${x.teaserT}</h3><p style="white-space:pre-line">${x.teaser}</p><p style="font-weight:800;color:#8a3b12">${cd(lang, w3ms(D))}</p>`, lang);
      if (k === "w4" && !h.w4preview) return modal(`<div style="font-size:48px">🌟🏆🌾</div><h3>${x.harvestT}</h3><p style="white-space:pre-line">${x.harvest}</p><p style="font-weight:800;color:#b78a35">21 – 31 ديسمبر 2026</p>`, lang);
      (h[k] || h.w2)();
    });
    clearInterval(tm); tm = setInterval(() => { const c = document.querySelector("[data-cd]"); if (c) c.textContent = cd(lang, w3ms(D)); }, 30000);
  }
  function harvest(D, lang, myId, nameOf) {
    inject(); const x = L(lang), C = CP.calc(D), SS = CP.salesStats(D, CP.today()), R = SS.R, td = CP.today();
    const days = (w) => CP.range(w.from, w.to).filter(d => d <= td), f = v => Math.round(v).toLocaleString("en-US");
    const brs = (D.branches || []); const by = id => (C.byId && C.byId[id]) || { byDay: {} };
    const nm = b => nameOf ? nameOf(b) : (b["name_" + lang] || b.name_ar || b.id);
    const row = (b, kind) => { const vals = WEEKS.map(w => days(w).reduce((s, d) => s + (kind === "p" ? ((by(b.id).byDay || {})[d] || 0) : (R.rev[b.id + "|" + d] || 0)), 0)); return { b, vals, tot: vals.reduce((a, c) => a + c, 0) }; };
    const table = kind => { const rs = brs.map(b => row(b, kind)).sort((a, c) => c.tot - a.tot); const colT = WEEKS.map((w, i) => rs.reduce((s, r) => s + r.vals[i], 0)); const cell = (v, i) => WEEKS[i].from > td || (kind === "p" && !v) ? "—" : f(v);
      return `<div style="overflow-x:auto"><table class="hvt"><tr><th>${x.br}</th>${x.wk.map(w => `<th>${w}</th>`).join("")}<th>${x.tot}</th></tr>${rs.map(r => `<tr class="${r.b.id === myId ? "me" : ""}"><td>${nm(r.b)}</td>${r.vals.map((v, i) => `<td>${cell(v, i)}</td>`).join("")}<td><b>${f(r.tot)}</b></td></tr>`).join("")}<tr class="tt"><td>${x.tot}</td>${colT.map((v, i) => `<td>${cell(v, i)}</td>`).join("")}<td>${f(colT.reduce((a, c) => a + c, 0))}</td></tr></table></div>`; };
    return `<div class="card"><h2>${x.pts}</h2>${table("p")}</div><div class="card"><h2>${x.rev}</h2>${table("r")}<p class="mut" style="margin:8px 0 0;font-size:12px">${x.hint}</p></div>`;
  }
  window.CPH = { tiles, bind, harvest, modal, w3open, WEEKS };
})();
