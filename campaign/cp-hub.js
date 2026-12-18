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
      w4: ["الحصاد الكبير", "21 – 31 ديسمبر", "تتويج الأفضل قبل ختام الشهر", "قريباً"],
      w4q: ["🎁 مفاجأة الختام", "؟ ؟ ؟", "شيء كبير يُحضَّر لكم… انتظروا"], w4qt: "ما نقدر نكشف أكثر الآن 🤫\nكل نقطة تجمعونها من اليوم لها قيمة.\nواصلوا!", w4t: "شيء كبير يُحضَّر للختام! 🏆\nتتويج أفضل ثلاثة أندية يوم 31 ديسمبر.\nكل نقطة تُحسب من الآن… واصلوا!", w4from: "نقاط الدوري من", w4pv: "معاينة من 14 ديسمبر", w4rule: "الترتيب بنقاط الدوري، وعند التعادل يتقدم الأعلى تحقيقاً لهدف الشهر. يُكرَّم أفضل 3 يوم 31 ديسمبر.", w4club: "النادي", w4pts: "النقاط", w4tg: "هدف الشهر",
      all: ["كل الأسابيع", "الشهر كاملاً", "الإيراد والأداء، رقم يحكي قصة", "لوحة الشهر"],
      opens: "يفتح بعد", d: "يوم", h: "ساعة", m: "دقيقة", open: "مفتوح الآن", closed: "هذا الأسبوع انتهى، وحكايته محفوظة في صندوق مغلق 🎁\nسيُفتح في الحفل الختامي… انتظروا المفاجأة!",
      teaserT: "الدوري الكبير", teaser: "شيء كبير قادم قريباً جداً! 🔥\nاللعبة كلها تتغير: منافسة جديدة، وكل يوم له معركة.\nجهّز فريقك ولا تفوّت اللحظة!",
      w2c: ["انتهى · النتائج قريباً", "انتهى أسبوع الحسم 🔒\nنراجع كل الأرقام والتقرير بدقة،\nوتُعلن النتائج هنا قريباً. ترقبوها!"],
      close: "إغلاق", wk: ["أ1", "أ2", "أ3", "أ4"], tot: "المجموع", br: "الفرع", pts: "⭐ النقاط حسب الأسبوع", rev: "💰 الإيراد حسب الأسبوع (ر.ع)", hint: "الأسبوع الثالث والرابع يظهران بالأرقام عند بدئهما."
    },
    en: {
      w1: ["Launch Week", "1 – 6 Dec", "A strong start to build on", "Finished · Locked"],
      w2: ["Decisive Week", "7 – 13 Dec", "A mission a day, a decision each time", "Open now"],
      w3: ["The Grand League", "14 – 20 Dec", "A club for every branch, a match every day", "Opens Monday"],
      w4: ["The Big Harvest", "21 – 31 Dec", "Crowning the best before month end", "Soon"],
      w4q: ["🎁 The finale surprise", "? ? ?", "Something big is coming… stay tuned"], w4qt: "We can't reveal more yet 🤫\nEvery point you earn from today counts.\nKeep going!", w4t: "Something big is coming for the finale! 🏆\nThe top 3 clubs are crowned on 31 Dec.\nEvery point counts from now. Keep going!", w4from: "League points from", w4pv: "Preview from 14 Dec", w4rule: "Ranked by league points; ties go to the higher month-target achievement. Top 3 honoured on 31 Dec.", w4club: "Club", w4pts: "Points", w4tg: "Month target",
      all: ["All Weeks", "Whole month", "Revenue and results, every number tells a story", "Month board"],
      opens: "Opens in", d: "d", h: "h", m: "m", open: "Open now", closed: "This week is over, and its story is sealed in a locked box 🎁\nIt opens at the final celebration. Wait for the surprise!",
      teaserT: "The Grand League", teaser: "Something big is arriving very soon! 🔥\nThe whole game changes: a new competition, and every day is a battle.\nGet your team ready and do not miss the moment!",
      w2c: ["Over · results soon", "Decisive Week is over 🔒\nWe are checking every number and report,\nand the results will be announced here soon. Stay tuned!"],
      close: "Close", wk: ["W1", "W2", "W3", "W4"], tot: "Total", br: "Branch", pts: "⭐ Points by week", rev: "💰 Revenue by week (OMR)", hint: "Weeks 3 and 4 fill in when they start."
    },
    bn: {
      w1: ["যাত্রা সপ্তাহ", "১ – ৬ ডিসেম্বর", "শক্ত শুরু, এর ওপরেই গড়ব", "শেষ · বন্ধ"],
      w2: ["নিষ্পত্তি সপ্তাহ", "৭ – ১৩ ডিসেম্বর", "প্রতিদিন একটি মিশন", "এখন চালু"],
      w3: ["মহা লিগ", "১৪ – ২০ ডিসেম্বর", "প্রতি শাখা একটি ক্লাব, প্রতিদিন একটি ম্যাচ", "সোমবার খুলবে"],
      w4: ["মহা ফসল", "২১ – ৩১ ডিসেম্বর", "মাস শেষের আগে সেরাদের মুকুট", "শিগগিরই"],
      w4q: ["🎁 শেষের চমক", "? ? ?", "বড় কিছু আসছে… অপেক্ষা করুন"], w4qt: "এখন আর বলা যাবে না 🤫\nআজ থেকে প্রতিটি পয়েন্ট গুরুত্বপূর্ণ।\nচালিয়ে যান!", w4t: "ফাইনালের জন্য বড় কিছু আসছে! 🏆\n৩১ ডিসেম্বর সেরা ৩ ক্লাবকে সম্মান।\nপ্রতিটি পয়েন্ট গুরুত্বপূর্ণ।", w4from: "লিগ পয়েন্ট শুরু", w4pv: "১৪ ডিসেম্বর থেকে প্রিভিউ", w4rule: "লিগ পয়েন্টে র‍্যাঙ্ক; সমান হলে মাসিক লক্ষ্যে এগিয়ে থাকা ক্লাব। সেরা ৩ জনকে সম্মান ৩১ ডিসেম্বর।", w4club: "ক্লাব", w4pts: "পয়েন্ট", w4tg: "মাসিক লক্ষ্য",
      all: ["সব সপ্তাহ", "পুরো মাস", "আয় ও ফলাফল, প্রতিটি সংখ্যা একটি গল্প", "মাসের বোর্ড"],
      opens: "খুলতে বাকি", d: "দিন", h: "ঘণ্টা", m: "মিনিট", open: "এখন চালু", closed: "এই সপ্তাহ শেষ, তার গল্প একটি তালাবদ্ধ বাক্সে 🎁\nশেষ উৎসবে খুলবে। চমকের অপেক্ষায় থাকুন!",
      teaserT: "মহা লিগ", teaser: "খুব শিগগিরই বড় কিছু আসছে! 🔥\nপুরো খেলা বদলে যাবে: নতুন প্রতিযোগিতা, প্রতিদিন একটি লড়াই।\nদল তৈরি রাখুন, সকালটা মিস করবেন না!",
      w2c: ["শেষ · ফল শিগগিরই", "নিষ্পত্তি সপ্তাহ শেষ 🔒\nআমরা সব সংখ্যা ও প্রতিবেদন যাচাই করছি,\nফল শিগগিরই এখানে ঘোষণা হবে। অপেক্ষায় থাকুন!"],
      close: "বন্ধ", wk: ["স১", "স২", "স৩", "স৪"], tot: "মোট", br: "শাখা", pts: "⭐ সপ্তাহ অনুযায়ী পয়েন্ট", rev: "💰 সপ্তাহ অনুযায়ী আয় (OMR)", hint: "সপ্তাহ ৩ ও ৪ শুরু হলে সংখ্যা আসবে।"
    }
  };
  /* رسومات SVG لكل قالب */
  const ART = {
    w4: `<svg class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#fff" opacity=".16"><circle cx="38" cy="30" r="3"/><circle cx="196" cy="24" r="2.5"/><circle cx="210" cy="70" r="2"/><circle cx="24" cy="86" r="2"/></g><g class="cup" fill="#fff6c8" stroke="#fff" stroke-width="2"><path d="M96 34h48v26c0 16-10 26-24 26s-24-10-24-26z" opacity=".95"/><path d="M96 40H80c0 14 6 22 18 24M144 40h16c0 14-6 22-18 24" fill="none" stroke-width="5"/><rect x="112" y="86" width="16" height="14"/><rect x="100" y="100" width="40" height="8" rx="3"/></g></svg>`,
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
      <g fill="#fff" opacity=".22"><circle cx="30" cy="22" r="2.5"/><circle cx="46" cy="22" r="2.5"/><circle cx="62" cy="22" r="2.5"/><circle cx="30" cy="36" r="2.5"/><circle cx="46" cy="36" r="2.5"/><circle cx="62" cy="36" r="2.5"/></g></svg>`
  };
  const SKIN = {
    w1: "background:linear-gradient(160deg,#f4b983 0%,#df8f78 38%,#4d8a83 100%)",
    w2: "background:linear-gradient(150deg,#0c4543 0%,#16817d 55%,#35b5a8 100%)",
    w3: "background:linear-gradient(155deg,#2c0f22 0%,#7b2a2a 45%,#d6741f 100%)",
    w4: "background:linear-gradient(155deg,#3b2a05 0%,#a8741a 48%,#f5c542 100%)",
    all: "background:linear-gradient(150deg,#0e1f45 0%,#244a9a 55%,#4a86e0 100%)"
  };
  const css = `.hb{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px 0 16px;position:relative;z-index:5}
.hb.big{margin:0;width:100%;max-width:980px}.hb.big .t{min-height:210px}
.hb.adm{margin:12px 0 14px;grid-template-columns:repeat(5,1fr)}
@media(max-width:900px){.hb.adm{grid-template-columns:1fr 1fr}}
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
.hcr{display:grid;gap:8px}.hr{display:grid;grid-template-columns:34px 1fr 52px 52px;align-items:center;gap:6px;background:#f6faf9;border-radius:14px;padding:10px 12px;transition:transform .2s}.hr.top{background:linear-gradient(90deg,#fff6dc,#fffdf5);border:1px solid #f0d58a}.hr.me{outline:2px solid #155e5c}.hr .mk{font-size:20px;text-align:center}.hr .pt{font-weight:900;text-align:center;color:#155e5c}.hr .tg{font-size:12px;text-align:center;color:#6b7d7a}.hr:hover{transform:translateX(-3px)}.hbm{animation:hbfade .22s ease}@keyframes hbfade{from{opacity:0}to{opacity:1}}.hbm>div{animation:hbpop .25s ease}@keyframes hbpop{from{transform:translateY(14px) scale(.96);opacity:0}to{transform:none;opacity:1}}.hcr2{display:grid;gap:6px}.hcr2 .hh,.hcr2 .hr2{display:grid;grid-template-columns:30px 1.5fr repeat(4,1fr);gap:4px;align-items:center;text-align:center;font-size:13px}.hcr2 .hh{color:#6b7d7a;font-size:11px;font-weight:800}.hcr2 .hh small{display:block;opacity:.7}.hr2{background:#f6faf9;border-radius:14px;padding:9px 8px;transition:transform .2s}.hr2 b{text-align:start}.hr2.top{background:linear-gradient(90deg,#fff6dc,#fffdf5);border:1px solid #f0d58a}.hr2.me{outline:2px solid #155e5c}.hr2 .mk{font-size:19px}.hr2 .tt{font-weight:900;color:#155e5c;font-size:15px}.hr2:hover{transform:translateX(-3px)}.hax{margin:8px 0;padding:10px 12px;background:#f6faf9;border-radius:14px}.hax p{margin:4px 0 0;font-size:13px;line-height:1.8;color:#2a4543}.hol{margin:6px 0;padding-inline-start:20px;font-size:13px;line-height:1.9}.hin{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #e7f0ee;font-size:13.5px}.hin b{color:#a8741a}.hvt{width:100%;border-collapse:collapse;font-size:13px}.hvt th,.hvt td{padding:7px 6px;border-bottom:1px solid var(--line,#d6e9e7);text-align:center}.hvt th:first-child,.hvt td:first-child{text-align:start}.hvt th{background:var(--soft,#e7f4f3);font-weight:800}.hvt tr.tt td{font-weight:800;background:var(--soft,#e7f4f3)}.hvt tr.me td{background:#fff6dc;font-weight:800}`;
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
      let t = x[k]; const lock = k === "w1" && !o.adminOpenW1 || (k === "w4" && !hvOpen(D) && !o.adminOpenW4) || (k === "w2" && w2done) || (k === "w3" && !op3 && !o.adminOpenW3), status = k === "w4" ? (hvOpen(D) ? x.open : t[3]) : k === "w3" ? (op3 ? x.open : cd(lang, w3ms(D))) : k === "w2" && w2done ? x.w2c[0] : t[3];
      if (k === "w4" && lock && x.w4q) t = [x.w4q[0], x.w4q[1], x.w4q[2], t[3]]; // مقفل على الموظفين: تشويق فقط بدون اسم أو تاريخ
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
      if (k === "w4" && !hvOpen(D) && !h.w3preview) return modal(`<div style="font-size:46px">🎁</div><h3>${x.w4q[0]}</h3><p style="white-space:pre-line">${x.w4qt}</p>`, lang);
      if (k === "w3" && !w3open(D) && !h.w3preview) return modal(`<div style="font-size:46px">🏆🔥</div><h3>${x.teaserT}</h3><p style="white-space:pre-line">${x.teaser}</p><p style="font-weight:800;color:#8a3b12">${cd(lang, w3ms(D))}</p>`, lang);
      (h[k] || h.w2)();
    });
    clearInterval(tm); tm = setInterval(() => { const c = document.querySelector("[data-cd]"); if (c) c.textContent = cd(lang, w3ms(D)); }, 30000);
  }
  /* ====== الحصاد الكبير: نظام نقاط مستقل (50 إيراد + 30 مبادرات + 20 تميز) ====== */
  const HV = { from: "2026-12-21", to: "2026-12-31", base: "2026-12-20" };
  const HT = {
    ar: { t: "الحصاد الكبير", sub: "21 – 31 ديسمبر · ختامها مسك", msg: "كل عميل فرصة، وكل مبادرة إنجاز، وكل يوم يقرّبنا من الهدف.\nالحصاد لمن يعمل، والإنجاز لمن يستحق.", rank: "الترتيب", club: "النادي", rev: "الإيراد", ini: "المبادرات", ops: "التميز", tot: "المجموع", of: "من 100", pre: "لم يبدأ العد بعد — يبدأ 21 ديسمبر", pv: "معاينة بأرقام 14–17 ديسمبر (تجريبية)", pvOff: "إيقاف المعاينة", pvOn: "👁️ معاينة بأرقام حقيقية سابقة", lockedT: "🎁 مفاجأة الختام", lockedP: "ما نقدر نكشف أكثر الآن 🤫\nكل نقطة تجمعونها من اليوم لها قيمة.\nستُفتح قريباً.",
      how: "كيف نحسب؟", axes: [["💰 الإيراد — 50 نقطة", "نسبة تحقيق هدف الفرع للفترة 21–31 = إيرادك في الفترة ÷ هدفك (المتبقي من هدف الشهر بعد 20 ديسمبر). النقاط = 50 × النسبة ÷ 120%، وأقصاها 50 عند 120% فأكثر. السعادة نستو ثابتة 100%."], ["🤝 المبادرات — 30 نقطة", "مجموع نقاط مبادراتك المعتمدة في الفترة (بعد اعتماد الإدارة فقط). صاحب الأعلى يأخذ 30، والبقية بالنسبة له (مع حد أدنى 20 نقطة مبادرات لتفادي الظلم في البداية)."], ["⭐ التميز — 20 نقطة", "التزامك اليومي: أيام سجّلت فيها مبادرة معتمدة واحدة على الأقل ÷ أيام الفترة المنقضية × 20. تلقائي من النظام، بلا تقييم شخصي."]],
      tie: "عند التعادل: ① الأعلى نسبة تحقيق للإيراد ② الأعلى نقاط مبادرات ③ الأعلى تميزاً. وإن استمر التعادل تحسمه الإدارة.", prize: "🏆 الجوائز: شهادة تقدير لأفضل 3 أندية يوم 31 ديسمبر، وأي هدية يقرّها المدير. النقاط للمنافسة ولا تتحول لمبالغ.", rules: ["لا تُحتسب إلا الإيرادات الفعلية من النظام المعتمد.", "لا تُحتسب مبادرة غير معتمدة أو مرفوضة أو معلّقة.", "لا يُنقل إيراد بين الفروع دون توثيق.", "عوقد مربع ب ضمن عوقد.", "النتائج لا تظهر إلا بعد مراجعة الإدارة وإطلاقها صباح اليوم التالي.", "لا يُعدَّل شيء بعد الاعتماد دون سجل وموافقة."], flow: ["كل صباح: تحدّث الإدارة الإيراد من نت سويت.", "خلال اليوم: سجّل مبادراتك بالإثبات.", "الإدارة تعتمد وتراجع.", "صباح اليوم التالي: تُطلق النتائج وتظهر هنا."], ihead: "مبادرات الحصاد الجديدة", ihint: "تظهر للموظفين عند فتح الحصاد، وتُسجَّل من «سجّل مبادرة» كالمعتاد.", my: "فرعك", nores: "لا نتائج معلنة بعد" },
    en: { t: "The Big Harvest", sub: "21 – 31 Dec · Khitamuha Misk", msg: "Every customer is a chance, every initiative an achievement, every day brings us closer.\nThe harvest is for those who work.", rank: "Rank", club: "Club", rev: "Revenue", ini: "Initiatives", ops: "Excellence", tot: "Total", of: "of 100", pre: "Counting starts 21 Dec", pv: "Preview with 14–17 Dec numbers (test)", pvOff: "Stop preview", pvOn: "👁️ Preview with past real numbers", lockedT: "🎁 The finale surprise", lockedP: "We can't reveal more yet 🤫\nEvery point you earn from today counts.\nIt opens soon.",
      how: "How it is scored", axes: [["💰 Revenue — 50 pts", "Target achievement for 21–31 Dec = your period revenue ÷ your target (what is left of the month target after 20 Dec). Points = 50 × achievement ÷ 120%, max 50 at 120%+. Saada Nostro is fixed at 100%."], ["🤝 Initiatives — 30 pts", "Total points of your approved initiatives in the period (after management approval only). The leader gets 30, others proportionally (floor of 20 points to be fair early on)."], ["⭐ Excellence — 20 pts", "Daily commitment: days with at least one approved initiative ÷ elapsed days × 20. Automatic, no personal rating."]],
      tie: "Ties: ① higher revenue achievement ② more initiative points ③ higher excellence. Still tied: management decides.", prize: "🏆 Prizes: certificate for the top 3 clubs on 31 Dec, plus any gift approved by the GM. Points are for competition only, not money.", rules: ["Only actual revenue from the approved system counts.", "Unapproved, rejected or pending initiatives do not count.", "No moving revenue between branches without documentation.", "Awqad Square B is part of Awqad.", "Results appear only after management review and release next morning.", "Nothing changes after approval without a log and approval."], flow: ["Every morning: management updates revenue from NetSuite.", "During the day: log your initiatives with proof.", "Management reviews and approves.", "Next morning: results are released and shown here."], ihead: "New Harvest initiatives", ihint: "They appear when the Harvest opens and are logged as usual.", my: "Your branch", nores: "No announced results yet" },
    bn: { t: "মহা ফসল", sub: "২১ – ৩১ ডিসেম্বর · খিতামুহা মিস্ক", msg: "প্রতিটি গ্রাহক একটি সুযোগ, প্রতিটি উদ্যোগ একটি অর্জন।\nফসল তাদের জন্য যারা কাজ করে।", rank: "র‍্যাঙ্ক", club: "ক্লাব", rev: "আয়", ini: "উদ্যোগ", ops: "শ্রেষ্ঠত্ব", tot: "মোট", of: "১০০ এর মধ্যে", pre: "২১ ডিসেম্বর থেকে গণনা শুরু", pv: "১৪–১৭ ডিসেম্বরের সংখ্যায় প্রিভিউ (পরীক্ষামূলক)", pvOff: "প্রিভিউ বন্ধ", pvOn: "👁️ আগের আসল সংখ্যায় প্রিভিউ", lockedT: "🎁 শেষের চমক", lockedP: "এখন আর বলা যাবে না 🤫\nআজ থেকে প্রতিটি পয়েন্ট গুরুত্বপূর্ণ।\nশিগগিরই খুলবে।",
      how: "কীভাবে হিসাব", axes: [["💰 আয় — ৫০ পয়েন্ট", "২১–৩১ ডিসেম্বরের লক্ষ্য অর্জন = সময়কালের আয় ÷ আপনার লক্ষ্য (২০ ডিসেম্বরের পর মাসিক লক্ষ্যের বাকি অংশ)। পয়েন্ট = ৫০ × অর্জন ÷ ১২০%, সর্বোচ্চ ৫০। সাদা নস্ত্রো ১০০% স্থির।"], ["🤝 উদ্যোগ — ৩০ পয়েন্ট", "সময়কালে অনুমোদিত উদ্যোগের মোট পয়েন্ট (শুধু অনুমোদনের পর)। সর্বোচ্চজন ৩০ পায়, বাকিরা অনুপাতে (শুরুতে ন্যায্যতার জন্য ন্যূনতম ২০)।"], ["⭐ শ্রেষ্ঠত্ব — ২০ পয়েন্ট", "দৈনিক প্রতিশ্রুতি: যেদিন অন্তত একটি অনুমোদিত উদ্যোগ ছিল ÷ অতিবাহিত দিন × ২০। স্বয়ংক্রিয়।"]],
      tie: "সমান হলে: ① আয় অর্জন বেশি ② উদ্যোগ পয়েন্ট বেশি ③ শ্রেষ্ঠত্ব বেশি। তবুও সমান হলে ব্যবস্থাপনা সিদ্ধান্ত নেবে।", prize: "🏆 পুরস্কার: ৩১ ডিসেম্বর সেরা ৩ ক্লাবকে সার্টিফিকেট, আর জিএম অনুমোদিত উপহার। পয়েন্ট শুধু প্রতিযোগিতার জন্য।", rules: ["শুধু অনুমোদিত সিস্টেমের প্রকৃত আয় গণনা হবে।", "অননুমোদিত, প্রত্যাখ্যাত বা অপেক্ষমাণ উদ্যোগ গণনা হবে না।", "প্রমাণ ছাড়া শাখার মধ্যে আয় স্থানান্তর নয়।", "আওকাদ স্কয়ার বি আওকাদের অংশ।", "ফল পরদিন সকালে পর্যালোচনার পর প্রকাশ হবে।", "অনুমোদনের পর লগ ও অনুমতি ছাড়া পরিবর্তন নয়।"], flow: ["প্রতি সকালে ব্যবস্থাপনা আয় আপডেট করে।", "দিনে প্রমাণসহ উদ্যোগ নথিভুক্ত করুন।", "ব্যবস্থাপনা যাচাই ও অনুমোদন করে।", "পরদিন সকালে ফল প্রকাশ।"], ihead: "নতুন ফসল উদ্যোগ", ihint: "মহা ফসল খুললে দেখা যাবে, আগের মতোই নথিভুক্ত করুন।", my: "আপনার শাখা", nores: "এখনও ফল ঘোষণা হয়নি" }
  };
  const hvOpen = D => String(CP.lgCfg(D).hv) === "1";
  function hvCompute(D, adm, pv) {
    const cfg = CP.lgCfg(D), rel = cfg.rel || {}, td = CP.today(), mg = cfg.merge && typeof cfg.merge === "object" && !Array.isArray(cfg.merge) ? cfg.merge : { b8: "b4" };
    const from = pv ? "2026-12-14" : HV.from, to = pv ? "2026-12-17" : HV.to, base = pv ? "2026-12-13" : HV.base, tot = CP.range(from, to).length;
    const days = CP.range(from, to).filter(d => d < td && (adm || pv || rel[d]));
    const n = days.length, R = CP.revenue(D).rev, ids = ((CPL.compute(D, {}).table) || []).map(s => s.id), club = id => mg[id] || id;
    const bs = {}; (D.branches || []).forEach(b => bs[b.id] = b);
    const sum = (id, d1, d2) => CP.range(d1, d2).reduce((s, d) => s + Object.keys(bs).filter(k => club(k) === id).reduce((q, k) => q + (R[k + "|" + d] || 0), 0), 0);
    const monthly = id => Object.keys(bs).filter(k => club(k) === id).reduce((q, k) => q + (Number(bs[k].monthly) || 0), 0);
    const pts = {}, act = {}; ids.forEach(i => { pts[i] = 0; act[i] = {}; });
    (D.entries || []).forEach(e => { const d = String(e.date).slice(0, 10), c = club(e.branchId); if (e.status === "ok" && days.includes(d) && !CPL.SYS(e.refId) && e.refId !== "lgcfg" && pts[c] !== undefined) { pts[c] += Number(e.pts) || 0; act[c][d] = 1; } });
    const mx = Math.max(20, ...ids.map(i => pts[i]));
    const rows = ids.map(id => { let tgt = monthly(id) - sum(id, "2026-12-01", base); if (!(tgt > 0)) tgt = monthly(id) / 31 * tot; const nostro = id === "b7", pct = nostro ? 1 : (n && tgt ? sum(id, days[0], days[n - 1]) / (tgt * n / tot) : 0), rv = n ? 50 * Math.min(pct / 1.2, 1) : 0, io = n ? 30 * pts[id] / mx : 0, op = n ? 20 * Object.keys(act[id]).length / n : 0; return { id, pct, pts: pts[id], rv, io, op, total: rv + io + op }; })
      .sort((a, b) => b.total - a.total || b.pct - a.pct || b.pts - a.pts || b.op - a.op);
    return { rows, n, tot, from, to };
  }
  function crown(D, lang, myId, nameOf, o) {
    inject(); o = o || {}; const x = HT[lang] || HT.ar, adm = !!o.adm, pv = !!window.__hvPv;
    if (!adm && !hvOpen(D)) return `<div class="card hcrown"><h2>🔒 ${x.lockedT}</h2><p style="white-space:pre-line;line-height:1.9">${x.lockedP}</p></div>`;
    const r = hvCompute(D, adm, pv), nm = id => { const b = (D.branches || []).find(z => z.id === id) || {}; return nameOf ? nameOf(b) : (b["name_" + lang] || b.name_ar || id); }, med = ["🥇", "🥈", "🥉"], f = v => (Math.round(v * 10) / 10);
    const head = `<div class="card hcrown" style="background:linear-gradient(150deg,#3b2a05,#a8741a);color:#fff"><h2 style="color:#ffe9a8">🏆 ${x.t}</h2><div style="opacity:.9;font-size:13px">${x.sub}</div><p style="white-space:pre-line;line-height:1.9;margin:10px 0 0">${x.msg}</p></div>`;
    const pvb = adm ? `<div style="margin:10px 0"><button class="btn sec sm" id="hvpv">${pv ? x.pvOff : x.pvOn}</button>${pv ? ` <span class="mut" style="font-size:12px">${x.pv}</span>` : ""}</div>` : "";
    const tbl = `<div class="card hcrown"><h2>${x.rank}</h2>${r.n ? "" : `<p class="mut">${HV.from > CP.today() ? x.pre : x.nores}</p>`}<div class="hcr2"><div class="hh"><span></span><span>${x.club}</span><span>${x.rev}<small>/50</small></span><span>${x.ini}<small>/30</small></span><span>${x.ops}<small>/20</small></span><span>${x.tot}<small>/100</small></span></div>${r.rows.map((s, i) => `<div class="hr2 ${i < 3 && r.n ? "top" : ""} ${s.id === myId ? "me" : ""}"><span class="mk">${r.n ? (med[i] || i + 1) : "·"}</span><b>${nm(s.id)}</b><span>${f(s.rv)}</span><span>${f(s.io)}</span><span>${f(s.op)}</span><span class="tt">${f(s.total)}</span></div>`).join("")}</div></div>`;
    const how = `<div class="card hcrown"><h2>📘 ${x.how}</h2>${x.axes.map(a => `<div class="hax"><b>${a[0]}</b><p>${a[1]}</p></div>`).join("")}<div class="hax"><b>⚖️</b><p>${x.tie}</p></div><div class="hax"><b>🎁</b><p>${x.prize}</p></div></div>`;
    const fl = `<div class="card hcrown"><h2>🔄 ${lang === "en" ? "How we work" : lang === "bn" ? "কাজের পদ্ধতি" : "طريقة العمل"}</h2><ol class="hol">${x.flow.map(z => `<li>${z}</li>`).join("")}</ol><h2 style="margin-top:14px">🛡️ ${lang === "en" ? "Fair play" : lang === "bn" ? "ন্যায্যতা" : "ضوابط النزاهة"}</h2><ul class="hol">${x.rules.map(z => `<li>${z}</li>`).join("")}</ul></div>`;
    const acts = (D.actions || []).filter(a => /^hv_/.test(a.id)), nl = a => (lang === "en" ? a.en : lang === "bn" ? a.bn : a.ar) || a.ar;
    const ini = acts.length ? `<div class="card hcrown"><h2>⚡ ${x.ihead}</h2><p class="mut" style="font-size:12px;margin:0 0 8px">${x.ihint}</p>${acts.map(a => `<div class="hin"><span>${nl(a)}</span><b>+${a.pts}</b></div>`).join("")}</div>` : "";
    return head + pvb + tbl + how + fl + ini;
  }
  function crownBind(root, rerender) { const b = (root || document).querySelector("#hvpv"); if (b) b.onclick = () => { window.__hvPv = !window.__hvPv; rerender(); }; }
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
  window.CPH = { tiles, bind, harvest, crown, crownBind, hvOpen, modal, w3open, WEEKS };
})();
