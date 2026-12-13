/* cp-weekly.js — عرض أداء الأسبوع للشاشة (اجتماع الاثنين): يتعبأ تلقائياً من البيانات */
(function () {
  const N = v => CP.num(v), E = s => CP.esc(String(s == null ? "" : s)), f = v => Math.round(v).toLocaleString("en-US");
  const T = {
    ar: {
      cover: "عرض أداء الأسبوع", sub: "ختامها مسك · نسائم صلالة", kpi: "أرقام الأسبوع في لمحة", rev: "إيراد الأسبوع", avg: "المتوسط اليومي", vsPrev: "مقابل الأسبوع السابق", vsNov: "مقابل نوفمبر (نفس الأيام)", omr: "ر.ع",
      daily: "الإيراد يوماً بيوم", dec: "ديسمبر 2026", nov: "نوفمبر 2026 (نفس اليوم)", br: "أداء الفروع", brn: "الفرع", wk: "الأسبوع", d: "متوسط يومي", g1: "مقابل الأسبوع السابق", g2: "مقابل نوفمبر",
      pts: "المبادرات والنقاط", teams: "ترتيب الفرق", topB: "أعلى الفروع نقاطاً هذا الأسبوع", us: "ما يميّزنا", care: "نحتاج انتباهاً", lg: "الدوري الكبير", next: "الأسبوع القادم", thanks: "شكراً لكل فريق", thanksSub: "نتنافس لنتحسن جميعاً",
      p: "نقطة", none: "لا يوجد", partial: "الأسبوع ما زال جارياً: الأرقام حتى أمس", nodata: "لا بيانات كافية بعد", prev: "الأسبوع السابق", lgTeaser: "قريباً تُطلق صافرة البداية… سبعة أندية، مباراة كل يوم، وسرٌّ اسمه التعاون قد يقلب كل النتائج. فمن سيرفع الكأس؟ 🏆", lgTitle: "ترتيب الدوري", club: "النادي"
    },
    bn: {
      cover: "সাপ্তাহিক পারফরম্যান্স", sub: "খিতামুহা মিস্ক · নাসায়েম সালালাহ", kpi: "সপ্তাহের সংখ্যা এক নজরে", rev: "সপ্তাহের আয়", avg: "দৈনিক গড়", vsPrev: "আগের সপ্তাহের তুলনায়", vsNov: "নভেম্বরের তুলনায় (একই দিন)", omr: "OMR",
      daily: "দিন ধরে আয়", dec: "ডিসেম্বর ২০২৬", nov: "নভেম্বর ২০২৬ (একই দিন)", br: "শাখার পারফরম্যান্স", brn: "শাখা", wk: "সপ্তাহ", d: "দৈনিক গড়", g1: "আগের সপ্তাহ", g2: "নভেম্বর",
      pts: "উদ্যোগ ও পয়েন্ট", teams: "দলের র‍্যাঙ্কিং", topB: "এই সপ্তাহে সর্বোচ্চ পয়েন্টের শাখা", us: "আমাদের বিশেষত্ব", care: "মনোযোগ দরকার", lg: "মহা লিগ", next: "আগামী সপ্তাহ", thanks: "প্রতিটি দলকে ধন্যবাদ", thanksSub: "আমরা প্রতিযোগিতা করি সবাই এগোতে",
      p: "পয়েন্ট", none: "কিছু নেই", partial: "সপ্তাহ চলছে: গতকাল পর্যন্ত সংখ্যা", nodata: "এখনো যথেষ্ট তথ্য নেই", prev: "আগের সপ্তাহ", lgTeaser: "খুব শিগগিরই বাঁশি বাজছে… সাতটি ক্লাব, প্রতিদিন একটি ম্যাচ, আর সহযোগিতা নামের এক গোপন অস্ত্র যা সব ফল বদলে দিতে পারে। কাপ কে তুলবে? 🏆", lgTitle: "লিগ টেবিল", club: "ক্লাব"
    }
  };
  const WEEKS = [{ k: "w1", ar: "أسبوع الانطلاق", bn: "যাত্রা সপ্তাহ", from: "2026-12-01", to: "2026-12-06" }, { k: "w2", ar: "أسبوع الحسم", bn: "নিষ্পত্তি সপ্তাহ", from: "2026-12-07", to: "2026-12-13" },
    { k: "w3", ar: "الدوري الكبير", bn: "মহা লিগ", from: "2026-12-14", to: "2026-12-20" }, { k: "w4", ar: "الأسبوع الرابع", bn: "চতুর্থ সপ্তাহ", from: "2026-12-21", to: "2026-12-31" }];
  const css = `.cw{position:fixed;inset:0;z-index:9999;background:#0b1530;color:#fff;display:flex;flex-direction:column;font-family:inherit}
.cw .bar{display:flex;gap:8px;align-items:center;padding:8px 14px;background:rgba(0,0,0,.35)}.cw .bar button{border:0;background:rgba(255,255,255,.15);color:#fff;padding:7px 14px;border-radius:99px;font:inherit;font-weight:700;cursor:pointer}.cw .bar .sp{flex:1}
.cw .st{flex:1;overflow:auto;padding:3vh 5vw;display:flex;flex-direction:column;justify-content:safe center;background:radial-gradient(1200px 700px at 80% 0%,#1d3d86 0%,#0b1530 60%)}
.cw h1{font-size:clamp(28px,5.2vw,64px);margin:0 0 10px;color:#ffd36b}.cw h2{font-size:clamp(22px,3.6vw,44px);margin:0 0 18px;color:#ffd36b}.cw .lead{font-size:clamp(16px,2.2vw,28px);opacity:.9}
.cw .kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}.cw .k{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:22px;padding:20px}.cw .k small{opacity:.8;font-size:clamp(13px,1.5vw,20px)}.cw .k b{display:block;font-size:clamp(30px,5vw,64px);line-height:1.1;margin-top:6px}
.up{color:#5fe39a}.dn{color:#ff8a80}.cw table{width:100%;border-collapse:collapse;font-size:clamp(14px,1.9vw,26px)}.cw th,.cw td{padding:9px 10px;border-bottom:1px solid rgba(255,255,255,.14);text-align:center}.cw th{color:#ffd36b}.cw td:first-child,.cw th:first-child{text-align:start}
.cw ul{font-size:clamp(16px,2.3vw,30px);line-height:1.9;margin:0;padding-inline-start:1.2em}.cw .two{display:grid;grid-template-columns:1fr 1fr;gap:24px}@media(max-width:800px){.cw .two{grid-template-columns:1fr}}
.cw .bars{display:flex;align-items:flex-end;gap:2.2vw;height:42vh;padding-top:10px}.cw .bc{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end}.cw .pr{display:flex;gap:4px;align-items:flex-end;width:100%;height:85%}.cw .pr i{flex:1;border-radius:8px 8px 0 0;display:block;min-height:3px}.cw .bc span{font-size:clamp(12px,1.6vw,20px);opacity:.9;text-align:center}
.cw.id{background:#041a22}.cw.id .st{background:radial-gradient(1200px 700px at 80% 0%,#0d5663 0%,#07363f 40%,#041a22 75%)}.cw.id h1,.cw.id h2{color:#f5c542;font-family:Alexandria,inherit}.cw.id h3{color:#17c3d4}.cw.id th{color:#f5c542}.cw.id .k{border-color:rgba(23,195,212,.4);background:rgba(23,195,212,.08)}.cw.id .bar{background:rgba(4,26,34,.8)}.cw.id .dots i.on{background:#f5c542}.cw.id li::marker{color:#17c3d4}
.cw .bar .blg{height:30px;width:auto;margin-inline-start:10px}.cw .clubs{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:2.4vh}.cw .cb{display:flex;flex-direction:column;align-items:center;gap:1.4vh;font-size:clamp(14px,2vw,28px);text-align:center}
.cw .mcs{display:grid;gap:1.6vh;margin-top:1vh}.cw .mcx{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:2vw;background:rgba(255,255,255,.07);border:1px solid rgba(23,195,212,.35);border-radius:3vh;padding:1.2vh 3vw}.cw .mcx .cl{display:flex;flex-direction:column;align-items:center;gap:1vh;font-size:clamp(14px,2.2vw,32px);text-align:center}.cw .vsx{font-size:clamp(28px,5vw,70px);font-weight:900;color:#f5c542;font-family:Alexandria,inherit}
.cw .ev{margin:1vh 0 2vh;background:rgba(245,197,66,.14);border:1px solid #f5c542;border-radius:2.4vh;padding:1.6vh 2.4vh;font-size:clamp(16px,2.3vw,32px);line-height:1.7}
.cw .dots{display:flex;gap:6px;justify-content:center;padding:8px}.cw .dots i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.3)}.cw .dots i.on{background:#ffd36b}`;
  function inject() { if (!document.getElementById("cpwfont")) { const l = document.createElement("link"); l.id = "cpwfont"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Alexandria:wght@600;700&display=swap"; document.head.appendChild(l); } if (document.getElementById("cpwcss")) return; const s = document.createElement("style"); s.id = "cpwcss"; s.textContent = css; document.head.appendChild(s); }
  const arr = (D, key) => String((D.config || {})[key] || "").replace(/^[a-zA-Z]+/, "").split(/[;,]/).map(x => Number(x) || 0);
  const pc = (x, y) => y > 0 ? (x - y) / y * 100 : null;
  const pcS = p => p == null ? "—" : `<span class="${p >= 0 ? "up" : "dn"}">${p >= 0 ? "▲ +" : "▼ "}${p.toFixed(1)}%</span>`;
  function data(D, wk) {
    const w = WEEKS.find(x => x.k === wk) || WEEKS[1], i = WEEKS.indexOf(w), td = CP.today(), SS = CP.salesStats(D, td), R = SS.R.rev;
    const upto = w.to < td ? w.to : CP.addDays(td, -1), days = CP.range(w.from, upto).filter(d => d >= w.from), partial = w.to >= td;
    const pw = i > 0 ? WEEKS[i - 1] : null, pdays = pw ? CP.range(pw.from, pw.to).filter(d => d < td).slice(0, days.length) : [];
    const brs = (D.branches || []).filter(b => String(b.active) !== "0");
    const sumB = (id, ds) => ds.reduce((s, d) => s + (R[id + "|" + d] || 0), 0), dayNum = d => Number(d.slice(8));
    const nov = id => arr(D, "nov_" + id), novSum = (id, ds) => ds.reduce((s, d) => s + (nov(id)[dayNum(d) - 1] || 0), 0);
    const rows = brs.map(b => { const r = sumB(b.id, days), p = sumB(b.id, pdays), n = novSum(b.id, days); return { b, r, p, avg: days.length ? r / days.length : 0, pavg: pdays.length ? p / pdays.length : 0, nov: n, gp: pdays.length && days.length ? pc(r, p) : null, gn: pc(r, n) }; });
    const tot = rows.reduce((t, x) => ({ r: t.r + x.r, p: t.p + x.p, n: t.n + x.nov }), { r: 0, p: 0, n: 0 });
    const byDay = days.map(d => ({ d, dec: brs.reduce((s, b) => s + (R[b.id + "|" + d] || 0), 0), nov: brs.reduce((s, b) => s + (nov(b.id)[dayNum(d) - 1] || 0), 0) }));
    const C = CP.calc(D), wdays = days;
    const pts = brs.map(b => ({ b, p: wdays.reduce((s, d) => s + ((C.byId[b.id] || { byDay: {} }).byDay[d] || 0), 0) })).sort((a, c) => c.p - a.p);
    const teamPts = (D.teams || []).map(t => { const bs = brs.filter(b => b.teamId === t.id); return { t, bs, p: bs.reduce((s, b) => s + (pts.find(x => x.b.id === b.id) || { p: 0 }).p, 0) / Math.max(1, bs.length) }; }).sort((a, c) => c.p - a.p);
    const cons = (D.contracts || []).filter(c => c.status !== "void" && c.createdDate >= w.from && c.createdDate <= upto && N(c.days) <= 35).sort((a, c) => N(c.amount) - N(a.amount));
    return { w, i, days, partial, rows, tot, byDay, pts, teamPts, cons, prevOK: pdays.length > 0, td, avg: days.length ? tot.r / days.length : 0, pavg: pdays.length ? tot.p / days.length : 0 };
  }

  /* ---------- عرض الدوري الكبير (بهوية نسائم صلالة) ---------- */
  const LX = {
    ar: { cover: "الدوري الكبير", cs: "ختامها مسك · نسائم صلالة", dates: "14 – 20 ديسمبر 2026", tag: "سبعة أندية · مباراة كل يوم · كأس واحد", clubs: "الأندية السبعة", clubsN: "عوقد مربع ب يلعب مع عوقد كنادٍ واحد", how: "كيف تُلعب المباراة؟", r1: "💰 الإيراد", r1d: "من ارتفع إيراده أكثر عن أساسه", r2: "📣 التنشيط", r2d: "نقاط المبادرات المعتمدة لفرعك", r3: "🤝 التعاون", r3d: "نقاط مساعدة فرع آخر",
      howN: ["فوز بجولة = نقطة، والتعادل نصف نقطة لكل طرف", "نتيجة المباراة = مجموع نقاط الجولات (مثال 2 – 1)", "فوز بالمباراة = 3 نقاط في الترتيب، تعادل = نقطة، خسارة = صفر"], fair: "لماذا الدوري عادل للفروع الصغيرة؟", base: "أساس كل نادٍ (ر.ع يومياً)",
      fairN: ["كل نادٍ يُقارَن بنفسه، لا بفرع آخر", "الأساس = متوسط إيراد النادي اليومي في أسبوع الحسم 7–13 ديسمبر", "نسبة الارتفاع = (رقم اليوم − الأساس) ÷ الأساس", "فرق أقل من نقطتين مئويتين بين النسبتين = تعادل الجولة", "السعادة نستو (ممتلئ دائماً): إن حافظ على إيراده يُحسب له +3%"],
      act: "التنشيط والتعاون", actN: (a, c) => [`📣 تنشيط: ${a} مبادرة لفرعك (نشر، تسويق، تقييمات، تواصل…)`, `🤝 تعاون: ${c} مبادرة «ساعد فرعاً آخر»`, "لا حدّ يومي للنقاط: من يشتغل أكثر يربح أكثر", "الفرع الذي استلم المساعدة يسجّل «✅ استلمنا مساعدة» ويأخذ نقطتين", "الحجوزات لا تدخل في الدوري، وما لا تعتمده الإدارة لا يُحسب"],
      rest: "الراحة والجوكر والدرع", restN: ["😴 كل نادٍ يستريح يوماً واحداً. إن سجّل فيه 10 نقاط تنشيط أو تعاون يربح نقطة في الترتيب", "🃏 الجوكر: يضاعف نقاط جولات يوم واحد تختاره", "🛡️ الدرع: يحوّل خسارة يوم واحد إلى تعادل", "أبلغ الإدارة باختيارك قبل بداية اليوم"],
      sched: "جدول الأسبوع", day1: "مباريات اليوم الأول", ev: "حدث اليوم", restTd: "يستريح", when: "متى تظهر النتيجة؟", whenN: ["نتيجة اليوم «جارية» طوال اليوم وتتغير مع كل إدخال", "تصير نهائية صباح الغد بعد رفع الإيراد واعتماد الإدخالات", "المرفوض يسقط من النقاط", "بطل الدوري: الأعلى نقاطاً بعد مباريات الأحد 20 ديسمبر"], std: "الترتيب الآن", res: "نتائج أمس", club: "النادي", pl: "لعب", p: "نقاط", thanks: "بالتوفيق للجميع", thanksSub: "نتنافس لنتحسن جميعاً، ونساعد بعضنا لنفوز معاً", vs: "×", open: "تنطلق صافرة البداية", note: "الأندية بأسماء الفروع" },
    bn: { cover: "মহা লিগ", cs: "খিতামুহা মিস্ক · নাসায়েম সালালাহ", dates: "১৪ – ২০ ডিসেম্বর ২০২৬", tag: "সাতটি ক্লাব · প্রতিদিন একটি ম্যাচ · একটি কাপ", clubs: "সাতটি ক্লাব", clubsN: "আওকাদ ব্লক বি আওকাদের সাথে একটি ক্লাব", how: "ম্যাচ কীভাবে খেলা হয়?", r1: "💰 আয়", r1d: "যার আয় নিজের ভিত্তির চেয়ে বেশি বাড়ল", r2: "📣 সক্রিয়করণ", r2d: "আপনার শাখার অনুমোদিত উদ্যোগের পয়েন্ট", r3: "🤝 সহযোগিতা", r3d: "অন্য শাখাকে সাহায্যের পয়েন্ট",
      howN: ["রাউন্ড জিতলে ১ পয়েন্ট, ড্র হলে দুজনেই অর্ধেক", "ম্যাচের ফল = রাউন্ডের পয়েন্টের যোগফল (যেমন ২ – ১)", "ম্যাচ জিতলে টেবিলে ৩ পয়েন্ট, ড্র ১, হার ০"], fair: "ছোট শাখার জন্য কেন ন্যায্য?", base: "প্রতিটি ক্লাবের ভিত্তি (রিয়াল/দিন)",
      fairN: ["প্রতিটি ক্লাব নিজের সাথে তুলনা হয়, অন্য শাখার সাথে নয়", "ভিত্তি = ৭–১৩ ডিসেম্বর সপ্তাহে ক্লাবের গড় দৈনিক আয়", "বৃদ্ধি = (আজকের সংখ্যা − ভিত্তি) ÷ ভিত্তি", "দুই বৃদ্ধির পার্থক্য ২ শতাংশ পয়েন্টের কম হলে রাউন্ড ড্র", "সাআদা নেস্তো (সবসময় পূর্ণ): আয় ধরে রাখলে +৩% ধরা হয়"],
      act: "সক্রিয়করণ ও সহযোগিতা", actN: (a, c) => [`📣 সক্রিয়করণ: নিজের শাখার ${a}টি উদ্যোগ (পোস্ট, মার্কেটিং, রিভিউ, যোগাযোগ…)`, `🤝 সহযোগিতা: «অন্য শাখাকে সাহায্য» ${c}টি উদ্যোগ`, "দিনে পয়েন্টের কোনো সীমা নেই: যত বেশি কাজ, তত বেশি পয়েন্ট", "যে শাখা সাহায্য পেল সে «✅ সাহায্য পেয়েছি» লিখে ২ পয়েন্ট পায়", "বুকিং লিগে গণ্য নয়; ব্যবস্থাপনা অনুমোদন না করলে গণনা হয় না"],
      rest: "বিশ্রাম, জোকার ও ঢাল", restN: ["😴 প্রতি ক্লাব একদিন বিশ্রাম নেয়। সেদিন ১০ সক্রিয়করণ বা সহযোগিতা পয়েন্ট করলে টেবিলে ১ পয়েন্ট", "🃏 জোকার: নির্বাচিত দিনের রাউন্ড পয়েন্ট দ্বিগুণ", "🛡️ ঢাল: নির্বাচিত দিনের হারকে ড্র করে", "দিন শুরুর আগে ব্যবস্থাপনাকে জানান"],
      sched: "সপ্তাহের সূচি", day1: "প্রথম দিনের ম্যাচ", ev: "আজকের ইভেন্ট", restTd: "বিশ্রামে", when: "ফল কখন চূড়ান্ত?", whenN: ["আজকের ফল সারাদিন «চলছে» এবং প্রতিটি এন্ট্রিতে বদলায়", "পরদিন সকালে আয় আপলোড ও এন্ট্রি অনুমোদনের পর চূড়ান্ত", "বাতিল এন্ট্রি পয়েন্ট থেকে বাদ", "চ্যাম্পিয়ন: ২০ ডিসেম্বর রবিবারের পর সর্বোচ্চ পয়েন্ট"], std: "এখনকার টেবিল", res: "গতকালের ফল", club: "ক্লাব", pl: "খেলা", p: "পয়েন্ট", thanks: "সবার জন্য শুভকামনা", thanksSub: "আমরা প্রতিযোগিতা করি সবাই এগোতে, সাহায্য করি একসাথে জিততে", vs: "×", open: "বাঁশি বাজছে", note: "ক্লাবের নাম শাখার নামেই" }
  };
  function leagueSlides(D, lang) {
    const x = LX[lang], L = CPL.compute(D), S = [], nm = id => E(CPL.clubName(D, L.by[id], lang)), ph = (id, sz) => `<img src="img/${id}.jpg" alt="" style="width:${sz || 10}vh;height:${sz || 10}vh;border-radius:50%;object-fit:cover;border:.5vh solid #17c3d4;box-shadow:0 1vh 3vh rgba(0,0,0,.45)">`;
    const nAct = (D.actions || []).filter(a => a.cat !== "auto" && a.cat !== "book" && a.cat !== "coop" && !/^h\d+$/.test(a.id) && String(a.active) !== "0").length || 73, nCoop = CPL.COOP_IDS.length;
    const ST = L.rounds.length ? CP.addDays("2026-12-14", 0) : "2026-12-14";
    S.push(`<div style="text-align:center"><img src="img/logo-h.png" alt="" style="height:12vh;margin-bottom:3vh"><div style="font-size:11vw;line-height:1">🏆</div><h1 style="font-size:clamp(34px,7vw,92px)">${x.cover}</h1><h2 style="color:#fff">${x.cs}</h2><p class="lead">${x.dates}</p><p class="lead" style="color:#17c3d4;font-weight:700">${x.tag}</p></div>`);
    S.push(`<h2>${x.clubs}</h2><div class="clubs">${L.ids.map(id => `<div class="cb">${ph(id, 15)}<b>${nm(id)}</b></div>`).join("")}</div><p class="lead" style="opacity:.7;margin-top:2vh;text-align:center">${x.clubsN}</p>`);
    S.push(`<h2>${x.how}</h2><div class="kp" style="margin-bottom:3vh"><div class="k"><b style="font-size:clamp(24px,3.4vw,46px)">${x.r1}</b><small>${x.r1d}</small></div><div class="k"><b style="font-size:clamp(24px,3.4vw,46px)">${x.r2}</b><small>${x.r2d}</small></div><div class="k"><b style="font-size:clamp(24px,3.4vw,46px)">${x.r3}</b><small>${x.r3d}</small></div></div><ul>${x.howN.map(q => `<li>${E(q)}</li>`).join("")}</ul>`);
    S.push(`<h2>${x.fair}</h2><div class="two"><div><ul>${x.fairN.map(q => `<li>${E(q)}</li>`).join("")}</ul></div><div><h3>${x.base}</h3><table>${L.ids.map(id => `<tr><td style="display:flex;align-items:center;gap:1.4vh">${ph(id, 5)} ${nm(id)}</td><td><b>${f(L.base[id].rev)}</b></td></tr>`).join("")}</table></div></div>`);
    S.push(`<h2>${x.act}</h2><ul>${x.actN(nAct, nCoop).map(q => `<li>${E(q)}</li>`).join("")}</ul>`);
    S.push(`<h2>${x.rest}</h2><ul>${x.restN.map(q => `<li>${E(q)}</li>`).join("")}</ul>`);
    const dayRow = (ms, d) => `<tr><td style="white-space:nowrap"><b>${CP.dayName(d, lang)}</b><br><small>${CP.short(d)}</small></td><td><div style="display:flex;flex-wrap:wrap;gap:1.2vh 2.4vh;justify-content:center">${ms.map(([a, b]) => `<span style="display:inline-flex;align-items:center;gap:1vh;background:rgba(255,255,255,.07);border-radius:99px;padding:.6vh 1.4vh">${ph(a, 4.4)}<span>${nm(a)} ${x.vs} ${nm(b)}</span>${ph(b, 4.4)}</span>`).join("")}</div></td></tr>`;
    S.push(`<h2>${x.sched}</h2><table style="font-size:clamp(12px,1.7vw,22px)">${L.rounds.map((ms, i) => dayRow(ms, CP.addDays("2026-12-14", i))).join("")}</table>`);
    const d1 = L.opened && L.td <= L.lastDate ? L.td : "2026-12-14", ms1 = L.matches.filter(m => m.date === d1), rs1 = (L.rests || []).filter(q => q.date === d1), evT = L.evs[d1] ? CPL.evHtml(L, d1, lang) : "";
    S.push(`<h2>⚽ ${L.opened ? x.cover + " · " : ""}${x.day1} · ${CP.dayName(d1, lang)} ${CP.short(d1)}</h2>${evT}<div class="mcs">${ms1.map(m => `<div class="mcx">${`<div class="cl">${ph(m.a, 9)}<b>${nm(m.a)}</b></div><div class="vsx">${m.played ? m.pa + " – " + m.pb : x.vs}</div><div class="cl">${ph(m.b, 9)}<b>${nm(m.b)}</b></div>`}</div>`).join("")}</div>${rs1.map(q => `<p class="lead" style="text-align:center;margin-top:2vh">😴 ${x.restTd}: <b>${nm(q.id)}</b></p>`).join("")}`);
    if (L.opened) {
      S.push(`<h2>🏁 ${x.std}</h2><table><tr><th>#</th><th>${x.club}</th><th>${x.pl}</th><th>W-D-L</th><th>${x.p}</th></tr>${L.table.map((q, i) => `<tr><td>${i + 1}</td><td style="display:flex;align-items:center;gap:1.4vh">${ph(q.id, 5)} ${nm(q.id)}</td><td>${q.pl}</td><td>${q.w}-${q.d}-${q.l}</td><td><b>${q.pts}</b></td></tr>`).join("")}</table>`);
      const yd = CP.addDays(L.td, -1), ym = L.matches.filter(m => m.date === yd && m.played); if (ym.length) S.push(`<h2>${x.res} · ${CP.dayName(yd, lang)} ${CP.short(yd)}</h2><div class="mcs">${ym.map(m => `<div class="mcx"><div class="cl">${ph(m.a, 11)}<b>${nm(m.a)}</b></div><div class="vsx">${m.pa} – ${m.pb}</div><div class="cl">${ph(m.b, 11)}<b>${nm(m.b)}</b></div></div>`).join("")}</div>`);
    }
    S.push(`<h2>${x.when}</h2><ul>${x.whenN.map(q => `<li>${E(q)}</li>`).join("")}</ul>`);
    S.push(`<div style="text-align:center"><img src="img/logo-h.png" alt="" style="height:10vh;margin-bottom:3vh"><div style="font-size:10vw">🤝</div><h1>${x.thanks}</h1><p class="lead">${x.thanksSub}</p></div>`);
    return S;
  }
  function slides(D, wk, lang) {
    if (wk === "w3" && typeof CPL !== "undefined") return leagueSlides(D, lang);
    const x = T[lang], d = data(D, wk), S = [], nm = (b) => b["name_" + lang] || b.name_ar, wn = d.w[lang], br = (b) => E(nm(b));
    const tag = d.partial ? `<p class="lead" style="opacity:.7">${x.partial}</p>` : "";
    S.push(`<div style="text-align:center"><div style="font-size:12vw;line-height:1">📈</div><h1>${x.cover}</h1><h2 style="color:#fff">${E(wn)}</h2><p class="lead">${CP.short(d.w.from)} – ${CP.short(d.w.to)} · ${x.sub}</p>${tag}</div>`);
    const gp = d.prevOK ? pc(d.tot.r, d.tot.p) : null, gn = pc(d.tot.r, d.tot.n);
    S.push(`<h2>${x.kpi}</h2>${tag}<div class="kp"><div class="k"><small>💰 ${x.rev}</small><b>${f(d.tot.r)}</b><small>${x.omr}</small></div><div class="k"><small>📅 ${x.avg}</small><b>${f(d.avg)}</b><small>${x.omr}</small></div><div class="k"><small>↔️ ${x.vsPrev}</small><b>${pcS(gp)}</b><small>${d.prevOK ? x.avg + ": " + f(d.pavg) + " " + x.omr : ""}</small></div><div class="k"><small>🗓️ ${x.vsNov}</small><b>${pcS(gn)}</b><small>${f(d.tot.n)} ${x.omr}</small></div></div>`);
    const mx = Math.max(1, ...d.byDay.map(q => Math.max(q.dec, q.nov)));
    S.push(`<h2>${x.daily}</h2><div class="bars">${d.byDay.map(q => `<div class="bc"><div class="pr"><i style="height:${q.dec / mx * 100}%;background:#4f8cff"></i><i style="height:${q.nov / mx * 100}%;background:#f2b705"></i></div><b style="font-size:clamp(13px,1.8vw,24px)">${f(q.dec)}</b><span>${CP.dayName(q.d, lang)}<br>${CP.short(q.d)}</span></div>`).join("")}</div><p class="lead" style="text-align:center;margin-top:10px"><span style="color:#4f8cff">■</span> ${x.dec} &nbsp; <span style="color:#f2b705">■</span> ${x.nov}</p>`);
    const rs = d.rows.slice().sort((a, c) => (c.gp == null ? -999 : c.gp) - (a.gp == null ? -999 : a.gp));
    const H = { ar: { pv: "الأسبوع السابق", nv: "نوفمبر (نفس الأيام)" }, bn: { pv: "আগের সপ্তাহ", nv: "নভেম্বর (একই দিন)" } }[lang];
    S.push(`<h2>${x.br}</h2><table><tr><th>${x.brn}</th><th>${x.wk}</th><th>${H.pv}</th><th>%</th><th>${H.nv}</th><th>%</th></tr>${rs.map(q => `<tr><td>${br(q.b)}</td><td><b>${f(q.r)}</b></td><td>${d.prevOK ? f(q.p) : "—"}</td><td>${pcS(q.gp)}</td><td>${f(q.nov)}</td><td>${pcS(q.gn)}</td></tr>`).join("")}<tr style="font-weight:800"><td>Σ</td><td>${f(d.tot.r)}</td><td>${d.prevOK ? f(d.tot.p) : "—"}</td><td>${pcS(gp)}</td><td>${f(d.tot.n)}</td><td>${pcS(gn)}</td></tr></table>`);
    const WN = { ar: { win: "الفريق الفائز", note: "نقاط الفريق = متوسط نقاط فروعه" }, bn: { win: "বিজয়ী দল", note: "দলের পয়েন্ট = শাখাগুলোর গড় পয়েন্ট" } }[lang], tn = q => E(q.t["name" + (lang === "ar" ? "" : "_" + lang)] || q.t.name);
    const tb = d.teamPts.map((q, i) => `<li style="${i === 0 ? "background:linear-gradient(90deg,rgba(255,211,107,.28),rgba(255,211,107,.06));border:2px solid #ffd36b;border-radius:14px;padding:10px 14px;margin-bottom:10px;list-style:none" : "list-style:none;margin-bottom:8px;padding:4px 14px"}"><div style="font-size:${i === 0 ? "1.25em" : "1em"};font-weight:800">${["🥇", "🥈", "🥉"][i] || ""} ${i === 0 ? "🏆 " + WN.win + ": " : ""}${tn(q)} — ${f(q.p)} ${x.p}</div><div style="opacity:.85;font-size:.8em;margin-top:2px">${q.bs.map(b => br(b)).join(" · ")}</div></li>`).join("");
    S.push(`<h2>${x.pts}</h2><div class="two"><div><h3 style="color:#ffd36b">${x.teams}</h3><ul style="padding:0">${tb}</ul><p style="opacity:.6;font-size:.7em">${WN.note}</p></div><div><h3 style="color:#ffd36b">${x.topB}</h3><ul>${d.pts.slice(0, 4).map((q, i) => `<li>${["🥇", "🥈", "🥉", "4️⃣"][i]} ${br(q.b)} — ${f(q.p)} ${x.p}</li>`).join("")}</ul></div></div>`);
    const good = [], care = [], withG = d.rows.filter(q => q.gp != null && q.pavg >= 30).sort((a, c) => c.gp - a.gp);
    const bestDay = d.byDay.slice().sort((a, c) => c.dec - a.dec)[0], big = d.cons[0];
    const L = { ar: { bd: q => `أفضل يوم: ${CP.dayName(q.d, "ar")} ${CP.short(q.d)} بإيراد ${f(q.dec)} ر.ع`, gr: q => `أعلى ارتفاع عن الأسبوع السابق: ${nm(q.b)} (+${q.gp.toFixed(0)}%)`, bg: (c, b) => `أكبر حجز: ${f(N(c.amount))} ر.ع في ${nm(b)}`, ac: q => `الأنشط في المبادرات: ${nm(q.b)} (${f(q.p)} نقطة)`, lo: q => `أقل ارتفاعاً: ${nm(q.b)} (${q.gp.toFixed(0)}%)`, zr: q => `بلا نقاط مبادرات هذا الأسبوع: ${q}` },
      bn: { bd: q => `সেরা দিন: ${CP.dayName(q.d, "bn")} ${CP.short(q.d)}, আয় ${f(q.dec)} OMR`, gr: q => `আগের সপ্তাহের চেয়ে সর্বোচ্চ বৃদ্ধি: ${nm(q.b)} (+${q.gp.toFixed(0)}%)`, bg: (c, b) => `সবচেয়ে বড় বুকিং: ${f(N(c.amount))} OMR, ${nm(b)}`, ac: q => `উদ্যোগে সবচেয়ে সক্রিয়: ${nm(q.b)} (${f(q.p)} পয়েন্ট)`, lo: q => `সবচেয়ে কম বৃদ্ধি: ${nm(q.b)} (${q.gp.toFixed(0)}%)`, zr: q => `এই সপ্তাহে উদ্যোগের পয়েন্ট নেই: ${q}` } }[lang];
    if (bestDay && bestDay.dec > 0) good.push(L.bd(bestDay)); if (withG.length && withG[0].gp > 0) good.push(L.gr(withG[0]));
    if (big) { const b = d.rows.find(q => q.b.id === big.branchId); if (b) good.push(L.bg(big, b.b)); } if (d.pts[0] && d.pts[0].p > 0) good.push(L.ac(d.pts[0]));
    const last = withG.length ? withG[withG.length - 1] : null; if (last && last.gp < 0) care.push(L.lo(last));
    const zero = d.pts.filter(q => q.p <= 0).map(q => nm(q.b)); if (zero.length) care.push(L.zr(zero.join("، ")));
    S.push(`<h2>⭐ ${x.us}</h2><ul>${good.map(g => `<li>${E(g)}</li>`).join("") || `<li>${x.nodata}</li>`}</ul>${care.length ? `<h2 style="margin-top:26px">⚠️ ${x.care}</h2><ul>${care.map(g => `<li>${E(g)}</li>`).join("")}</ul>` : ""}`);
    if (d.i >= 2 && typeof CPL !== "undefined") { const Lg = CPL.compute(D); S.push(`<h2>🏆 ${x.lgTitle}</h2><table><tr><th>#</th><th>${x.club}</th><th>${x.p}</th><th>W-D-L</th></tr>${Lg.table.map((s, i) => `<tr><td>${i + 1}</td><td>${E(CPL.clubName(D, Lg.by[s.id], lang))}</td><td><b>${s.pts}</b></td><td>${s.w}-${s.d}-${s.l}</td></tr>`).join("")}</table>`); }
    else S.push(`<div style="text-align:center"><div style="font-size:11vw">🏆</div><h2>${x.next}</h2><p class="lead">${x.lgTeaser}</p></div>`);
    S.push(`<div style="text-align:center"><div style="font-size:11vw">🤝</div><h1>${x.thanks}</h1><p class="lead">${x.thanksSub}</p></div>`);
    return S;
  }
  function open(D, wk, lang0) {
    inject(); let lang = lang0 || "ar", idx = 0, S = slides(D, wk, lang);
    const el = document.createElement("div"); el.className = "cw" + (wk === "w3" ? " id" : ""); el.dir = lang === "ar" ? "rtl" : "ltr"; document.body.appendChild(el);
    const draw = () => { el.dir = "rtl"; el.innerHTML = `<div class="bar"><button data-a="close">✕</button><button data-a="lang">${lang === "ar" ? "বাংলা" : "عربي"}</button><button data-a="full">⛶</button>${wk === "w3" ? `<img class="blg" src="img/logo-h.png" alt="">` : ""}<span class="sp"></span><span>${idx + 1} / ${S.length}</span><button data-a="prev">‹</button><button data-a="next">›</button></div><div class="st" style="direction:${lang === "ar" ? "rtl" : "ltr"}">${S[idx]}</div><div class="dots">${S.map((_, i) => `<i class="${i === idx ? "on" : ""}"></i>`).join("")}</div>`;
      el.querySelectorAll("[data-a]").forEach(b => b.onclick = () => act(b.dataset.a)); };
    const act = a => { if (a === "close") { document.removeEventListener("keydown", key); el.remove(); } else if (a === "next") { idx = Math.min(S.length - 1, idx + 1); draw(); } else if (a === "prev") { idx = Math.max(0, idx - 1); draw(); } else if (a === "lang") { lang = lang === "ar" ? "bn" : "ar"; S = slides(D, wk, lang); draw(); } else if (a === "full") { const e = document.documentElement; (document.fullscreenElement ? document.exitFullscreen() : e.requestFullscreen && e.requestFullscreen()); } };
    const key = e => { const rtl = lang === "ar"; if (e.key === "Escape") act("close"); else if (e.key === "ArrowLeft") act(rtl ? "next" : "prev"); else if (e.key === "ArrowRight") act(rtl ? "prev" : "next"); else if (e.key === " ") act("next"); };
    document.addEventListener("keydown", key); draw();
  }
  window.CPW = { open, slides, data, WEEKS };
})();
