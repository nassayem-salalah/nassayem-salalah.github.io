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
  /* ====== الحصاد الكبير: نظام نقاط مستقل (60 إيراد + 25 مبادرات + 15 أيام الهدف) ====== */
  const HV = { from: "2026-12-21", to: "2026-12-31", base: "2026-12-20", cer: "2026-12-31" };
  /* أوزان النقاط: 60 إيراد + 25 مبادرات + 15 أيام الهدف (بقرار علي 20 ديسمبر) */
  const HW = { rv: 60, io: 25, op: 15 };
  const HT = {
    ar: { t: "الحصاد الكبير", sub: "21 – 31 ديسمبر · ختامها مسك", msg: "كل عميل فرصة، وكل مبادرة إنجاز، وكل يوم يقرّبنا من الهدف.\nالحصاد لمن يعمل، والإنجاز لمن يستحق.", rank: "الترتيب", club: "النادي", rev: "الإيراد", ini: "المبادرات", ops: "أيام الهدف", tot: "المجموع", of: "من 100", pre: "لم يبدأ العد بعد — يبدأ 21 ديسمبر", pv: "معاينة بأرقام 14–17 ديسمبر (تجريبية)", pvOff: "إيقاف المعاينة", pvOn: "👁️ معاينة بأرقام حقيقية سابقة", lockedT: "🎁 مفاجأة الختام", lockedP: "ما نقدر نكشف أكثر الآن 🤫\nكل نقطة تجمعونها من اليوم لها قيمة.\nستُفتح قريباً.",
      how: "كيف نحسب؟", axes: [["💰 الإيراد — 60 نقطة", "نسبة تحقيق هدف الفرع للفترة 21–31 = إيرادك في الفترة ÷ هدفك (المتبقي من هدف الشهر بعد 20 ديسمبر). النقاط = 60 × النسبة ÷ 120%، وأقصاها 60 عند 120% فأكثر. السعادة نستو ثابتة 100%."], ["🤝 المبادرات — 25 نقطة", "نفس طريقة الدوري الكبير، ونوعان:\n📣 عزز المبيعات (لفرعك): تواصل، نشر، تقييمات، شركات، تحصيل، تمديد...\n🤝 عزز التعاون (لفرع آخر): ترشيح ضيف، مساندة، والفرع المستلم يسجّل «استلمنا مساعدة».\nالمبادرة تتكرر في اليوم وكل مرة بإثباتها، ولا تُحسب إلا بعد اعتماد الإدارة. مساعدة الحصيلة أو الوادي تُحسب ×2. الحجوزات لا تدخل هنا لأنها محسوبة في الإيراد.\nمجموع النوعين: صاحب الأعلى يأخذ 25، والبقية بالنسبة له (مع حد أدنى 20 نقطة لتفادي الظلم في البداية)."], ["🎯 أيام الهدف — 15 نقطة", "كم يوم حقق فيه فرعك هدفه اليومي من الإيراد ÷ أيام الحصاد المحسوبة × 15. الهدف اليومي = هدف فرعك في الحصاد ÷ 11 يوماً، وتشوفه في بطاقة فرعك. تلقائي من أرقام النظام، بلا تقييم شخصي. السعادة نستو محققة كل يوم."]],
      tie: "عند التعادل: ① الأعلى نسبة تحقيق للإيراد ② الأعلى نقاط مبادرات ③ الأكثر أيام هدف. وإن استمر التعادل تحسمه الإدارة.", prize: "🏆 الجوائز: شهادة تقدير لأفضل 3 أندية يوم 31 ديسمبر، وأي هدية يقرّها المدير. النقاط للمنافسة ولا تتحول لمبالغ.", rules: ["لا تُحتسب إلا الإيرادات الفعلية من النظام المعتمد.", "لا تُحتسب مبادرة غير معتمدة أو مرفوضة أو معلّقة.", "لا يُنقل إيراد بين الفروع دون توثيق.", "عوقد مربع ب ضمن عوقد.", "النتائج لا تظهر إلا بعد مراجعة الإدارة وإطلاقها صباح اليوم التالي.", "لا يُعدَّل شيء بعد الاعتماد دون سجل وموافقة."], flow: ["كل صباح: تحدّث الإدارة الإيراد من نت سويت.", "خلال اليوم: سجّل مبادراتك بالإثبات.", "الإدارة تعتمد وتراجع.", "صباح اليوم التالي: تُطلق النتائج وتظهر هنا."], ihead: "مبادرات الحصاد الجديدة", ihint: "تظهر للموظفين عند فتح الحصاد، وتُسجَّل من «سجّل مبادرة» كالمعتاد.", my: "فرعك", nores: "لا نتائج معلنة بعد",
      dayN: "اليوم {a} من {b}", startsIn: "يبدأ بعد {n}", ended: "🏁 انتهى الحصاد · النتائج النهائية", cer: "🎉 الحفل الختامي", cerIn: "بعد {n} · 31 ديسمبر", cerToday: "اليوم!", ach: "تحقيق الهدف",
      myT: "فرعك الآن", rankOf: "المركز {r} من {n}", lead: "👑 أنت في الصدارة، حافظ عليها كل يوم.", gapT: "يفصلك عن «{c}» (المركز {r}) {g} نقطة.", routeT: "أقرب طريق للصعود (تقريباً):", rRev: "💰 إيراد إضافي بنحو {v} ر.ع", rIni: "🤝 نقاط مبادرات معتمدة إضافية بنحو {v}", rOr: "أو ", rOps: "🎯 وحقق هدفك اليومي كل يوم لتبقى نقاط أيام الهدف كاملة",
      podT: "🏆 منصة التتويج", heroesT: "⭐ نجم كل يوم", heroesP: "الفرع الأعلى تحقيقاً لهدفه اليومي من الإيراد (نستو خارج المقارنة لأن نسبتها ثابتة).",
      guideT: "📘 دليل الحصاد: الطريقة والسياسات", gIdea: "💡 الفكرة باختصار", idea: "11 يوماً (21 – 31 ديسمبر) يتنافس فيها كل نادٍ على 100 نقطة: 60 للإيراد، و25 للمبادرات، و15 لأيام الهدف. الترتيب يتحدّث كل صباح بعد مراجعة الإدارة، وأفضل 3 أندية تُتوّج يوم 31 ديسمبر.", gEx: "🧮 مثال محسوب", ex: "نادٍ هدفه في الحصاد 3,300 ر.ع وحقق 3,630 (110%) ← الإيراد = 60 × 110 ÷ 120 = 55\nمبادراته المعتمدة 40 نقطة (28 عزز المبيعات + 12 عزز التعاون) وأعلى نادٍ 50 ← المبادرات = 25 × 40 ÷ 50 = 20\nحقق هدفه اليومي في 9 أيام من 10 ← أيام الهدف = 15 × 9 ÷ 10 = 13.5\nالمجموع = 88.5 من 100", gFlow: "🔄 يومك في الحصاد", gRules: "🛡️ ضوابط النزاهة", gTie: "⚖️ عند التعادل", gPrize: "🎁 الجوائز", gAppeal: "📝 الاعتراض والمراجعة", appeal: "عندك ملاحظة على رقم أو مبادرة؟ بلّغ مشرفك خلال 24 ساعة من ظهور النتيجة ومعك الإثبات. الإدارة تراجع وتردّ، وقرارها بعد المراجعة نهائي ويُسجَّل في السجل.", iniN: "{n} مبادرة", todayT: "🎯 تحدي اليوم", needD: "ولتكمل هدف الحصاد كاملاً تحتاج <b>{v} ر.ع</b> يومياً", doneT: "🎉 حققت هدف الحصاد كاملاً. كل ريال الآن يرفع نسبتك حتى 120%.", yday: "آخر يوم معلن ({d}): حققت <b>{p}</b> من هدفك اليومي", up: "↑ أفضل من اليوم قبله، واصل.", dn: "↓ أقل من اليوم قبله، واليوم فرصتك لتتجاوزه.", beat: "التحدي: تجاوز رقمك في آخر يوم، وسجّل مبادرة معتمدة واحدة على الأقل.", strk: "🔥 أيام هدف متتالية: {n}", strk0: "🔥 حقق هدفك اليومي اليوم لتبدأ سلسلتك وتكسب نقاط أيام الهدف.", dayT: "🎯 هدف اليوم: <b>{v} ر.ع</b>، حققه وتكسب «يوم هدف».", split: "📣 عزز المبيعات: {a} نقطة · 🤝 عزز التعاون: {b} نقطة", kS: "📣 عزز المبيعات (لفرعك)", kC: "🤝 عزز التعاون (لفرع آخر، ومساعدة الحصيلة أو الوادي ×2)", daily: ["اليوم الأول: البداية القوية نصف الطريق.", "كل عميل اليوم خطوة نحو المنصة.", "الترتيب يتغير كل صباح، وغداً قد تكون في القمة.", "حقق هدفك اليومي اليوم، فكل يوم هدف نقاط.", "منتصف الطريق: ارفع رقمك عن أمس.", "الفرق الكبيرة تُصنع في الأيام الأخيرة.", "اتصال بضيف سابق قد يكون حجز اليوم.", "بقيت 4 أيام: كل ريال يفرق في الترتيب.", "3 أيام على الحفل: حافظ على سلسلتك.", "قبل الأخير: اجعل اليوم أقوى أيامك.", "اليوم الأخير: ختامها مسك 🏆"] },
    en: { t: "The Big Harvest", sub: "21 – 31 Dec · Khitamuha Misk", msg: "Every customer is a chance, every initiative an achievement, every day brings us closer.\nThe harvest is for those who work.", rank: "Rank", club: "Club", rev: "Revenue", ini: "Initiatives", ops: "Target days", tot: "Total", of: "of 100", pre: "Counting starts 21 Dec", pv: "Preview with 14–17 Dec numbers (test)", pvOff: "Stop preview", pvOn: "👁️ Preview with past real numbers", lockedT: "🎁 The finale surprise", lockedP: "We can't reveal more yet 🤫\nEvery point you earn from today counts.\nIt opens soon.",
      how: "How it is scored", axes: [["💰 Revenue — 60 pts", "Target achievement for 21–31 Dec = your period revenue ÷ your target (what is left of the month target after 20 Dec). Points = 60 × achievement ÷ 120%, max 60 at 120%+. Saada Nostro is fixed at 100%."], ["🤝 Initiatives — 25 pts", "Same rules as the Grand League, with two kinds:\n📣 Boost sales (your branch): outreach, posts, reviews, companies, collections, extensions...\n🤝 Boost cooperation (another branch): referring a guest, helping out; the branch that received help logs «We received help».\nAn initiative can be repeated in a day, each time with proof, and counts only after management approval. Help to Hasila or Wadi counts ×2. Bookings are not counted here because they are already in revenue.\nBoth kinds added together: the leader gets 25, others proportionally (floor of 20 points to be fair early on)."], ["🎯 Target days — 15 pts", "Days your branch hit its daily revenue target ÷ counted Harvest days × 15. Daily target = your Harvest target ÷ 11 days, shown on your branch card. Automatic from system numbers, no personal rating. Saada Nostro counts as hit every day."]],
      tie: "Ties: ① higher revenue achievement ② more initiative points ③ more target days. Still tied: management decides.", prize: "🏆 Prizes: certificate for the top 3 clubs on 31 Dec, plus any gift approved by the GM. Points are for competition only, not money.", rules: ["Only actual revenue from the approved system counts.", "Unapproved, rejected or pending initiatives do not count.", "No moving revenue between branches without documentation.", "Awqad Square B is part of Awqad.", "Results appear only after management review and release next morning.", "Nothing changes after approval without a log and approval."], flow: ["Every morning: management updates revenue from NetSuite.", "During the day: log your initiatives with proof.", "Management reviews and approves.", "Next morning: results are released and shown here."], ihead: "New Harvest initiatives", ihint: "They appear when the Harvest opens and are logged as usual.", my: "Your branch", nores: "No announced results yet",
      dayN: "Day {a} of {b}", startsIn: "Starts in {n} days", ended: "🏁 The Harvest is over · final results", cer: "🎉 Final ceremony", cerIn: "in {n} days · 31 Dec", cerToday: "Today!", ach: "Target achievement",
      myT: "Your branch now", rankOf: "Rank {r} of {n}", lead: "👑 You are in the lead. Keep it every day.", gapT: "{g} points behind «{c}» (rank {r}).", routeT: "Quickest way up (approx.):", rRev: "💰 About {v} OMR more revenue", rIni: "🤝 about {v} more approved initiative points", rOr: "or ", rOps: "🎯 and hit your daily target every day to keep full target-day points",
      podT: "🏆 The podium", heroesT: "⭐ Star of each day", heroesP: "The branch with the highest achievement of its daily revenue target (Nesto is left out because its rate is fixed).",
      guideT: "📘 Harvest guide: how it works and the rules", gIdea: "💡 The idea", idea: "11 days (21 – 31 Dec) where every club competes for 100 points: 60 for revenue, 25 for initiatives and 15 for target days. The ranking updates every morning after management review, and the top 3 clubs are crowned on 31 Dec.", gEx: "🧮 Worked example", ex: "Club target 3,300 OMR, achieved 3,630 (110%) → revenue = 60 × 110 ÷ 120 = 55\nApproved initiatives 40 pts (28 boost sales + 12 boost cooperation), top club 50 → initiatives = 25 × 40 ÷ 50 = 20\nHit the daily target on 9 of 10 days → target days = 15 × 9 ÷ 10 = 13.5\nTotal = 88.5 of 100", gFlow: "🔄 Your day in the Harvest", gRules: "🛡️ Fair play", gTie: "⚖️ Ties", gPrize: "🎁 Prizes", gAppeal: "📝 Objections", appeal: "Something wrong with a number or an initiative? Tell your supervisor within 24 hours of the result, with proof. Management reviews and replies, and its decision after review is final and logged.", iniN: "{n} initiatives", todayT: "🎯 Today's challenge", needD: "To finish the full Harvest target you need <b>{v} OMR</b> a day", doneT: "🎉 You've hit the full Harvest target. Every rial now lifts you toward 120%.", yday: "Last released day ({d}): you hit <b>{p}</b> of your daily target", up: "↑ Better than the day before. Keep going.", dn: "↓ Below the day before. Today is your chance to beat it.", beat: "The challenge: beat your last day and log at least one approved initiative.", strk: "🔥 Target days in a row: {n}", strk0: "🔥 Hit today's daily target to start your streak and earn target-day points.", dayT: "🎯 Today's target: <b>{v} OMR</b>. Hit it to earn a «target day».", split: "📣 Boost sales: {a} pts · 🤝 Boost cooperation: {b} pts", kS: "📣 Boost sales (your branch)", kC: "🤝 Boost cooperation (another branch; help to Hasila or Wadi ×2)", daily: ["Day one: a strong start is half the way.", "Every guest today is a step toward the podium.", "The ranking changes every morning. Tomorrow you could be on top.", "Hit today's target: every target day is points.", "Halfway: beat yesterday's number.", "Big gaps are made in the last days.", "A call to a past guest could be today's booking.", "4 days left: every rial moves the ranking.", "3 days to the ceremony: keep your streak.", "Second to last: make today your best day.", "The last day: finish strong 🏆"] },
    bn: { t: "মহা ফসল", sub: "২১ – ৩১ ডিসেম্বর · খিতামুহা মিস্ক", msg: "প্রতিটি গ্রাহক একটি সুযোগ, প্রতিটি উদ্যোগ একটি অর্জন।\nফসল তাদের জন্য যারা কাজ করে।", rank: "র‍্যাঙ্ক", club: "ক্লাব", rev: "আয়", ini: "উদ্যোগ", ops: "লক্ষ্যের দিন", tot: "মোট", of: "১০০ এর মধ্যে", pre: "২১ ডিসেম্বর থেকে গণনা শুরু", pv: "১৪–১৭ ডিসেম্বরের সংখ্যায় প্রিভিউ (পরীক্ষামূলক)", pvOff: "প্রিভিউ বন্ধ", pvOn: "👁️ আগের আসল সংখ্যায় প্রিভিউ", lockedT: "🎁 শেষের চমক", lockedP: "এখন আর বলা যাবে না 🤫\nআজ থেকে প্রতিটি পয়েন্ট গুরুত্বপূর্ণ।\nশিগগিরই খুলবে।",
      how: "কীভাবে হিসাব", axes: [["💰 আয় — ৬০ পয়েন্ট", "২১–৩১ ডিসেম্বরের লক্ষ্য অর্জন = সময়কালের আয় ÷ আপনার লক্ষ্য (২০ ডিসেম্বরের পর মাসিক লক্ষ্যের বাকি অংশ)। পয়েন্ট = ৬০ × অর্জন ÷ ১২০%, সর্বোচ্চ ৬০। সাদা নস্ত্রো ১০০% স্থির।"], ["🤝 উদ্যোগ — ২৫ পয়েন্ট", "গ্র্যান্ড লিগের একই নিয়ম, দুই ধরন:\n📣 বিক্রি বাড়াও (নিজের শাখা): যোগাযোগ, পোস্ট, রিভিউ, কোম্পানি, আদায়, মেয়াদ বাড়ানো...\n🤝 সহযোগিতা বাড়াও (অন্য শাখা): অতিথি সুপারিশ, সহায়তা; যে শাখা সাহায্য পেল সে «সাহায্য পেয়েছি» লগ করে।\nএকই উদ্যোগ দিনে একাধিকবার, প্রতিবার প্রমাণসহ, শুধু অনুমোদনের পর গণ্য। আল-হাসিলা বা আল-ওয়াদিকে সাহায্য ×২। বুকিং এখানে গণ্য নয় কারণ তা আয়ে আছে।\nদুই ধরনের মোট: সর্বোচ্চজন ২৫ পায়, বাকিরা অনুপাতে (শুরুতে ন্যূনতম ২০)।"], ["🎯 লক্ষ্যের দিন — ১৫ পয়েন্ট", "যে কয়দিন শাখা দৈনিক আয়ের লক্ষ্য পূরণ করেছে ÷ গণনাকৃত দিন × ১৫। দৈনিক লক্ষ্য = মহা ফসলের লক্ষ্য ÷ ১১ দিন, শাখার কার্ডে দেখা যায়। সিস্টেম থেকে স্বয়ংক্রিয়। সাদা নস্ত্রো প্রতিদিন পূরণ ধরা হয়।"]],
      tie: "সমান হলে: ① আয় অর্জন বেশি ② উদ্যোগ পয়েন্ট বেশি ③ লক্ষ্যের দিন বেশি। তবুও সমান হলে ব্যবস্থাপনা সিদ্ধান্ত নেবে।", prize: "🏆 পুরস্কার: ৩১ ডিসেম্বর সেরা ৩ ক্লাবকে সার্টিফিকেট, আর জিএম অনুমোদিত উপহার। পয়েন্ট শুধু প্রতিযোগিতার জন্য।", rules: ["শুধু অনুমোদিত সিস্টেমের প্রকৃত আয় গণনা হবে।", "অননুমোদিত, প্রত্যাখ্যাত বা অপেক্ষমাণ উদ্যোগ গণনা হবে না।", "প্রমাণ ছাড়া শাখার মধ্যে আয় স্থানান্তর নয়।", "আওকাদ স্কয়ার বি আওকাদের অংশ।", "ফল পরদিন সকালে পর্যালোচনার পর প্রকাশ হবে।", "অনুমোদনের পর লগ ও অনুমতি ছাড়া পরিবর্তন নয়।"], flow: ["প্রতি সকালে ব্যবস্থাপনা আয় আপডেট করে।", "দিনে প্রমাণসহ উদ্যোগ নথিভুক্ত করুন।", "ব্যবস্থাপনা যাচাই ও অনুমোদন করে।", "পরদিন সকালে ফল প্রকাশ।"], ihead: "নতুন ফসল উদ্যোগ", ihint: "মহা ফসল খুললে দেখা যাবে, আগের মতোই নথিভুক্ত করুন।", my: "আপনার শাখা", nores: "এখনও ফল ঘোষণা হয়নি",
      dayN: "দিন {a} / {b}", startsIn: "{n} দিন পর শুরু", ended: "🏁 মহা ফসল শেষ · চূড়ান্ত ফল", cer: "🎉 সমাপনী অনুষ্ঠান", cerIn: "{n} দিন পর · ৩১ ডিসেম্বর", cerToday: "আজ!", ach: "লক্ষ্য অর্জন",
      myT: "আপনার শাখা এখন", rankOf: "{n} এর মধ্যে {r} নম্বর", lead: "👑 আপনি শীর্ষে। প্রতিদিন ধরে রাখুন।", gapT: "«{c}» ({r} নম্বর) থেকে {g} পয়েন্ট পিছিয়ে।", routeT: "উপরে ওঠার দ্রুত পথ (আনুমানিক):", rRev: "💰 প্রায় {v} OMR বেশি আয়", rIni: "🤝 প্রায় {v} অনুমোদিত উদ্যোগ পয়েন্ট", rOr: "অথবা ", rOps: "🎯 আর প্রতিদিন দৈনিক লক্ষ্য পূরণ করুন, লক্ষ্যের দিনের পয়েন্ট পূর্ণ থাকবে",
      podT: "🏆 বিজয় মঞ্চ", heroesT: "⭐ প্রতিদিনের তারকা", heroesP: "দৈনিক আয় লক্ষ্যের সর্বোচ্চ অর্জনকারী শাখা (নস্ত্রোর হার স্থির, তাই বাদ)।",
      guideT: "📘 মহা ফসল নির্দেশিকা: পদ্ধতি ও নিয়ম", gIdea: "💡 সংক্ষেপে", idea: "১১ দিন (২১ – ৩১ ডিসেম্বর), প্রতিটি ক্লাব ১০০ পয়েন্টের জন্য প্রতিযোগিতা করে: আয় ৬০, উদ্যোগ ২৫, লক্ষ্যের দিন ১৫। প্রতি সকালে যাচাইয়ের পর র‍্যাঙ্ক আপডেট হয়, আর ৩১ ডিসেম্বর সেরা ৩ ক্লাবকে মুকুট দেওয়া হয়।", gEx: "🧮 উদাহরণ", ex: "লক্ষ্য ৩,৩০০ OMR, অর্জন ৩,৬৩০ (১১০%) → আয় = ৬০ × ১১০ ÷ ১২০ = ৫৫\nঅনুমোদিত উদ্যোগ ৪০ (বিক্রি ২৮ + সহযোগিতা ১২), সর্বোচ্চ ক্লাব ৫০ → উদ্যোগ = ২৫ × ৪০ ÷ ৫০ = ২০\n১০ দিনের ৯ দিনে দৈনিক লক্ষ্য পূরণ → লক্ষ্যের দিন = ১৫ × ৯ ÷ ১০ = ১৩.৫\nমোট = ১০০ এর মধ্যে ৮৮.৫", gFlow: "🔄 মহা ফসলে আপনার দিন", gRules: "🛡️ ন্যায্যতা", gTie: "⚖️ সমান হলে", gPrize: "🎁 পুরস্কার", gAppeal: "📝 আপত্তি ও পর্যালোচনা", appeal: "কোনো সংখ্যা বা উদ্যোগে ভুল? ফল প্রকাশের ২৪ ঘণ্টার মধ্যে প্রমাণসহ সুপারভাইজারকে জানান। ব্যবস্থাপনা যাচাই করে উত্তর দেবে, আর যাচাইয়ের পর সিদ্ধান্ত চূড়ান্ত ও লগে থাকবে।", iniN: "{n} উদ্যোগ", todayT: "🎯 আজকের চ্যালেঞ্জ", needD: "পুরো লক্ষ্য পূরণে প্রতিদিন দরকার <b>{v} OMR</b>", doneT: "🎉 পুরো লক্ষ্য অর্জিত। এখন প্রতিটি রিয়াল আপনাকে ১২০% এর দিকে নেয়।", yday: "সর্বশেষ প্রকাশিত দিন ({d}): দৈনিক লক্ষ্যের <b>{p}</b>", up: "↑ আগের দিনের চেয়ে ভালো, চালিয়ে যান।", dn: "↓ আগের দিনের চেয়ে কম, আজ ছাড়িয়ে যাওয়ার সুযোগ।", beat: "চ্যালেঞ্জ: গতদিনকে ছাড়িয়ে যান এবং অন্তত একটি অনুমোদিত উদ্যোগ দিন।", strk: "🔥 টানা লক্ষ্যের দিন: {n}", strk0: "🔥 আজ দৈনিক লক্ষ্য পূরণ করে ধারা শুরু করুন।", dayT: "🎯 আজকের লক্ষ্য: <b>{v} OMR</b>, পূরণ করলে একটি «লক্ষ্যের দিন»।", split: "📣 বিক্রি বাড়াও: {a} · 🤝 সহযোগিতা বাড়াও: {b}", kS: "📣 বিক্রি বাড়াও (নিজের শাখা)", kC: "🤝 সহযোগিতা বাড়াও (অন্য শাখা; আল-হাসিলা বা আল-ওয়াদি ×২)", daily: ["প্রথম দিন: ভালো শুরু মানে অর্ধেক পথ।", "আজকের প্রতিটি অতিথি মঞ্চের দিকে এক ধাপ।", "প্রতি সকালে র‍্যাঙ্ক বদলায়, কাল আপনি শীর্ষে থাকতে পারেন।", "আজ দৈনিক লক্ষ্য পূরণ করুন, প্রতিটি লক্ষ্যের দিন মানে পয়েন্ট।", "অর্ধেক পথ: গতকালের সংখ্যা ছাড়িয়ে যান।", "বড় ব্যবধান শেষ দিনগুলোতে তৈরি হয়।", "পুরনো অতিথিকে একটি কল আজকের বুকিং হতে পারে।", "আর ৪ দিন: প্রতিটি রিয়াল র‍্যাঙ্ক বদলায়।", "অনুষ্ঠানের ৩ দিন বাকি: ধারা ধরে রাখুন।", "শেষের আগের দিন: আজকে সেরা দিন করুন।", "শেষ দিন: সুন্দর সমাপ্তি 🏆"] }
  };
  const hvOpen = D => String(CP.lgCfg(D).hv) === "1";
  const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => (o[k] !== undefined ? o[k] : ""));
  const esc = s => (CP.esc ? CP.esc(s) : String(s));
  const r1 = v => Math.round(v * 10) / 10;
  const dW = (n, lang) => lang !== "ar" ? n : n === 1 ? "يوم واحد" : n === 2 ? "يومين" : n <= 10 ? n + " أيام" : n + " يوماً";
  const dDiff = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 864e5);
  function hvCompute(D, adm, pv) {
    const cfg = CP.lgCfg(D), rel = cfg.rel || {}, td = CP.today(), mg = cfg.merge && typeof cfg.merge === "object" && !Array.isArray(cfg.merge) ? cfg.merge : { b8: "b4" };
    const from = pv ? "2026-12-14" : HV.from, to = pv ? "2026-12-17" : HV.to, base = pv ? "2026-12-13" : HV.base, tot = CP.range(from, to).length;
    const days = CP.range(from, to).filter(d => d < td && (adm || pv || rel[d]));
    const n = days.length, R = CP.revenue(D).rev, ids = ((CPL.compute(D, {}).table) || []).map(s => s.id), club = id => mg[id] || id;
    const bs = {}; (D.branches || []).forEach(b => bs[b.id] = b);
    const members = id => Object.keys(bs).filter(k => club(k) === id);
    const dayRev = (id, d) => members(id).reduce((q, k) => q + (R[k + "|" + d] || 0), 0);
    const sum = (id, d1, d2) => CP.range(d1, d2).reduce((s, d) => s + dayRev(id, d), 0);
    const monthly = id => members(id).reduce((q, k) => q + (Number(bs[k].monthly) || 0), 0);
    /* المبادرات بنفس قواعد الدوري الكبير: 📣 عزز المبيعات + 🤝 عزز التعاون، المعتمد فقط، تتكرر في اليوم، مساعدة فروع المساندة ×2، والحجوزات والبنود الآلية لا تدخل */
    const pts = {}, pi = {}, pc = {}, act = {}, am = {}, help = cfg.help || ["b1", "b6"], cx = cfg.cx || {}, cids = CPL.COOP_IDS || []; ids.forEach(i => { pts[i] = 0; pi[i] = 0; pc[i] = 0; act[i] = {}; }); (D.actions || []).forEach(a => am[a.id] = a);
    const kind = id => { id = id || ""; if (CPL.SYS(id) || id === "lgcfg") return ""; if (cids.includes(id) || (am[id] && am[id].cat === "coop")) return "c"; const k = am[id] ? am[id].cat : /^c_/.test(id) ? "auto" : "init"; return k === "book" || (k === "auto" && id !== "c_list10") ? "" : "s"; };
    (D.entries || []).forEach(e => { const d = String(e.date).slice(0, 10), c = club(e.branchId), k = e.status === "ok" && days.includes(d) && pts[c] !== undefined ? kind(e.refId) : ""; if (!k) return;
      const p = (Number(e.pts) || 0) * (k === "c" && cx[e.id] && help.includes(cx[e.id].t) ? 2 : 1); pts[c] += p; if (k === "c") pc[c] += p; else pi[c] += p; act[c][d] = 1; });
    const mx = Math.max(20, ...ids.map(i => pts[i]));
    const rows = ids.map(id => {
      let tgt = monthly(id) - sum(id, "2026-12-01", base); if (!(tgt > 0)) tgt = monthly(id) / 31 * tot;
      const nostro = id === "b7", tgtP = tgt * n / tot, rev = days.reduce((s, d) => s + dayRev(id, d), 0), daily = {};
      days.forEach(d => { daily[d] = tgt ? dayRev(id, d) / (tgt / tot) : 0; });
      const pct = nostro ? 1 : (n && tgt ? rev / tgtP : 0), rv = n ? HW.rv * Math.min(pct / 1.2, 1) : 0, io = n ? HW.io * pts[id] / mx : 0, hitd = days.filter(d => nostro || daily[d] >= 1), ad = hitd.length, op = n ? HW.op * ad / n : 0; /* أيام الهدف: أيام حقق فيها الفرع هدفه اليومي من الإيراد */
      return { id, pct, pts: pts[id], pi: pi[id], pc: pc[id], rv, io, op, total: rv + io + op, rev, tgt, tgtP, ad, daily, nostro, hitd, actd: Object.keys(act[id]).sort() };
    }).sort((a, b) => b.total - a.total || b.pct - a.pct || b.pts - a.pts || b.op - a.op);
    return { rows, n, tot, from, to, days, mx };
  }
  /* أقرب طريق لتجاوز النادي الأعلى مباشرة (تقديري) */
  function hvRoute(r, i) {
    const s = r.rows[i], up = r.rows[i - 1]; if (!s || !up) return null;
    const gap = up.total - s.total + 0.1, o = { gap, up };
    if (!s.nostro && s.tgtP > 0 && s.rv + gap <= HW.rv) o.omr = gap * 1.2 * s.tgtP / HW.rv;
    if (s.io + gap <= HW.io && r.mx > 0) o.pts = Math.ceil(gap * r.mx / HW.io);
    return o;
  }
  const HCSS = `.hvh{position:relative;overflow:hidden;border:0;color:#fff;background:linear-gradient(150deg,#2e2003 0%,#8a5d0f 45%,#d9a52c 100%)}
.hvh::after{content:"";position:absolute;inset:-40% -10% auto auto;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,170,.35),rgba(255,236,170,0) 70%);pointer-events:none}
.hvh h2{color:#ffe9a8;font-size:22px}.hvh .hvs{opacity:.92;font-size:13px}.hvh p{white-space:pre-line;line-height:1.9;margin:10px 0 0}
.hvchips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.hvchips span{background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.35);border-radius:99px;padding:4px 12px;font-size:12.5px;font-weight:800}
.hvprog{height:8px;border-radius:99px;background:rgba(255,255,255,.22);margin-top:12px;overflow:hidden}.hvprog i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#ffe9a8,#fff)}
.hvme{border:2px solid #e3bd5a;background:linear-gradient(180deg,#fffaf0,#fff)}.hvme .top{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.hvme .md{font-size:38px;line-height:1}.hvme .tt{font-size:30px;font-weight:900;color:#8a5d0f}.hvme .tt small{font-size:13px;color:#86683a;font-weight:700}
.hvbars{display:grid;gap:8px;margin:12px 0 4px}.hvbar{display:grid;grid-template-columns:96px 1fr 62px;gap:8px;align-items:center;font-size:13px}.hvbar .tr{height:10px;border-radius:99px;background:#f3e6c4;overflow:hidden}.hvbar .tr i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#c98a12,#f2c14e)}.hvbar b{text-align:end;color:#5b3c06}
.hvtip{margin-top:10px;background:#fbf3df;border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.9}.hvtip ul{margin:2px 0 0;padding-inline-start:18px}
.hvpod{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:10px;align-items:end;margin-top:8px}.hvpod .p{border-radius:18px 18px 10px 10px;text-align:center;padding:12px 8px;color:#fff;box-shadow:0 10px 22px rgba(60,40,5,.18)}
.hvpod .p .m{font-size:34px}.hvpod .p b{display:block;font-size:15px;margin-top:2px}.hvpod .p .v{font-size:22px;font-weight:900;margin-top:4px}.hvpod .p small{opacity:.9;font-size:11.5px}
.hvpod .p1{min-height:180px;background:linear-gradient(160deg,#8a5d0f,#e7b23a)}.hvpod .p2{min-height:150px;background:linear-gradient(160deg,#5c6670,#a9b4bd)}.hvpod .p3{min-height:128px;background:linear-gradient(160deg,#6d3d12,#c27a3a)}
.hvpct{display:block;font-size:10.5px;color:#86683a;font-weight:700}
.hvdays{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 8px}.hvdays div{flex:0 0 auto;min-width:112px;background:#fbf3df;border:1px solid #efdcae;border-radius:14px;padding:8px 10px;text-align:center;font-size:12px}.hvdays b{display:block;font-size:13.5px;color:#5b3c06;margin:2px 0}.hvdays em{font-style:normal;font-weight:900;color:#8a5d0f}
.hvg details{border:1px solid #efdcae;border-radius:14px;margin:8px 0;background:#fffdf7}.hvg summary{cursor:pointer;padding:11px 14px;font-weight:800;list-style:none}.hvg summary::-webkit-details-marker{display:none}.hvg summary::after{content:"＋";float:inline-end;color:#a8741a}.hvg details[open] summary::after{content:"－"}
.hvg .in{padding:0 14px 12px;font-size:13.5px;line-height:1.95;white-space:pre-line}.hvg .in ol,.hvg .in ul{margin:0;padding-inline-start:20px;white-space:normal}
.hvadm .ctl{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;margin-top:12px}.hvadm .ctl button{border:1px solid #efdcae;background:#fffaf0;border-radius:14px;padding:12px;text-align:start;font-family:inherit;cursor:pointer;color:#3a2405}.hvadm .ctl button b{display:block;font-size:14px}.hvadm .ctl button small{color:#86683a;font-size:12px}.hvadm .ctl button:hover{background:#fbefd2}.hvadm .ctl button.main{background:linear-gradient(150deg,#8a5d0f,#d9a52c);color:#fff;border:0}.hvadm .ctl button.main small{color:#fff3d0}.hvadm .ctl button.red{background:#fff1f0;border-color:#f3c2bd}
.hvst{display:inline-block;border-radius:99px;padding:3px 12px;font-size:12.5px;font-weight:800}.hvst.on{background:#e3f6ea;color:#1f7a44}.hvst.off{background:#fff3d6;color:#8a5d0f}
.hvplan{display:grid;gap:8px}.hvplan div{display:grid;grid-template-columns:118px 1fr;gap:10px;font-size:13px;line-height:1.8;padding:8px 10px;background:#fffaf0;border-radius:12px}.hvplan b{color:#8a5d0f}
.hvc{position:fixed;inset:0;z-index:1000;background:radial-gradient(circle at 50% 30%,#4a3306,#140d01 75%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;overflow:auto}
.hvc h1{color:#ffe9a8;font-size:clamp(26px,5vw,48px);margin:0}.hvc .s{opacity:.85;margin:6px 0 22px;font-size:clamp(14px,2vw,20px)}
.hvc .stage{display:flex;gap:18px;align-items:flex-end;justify-content:center;flex-wrap:wrap;min-height:300px}
.hvc .cd{width:min(260px,80vw);border-radius:22px;padding:22px 14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,233,168,.35);animation:hvrise .7s cubic-bezier(.2,1.4,.4,1) both}
.hvc .cd .m{font-size:64px}.hvc .cd b{display:block;font-size:clamp(20px,3vw,30px);margin-top:6px}.hvc .cd .v{font-size:clamp(28px,4vw,44px);font-weight:900;color:#ffe9a8}.hvc .cd small{opacity:.8}
.hvc .cd.g1{order:2;transform-origin:bottom;padding:34px 16px;background:linear-gradient(160deg,rgba(231,178,58,.35),rgba(255,255,255,.08));box-shadow:0 0 60px rgba(255,214,120,.45)}.hvc .cd.g2{order:1}.hvc .cd.g3{order:3}
.hvc .nx{margin-top:26px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.hvc .nx button{border:0;border-radius:14px;padding:12px 24px;font:800 16px inherit;font-family:inherit;cursor:pointer;background:#ffe9a8;color:#3a2405}.hvc .nx button.sec{background:rgba(255,255,255,.15);color:#fff}
.hvc .rest{margin-top:18px;display:grid;gap:6px;width:min(520px,92vw)}.hvc .rest div{display:flex;justify-content:space-between;background:rgba(255,255,255,.08);border-radius:12px;padding:8px 14px}
@keyframes hvrise{from{opacity:0;transform:translateY(60px) scale(.8)}to{opacity:1;transform:none}}
@media(max-width:560px){.hvpod .p b{font-size:13px}.hvbar{grid-template-columns:80px 1fr 54px}}
.hvday{margin-top:10px;background:rgba(0,0,0,.22);border-radius:12px;padding:7px 12px;font-size:13.5px;font-weight:700}
.hvtd{margin-top:10px;border:1.5px dashed #e3bd5a;border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.9;background:#fff}.hvtd ul{margin:2px 0 0;padding-inline-start:18px}
.hvflow{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:10px 0}.hvflow div{background:#fffaf0;border:1px solid #efdcae;border-radius:14px;padding:10px;font-size:12.5px;line-height:1.7;position:relative}.hvflow div b{display:block;color:#8a5d0f;font-size:13px;margin-bottom:2px}
.hvax{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}.hvax div{border-radius:14px;padding:10px;text-align:center;font-size:12px;line-height:1.7;background:#fbf3df}.hvax b{display:block;font-size:24px;color:#8a5d0f}
.hvkpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:10px 0}.hvkpi div{background:#fffaf0;border:1px solid #efdcae;border-radius:14px;padding:10px;text-align:center}.hvkpi small{display:block;color:#86683a;font-size:12px}.hvkpi b{display:block;font-size:20px;color:#3a2405}.hvkpi em{font-style:normal;font-size:12px;font-weight:800}
.hvok{color:#1f7a44}.hvlow{color:#b4541a}
.hvwk{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}.hvwk th,.hvwk td{padding:7px 6px;border-bottom:1px solid #f1e4c2;text-align:center}.hvwk th{color:#86683a;font-weight:700;font-size:12px}.hvwk td:first-child,.hvwk th:first-child{text-align:start}.hvwk tr.cur td{background:#fffaf0;font-weight:800}
.hvdb{display:flex;align-items:flex-end;gap:3px;height:110px;margin:12px 0 4px;position:relative;border-bottom:1px solid #e9d6a6}.hvdb i{flex:1;border-radius:4px 4px 0 0;background:#f2c14e;min-height:2px}.hvdb i.ok{background:#2e9d57}.hvdb i.fu{background:repeating-linear-gradient(45deg,#efe3c4,#efe3c4 4px,#fff 4px,#fff 8px)}.hvdb .ln{position:absolute;inset-inline:0;border-top:2px dashed #8a5d0f}
.hvleg{display:flex;flex-wrap:wrap;gap:12px;font-size:11.5px;color:#86683a}.hvleg span::before{content:"";display:inline-block;width:10px;height:10px;border-radius:3px;margin-inline-end:4px;vertical-align:-1px;background:var(--c)}
.hvwho{display:grid;grid-template-columns:1fr 1fr;gap:10px}.hvwho>div{border-radius:16px;padding:12px;font-size:13px;line-height:1.9}.hvwho>div:first-child{background:#eef7f1}.hvwho>div:last-child{background:#fbf3df}.hvwho h3{margin:0 0 4px;font-size:15px}.hvwho ul{margin:0;padding-inline-start:18px}
.hvpl{display:grid;gap:6px}.hvpl div{display:grid;grid-template-columns:28px 1fr 70px 56px 54px 1.2fr;gap:6px;align-items:center;font-size:12.5px;padding:7px 8px;border-radius:12px;background:#fffaf0}.hvpl div.hh{background:none;color:#86683a;font-weight:700;font-size:11.5px}
@media(max-width:560px){.hvwho{grid-template-columns:1fr}.hvpl div{grid-template-columns:22px 1fr 56px 44px 40px;}.hvpl div span:last-child{grid-column:2/-1}}`;
  function injectHv() { if (document.getElementById("cphvcss")) return; const s = document.createElement("style"); s.id = "cphvcss"; s.textContent = HCSS; document.head.appendChild(s); }
  /* رأس الحصاد الذهبي: المرحلة والعد التنازلي للحفل وسطر اليوم */
  function hvHead(lang) {
    injectHv(); const x = HT[lang] || HT.ar, td = CP.today(), total = CP.range(HV.from, HV.to).length, el = td < HV.from ? 0 : Math.min(total, dDiff(HV.from, td) + 1);
    const stage = td < HV.from ? fill(x.startsIn, { n: dW(dDiff(td, HV.from), lang) }) : td > HV.to ? x.ended : fill(x.dayN, { a: el, b: total });
    const cer = td > HV.cer ? "" : `<span>${x.cer} · ${td === HV.cer ? x.cerToday : fill(x.cerIn, { n: dW(dDiff(td, HV.cer), lang) })}</span>`;
    return `<div class="card hcrown hvh"><h2>🏆 ${x.t}</h2><div class="hvs">${x.sub}</div><p>${x.msg}</p><div class="hvchips"><span>${stage}</span>${cer}</div>${el && td <= HV.to && x.daily ? `<div class="hvday">💬 ${x.daily[el - 1]}</div>` : ""}<div class="hvprog"><i style="width:${Math.round(el / total * 100)}%"></i></div></div>`;
  }
  /* ملخص صغير لصفحة الفرع الرئيسية في الحصاد (الأيام المُطلقة فقط) */
  function hvMini(D, lang, myId) {
    const r = hvCompute(D, false, !!window.__hvPv), mi = r.rows.findIndex(z => z.id === myId), s = r.rows[mi] || null;
    let k = 0; if (s) for (let j = r.n - 1; j >= 0 && s.hitd.includes(r.days[j]); j--) k++;
    return { head: hvHead(lang), s, rank: mi + 1, of: r.rows.length, n: r.n, day: s && !s.nostro && s.tgt > 0 ? Math.ceil(s.tgt / r.tot) : 0, streak: k };
  }
  function crown(D, lang, myId, nameOf, o) {
    inject(); injectHv(); o = o || {}; const x = HT[lang] || HT.ar, adm = !!o.adm, pv = !!window.__hvPv, td = CP.today();
    if (!adm && !hvOpen(D)) return `<div class="card hcrown"><h2>🔒 ${x.lockedT}</h2><p style="white-space:pre-line;line-height:1.9">${x.lockedP}</p></div>`;
    const r = hvCompute(D, adm, pv), nm = id => { const b = (D.branches || []).find(z => z.id === id) || {}; return esc(nameOf ? nameOf(b) : (b["name_" + lang] || b.name_ar || id)); }, med = ["🥇", "🥈", "🥉"], f = r1, pc = v => Math.round(v * 100) + "%";
    /* الرأس: المدة والعد التنازلي للحفل */
    const head = o.noHead ? "" : hvHead(lang);
    const pvb0 = "";
    const pvb = adm ? `<div style="margin:10px 0"><button class="btn sec sm" id="hvpv">${pv ? x.pvOff : x.pvOn}</button>${pv ? ` <span class="mut" style="font-size:12px">${x.pv}</span>` : ""}</div>` : "";
    /* بطاقة فرعك + تحدي اليوم */
    let mine = ""; const mi = r.rows.findIndex(s => s.id === myId);
    const todayB = s => { if (td < HV.from || td > HV.to) return ""; const L = [], last = r.days[r.n - 1], prev = r.days[r.n - 2], left = r.tot - r.n;
      if (!s.nostro && s.tgt > 0) { const need = Math.max(0, s.tgt - s.rev); L.push(fill(x.dayT, { v: Math.ceil(s.tgt / r.tot).toLocaleString("en-US") })); L.push(need <= 0 ? x.doneT : left > 0 ? fill(x.needD, { v: Math.ceil(need / left).toLocaleString("en-US") }) : "");
        if (last) L.push(fill(x.yday, { d: CP.short(last), p: pc(s.daily[last] || 0) }) + (prev ? " " + ((s.daily[last] || 0) >= (s.daily[prev] || 0) ? x.up : x.dn) : "")); }
      let k = 0; for (let j = r.n - 1; j >= 0 && s.hitd.includes(r.days[j]); j--) k++;
      L.push(k ? fill(x.strk, { n: dW(k, lang) }) : x.strk0); if (last) L.push(x.beat);
      return `<div class="hvtd"><b>${x.todayT}</b><ul>${L.filter(Boolean).map(z => `<li>${z}</li>`).join("")}</ul></div>`; };
    if (r.n && mi >= 0) {
      const s = r.rows[mi], bar = (lab, v, m) => `<div class="hvbar"><span>${lab}</span><span class="tr"><i style="width:${Math.min(100, v / m * 100)}%"></i></span><b>${f(v)}/${m}</b></div>`, rt = hvRoute(r, mi);
      const tip = !rt ? `<div class="hvtip">${x.lead}</div>` : `<div class="hvtip">${fill(x.gapT, { c: nm(rt.up.id), r: mi, g: f(rt.gap) })}<br><b>${x.routeT}</b><ul>${rt.omr ? `<li>${fill(x.rRev, { v: Math.ceil(rt.omr).toLocaleString("en-US") })}</li>` : ""}${rt.pts ? `<li>${rt.omr ? x.rOr : ""}${fill(x.rIni, { v: rt.pts })}</li>` : ""}<li>${x.rOps}</li></ul></div>`;
      mine = `<div class="card hcrown hvme"><h2>📍 ${x.myT}</h2><div class="top"><span class="md">${med[mi] || "🎯"}</span><div><b style="font-size:17px">${nm(s.id)}</b><div class="mut" style="font-size:13px">${fill(x.rankOf, { r: mi + 1, n: r.rows.length })} · ${x.ach} ${pc(s.pct)}</div></div><span style="margin-inline-start:auto" class="tt">${f(s.total)} <small>${x.of}</small></span></div><div class="hvbars">${bar(x.rev, s.rv, HW.rv)}${bar(x.ini, s.io, HW.io)}${bar(x.ops, s.op, HW.op)}</div><div class="mut" style="font-size:12.5px;margin:2px 0 0">${fill(x.split, { a: r1(s.pi), b: r1(s.pc) })}</div>${todayB(s)}${tip}</div>`;
    } else if (mi >= 0 && !adm) { const tb = todayB(r.rows[mi]); if (tb) mine = `<div class="card hcrown hvme"><h2>📍 ${x.myT}</h2>${tb}</div>`; }
    /* منصة التتويج */
    const t3 = r.rows.slice(0, 3), pod = r.n && t3.length === 3 ? `<div class="card hcrown"><h2>${x.podT}</h2><div class="hvpod">${[1, 0, 2].map(i => `<div class="p p${i + 1}"><div class="m">${med[i]}</div><b>${nm(t3[i].id)}</b><div class="v">${f(t3[i].total)}</div><small>${x.of}</small></div>`).join("")}</div></div>` : "";
    const tbl = `<div class="card hcrown"><h2>${x.rank}</h2>${r.n ? "" : `<p class="mut">${HV.from > td ? x.pre : x.nores}</p>`}<div class="hcr2"><div class="hh"><span></span><span>${x.club}</span><span>${x.rev}<small>/${HW.rv}</small></span><span>${x.ini}<small>/${HW.io}</small></span><span>${x.ops}<small>/${HW.op}</small></span><span>${x.tot}<small>/100</small></span></div>${r.rows.map((s, i) => `<div class="hr2 ${i < 3 && r.n ? "top" : ""} ${s.id === myId ? "me" : ""}"><span class="mk">${r.n ? (med[i] || i + 1) : "·"}</span><b>${nm(s.id)}</b><span>${f(s.rv)}${r.n ? `<small class="hvpct">${pc(s.pct)}</small>` : ""}</span><span>${f(s.io)}</span><span>${f(s.op)}</span><span class="tt">${f(s.total)}</span></div>`).join("")}</div></div>`;
    /* نجم كل يوم */
    const stars = r.days.map(d => { const b = r.rows.filter(s => !s.nostro).sort((a, c) => (c.daily[d] || 0) - (a.daily[d] || 0))[0]; return b && b.daily[d] > 0 ? `<div><small>${CP.dayName(d, lang)} ${CP.short(d)}</small><b>${nm(b.id)}</b><em>${pc(b.daily[d])}</em></div>` : ""; }).join("");
    const heroes = stars ? `<div class="card hcrown"><h2>${x.heroesT}</h2><p class="mut" style="font-size:12px;margin:0 0 8px">${x.heroesP}</p><div class="hvdays">${stars}</div></div>` : "";
    const acts = (D.actions || []).filter(a => /^hv_/.test(a.id)), nl = a => esc((lang === "en" ? a.en : lang === "bn" ? a.bn : a.ar) || a.ar);
    const ini = acts.length ? `<div class="card hcrown"><h2>⚡ ${x.ihead} <small class="mut" style="font-size:12px">${fill(x.iniN, { n: acts.length })}</small></h2><p class="mut" style="font-size:12px;margin:0 0 8px">${x.ihint}</p>${[["s", x.kS], ["c", x.kC]].map(([k, h]) => { const g = acts.filter(a => (a.cat === "coop") === (k === "c")); return g.length ? `<h3 style="font-size:14px;margin:10px 0 4px">${h}</h3>` + g.map(a => `<div class="hin"><span>${esc(a.ic || "")} ${nl(a)}</span><b>+${Number(a.pts) || 0}</b></div>`).join("") : ""; }).join("")}</div>` : "";
    /* الدليل: الطريقة والسياسات */
    const sec = (t, body, open) => `<details ${open ? "open" : ""}><summary>${t}</summary><div class="in">${body}</div></details>`;
    const guide = `<div class="card hcrown hvg"><h2>${x.guideT}</h2>${sec(x.gIdea, x.idea, !r.n)}${sec("📘 " + x.how, x.axes.map(a => `<b>${a[0]}</b>\n${a[1]}`).join("\n\n"))}${sec(x.gEx, x.ex)}${sec(x.gFlow, `<ol>${x.flow.map(z => `<li>${z}</li>`).join("")}</ol>`)}${sec(x.gRules, `<ul>${x.rules.map(z => `<li>${z}</li>`).join("")}</ul>`)}${sec(x.gTie, x.tie)}${sec(x.gPrize, x.prize)}${sec(x.gAppeal, x.appeal)}</div>`;
    return head + pvb + mine + pod + tbl + heroes + ini + guide;
  }
  function crownBind(root, rerender) { const b = (root || document).querySelector("#hvpv"); if (b) b.onclick = () => { window.__hvPv = !window.__hvPv; rerender(); }; }
  /* ---------- أدوات الإدارة: مبادرات مقترحة، عرض التتويج، الشهادات، رسالة الترتيب ---------- */

  /* ✨ مبادرات جديدة وتعاون جديد (بطلب علي 21 ديسمبر): كلها بإثبات، والهدف حجز حقيقي. تُحسب بقواعد الدوري نفسها */
  const HNSEED = [
    ["hn_gold", "🕑", "mkt", 8, 1, "الساعة الذهبية: عرض لساعتين في حالة واتساب وجاب حجزاً", "Golden hour: a 2-hour WhatsApp status offer that brought a booking", "গোল্ডেন আওয়ার: ২ ঘণ্টার স্ট্যাটাস অফার থেকে বুকিং", "أرفق لقطة الحالة ووقتها، والحجز الذي جاء منها", "Attach the status with its time and the booking it brought", "স্ট্যাটাসের স্ক্রিনশট ও সময়, আর সেই বুকিং দিন"],
    ["hn_friend", "👫", "guest", 8, 2, "ضيف يجيب ضيف: ضيف حالي رشّح صديقاً وحجز", "Guest brings a guest: a current guest referred a friend who booked", "অতিথি আনে অতিথি: বর্তমান অতিথির বন্ধু বুক করেছে", "أرفق حجز الصديق واسم الضيف الذي رشّحه", "Attach the friend's booking and the referring guest's name", "বন্ধুর বুকিং ও সুপারিশকারী অতিথির নাম দিন"],
    ["hn_day", "🎬", "mkt", 5, 1, "شقة اليوم: فيديو قصير لشقة فاضية في قروبات صلالة وجاب استفساراً", "Flat of the day: a short video of a free flat in Salalah groups that brought an inquiry", "আজকের ফ্ল্যাট: খালি ফ্ল্যাটের ছোট ভিডিও, জিজ্ঞাসা এসেছে", "أرفق لقطة المنشور ولقطة الاستفسار الذي جاء منه", "Attach the post and the inquiry it brought", "পোস্ট ও আসা জিজ্ঞাসার স্ক্রিনশট দিন"],
    ["hn_corpw", "🏢", "b2b", 6, 1, "شركة الأسبوع: تبنّي شركة قريبة وإرسال عرض شهري لها", "Company of the week: adopt a nearby company and send it a monthly offer", "সপ্তাহের কোম্পানি: কাছের কোম্পানিকে মাসিক অফার", "أرفق العرض المرسل واسم الشركة والمسؤول", "Attach the offer sent and the company and contact name", "পাঠানো অফার ও কোম্পানি/দায়িত্বশীলের নাম দিন"],
    ["hn_month", "🗓️", "out", 8, 2, "تحويل ضيف يومي إلى إقامة أسبوعية أو شهرية", "Turned a daily guest into a weekly or monthly stay", "দৈনিক অতিথিকে সাপ্তাহিক বা মাসিক থাকায় রূপান্তর", "أرفق العقد قبل التحويل وبعده", "Attach the contract before and after", "আগের ও পরের চুক্তি দিন"],
    ["hn_jan", "📅", "out", 8, 2, "حجز مؤكد لشهر يناير", "Confirmed booking for January", "জানুয়ারির নিশ্চিত বুকিং", "أرفق الحجز المؤكد وتاريخ الوصول في يناير", "Attach the confirmed booking with its January arrival date", "জানুয়ারির আগমন তারিখসহ নিশ্চিত বুকিং দিন"],
    ["hn_lost", "↩️", "out", 6, 2, "استرجاع استفسار ضاع: مستفسر لم يحجز خلال 7 أيام، تابعته وحجز", "Won back a lost inquiry: someone who didn't book in 7 days, followed up and booked", "হারানো জিজ্ঞাসা ফেরানো: ৭ দিনে বুক করেননি, ফলো-আপে বুক করেছেন", "أرفق المحادثة القديمة والحجز الجديد", "Attach the old chat and the new booking", "পুরনো চ্যাট ও নতুন বুকিং দিন"],
    ["hn_walk", "🚶", "b2b", 5, 2, "نزول ميداني لمحل أو ورشة قريبة بعرض مكتوب ورجعت برقم مسؤول", "Field visit to a nearby shop or workshop with a written offer, came back with a contact", "কাছের দোকান/ওয়ার্কশপে লিখিত অফার নিয়ে, দায়িত্বশীলের নম্বর এনেছেন", "أرفق صورة من الزيارة واسم المكان ورقم المسؤول", "Attach a photo of the visit, the place name and the contact", "ভিজিটের ছবি, জায়গার নাম ও নম্বর দিন"],
    ["hn_family", "👨‍👩‍👧", "mkt", 5, 1, "عرض العائلات (شقة غرفتين) منشور في قروبات العائلات وجاب استفساراً", "Family offer (2-bedroom) posted in family groups that brought an inquiry", "পরিবারের অফার (২ বেডরুম) পোস্ট, জিজ্ঞাসা এসেছে", "أرفق لقطة المنشور والاستفسار", "Attach the post and the inquiry", "পোস্ট ও জিজ্ঞাসার স্ক্রিনশট দিন"],
    ["hn_wa", "📲", "out", 4, 1, "قائمة بث واتساب لـ30 ضيفاً سابقاً بعرض اليوم", "WhatsApp broadcast of today's offer to 30 past guests", "৩০ জন পুরনো অতিথিকে আজকের অফার ব্রডকাস্ট", "أرفق لقطة قائمة البث وعدد المستلمين", "Attach the broadcast list and number of recipients", "ব্রডকাস্ট তালিকা ও প্রাপকের সংখ্যা দিন"],
    ["hn_price", "🏷️", "out", 5, 2, "مستفسر قارن بفندق، أقنعته بالشقة وحجز", "An inquirer compared us with a hotel; you convinced them and they booked", "হোটেলের সাথে তুলনা করছিলেন, বুঝিয়ে বুকিং করিয়েছেন", "أرفق المحادثة والحجز", "Attach the chat and the booking", "চ্যাট ও বুকিং দিন"],
    ["hn_early", "🌅", "out", 4, 1, "الرد على كل استفسارات الليل قبل 9 صباحاً", "Answered all overnight inquiries before 9 AM", "সকাল ৯টার আগে রাতের সব জিজ্ঞাসার উত্তর", "أرفق لقطات الردود وأوقاتها", "Attach the replies with their times", "উত্তরগুলোর স্ক্রিনশট ও সময় দিন"],
    ["hn_twin", "👯", "coop", 6, 1, "الفرع التوأم: حوّلت حجزاً لفرعك التوأم هذا الأسبوع", "Twin branch: referred a booking to your twin branch this week", "যমজ শাখা: এই সপ্তাহে যমজ শাখায় বুকিং পাঠিয়েছেন", "اختر الفرع، وأرفق الحجز في الفرع الآخر", "Pick the branch and attach the booking there", "শাখা বেছে নিন, ওই শাখার বুকিং দিন"],
    ["hn_sos", "🆘", "coop", 8, 2, "نداء النجدة: أول فرع يحوّل حجزاً لفرع أطلق نداء شواغر", "SOS: first branch to send a booking to a branch that called for help", "জরুরি ডাক: খালি শাখায় প্রথম বুকিং পাঠানো", "اختر الفرع، وأرفق النداء والحجز", "Pick the branch and attach the call and the booking", "শাখা বেছে নিন, ডাক ও বুকিং দিন"],
    ["hn_keep", "🛟", "coop", 6, 3, "ما نخسر ضيف: ضيف ما لقى شقة عندك، حوّلته لفرع ثاني وحجز", "Don't lose a guest: no flat for them here, sent to another branch and they booked", "অতিথি হারাব না: এখানে ফ্ল্যাট নেই, অন্য শাখায় বুক", "اختر الفرع، وأرفق الحجز في الفرع الآخر", "Pick the branch and attach the booking there", "শাখা বেছে নিন, ওই শাখার বুকিং দিন"],
    ["hn_visit", "🧠", "coop", 4, 1, "زيارة فكرة: زرت فرعاً آخر ساعة وطبّقت فكرة منه", "Idea visit: spent an hour at another branch and applied an idea from it", "আইডিয়া ভিজিট: অন্য শাখায় এক ঘণ্টা, একটি আইডিয়া প্রয়োগ", "اختر الفرع، وأرفق صورة من الزيارة والفكرة المطبقة", "Pick the branch and attach a photo and the idea applied", "শাখা বেছে নিন, ছবি ও প্রয়োগ করা আইডিয়া দিন"],
    ["hn_cover", "🔁", "coop", 5, 1, "تغطية استقبال فرع آخر وقت الزحمة", "Covered another branch's reception at a busy time", "ব্যস্ত সময়ে অন্য শাখার রিসেপশন কভার", "اختر الفرع، وأرفق صورة ووقت التغطية", "Pick the branch and attach a photo and the time", "শাখা বেছে নিন, ছবি ও সময় দিন"],
    ["hn_photo", "📷", "coop", 4, 1, "تصوير شقق فرع آخر وإرسال الصور له", "Photographed another branch's flats and sent them the photos", "অন্য শাখার ফ্ল্যাটের ছবি তুলে পাঠানো", "اختر الفرع، وأرفق الصور", "Pick the branch and attach the photos", "শাখা বেছে নিন, ছবিগুলো দিন"],
    ["hn_lead", "📞", "coop", 5, 2, "إرسال رقم مستفسر مهتم لفرع آخر يناسبه السعر أو الموقع", "Passed an interested inquirer to another branch that fits their budget or area", "আগ্রহী জিজ্ঞাসাকারীকে উপযুক্ত অন্য শাখায় পাঠানো", "اختر الفرع، وأرفق لقطة المحادثة", "Pick the branch and attach the chat", "শাখা বেছে নিন, চ্যাট দিন"],
    ["hn_joint", "🤝", "coop", 6, 1, "عرض مشترك مع فرع آخر لشركة واحدة (سكن موظفين في فرعين)", "Joint offer with another branch for one company (staff housing in two branches)", "অন্য শাখার সাথে এক কোম্পানির জন্য যৌথ অফার", "اختر الفرع، وأرفق العرض واسم الشركة", "Pick the branch and attach the offer and company name", "শাখা বেছে নিন, অফার ও কোম্পানির নাম দিন"]
  ].map((a, i) => ({ id: a[0], ic: a[1], cat: a[2], pts: a[3], cap: a[4], proof: "img", ar: a[5], en: a[6], bn: a[7], hint: a[8], hint_en: a[9], hint_bn: a[10], order: 950 + i, active: 1 }));
  const HVGOAL = 60, HVKEEP = ["h9"]; /* «استلمنا مساعدة» تبقى دائماً */
  /* استخدام كل مبادرة منذ بداية الحملة (المرسلة والمعتمدة، بلا الملغاة والمرفوضة) */
  function hvUsage(D) { const u = {}; (D.entries || []).forEach(e => { if (!e.refId || e.status === "void" || e.status === "rejected" || String(e.date) < "2026-12-01") return; const o = u[e.refId] = u[e.refId] || { n: 0, ok: 0 }; o.n++; if (e.status === "ok") o.ok++; }); return u; }
  function hvTidyPlan(D) {
    const on = a => String(a.active) !== "0", sysx = a => CPL.SYS(a.id) || a.id === "lgcfg" || a.cat === "auto" || a.cat === "book" || /^h[vn]_/.test(a.id);
    const fixedHv = HVSEED.filter(x => !HVDROP.includes(x.id)).length, fixed = fixedHv + HNSEED.length, keepN = Math.max(0, HVGOAL - fixed), u = hvUsage(D);
    const pool = (D.actions || []).filter(a => on(a) && !sysx(a)).map(a => Object.assign({ use: (u[a.id] || {}).n || 0, ok: (u[a.id] || {}).ok || 0 }, a));
    pool.sort((a, b) => (HVKEEP.includes(b.id) - HVKEEP.includes(a.id)) || b.use - a.use || b.ok - a.ok || (Number(a.order) || 0) - (Number(b.order) || 0));
    const keep = pool.slice(0, keepN).map(a => a.id), off = pool.filter(a => !keep.includes(a.id));
    const missNew = HNSEED.filter(x => { const a = (D.actions || []).find(z => z.id === x.id); return !a || !on(a); });
    return { pool, keep, off, missNew, fixed, keepN, u };
  }
  function hvTidyCard(D) {
    const P = hvTidyPlan(D), rows = P.pool.slice().sort((a, b) => a.use - b.use || a.ok - b.ok), offIds = P.off.map(a => a.id);
    return `<div class="card hvadm" id="hvtidy"><h2>🧹 المبادرات: الوصول إلى ${HVGOAL} مبادرة</h2>
      <p class="sub" style="line-height:1.9">نضيف <b>${HNSEED.length}</b> مبادرة «✨ جديدة وتعاون جديد»، وتبقى مبادرات الحصاد (${P.fixed - HNSEED.length})، ونبقي من القديمة الأكثر استخداماً (${P.keepN}). المحدد بالعلامة <b>ينطفي ويختفي عن الشباب ولا يُحذف</b>، وتقدر ترجعه من تبويب المبادرات. الاستخدام = عدد المرات المرسلة منذ 1 ديسمبر.</p>
      <div class="hvkpi"><div><small>النشطة الآن (بلا الجديدة)</small><b>${P.pool.length}</b></div><div><small>ستنطفي</small><b id="hvtoff">${offIds.length}</b></div><div><small>بعد التطبيق</small><b id="hvtafter">${P.pool.length - offIds.length + P.fixed}</b><em>الهدف ${HVGOAL}</em></div></div>
      <details><summary style="cursor:pointer;font-weight:800;padding:6px 0">عرض القائمة وتعديل الاختيار (${rows.length})</summary><div style="max-height:420px;overflow:auto;margin-top:6px"><table class="hvwk"><tr><th>إطفاء</th><th>المبادرة</th><th>استُخدمت</th><th>معتمدة</th></tr>${rows.map(a => `<tr><td><input type="checkbox" data-tidy="${esc(a.id)}" ${offIds.includes(a.id) ? "checked" : ""} ${HVKEEP.includes(a.id) ? "disabled" : ""}></td><td style="text-align:start">${esc(a.ic || "")} ${esc(a.ar || a.id)} <small class="mut">${a.cat === "coop" || (CPL.COOP_IDS || []).includes(a.id) ? "🤝" : "📣"}</small></td><td>${a.use}</td><td>${a.ok}</td></tr>`).join("")}</table></div></details>
      <div class="ctl"><button id="hvtidygo" class="main"><b>✅ أضف الجديدة وأطفئ المحدد</b><small>${P.missNew.length ? `يضيف ${P.missNew.length} جديدة` : "الجديدة مضافة"} ويُطفئ <span id="hvtoff2">${offIds.length}</span></small></button></div></div>`;
  }
  function hvTidyBind(ctx, draw) {
    const D = ctx.getD(), P = hvTidyPlan(D), box = document.getElementById("hvtidy"); if (!box) return;
    const sel = () => [...box.querySelectorAll("[data-tidy]")].filter(c => c.checked).map(c => c.dataset.tidy);
    const upd = () => { const n = sel().length; box.querySelector("#hvtoff").textContent = n; box.querySelector("#hvtoff2").textContent = n; box.querySelector("#hvtafter").textContent = P.pool.length - n + P.fixed; };
    box.querySelectorAll("[data-tidy]").forEach(c => c.onchange = upd);
    box.querySelector("#hvtidygo").onclick = async () => {
      const offs = sel(), on = hvOpen(D);
      if (!confirm(`إضافة ${P.missNew.length} مبادرة جديدة وإطفاء ${offs.length} مبادرة قليلة الاستخدام؟\nالمطفأة تختفي عن الشباب ولا تُحذف.\nالمجموع بعدها: ${P.pool.length - offs.length + P.fixed}`)) return;
      let ok = 0, all = 0;
      for (const s of P.missNew) { all++; const r = await ctx.A("upsert", { table: "Actions", row: Object.assign({}, s, { active: on ? 1 : 0 }) }); if (r && r.ok) ok++; }
      for (const id of offs) { const a = (D.actions || []).find(z => z.id === id); if (!a) continue; all++; const r = await ctx.A("upsert", { table: "Actions", row: Object.assign({}, a, { active: 0 }) }); if (r && r.ok) ok++; }
      ctx.toast(ok === all ? "تم ✅ المبادرات صارت مرتبة" : `تم ${ok} من ${all}`); await ctx.refresh(); draw();
    };
  }
  const HVDROP = ["hv_nye"]; /* مبادرات أُلغيت (عرض رأس السنة): تبقى مطفأة دائماً حتى لو كانت مضافة من قبل */
  const HVSEED = [
    ["hv_back", "🔁", "out", 5, 3, "اتصال بضيف سابق ودعوته للعودة في الختام", "Called a past guest and invited them back for the finale", "পুরনো অতিথিকে কল করে সমাপনীতে ফিরে আসার আমন্ত্রণ", "أرفق لقطة المحادثة أو سجل الاتصال", "Attach the chat or call log screenshot", "চ্যাট বা কল লগের স্ক্রিনশট দিন"],
    ["hv_ext", "⏳", "guest", 6, 2, "تمديد إقامة ضيف حالي", "Extended a current guest's stay", "বর্তমান অতিথির থাকা বাড়ানো", "أرفق العقد أو الحجز قبل التمديد وبعده", "Attach the booking before and after the extension", "বাড়ানোর আগে ও পরের বুকিং দিন"],
    ["hv_ref", "🤝", "coop", 7, 2, "ترشيح ضيف لفرع آخر وتم حجزه", "Referred a guest to another branch and they booked", "অন্য শাখায় অতিথি পাঠানো ও বুকিং হয়েছে", "اختر الفرع، وأرفق الحجز في الفرع الآخر واسم الضيف", "Pick the branch and attach the booking there and the guest's name", "শাখা বেছে নিন, ওই শাখার বুকিং ও অতিথির নাম দিন"],
    ["hv_rev5", "⭐", "guest", 5, 2, "تقييم 5 نجوم جديد باسم الفرع (جوجل أو بوكينج)", "New 5-star review for the branch (Google or Booking)", "শাখার জন্য নতুন ৫ তারকা রিভিউ (গুগল বা বুকিং)", "أرفق لقطة التقييم بتاريخ اليوم", "Attach a screenshot of today's review", "আজকের রিভিউয়ের স্ক্রিনশট দিন"],
    ["hv_corp", "🏢", "b2b", 10, 1, "عقد أو اتفاق جديد مع شركة أو جهة", "New contract or deal with a company", "কোম্পানির সাথে নতুন চুক্তি", "أرفق العقد أو رسالة الاتفاق من الجهة", "Attach the contract or the company's confirmation", "চুক্তি বা কোম্পানির নিশ্চিতকরণ দিন"],
    ["hv_col", "💳", "out", 6, 2, "تحصيل مبلغ متأخر من عميل", "Collected an overdue amount from a customer", "গ্রাহকের বকেয়া টাকা আদায়", "أرفق سند القبض أو إشعار التحويل", "Attach the receipt or transfer notice", "রসিদ বা ট্রান্সফারের প্রমাণ দিন"],
    ["hv_help", "🫶", "coop", 5, 2, "مساندة فرع آخر في الختام (تصوير، تجهيز شقة، تغطية دوام)", "Helped another branch in the finale (photos, preparing a flat, covering a shift)", "সমাপনীতে অন্য শাখাকে সাহায্য (ছবি, ফ্ল্যাট প্রস্তুত, শিফট কভার)", "اختر الفرع، وأرفق صورة من المساندة", "Pick the branch and attach a photo of the help", "শাখা বেছে নিন, সাহায্যের ছবি দিন"]
  ].map((a, i) => ({ id: a[0], ic: a[1], cat: a[2], pts: a[3], cap: a[4], proof: "img", ar: a[5], en: a[6], bn: a[7], hint: a[8], hint_en: a[9], hint_bn: a[10], order: 900 + i, active: 0 }));
  function hvText(D, nameOf) {
    const r = hvCompute(D, false, !!window.__hvPv), med = ["🥇", "🥈", "🥉"], nm = id => { const b = (D.branches || []).find(z => z.id === id) || {}; return nameOf ? nameOf(b) : (b.name_ar || id); }; /* الأيام المُطلقة فقط حتى لا تتسرب نتيجة لم تُعلن */
    const last = r.days[r.n - 1];
    return `🏆 الحصاد الكبير · ختامها مسك\n${r.n ? `الترتيب بعد ${dW(r.n, "ar")} من ${r.tot} (حتى ${last ? CP.short(last) : ""})` : "لا نتائج معلنة بعد (تُطلق من تبويب الدوري)"}\n\n` + r.rows.map((s, i) => `${med[i] || (i + 1) + "."} ${nm(s.id)} — ${r1(s.total)} نقطة`).join("\n") + `\n\n💰 إيراد /60 · 🤝 مبادرات /25 · 🎯 أيام الهدف /15\nالتفاصيل وطريقة الحساب في صفحة الحملة. واصلوا 💪`;
  }
  function ceremony(D, nameOf) {
    injectHv(); const r = hvCompute(D, true, !!window.__hvPv), med = ["🥇", "🥈", "🥉"], nm = id => { const b = (D.branches || []).find(z => z.id === id) || {}; return esc(nameOf ? nameOf(b) : (b.name_ar || id)); };
    const ov = document.createElement("div"); ov.className = "hvc"; document.body.appendChild(ov);
    const top = r.rows.slice(0, 3), order = [2, 1, 0].filter(i => top[i]); let k = 0;
    const draw = () => {
      const shown = order.slice(0, k), done = k >= order.length;
      ov.innerHTML = `<h1>🏆 الحصاد الكبير</h1><div class="s">ختامها مسك · تتويج أفضل الأندية</div>${r.n ? `<div class="stage">${shown.map(i => `<div class="cd g${i + 1}"><div class="m">${med[i]}</div><b>${nm(top[i].id)}</b><div class="v">${r1(top[i].total)}</div><small>من 100 · تحقيق ${Math.round(top[i].pct * 100)}%</small></div>`).join("")}</div>${done && r.rows.length > 3 ? `<div class="rest">${r.rows.slice(3).map((s, i) => `<div><span>${i + 4}. ${nm(s.id)}</span><b>${r1(s.total)}</b></div>`).join("")}</div>` : ""}` : `<p class="s">لا توجد نتائج بعد.</p>`}<div class="nx">${r.n && !done ? `<button id="hvcn">${["🥉 اكشف المركز الثالث", "🥈 اكشف المركز الثاني", "🥇 اكشف البطل"][3 - order.length + k]}</button>` : ""}<button class="sec" id="hvcx">إغلاق</button></div>`;
      const n = ov.querySelector("#hvcn"); if (n) n.onclick = () => { k++; draw(); if (k >= order.length && CP.confetti) { CP.confetti(ov); setTimeout(() => CP.confetti(ov), 900); } };
      ov.querySelector("#hvcx").onclick = () => { ov.remove(); document.removeEventListener("keydown", key); };
    };
    const key = e => { if (e.key === "Escape") { ov.remove(); document.removeEventListener("keydown", key); } else if ((e.key === " " || e.key === "ArrowLeft" || e.key === "Enter") && ov.querySelector("#hvcn")) { e.preventDefault(); ov.querySelector("#hvcn").click(); } };
    document.addEventListener("keydown", key); draw();
  }
  function certificates(D, nameOf) {
    const r = hvCompute(D, true, !!window.__hvPv), nm = id => { const b = (D.branches || []).find(z => z.id === id) || {}; return esc(nameOf ? nameOf(b) : (b.name_ar || id)); };
    if (!r.n) return false; const pl = ["الأول", "الثاني", "الثالث"], md = ["🥇", "🥈", "🥉"], logo = new URL("../logo.png", location.href).href;
    const page = (s, i) => `<section class="c"><div class="fr"><img src="${logo}" alt=""><div class="k">شهادة تقدير</div><p class="l">تتشرّف إدارة نسائم صلالة بمنح</p><div class="n">فرع ${nm(s.id)}</div><p class="l">هذه الشهادة تقديراً لتحقيقه <b>المركز ${pl[i]} ${md[i]}</b> في «الحصاد الكبير»<br>ضمن حملة «ختامها مسك» · ديسمبر 2026<br>بمجموع <b>${r1(s.total)}</b> من 100 نقطة</p><div class="sg"><div><span></span>المدير العام</div><div><span></span>التاريخ: 31 ديسمبر 2026</div></div></div></section>`;
    const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>شهادات الحصاد الكبير</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap" rel="stylesheet"><style>@page{size:A4 landscape;margin:0}body{margin:0;font-family:Tajawal,sans-serif;color:#3a2405;background:#eee}.c{width:297mm;height:210mm;box-sizing:border-box;padding:12mm;background:#fff;page-break-after:always;margin:0 auto 10px}.fr{height:100%;box-sizing:border-box;border:3px solid #b7790d;outline:1px solid #e7c46a;outline-offset:-9px;border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10mm 18mm}img{height:30mm}.k{font-size:44px;font-weight:800;color:#8a5d0f;margin:6mm 0 2mm;letter-spacing:1px}.l{font-size:20px;line-height:1.9;margin:2mm 0}.n{font-size:38px;font-weight:800;margin:3mm 0;color:#155e5c}.sg{display:flex;justify-content:space-between;width:100%;margin-top:14mm;font-size:16px}.sg div{width:38%}.sg span{display:block;border-top:1.5px solid #3a2405;margin-bottom:3mm}@media print{body{background:#fff}.c{margin:0}}</style></head><body>${r.rows.slice(0, 3).map(page).join("")}<script>setTimeout(function(){print()},800)<\/script></body></html>`;
    const w = window.open("", "_blank"); if (!w) return false; w.document.open(); w.document.write(html); w.document.close(); return true;
  }
  /* ---------- لوحة الإدارة: الصورة الكاملة، النبض، الشرح ---------- */
  const add = (d, k) => { const t = new Date(d + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + k); return t.toISOString().slice(0, 10); };
  const om = v => Math.round(v).toLocaleString("en-US");
  /* أرقام الشركة: الهدف، المحقق حتى أمس، المحجوز، المعدل والتوقع لآخر يوم */
  function hvGoal(D) {
    const c = D.config || {}, td = CP.today(), R = CP.revenue(D), rev = R.rev, m0 = R.m0, m1 = R.m1, bs = D.branches || [];
    const T = Number(c.monthTarget) || bs.reduce((q, b) => q + (Number(b.monthly) || 0), 0), N = CP.range(m0, m1).length, dT = T / N;
    const yd = add(td, -1) > m1 ? m1 : add(td, -1), past = yd >= m0 ? CP.range(m0, yd) : [], fut = td <= m1 ? CP.range(td < m0 ? m0 : td, m1) : [];
    const day = d => bs.reduce((q, b) => q + (rev[b.id + "|" + d] || 0), 0), dv = {}; CP.range(m0, m1).forEach(d => dv[d] = day(d));
    const done = past.reduce((q, d) => q + dv[d], 0), booked = fut.reduce((q, d) => q + dv[d], 0), l7 = past.slice(-7);
    const pace = past.length ? done / past.length : 0, pace7 = l7.length ? l7.reduce((q, d) => q + dv[d], 0) / l7.length : 0;
    const fc = p => done + Math.max(booked, p * fut.length), need = fut.length ? Math.max(0, T - done) / fut.length : 0;
    return { T, N, dT, td, yd, m0, m1, past, fut, dv, done, booked, pace, pace7, fc7: fc(pace7), fcM: fc(pace), need };
  }
  function hvBig(D) {
    const g = hvGoal(D), P = v => g.T ? Math.round(v / g.T * 100) + "%" : "—", cls = v => v >= g.T ? "hvok" : "hvlow";
    const wk = WEEKS.map((w, i) => { const ds = CP.range(w.from, w.to), dn = ds.filter(d => d <= g.yd), a = dn.reduce((q, d) => q + g.dv[d], 0), bk = ds.filter(d => d > g.yd).reduce((q, d) => q + g.dv[d], 0), tg = g.dT * ds.length, tgS = g.dT * dn.length, cur = g.td >= w.from && g.td <= w.to;
      const lab = i === 3 ? "🏆 الحصاد الكبير" : ["الأسبوع الأول", "الأسبوع الثاني", "الأسبوع الثالث"][i], st = !dn.length ? `<span class="mut">لم يبدأ · محجوز ${om(bk)}</span>` : `<b class="${a >= tgS ? "hvok" : "hvlow"}">${Math.round(a / tgS * 100)}%</b>${dn.length < ds.length ? ` <small class="mut">حتى أمس</small>` : ""}`;
      return `<tr class="${cur ? "cur" : ""}"><td>${lab}<br><small class="mut">${CP.short(w.from)} – ${CP.short(w.to)}</small></td><td>${om(tg)}</td><td>${dn.length ? om(a) : "—"}</td><td>${st}</td></tr>`; }).join("");
    const mx = Math.max(g.dT * 1.4, ...CP.range(g.m0, g.m1).map(d => g.dv[d])) || 1;
    const bars = CP.range(g.m0, g.m1).map(d => { const v = g.dv[d], f = d > g.yd; return `<i class="${f ? "fu" : v >= g.dT ? "ok" : ""}" style="height:${Math.max(2, v / mx * 100)}%" title="${CP.short(d)}: ${om(v)}"></i>`; }).join("");
    const lift = g.pace7 ? Math.round((g.need / g.pace7 - 1) * 100) : 0;
    const say = !g.fut.length ? `انتهى الشهر بتحقيق <b>${P(g.done)}</b> من الهدف.` : g.done >= g.T ? `تجاوزنا هدف الشهر 🎉 كل ريال إضافي الآن زيادة على الهدف.` : `لنحقق الهدف نحتاج <b>${om(g.need)} ر.ع يومياً</b> في الأيام الـ${g.fut.length} الباقية، ومعدلنا في آخر 7 أيام <b>${om(g.pace7)}</b>. ${lift > 0 ? `يعني نرفع المعدل اليومي <b>${lift}%</b>، وهذا بالضبط دور الحصاد الكبير.` : `معدلنا الحالي يكفي، والحصاد يضمن أن نتجاوز الهدف.`}`;
    return `<div class="card"><h2>📈 الصورة الكاملة: أين نحن وكم نتوقع آخر يوم</h2>
      <div class="hvkpi"><div><small>هدف الشهر</small><b>${om(g.T)}</b><em>ر.ع</em></div><div><small>المحقق حتى أمس</small><b>${om(g.done)}</b><em class="${cls(g.done)}">${P(g.done)}</em></div><div><small>المتبقي للهدف</small><b>${om(Math.max(0, g.T - g.done))}</b><em>في ${dW(g.fut.length, "ar")}</em></div><div><small>المتوقع آخر يوم (31/12)</small><b>${om(g.fc7)}</b><em class="${cls(g.fc7)}">${P(g.fc7)}</em></div></div>
      <p style="line-height:1.9;margin:6px 0">${say}</p>
      <p class="mut" style="font-size:12px;margin:0 0 8px">التوقع تقديري: المحقق حتى أمس + الأيام الباقية بسير آخر 7 أيام (أو المحجوز فعلاً إن كان أكبر). بمعدل الشهر كله: ${om(g.fcM)} (${P(g.fcM)}). المحجوز مسبقاً للأيام الباقية: ${om(g.booked)}.</p>
      <table class="hvwk"><tr><th>الفترة</th><th>الهدف</th><th>المحقق</th><th>النسبة</th></tr>${wk}</table>
      <div class="hvdb">${bars}<span class="ln" style="bottom:${g.dT / mx * 100}%"></span></div>
      <div class="hvleg"><span style="--c:#2e9d57">يوم حقق هدفه اليومي (${om(g.dT)})</span><span style="--c:#f2c14e">أقل من الهدف اليومي</span><span style="--c:#efe3c4">أيام قادمة (المحجوز)</span><span style="--c:#8a5d0f">- - خط الهدف اليومي</span></div></div>`;
  }
  /* نبض الفروع: آخر يومين مقابل الهدف اليومي، وسلسلة أيام الهدف */
  function hvPulse(D, nameOf) {
    const g = hvGoal(D), cfg = CP.lgCfg(D), mg = cfg.merge && typeof cfg.merge === "object" && !Array.isArray(cfg.merge) ? cfg.merge : { b8: "b4" }, club = id => mg[id] || id, rev = CP.revenue(D).rev, bs = D.branches || [];
    const r = hvCompute(D, true, !!window.__hvPv), y1 = g.yd, y2 = add(g.yd, -1), ok = {};
    (D.entries || []).forEach(e => { if (e.status === "ok" && !CPL.SYS(e.refId) && e.refId !== "lgcfg") { const k = club(e.branchId) + "|" + String(e.date).slice(0, 10); ok[k] = 1; } });
    const rows = r.rows.map((s, i) => { const mem = bs.filter(b => club(b.id) === s.id), dt = mem.reduce((q, b) => q + (Number(b.monthly) || 0), 0) / g.N, v = d => mem.reduce((q, b) => q + (rev[b.id + "|" + d] || 0), 0);
      const nost = s.id === "b7", dd = d => d >= HV.from && s.tgt > 0 ? s.tgt / r.tot : dt, pp = d => dd(d) ? v(d) / dd(d) : 0, p1 = pp(y1), p2 = pp(y2); let k = 0; for (let d = y1; d >= g.m0 && (nost || pp(d) >= 1); d = add(d, -1)) k++;
      const tag = nost ? "⚪ ثابت 100% (نستو)" : p1 < 0.8 && p2 < 0.8 ? "💪 يحتاج دفعة: يومان تحت 80%" : p1 >= 1 && p1 >= p2 ? "⭐ في أفضل حالاته" : p1 >= 1 ? "✅ على المسار" : "🟡 قريب من الهدف";
      const nm = esc(nameOf ? nameOf((bs.find(b => b.id === s.id)) || {}) : s.id);
      return `<div><span>${i + 1}</span><b>${nm}</b><span>${nost ? "—" : `<b class="${p1 >= 1 ? "hvok" : "hvlow"}">${Math.round(p1 * 100)}%</b>`}</span><span>${nost ? "" : p1 > p2 + 0.02 ? "↑" : p1 < p2 - 0.02 ? "↓" : "="}</span><span>${k ? "🔥" + k : "—"}</span><span>${tag}</span></div>`; }).join("");
    return `<div class="card"><h2>💓 نبض الفروع (أمس ${CP.short(y1)})</h2><p class="mut" style="font-size:12px;margin:0 0 8px">للإدارة فقط: من يحتاج اتصالاً أو تشجيعاً اليوم. النسبة = إيراد أمس ÷ الهدف اليومي للفرع. 🔥 = أيام هدف متتالية (حقق فيها هدفه اليومي).</p><div class="hvpl"><div class="hh"><span>#</span><span>النادي</span><span>أمس</span><span>الاتجاه</span><span>سلسلة</span><span>ملاحظة</span></div>${rows}</div></div>`;
  }
  /* رسالة الصباح لمجموعة الفريق */
  function hvMorning(D, nameOf) {
    const g = hvGoal(D), td = CP.today(), r = hvCompute(D, false, !!window.__hvPv), tot = CP.range(HV.from, HV.to).length, x = HT.ar, nm = id => { const b = (D.branches || []).find(z => z.id === id) || {}; return nameOf ? nameOf(b) : (b.name_ar || id); };
    if (td < HV.from) return `☀️ صباح الخير يا أبطال\n⏳ بقي ${dW(dDiff(td, HV.from), "ar")} على «الحصاد الكبير» (21 – 31 ديسمبر)\n🎯 هدف الفريق اليوم: ${om(g.need)} ر.ع\nجهّزوا عملاءكم ومبادراتكم من الآن 💪`;
    const el = Math.min(tot, dDiff(HV.from, td) + 1), last = r.days[r.n - 1], st = last ? r.rows.filter(s => !s.nostro).sort((a, b) => (b.daily[last] || 0) - (a.daily[last] || 0))[0] : null;
    return `☀️ صباح الحصاد · اليوم ${el} من ${tot}\n` + (st && st.daily[last] > 0 ? `⭐ نجم ${CP.short(last)}: ${nm(st.id)} (${Math.round(st.daily[last] * 100)}% من هدفه اليومي)\n` : "") + `🎯 هدف الفريق اليوم: ${om(g.need)} ر.ع\n🔥 تحدي اليوم: كل فرع يتجاوز رقمه أمس، ومبادرة معتمدة واحدة على الأقل\n💬 ${x.daily[el - 1] || ""}\nالترتيب وهدف كل فرع في صفحة الحملة 🏆`;
  }
  const HVHOW = `<div class="card"><h2>📖 الحصاد الكبير في دقيقة</h2>
    <p style="line-height:1.9;margin:4px 0 8px">آخر <b>11 يوماً</b> من ديسمبر (21 – 31). بعد 3 أسابيع من الحملة، هذه آخر فرصة لنكمل هدف الشهر. كل فرع (نادٍ) يتنافس على <b>100 نقطة</b>، والترتيب يتحدّث كل صباح، وأفضل 3 يُتوّجون يوم 31.</p>
    <div class="hvax"><div><b>60</b>💰 الإيراد<br>نسبة تحقيق هدف الفرع في الحصاد (الأقصى عند 120%)</div><div><b>25</b>🤝 المبادرات<br>مثل الدوري: 📣 عزز المبيعات + 🤝 عزز التعاون (المعتمد فقط)</div><div><b>15</b>🎯 أيام الهدف<br>عدد الأيام التي حقق فيها الفرع هدفه اليومي من الإيراد</div></div>
    <h3 style="margin:12px 0 4px;font-size:15px">🔄 كيف يشتغل كل يوم</h3>
    <div class="hvflow"><div><b>1. الشباب يبيعون</b>ويسجّلون مبادرات «📣 عزز المبيعات» لفرعهم و«🤝 عزز التعاون» لفرع آخر، بالإثبات من صفحتهم.</div><div><b>2. الإدارة تعتمد</b>المبادرة أو ترفضها من تبويب الاعتماد.</div><div><b>3. كل صباح</b>تحدّث الإيراد من نت سويت وتطلق نتائج أمس من تبويب الدوري.</div><div><b>4. الكل يرى</b>الترتيب الجديد، نجم أمس، وهدف اليوم لكل فرع، فيبدأ يومه بتحدٍ واضح.</div><div><b>5. يوم 31</b>عرض التتويج على الشاشة وشهادات أفضل 3.</div></div></div>`;
  const HVWHO = `<div class="card"><h2>👀 من يرى ماذا</h2><div class="hvwho"><div><h3>👥 الموظف يرى</h3><ul><li>قبل الفتح: «🎁 مفاجأة الختام» فقط</li><li>بعد الفتح: الترتيب والنقاط ومنصة التتويج</li><li>بطاقة فرعه: نقاطه، فرقه عن اللي فوقه، وأسرع طريق للتقدم</li><li>🎯 تحدي اليوم: هدفه اليومي، رقمه في آخر يوم، وسلسلة أيام الهدف</li><li>نجم كل يوم، ومبادرات الحصاد، والدليل</li><li>فقط الأيام التي تطلقها الإدارة</li></ul></div><div><h3>🧑‍💼 الإدارة ترى</h3><ul><li>كل ما يراه الموظف، وكل الأيام فوراً قبل إطلاقها</li><li>📈 الصورة الكاملة: الأسابيع، المحقق، والمتوقع آخر يوم</li><li>💓 نبض الفروع: من يحتاج دفعة اليوم</li><li>فتح وقفل الحصاد، وإضافة المبادرات</li><li>رسالة الصباح، ونسخ الترتيب لواتساب</li><li>عرض التتويج والشهادات</li></ul></div></div></div>`;
  const HVMOOD = `<div class="card"><h2>💪 كيف يبدأ الشباب كل يوم أقوى من أمس</h2><div class="hvplan">
    <div><b>نتيجة كل صباح</b><span>الترتيب يتغير يومياً، فكل فرع عنده فرصة يطلع للقمة غداً.</span></div>
    <div><b>هدف اليوم</b><span>كل فرع يرى كم يحتاج اليوم بالريال، بدل هدف شهري بعيد.</span></div>
    <div><b>تحدي أمس</b><span>يرى رقمه في آخر يوم وسهم ↑ أو ↓، والتحدي أن يتجاوز نفسه.</span></div>
    <div><b>سلسلة 🔥</b><span>أيام متتالية حقق فيها الفرع هدفه اليومي. كل يوم يفوته يخسر من نقاط أيام الهدف.</span></div>
    <div><b>نجم كل يوم</b><span>أعلى فرع حقق هدفه اليومي يُذكر بالاسم في الصفحة ورسالة الصباح.</span></div>
    <div><b>رسالة الصباح</b><span>زر واحد ينسخ رسالة فيها نجم أمس وهدف الفريق وتحدي اليوم للمجموعة.</span></div>
    <div><b>العد التنازلي</b><span>عدّاد الحفل والمنصة يذكّرون الكل أن الختام قريب.</span></div></div></div>`;
  /* صفحة الحصاد في لوحة الإدارة. ctx: { getD, A, toast, hero, refresh, back, bindHero } */
  function hvAdmin(ctx) {
    const nameOf = b => b.name_ar;
    const draw = () => {
      const D = ctx.getD(); if (!D) return; injectHv(); const on = hvOpen(D), have = (D.actions || []).filter(a => /^hv_/.test(a.id)), diff = (s, a) => ["cat", "pts", "cap", "ar", "ic"].some(k => String(s[k]) !== String(a[k])), miss = HVSEED.filter(s => { const a = have.find(z => z.id === s.id); return !a || diff(s, a); }).concat(have.filter(a => HVDROP.includes(a.id) && String(a.active) !== "0").map(a => Object.assign({}, a, { drop: 1 })));
      const B = (id, t, s, cls) => `<button id="${id}" class="${cls || ""}"><b>${t}</b><small>${s}</small></button>`;
      const plan = [["قبل 21 ديسمبر", "أضف مبادرات الحصاد، وراجع الترتيب بالمعاينة، وجهّز رسالة الإعلان."], ["21 ديسمبر", "اضغط «فتح الحصاد للموظفين» وأعلنه في مجموعة الفريق. المبادرات تُفعَّل تلقائياً مع الفتح."], ["كل صباح", "حدّث الإيراد من نت سويت، واعتمد المبادرات المعلّقة، ثم أطلق نتائج أمس من تبويب الدوري، وانسخ الترتيب لمجموعة واتساب."], ["30 ديسمبر", "مراجعة أخيرة للأرقام والاعتراضات قبل الختام."], ["31 ديسمبر", "عرض التتويج على الشاشة الكبيرة، وطباعة شهادات أفضل 3 وتوقيعها."]];
      document.getElementById("app").innerHTML = ctx.hero("الحصاد الكبير") + `<main class="wrap"><p><button class="btn sec sm" id="w4b">↩ القوالب</button></p>
      ${HVHOW}${hvBig(D)}
      <div class="card hvadm" style="border:2px solid ${on ? "#2e9d57" : "#f2b544"}"><h2>🎛️ لوحة تحكم الحصاد <span class="hvst ${on ? "on" : "off"}">${on ? "🟢 مفتوح للموظفين" : "🔒 مقفل · الموظفون يرون التشويق فقط"}</span></h2><p class="sub">${on ? "الموظفون يرون الترتيب والدليل والمبادرات وبطاقة فرعهم." : "الموظفون يرون «🎁 مفاجأة الختام · ؟ ؟ ؟» فقط. أنت ترى كل شيء هنا."}</p>
      <div class="ctl">${B("w4t", on ? "🔒 قفل الحصاد" : "🚀 فتح الحصاد للموظفين", on ? "يرجع الموظفون للتشويق وتتوقف مبادراته" : "يظهر كل شيء وتتفعّل مبادراته", on ? "red" : "main")}${B("hvseed", miss.length ? `🌱 إضافة أو تحديث مبادرات الحصاد (${miss.length})` : `✅ مبادرات الحصاد جاهزة (${have.length})`, miss.length ? "6 «عزز المبيعات» + 2 «عزز التعاون» بإثباتها" : "تظهر للموظفين مع فتح الحصاد")}${B("hvcer", "🎬 عرض التتويج", "كشف الثالث ثم الثاني ثم البطل على الشاشة")}${B("hvcert", "🖨️ شهادات أفضل 3", "صفحة طباعة جاهزة للتوقيع")}${B("hvwa", "📋 نسخ الترتيب لواتساب", "رسالة جاهزة تلصقها في مجموعة الفريق")}${B("hvmo", "☀️ رسالة الصباح", "نجم أمس + هدف الفريق + تحدي اليوم")}</div></div>
      ${hvTidyCard(D)}${hvPulse(D, nameOf)}${HVWHO}${HVMOOD}
      <div class="card"><h2>🗓️ خطة إدارة الحصاد</h2><div class="hvplan">${plan.map(p => `<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join("")}</div></div>
      <div class="card" style="background:#fbf3df;border:0"><h2 style="margin:0">👇 صفحة الحصاد كما تظهر (بكل الأيام)</h2><p class="mut" style="font-size:12.5px;margin:4px 0 0">أنت ترى كل الأيام فوراً. الموظف يرى فقط الأيام التي تطلقها من تبويب الدوري، ويرى أيضاً بطاقة فرعه وتحدي اليوم.</p></div>
      ${crown(D, "ar", "", nameOf, { adm: true })}</main>`;
      document.getElementById("w4b").onclick = ctx.back; crownBind(document.getElementById("app"), draw); if (ctx.bindHero) ctx.bindHero();
      document.getElementById("w4t").onclick = async () => {
        const to = !on; if (!confirm(to ? "فتح الحصاد للموظفين الآن؟" : "قفل الحصاد عن الموظفين؟")) return;
        const row = (D.actions || []).find(a => a.id === "lgcfg"), g = CP.lgCfg(D); g.hv = to ? 1 : 0; g.log = (g.log || []).concat([{ t: new Date().toISOString(), a: (to ? "open " : "close ") + "harvest", by: "الإدارة" }]).slice(-20);
        const r = await ctx.A("upsert", { table: "Actions", row: Object.assign({}, row, { ar: JSON.stringify(g) }) });
        for (const a of (D.actions || []).filter(z => /^h[vn]_/.test(z.id))) await ctx.A("upsert", { table: "Actions", row: Object.assign({}, a, { active: to && !HVDROP.includes(a.id) ? 1 : 0 }) });
        ctx.toast(r && r.ok ? (to ? "فُتح الحصاد 🚀" : "قُفل الحصاد") : "تعذّر الحفظ"); await ctx.refresh(); draw();
      };
      document.getElementById("hvseed").onclick = async () => {
        if (!miss.length) return ctx.toast("المبادرات موجودة، وتُدار من تبويب المبادرات");
        if (!confirm(`إضافة أو تحديث ${miss.length} من مبادرات الحصاد؟\n${miss.map(s => (s.cat === "coop" ? "🤝 " : "📣 ") + s.ic + " " + s.ar + " (+" + s.pts + ")").join("\n")}\n\n${on ? "الحصاد مفتوح، فستظهر للموظفين فوراً." : "تبقى مخفية حتى تفتح الحصاد."}`)) return;
        let ok = 0; for (const s of miss) { const r = await ctx.A("upsert", { table: "Actions", row: (({ drop, ...x }) => Object.assign(x, { active: on && !drop ? 1 : 0 }))(s) }); if (r && r.ok) ok++; } /* hv_post القديمة إن وُجدت تبقى كما هي، وتُحسب «عزز المبيعات» */
        ctx.toast(ok === miss.length ? "مبادرات الحصاد جاهزة ✅" : `أُضيف ${ok} من ${miss.length}`); await ctx.refresh(); draw();
      };
      hvTidyBind(ctx, draw);
      document.getElementById("hvcer").onclick = () => ceremony(ctx.getD(), nameOf);
      document.getElementById("hvcert").onclick = () => { if (!certificates(ctx.getD(), nameOf)) ctx.toast(hvCompute(ctx.getD(), true, !!window.__hvPv).n ? "اسمح بالنوافذ المنبثقة ثم حاول مرة أخرى" : "لا نتائج بعد"); };
      document.getElementById("hvmo").onclick = async () => { const t = hvMorning(ctx.getD(), nameOf); try { await navigator.clipboard.writeText(t); ctx.toast("نُسخت رسالة الصباح ✅"); } catch (e) { prompt("انسخ الرسالة:", t); } };
      document.getElementById("hvwa").onclick = async () => { const t = hvText(ctx.getD(), nameOf); try { await navigator.clipboard.writeText(t); ctx.toast("نُسخ الترتيب ✅ الصقه في المجموعة"); } catch (e) { prompt("انسخ الرسالة:", t); } };
      window.scrollTo({ top: 0 });
    };
    draw();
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
  window.CPH = { tiles, bind, harvest, crown, crownBind, hvOpen, hvCompute, hvRoute, hvText, hvMorning, hvGoal, hvAdmin, hvMini, hvHead, HNSEED, hvUsage, ceremony, certificates, HVSEED, modal, w3open, WEEKS };
})();
