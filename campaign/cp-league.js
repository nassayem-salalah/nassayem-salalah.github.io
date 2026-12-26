/* cp-league.js — «الدوري الكبير» (الأسبوع الثالث 14–20 ديسمبر 2026): المحرك + الشاشات + ورقة السياسات */
(function () {
  const START = "2026-12-14", BASE_FROM = "2026-11-30", BASE_TO = "2026-12-13", CAP_SCORE = 1.5;
  const FULL_DEFAULT = ["b7"], MERGE_DEFAULT = { b8: "b4" }, STABLE_TOL = 0.05, STABLE_BONUS = 0.03, MIN_REV = 15, CAP_G = 1, DRAW_G = 0.02, CAP_INIT = Infinity, CAP_COOP = Infinity, REST_MIN = 10;
  const SYS = id => /^(cj|cs|cw|v1)$/.test(id || "") || /^(xt_|vlt_)/.test(id || ""); /* بنود نظامية: لا تُحسب نقاطاً ولا تظهر في قوائم المبادرات */
  const COOP_IDS = Array.from({ length: 40 }, (_, i) => "h" + (i + 1));
  const N = v => (typeof CP !== "undefined" ? CP.num(v) : Number(v) || 0), E = s => CP.esc(String(s == null ? "" : s));
  const CLUB = {
    b1: ["نمور ظفار", "Dhofar Tigers", "ধোফার টাইগার্স", "🐯", "#e08a1e"], b2: ["صقور سمحان", "Samhan Falcons", "সামহান ফ্যালকন্স", "🦅", "#2f6fe4"],
    b3: ["أسود دربات", "Darbat Lions", "দারবাত লায়ন্স", "🦁", "#c0392b"], b4: ["فرسان اللبان", "Frankincense Knights", "লোবান নাইটস", "🛡️", "#7d5ba6"],
    b5: ["غيوم الخريف", "Khareef Clouds", "খারিফ ক্লাউডস", "☁️", "#4a9fb5"], b6: ["نسور الوادي", "Wadi Eagles", "ওয়াদি ঈগলস", "🏔️", "#2e8b57"],
    b7: ["نجوم البحر", "Sea Stars", "সি স্টারস", "⭐", "#1e8aa6"], b8: ["شهب عوقد", "Awqad Comets", "আওকাদ কমেটস", "☄️", "#b8498f"]
  };
  const LI = { ar: 0, en: 1, bn: 2 };
  const TX = {
    ar: {
      title: "الدوري الكبير", round: "الجولة", of: "من", today: "اليوم", table: "الترتيب", matches: "المباريات", rules: "القواعد",
      rev: "الإيراد", coop: "التعاون", init: "التنشيط", live: "⏳ جارية — تُحسم بعد تحديث الإيراد", announce: "⏳ النتيجة تُعلن صباح الغد بعد مراجعة الإدارة", final: "✅ انتهت", soon: "قريباً",
      growth: "ارتفاع عن أساسه", pts: "نقاط", pl: "لعب", w: "فوز", d: "تعادل", l: "خسارة", gd: "فارق", form: "آخر المباريات",
      joker: "🃏 جوكر (×2)", shield: "🛡️ درع", event: "حدث اليوم", champ: "🏆 بطل الدوري الكبير", champSub: "كأس «ختامها مسك» — شكراً لكل فريق على روح التنافس والتعاون",
      mine: "مباراتك", all: "كل مباريات اليوم", vs: "ضد", win: "فاز", draw: "تعادل", base: "أساسه", noday: "لا توجد مباراة اليوم", nodata: "لا بيانات بعد",
      streak: "🔥 سلسلة انتصارات", teaser: "الدوري يبدأ الاثنين", coopNote: "ساعد فرعاً آخر لتربح جولة التعاون 🤝", sumTitle: "ملخص الدوري"
    },
    en: {
      title: "The Grand League", round: "Round", of: "of", today: "Today", table: "Table", matches: "Matches", rules: "Rules",
      rev: "Revenue", coop: "Cooperation", init: "Activation", live: "⏳ Live — settled after revenue update", announce: "⏳ Result announced tomorrow morning after management review", final: "✅ Finished", soon: "Soon",
      growth: "growth vs own base", pts: "pts", pl: "P", w: "W", d: "D", l: "L", gd: "GD", form: "Form",
      joker: "🃏 Joker (×2)", shield: "🛡️ Shield", event: "Today's event", champ: "🏆 Grand League Champion", champSub: "The Khitamuha Misk Cup — thank you all for the spirit of rivalry and teamwork",
      mine: "Your match", all: "All matches today", vs: "vs", win: "won", draw: "draw", base: "base", noday: "No match today", nodata: "No data yet",
      streak: "🔥 Winning streak", teaser: "League starts Monday", coopNote: "Help another branch to raise your initiatives score 🤝", sumTitle: "League summary"
    },
    bn: {
      title: "মহা লিগ", round: "রাউন্ড", of: "/", today: "আজ", table: "টেবিল", matches: "ম্যাচ", rules: "নিয়ম",
      rev: "আয়", coop: "সহযোগিতা", init: "সক্রিয়করণ", live: "⏳ চলছে — আয় আপডেটের পর চূড়ান্ত", announce: "⏳ ফল কাল সকালে ব্যবস্থাপনার পর্যালোচনার পর ঘোষিত হবে", final: "✅ শেষ", soon: "শীঘ্রই",
      growth: "নিজের ভিত্তির তুলনায় বৃদ্ধি", pts: "পয়েন্ট", pl: "খে", w: "জয়", d: "ড্র", l: "হার", gd: "পার্থক্য", form: "ফর্ম",
      joker: "🃏 জোকার (×২)", shield: "🛡️ ঢাল", event: "আজকের ইভেন্ট", champ: "🏆 মহা লিগ চ্যাম্পিয়ন", champSub: "«খিতামুহা মিস্ক» কাপ — প্রতিযোগিতা ও সহযোগিতার জন্য সবাইকে ধন্যবাদ",
      mine: "আপনার ম্যাচ", all: "আজকের সব ম্যাচ", vs: "বনাম", win: "জিতেছে", draw: "ড্র", base: "ভিত্তি", noday: "আজ ম্যাচ নেই", nodata: "এখনো তথ্য নেই",
      streak: "🔥 জয়ের ধারা", teaser: "লিগ শুরু সোমবার", coopNote: "অন্য শাখাকে সাহায্য করে উদ্যোগের পয়েন্ট বাড়ান 🤝", sumTitle: "লিগের সারসংক্ষেপ"
    }
  };
  const t = (lang, k) => (TX[lang] || TX.ar)[k] || TX.ar[k] || k;
  const bName = (b, lang) => b ? (b["name_" + lang] || b.name_ar) : "";
  const clubName = (D, b, lang) => bName(b, lang);
  const phSrc = id => "img/" + id + ".jpg", clubEm = b => CLUB[b.id] ? CLUB[b.id][3] : "🏅", clubIc = b => `<img class="cph" src="${phSrc(b.id)}" alt="" onerror="this.outerHTML='${clubEm(b)}'">`, clubCol = b => CLUB[b.id] ? CLUB[b.id][4] : "#456";

  /* ---------- المحرك ---------- */
  function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let a = hash(seed); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function fixtures(ids, seed) {
    const r = rng(seed), a = ids.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.length % 2) a.push(null); const n = a.length, out = [];
    for (let k = 0; k < n - 1; k++) { const ms = []; for (let i = 0; i < n / 2; i++) { const x = a[i], y = a[n - 1 - i]; if (x && y) ms.push(k % 2 ? [y, x] : [x, y]); } out.push(ms); a.splice(1, 0, a.pop()); }
    return out;
  }
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  function flatCfg(D, g) {
    const c = Object.assign({}, D.config || {}); g = g || CP.lgCfg(D);
    Object.keys(g.joker || {}).forEach(k => { if (g.joker[k]) c["lg_joker_" + k] = g.joker[k]; else delete c["lg_joker_" + k]; });
    Object.keys(g.shield || {}).forEach(k => { if (g.shield[k]) c["lg_shield_" + k] = g.shield[k]; else delete c["lg_shield_" + k]; });
    Object.keys(g.merge || {}).forEach(k => c["lg_merge_" + k] = g.merge[k]); Object.keys(g.full || {}).forEach(k => c["lg_full_" + k] = g.full[k]);
    return c;
  }
  /* أحداث اليوم: لكل حدث تأثير حقيقي على وزن الجولات */
  const EVT = {
    rev2: { ic: "💰", w: { rev: 2 }, ar: ["جولة الإيراد بنقطتين", "اليوم الفائز بجولة الإيراد يأخذ نقطتين بدل نقطة"], en: ["Revenue round is worth 2", "Today the revenue round winner gets 2 points instead of 1"], bn: ["আয়ের রাউন্ডে ২ পয়েন্ট", "আজ আয়ের রাউন্ড জিতলে ১ এর বদলে ২ পয়েন্ট"] },
    init2: { ic: "📣", w: { init: 2 }, ar: ["جولة التنشيط بنقطتين", "اليوم الفائز بجولة التنشيط يأخذ نقطتين بدل نقطة"], en: ["Activation round is worth 2", "Today the activation round winner gets 2 points instead of 1"], bn: ["সক্রিয়করণ রাউন্ডে ২ পয়েন্ট", "আজ সক্রিয়করণ রাউন্ড জিতলে ১ এর বদলে ২ পয়েন্ট"] },
    coop2: { ic: "🤝", w: { coop: 2 }, ar: ["جولة التعاون بنقطتين", "اليوم الفائز بجولة التعاون يأخذ نقطتين بدل نقطة"], en: ["Cooperation round is worth 2", "Today the cooperation round winner gets 2 points instead of 1"], bn: ["সহযোগিতা রাউন্ডে ২ পয়েন্ট", "আজ সহযোগিতা রাউন্ড জিতলে ১ এর বদলে ২ পয়েন্ট"] },
    all2: { ic: "🔥", w: { rev: 2, init: 2, coop: 2 }, ar: ["مباراة الذهب: كل الجولات بنقطتين", "اليوم كل جولة تساوي نقطتين، فالمباراة قد تنقلب في أي لحظة"], en: ["Golden match: every round is worth 2", "Today every round is worth 2 points, so anything can flip"], bn: ["সোনালি ম্যাচ: সব রাউন্ডে ২ পয়েন্ট", "আজ প্রতিটি রাউন্ড ২ পয়েন্টের, তাই যেকোনো কিছু উল্টে যেতে পারে"] },
    free: { ic: "✨", w: {}, ar: ["", ""], en: ["", ""], bn: ["", ""] }
  };
  const evMap = (D, g) => { const o = {}; Object.keys((D.config || {})).forEach(k => { if (/^lg_ev_\d{4}-/.test(k) && D.config[k]) o[k.slice(6)] = { t: "free", n: String(D.config[k]) }; }); Object.keys(g.ev || {}).forEach(d => { const v = g.ev[d]; if (v && (v.t || v.n)) o[d] = { t: v.t || "free", n: v.n || "" }; else delete o[d]; }); return o; };
  function evHtml(L, date, lang, pre) {
    const e = L.evs[date]; if (!e) return ""; const T = EVT[e.t] || EVT.free, tx = T[lang] || T.ar, nn = String(e.n || "").split("||").map(z => z.trim()), note = nn[{ ar: 0, en: 1, bn: 2 }[lang] || 0] || nn[0] || "", txt = [tx[0] ? `${T.ic} ${tx[0]}` : "", note].filter(Boolean).join(" — ");
    return txt ? `<div class="ev">${pre || "✨ <b>" + t(lang, "event") + ":</b>"} ${E(txt)}${tx[1] && e.t !== "free" ? `<br><small>${E(tx[1])}</small>` : ""}</div>` : "";
  }
  function compute(D, opt) {
    const ST = (opt && opt.start) || START;
    const g0 = CP.lgCfg(D), cfg = flatCfg(D, g0), td = CP.today(), allB = (D.branches || []).filter(b => String(b.active) !== "0").sort((a, b) => N(a.order) - N(b.order));
    const mergeOf = id => { const v = cfg["lg_merge_" + id]; return v !== undefined && v !== "" ? (v === "0" ? id : v) : (MERGE_DEFAULT[id] || id); };
    const brs = allB.filter(b => mergeOf(b.id) === b.id), grp = {}; allB.forEach(b => { const h = mergeOf(b.id); (grp[h] = grp[h] || []).push(b.id); });
    const ids = brs.map(b => b.id), by = {}; brs.forEach(b => by[b.id] = b);
    const R = CP.salesStats(D, td).R.rev, act = {}; (D.actions || []).forEach(a => act[a.id] = a);
    const baseDays = CP.range(BASE_FROM, BASE_TO), rounds = fixtures(ids, cfg.lg_seed || "khitamuha-misk-2026");
    const live = e => e.status === "ok", HELP = cfg_help(D), CXM = (CP.lgCfg(D).cx) || {}; /* لا يُحسب إلا ما اعتمدته الإدارة */
    /* بطاقات: جوكر cj، درع cs، قلب الخسارة إلى فوز cw — تُفعَّل بإدخال في يومها وتسري فوراً (ما لم تُرفض) */
    const CARD_N = 5, cuse = { cj: {}, cs: {}, cw: {} }, helps = {};
    (D.entries || []).slice().sort((x, y) => String(x.createdAt || x.date).localeCompare(String(y.createdAt || y.date))).forEach(e => {
      if (e.status === "rejected" || e.status === "void" || !e.date) return; const id = e.refId, c = mergeOf(e.branchId);
      if (cuse[id]) { (cuse[id][c] = cuse[id][c] || []); if (!cuse[id][c].includes(e.date)) cuse[id][c].push(e.date); }
      if (e.status === "ok" && CXM[e.id] && HELP.includes(CXM[e.id].t)) helps[c] = (helps[c] || 0) + 1; });
    const cardOn = (k, club, date) => { const L0 = (cuse[k][club] || []).slice().sort(); if (k === "cw") return L0.slice(0, Math.floor((helps[club] || 0) / CARD_N)).includes(date); return L0[0] === date; };
    const seen = {}, init = {}, coop = {}, revG = (id, d) => (grp[id] || [id]).reduce((s, x) => s + (R[x + "|" + d] || 0), 0);
    (D.entries || []).forEach(e => {
      if (!live(e) || !e.date) return; const id = e.refId; let cat;
      if (COOP_IDS.includes(id)) cat = "coop"; else if (act[id]) cat = act[id].cat === "coop" ? "coop" : act[id].cat; else if (/^c_/.test(id || "")) cat = "auto"; else cat = "init";
      if (SYS(id) || cat === "book" || (cat === "auto" && id !== "c_list10")) return; /* التواصل مع 10 عملاء يدخل في التنشيط */ const k = mergeOf(e.branchId) + "|" + e.date, p = N(e.pts);
      /* المبادرة نفسها تُحسب كل مرة تُسجَّل وتُعتمد في اليوم */
      if (cat === "coop") coop[k] = (coop[k] || 0) + p * ((CXM[e.id] && HELP.includes(CXM[e.id].t)) ? 2 : 1); else init[k] = (init[k] || 0) + p;
    });
    const isFull = id => (cfg["lg_full_" + id] !== undefined && cfg["lg_full_" + id] !== "") ? String(cfg["lg_full_" + id]) === "1" : FULL_DEFAULT.includes(id);
    const novArr = x => String(cfg["nov_" + x] || "").replace(/^[a-zA-Z]+/, "").split(/[;,]/).map(v => Number(v) || 0), novC = {}, baseRev = (id, d) => d >= "2026-12-01" ? revG(id, d) : (grp[id] || [id]).reduce((s, x) => s + ((novC[x] = novC[x] || novArr(x))[Number(d.slice(8, 10)) - 1] || 0), 0);
    const base = {}; ids.forEach(id => { const r = baseDays.reduce((s, d) => s + baseRev(id, d), 0) / baseDays.length; base[id] = { rev: Math.max(MIN_REV, r), rawRev: r, full: isFull(id), merged: (grp[id] || []).length > 1 }; });
    const day = (id, d) => {
      const rev = revG(id, d), ini = init[id + "|" + d] || 0, co = coop[id + "|" + d] || 0;
      const nostro = !!base[id].full, score = nostro ? 1 : clamp(rev / base[id].rev, 0, CAP_SCORE), gRev = score - 1; /* نتيجة الإيراد = إيراد اليوم ÷ متوسط النادي، بحد أقصى 150%، ونستو ثابت 100% */
      return { rev, ini, co, score, nostro, gRev, stable: nostro, sInit: Math.min(ini, CAP_INIT), sCoop: Math.min(co, CAP_COOP) };
    };
    const evs = evMap(D, g0), wtOf = date => Object.assign({ rev: 1, init: 1, coop: 1 }, (EVT[(evs[date] || {}).t] || EVT.free).w);
    const isAdm = typeof PIN !== "undefined" && !!PIN, rel = g0.rel || {}, isFinal = date => date < td && (isAdm || !!rel[date]); /* الشباب لا يرون نتيجة أي يوم إلا بعد أن تطلقها الإدارة بزر «إطلاق وعرض النتائج» */
    const revCmp = (A, B) => A.nostro && !B.nostro ? (B.score >= 1 ? "B" : "A") : B.nostro && !A.nostro ? (A.score >= 1 ? "A" : "B") : cmp(A.score, B.score, 0);
    const cmp = (x, y, eps) => Math.abs(x - y) <= eps ? "D" : (x > y ? "A" : "B");
    const matches = [], rests = [], std = {}; ids.forEach(id => std[id] = { d100: 0, cpts: 0, sRev: 0, sBase: 0, restPts: 0, id, pl: 0, w: 0, d: 0, l: 0, rf: 0, ra: 0, pts: 0, g: 0, form: [], streak: 0 });
    rounds.forEach((ms, ri) => {
      const date = CP.addDays(ST, ri);
      ids.filter(id => !ms.some(m => m[0] === id || m[1] === id)).forEach(id => { const d0 = day(id, date), act = d0.sInit + d0.sCoop, ok = act >= REST_MIN, played = isFinal(date);
        rests.push({ date, round: ri + 1, id, act, ok, played, live: date === td }); if (played && ok) { std[id].pts += 1; std[id].restPts++; } if (played) { if (d0.score >= 1) std[id].d100++; std[id].sRev += d0.rev; std[id].sBase += base[id].rev; } });
      ms.forEach(([a, b]) => {
        const A = day(a, date), B = day(b, date), played = isFinal(date), isLive = date === td, pending = date <= td && !played;
        const rr = { rev: revCmp(A, B), init: cmp(A.sInit, B.sInit, 0), coop: cmp(A.sCoop, B.sCoop, 0) };
        const wt = wtOf(date); let pa = 0, pb = 0; Object.keys(rr).forEach(k => { const w = rr[k], x = wt[k] || 1; if (w === "A") pa += x; else if (w === "B") pb += x; else { pa += x / 2; pb += x / 2; } });
        const jA = cfg["lg_joker_" + a] === date || cardOn("cj", a, date), jB = cfg["lg_joker_" + b] === date || cardOn("cj", b, date); if (jA) pa *= 2; if (jB) pb *= 2;
        let res = pa > pb ? "A" : (pa < pb ? "B" : "D"), shield = "";
        const wA = cardOn("cw", a, date), wB = cardOn("cw", b, date), sA = cfg["lg_shield_" + a] === date || cardOn("cs", a, date), sB = cfg["lg_shield_" + b] === date || cardOn("cs", b, date);
        if (res === "B" && wA) { res = "A"; shield = "WA"; } else if (res === "A" && wB) { res = "B"; shield = "WB"; } else if (res === "B" && sA) { res = "D"; shield = "A"; } else if (res === "A" && sB) { res = "D"; shield = "B"; }
        const cA = rr.coop === "A" ? (wt.coop || 1) : rr.coop === "D" ? (wt.coop || 1) / 2 : 0, cB = rr.coop === "B" ? (wt.coop || 1) : rr.coop === "D" ? (wt.coop || 1) / 2 : 0;
        const m = { released: !!rel[date], pending, cA, cB, wt, date, round: ri + 1, a, b, A, B, rr, pa, pb, res, jA, jB, shield, played, live: isLive };
        matches.push(m);
        if (played) { const sa = std[a], sb = std[b]; sa.pl++; sb.pl++; sa.rf += pa; sa.ra += pb; sb.rf += pb; sb.ra += pa; sa.g += A.gRev; sb.g += B.gRev; sa.cpts += cA; sb.cpts += cB; if (A.score >= 1) sa.d100++; if (B.score >= 1) sb.d100++; sa.sRev += A.rev; sb.sRev += B.rev; sa.sBase += base[a].rev; sb.sBase += base[b].rev;
          if (res === "A") { sa.w++; sa.pts += 3; sb.l++; sa.form.push("W"); sb.form.push("L"); } else if (res === "B") { sb.w++; sb.pts += 3; sa.l++; sa.form.push("L"); sb.form.push("W"); } else { sa.d++; sb.d++; sa.pts++; sb.pts++; sa.form.push("D"); sb.form.push("D"); } }
      });
    });
    const table = Object.values(std).map(s => { s.gd = s.rf - s.ra; s.ratio = s.sBase ? s.sRev / s.sBase : 0; let k = 0; for (let i = s.form.length - 1; i >= 0 && s.form[i] === "W"; i--) k++; s.streak = k; return s; })
      .sort((x, y) => y.pts - x.pts || y.d100 - x.d100 || y.cpts - x.cpts || y.ratio - x.ratio || ids.indexOf(x.id) - ids.indexOf(y.id));
    const lastDate = CP.addDays(ST, rounds.length - 1), finished = td > lastDate;
    const cards = {}; ids.forEach(id => { const u = k => (cuse[k][id] || []); cards[id] = { joker: !u("cj").length ? 1 : 0, jDate: u("cj")[0] || cfg["lg_joker_" + id] || "", shield: !u("cs").length ? 1 : 0, helps: helps[id] || 0, earned: Math.floor((helps[id] || 0) / CARD_N), used: u("cw").length, need: CARD_N }; });
    return { cards, evs, td, brs, by, ids, rounds, matches, rests, table, base, finished, lastDate, cfg, curRound: Math.min(rounds.length, Math.max(1, CP.range(ST, td).length)), opened: td >= ST };
  }
  /* ---------- نصوص التعليق ---------- */
  function comment(D, m, lang, L) {
    const a = L.by[m.a], b = L.by[m.b], na = clubName(D, a, lang), nb = clubName(D, b, lang);
    const w = m.res === "A" ? na : m.res === "B" ? nb : "";
    const best = [[m.A.gRev, na, "rev"], [m.B.gRev, nb, "rev"]].sort((x, y) => y[0] - x[0])[0];
    const pct = Math.round(best[0] * 100), what = t(lang, best[2]);
    const hot = pct >= 5 ? ({ ar: ` · الأبرز: ${best[1]} (${what} +${pct}%)`, en: ` · Highlight: ${best[1]} (${what} +${pct}%)`, bn: ` · সেরা: ${best[1]} (${what} +${pct}%)` }[lang]) : "";
    const sc = `${m.pa}–${m.pb}`;
    if (!m.played) return "";
    if (m.res === "D") return ({ ar: `تعادل مشرّف بين ${na} و${nb} (${sc})${hot}`, en: `An honourable draw between ${na} and ${nb} (${sc})${hot}`, bn: `${na} ও ${nb} এর সম্মানজনক ড্র (${sc})${hot}` })[lang];
    const lo = m.res === "A" ? nb : na;
    return ({ ar: `${w} يتقدّم على ${lo} (${sc})${hot} — وغداً فرصة جديدة للجميع 💪`, en: `${w} edges ${lo} (${sc})${hot} — a fresh chance for everyone tomorrow 💪`, bn: `${w} এগিয়ে ${lo} এর বিপরীতে (${sc})${hot} — কাল সবার জন্য নতুন সুযোগ 💪` })[lang];
  }
  /* ---------- الشاشات ---------- */
  const css = `.lgh{border-radius:22px;color:#fff;padding:18px 16px;background:radial-gradient(120% 120% at 15% 0%,#0d5663,#07363f 45%,#041a22);border:1px solid rgba(245,197,66,.45);box-shadow:0 12px 28px rgba(4,26,34,.35);margin-bottom:12px;position:relative;overflow:hidden}.lgh .lgl{display:block;height:34px;width:auto;margin:0 0 10px;opacity:.95}.lgh h2{font-family:Alexandria,inherit!important;color:#f5c542!important}
.lgh h2{margin:0 0 2px;font-size:22px;color:#fff}.lgh small{opacity:.9}.lgh .ev{margin-top:10px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:8px 12px;font-size:13.5px;line-height:1.7}
.lgt{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;padding-bottom:2px}.lgt button{border:0;background:#fff;border:1px solid var(--line,#d6e9e7);padding:8px 16px;border-radius:99px;font:inherit;font-weight:800;color:#07363f;cursor:pointer;white-space:nowrap}.lgt button.on{background:#17c3d4;color:#032126;border-color:#17c3d4}
.mc{background:#fff;border-radius:20px;padding:14px;box-shadow:0 6px 18px rgba(4,40,48,.1);margin-bottom:12px;border:1px solid #d5e6e7;border-top:4px solid #17c3d4}.mc.me{outline:3px solid #f5c542}
.mc .vs{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;text-align:center}.mc .cl{display:flex;flex-direction:column;align-items:center;gap:4px;font-weight:800;font-size:14px}
.bdg{width:64px;height:64px;border-radius:50%;border:3px solid #17c3d4;position:relative;box-shadow:0 4px 12px rgba(0,0,0,.25);background:#07363f}.bdg img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}.bdg .bem{position:absolute;inset-inline-end:-6px;bottom:-4px;font-style:normal;font-size:16px;background:#fff;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.3)}.cph{width:24px;height:24px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-inline-end:2px;border:1.5px solid #d5e6e7}.mc .sc{font-size:30px;font-weight:900;color:#07363f;letter-spacing:2px;font-family:Alexandria,inherit}
.mc .st{text-align:center;font-size:12px;margin-top:6px;color:#7a6a5a}.mc .rr{display:grid;grid-template-columns:1fr 92px 1fr;gap:6px;align-items:center;margin-top:8px;font-size:13px}.mc .rr .n{text-align:center;font-weight:800;color:#6b3a1a}
.mc .rr .v{padding:5px 8px;border-radius:10px;background:#f6f1ec;text-align:center}.mc .rr .v.w{background:#d6f3df;color:#0d6b34;font-weight:800}.mc .rr .v.d{background:#fff3cf}.mc .rr .v{background:#eef6f7}
.mc .cm{margin-top:10px;font-size:13px;line-height:1.8;color:#07363f;background:#eef8f9;border-radius:12px;padding:8px 10px}.mc .tg{display:inline-block;margin:6px 4px 0;font-size:11.5px;background:#fff0c9;border-radius:99px;padding:2px 9px;font-weight:800}
.lgtb{width:100%;border-collapse:collapse;font-size:13px}.lgtb th,.lgtb td{padding:8px 5px;border-bottom:1px solid #d5e6e7;text-align:center}.lgtb td:nth-child(2),.lgtb th:nth-child(2){text-align:start}.lgtb th{background:#e3f4f6;color:#07363f}.lgtb tr.me td{background:#fff6dc;font-weight:800}.lgtb tr.top td:first-child{color:#b88a00;font-weight:900}
.fm i{display:inline-block;width:9px;height:9px;border-radius:50%;margin:0 1.5px}.fm .W{background:#2fa65a}.fm .D{background:#f0b429}.fm .L{background:#d9534f}
.lgr{border-radius:16px;background:#fff;padding:14px 16px;margin-bottom:10px;border:1px solid #d5e6e7;border-inline-start:5px solid #17c3d4;line-height:1.95;font-size:14px}.lgr h3{margin:0 0 6px;font-size:16px;color:#07363f;font-family:Alexandria,inherit}.lgr ul{margin:6px 0;padding-inline-start:20px}
.lgl{display:grid;gap:8px;margin-top:10px}.lga{display:flex;align-items:center;gap:10px;text-align:start;background:#f2fafb;border:1px solid #cfe6e9;border-radius:14px;padding:10px 12px;font:inherit;cursor:pointer;line-height:1.7}.lga .tt{flex:1}.lga .pt{font-weight:800;color:#0a7a6a;white-space:nowrap}.lga .ic{font-size:20px}.lga.dn{opacity:.6;background:#e8f3ea}.cup{text-align:center;padding:18px 10px}.cup .em{font-size:64px}`;
  function inject() { if (!document.getElementById("cplfont")) { const l = document.createElement("link"); l.id = "cplfont"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Alexandria:wght@600;700&display=swap"; document.head.appendChild(l); } if (document.getElementById("cplcss")) return; const s = document.createElement("style"); s.id = "cplcss"; s.textContent = css; document.head.appendChild(s); }
  const pctS = g => (g >= 0 ? "+" : "") + Math.round(g * 100) + "%";
  function badge(b) { return `<div class="bdg" style="border-color:${clubCol(b)}"><img src="${phSrc(b.id)}" alt="" onerror="this.style.display='none'"><i class="bem">${clubEm(b)}</i></div>`; }
  const wb = (m, k) => m.wt && m.wt[k] > 1 ? ` <b style="color:#d6741f">×${m.wt[k]}</b>` : "";
  const WKT = {"ar": ["✍️ سجّل مبادراتك اليوم", "📣 مبادرات التنشيط", "🤝 مبادرات التعاون", "يمكن تكرار المبادرة أكثر من مرة في اليوم، وتُحسب كل مرة بعد اعتماد الإدارة"], "en": ["✍️ Log your initiatives today", "📣 Activation initiatives", "🤝 Cooperation initiatives", "An initiative can be repeated several times a day; each counts after management approves it"], "bn": ["✍️ আজকের উদ্যোগ নথিভুক্ত করুন", "📣 সক্রিয়করণ উদ্যোগ", "🤝 সহযোগিতা উদ্যোগ", "প্রতিটি উদ্যোগ দিনে একবার গণনা হয় এবং ব্যবস্থাপনার অনুমোদনের পরই"]};
  const RTX = { ar: { h: "✍️ سجّل مبادراتك اليوم", sub: "يمكن تكرار المبادرة أكثر من مرة في اليوم، وتُحسب كل مرة بعد اعتماد الإدارة.", a: "📣 جولة التنشيط — مبادرات لفرعك", c: "🤝 جولة التعاون — قدّم شيئاً لفرع آخر", ok: "معتمد", pe: "بانتظار الاعتماد", done: "✅ سُجّلت اليوم", my: "نقاطك اليوم", tap: "اضغط على المبادرة ثم أرفق الإثبات" }, en: { h: "✍️ Log your initiatives today", sub: "An initiative can be repeated several times a day; each counts after management approves it.", a: "📣 Activation round — initiatives for your branch", c: "🤝 Cooperation round — give another branch something", ok: "approved", pe: "pending approval", done: "✅ logged today", my: "Your points today", tap: "Tap an initiative, then attach proof" }, bn: { h: "✍️ আজকের উদ্যোগ নথিভুক্ত করুন", sub: "প্রতিটি উদ্যোগ দিনে একবার গণনা হয় এবং ব্যবস্থাপনার অনুমোদনের পরই।", a: "📣 সক্রিয়করণ রাউন্ড — আপনার শাখার উদ্যোগ", c: "🤝 সহযোগিতা রাউন্ড — অন্য শাখাকে কিছু দিন", ok: "অনুমোদিত", pe: "অনুমোদনের অপেক্ষায়", done: "✅ আজ নথিভুক্ত", my: "আজকের পয়েন্ট", tap: "উদ্যোগে চাপুন, তারপর প্রমাণ দিন" } };
  const RT2 = { ar: { back: "→ رجوع للدوري", wk: "نقاطك هذا الأسبوع", td: "اليوم", a: "📣 مبادرات التنشيط", c: "🤝 مبادرات التعاون", ad: "مبادرات لفرعك: نشر، تسويق، تقييمات، تواصل…", cd: "قدّم شيئاً لفرع آخر ليرتفع" }, en: { back: "← Back to the league", wk: "Your points this week", td: "Today", a: "📣 Activation initiatives", c: "🤝 Cooperation initiatives", ad: "For your branch: posting, marketing, reviews, outreach…", cd: "Give another branch something to help it rise" }, bn: { back: "← লিগে ফিরুন", wk: "এই সপ্তাহে আপনার পয়েন্ট", td: "আজ", a: "📣 সক্রিয়করণ উদ্যোগ", c: "🤝 সহযোগিতা উদ্যোগ", ad: "আপনার শাখার জন্য: পোস্ট, মার্কেটিং, রিভিউ…", cd: "অন্য শাখাকে এগিয়ে নিতে কিছু দিন" } };
  function cfg_help(D) { return CP.lgCfg(D).help || ["b1", "b6"]; }
  function rdata(D, L, lang, opt) {
    const q = RTX[lang] || RTX.ar, td = L.td, wkE = (opt.entries || []).filter(e => e.date >= START && e.status !== "rejected"), es = wkE.filter(e => e.date === td), st = {}; es.forEach(e => { if (st[e.refId] !== "ok") st[e.refId] = e.status; });
    const m = CP.multOf(D, td), list = (opt.acts || []).filter(a => a.cat !== "book" && a.cat !== "auto" && !SYS(a.id)), isC = a => COOP_IDS.includes(a.id) || a.cat === "coop";
    return { q, es, wkE, st, m, act: list.filter(a => !isC(a)), coop: list.filter(isC), tot: (arr, ids) => arr.filter(e => ids.includes(e.refId)).reduce((z, e) => z + N(e.pts), 0) };
  }
  function rounds(D, L, my, lang, opt) {
    const r = rdata(D, L, lang, opt), z = RT2[lang] || RT2.ar, aI = r.act.map(a => a.id), cI = r.coop.map(a => a.id);
    const btn = (k, tt, dd, ids) => `<button class="card" data-lgtab="${k}" style="width:100%;text-align:start;border:2px solid #17c3d4;padding:14px;margin-top:10px;font:inherit;cursor:pointer"><b style="font-size:17px">${tt}</b><br><small class="mut">${dd}</small><br><small>${z.td}: <b>${r.tot(r.es, ids)}</b> · ${z.wk}: <b>${r.tot(r.wkE, ids)}</b></small></button>`;
    return `<h3 class="mut">${r.q.h}</h3>` + btn("act", z.a, z.ad, aI) + btn("coop", z.c, z.cd, cI);
  }
  function rlist(D, L, my, lang, opt, kind) {
    const r = rdata(D, L, lang, opt), z = RT2[lang] || RT2.ar, arr = kind === "coop" ? r.coop : r.act, ids = arr.map(a => a.id);
    const cnt = {}; r.es.forEach(e => { if (e.status !== "rejected") cnt[e.refId] = (cnt[e.refId] || 0) + 1; });
    const card = a => { const s1 = r.st[a.id], n = cnt[a.id] || 0; return `<button class="lga ${n ? "dn" : ""}" data-lgdo="${E(a.id)}"><span class="ic">${a.ic || "⭐"}</span><span class="tt">${E(a[lang] || a.ar)}</span><span class="pt">${n ? (s1 === "ok" ? "✅ ×" + n : "⏳ ×" + n) + " · " : ""}+${N(a.pts) * r.m}</span></button>`; };
    return `<button class="btn sec" data-lt="today" style="margin-bottom:10px">${z.back}</button><div class="card" style="padding:12px;border:2px solid #17c3d4"><h3 style="margin:0">${kind === "coop" ? z.c : z.a}</h3><p class="mut" style="margin:4px 0 0;line-height:1.8">${r.q.sub}</p><p style="margin:6px 0 0">${z.td}: <b>${r.tot(r.es, ids)}</b> · ${z.wk}: <b>${r.tot(r.wkE, ids)}</b></p></div><div class="lgl">${arr.map(card).join("") || "<p class='mut'>—</p>"}</div>`;
  }
  function matchCard(D, L, m, lang, my, detail) {
    const a = L.by[m.a], b = L.by[m.b], me = my && (m.a === my || m.b === my), S = t(lang, "base");
    const row = (ic, nm, va, vb, w, fmt) => `<div class="rr"><div class="v ${w === "A" ? "w" : w === "D" ? "d" : ""}">${fmt(va)}</div><div class="n">${ic} ${nm}</div><div class="v ${w === "B" ? "w" : w === "D" ? "d" : ""}">${fmt(vb)}</div></div>`;
    const g = x => pctS(x), ptsF = x => x + " " + t(lang, "pts");
    return `<div class="mc ${me ? "me" : ""}"><div class="vs"><div class="cl">${badge(a)}<span>${E(clubName(D, a, lang))}</span></div>
      <div>${m.played ? `<div class="sc">${m.pa} – ${m.pb}</div>` : `<div class="sc" style="font-size:20px">${t(lang, "vs")}</div>`}</div>
      <div class="cl">${badge(b)}<span>${E(clubName(D, b, lang))}</span></div></div>
      <div class="st">${t(lang, "round")} ${m.round} · ${CP.short(m.date)} · ${m.played ? (m.released ? t(lang, "final") : "🔒 لم تُطلق للشباب بعد — راجعها ثم اضغط «إطلاق وعرض النتائج»") : m.pending ? t(lang, "announce") : t(lang, "soon")}</div>
      ${m.jA || m.jB ? `<div style="text-align:center">${m.jA ? `<span class="tg">${E(clubName(D, a, lang))} ${t(lang, "joker")}</span>` : ""}${m.jB ? `<span class="tg">${E(clubName(D, b, lang))} ${t(lang, "joker")}</span>` : ""}</div>` : ""}
      ${m.shield ? `<div style="text-align:center"><span class="tg">${m.shield[0] === "W" ? "🔄 بطاقة قلب النتيجة" : t(lang, "shield")} ${E(clubName(D, L.by[m.shield.slice(-1) === "A" ? m.a : m.b], lang))}</span></div>` : ""}
      ${m.played && detail !== false ? row("💰", t(lang, "rev") + wb(m, "rev"), m.A.score, m.B.score, m.rr.rev, x => Math.round(x * 100) + "%") + row("📣", t(lang, "init") + wb(m, "init"), m.A.sInit, m.B.sInit, m.rr.init, ptsF) + row("🤝", t(lang, "coop") + wb(m, "coop"), m.A.sCoop, m.B.sCoop, m.rr.coop, ptsF) : ""}
      ${m.played && m.res !== undefined ? `<div class="cm">${E(comment(D, m, lang, L))}</div>` : ""}</div>`;
  }
  const RT = { ar: { h: "😴 يستريح اليوم", n: "نشاط الراحة", ok: "✅ نقطة النشاط محسوبة", no: "حقق 10 نقاط تنشيط/تعاون اليوم واربح نقطة", pt: "نقطة" }, en: { h: "😴 Resting today", n: "Rest-day activity", ok: "✅ Activity point earned", no: "Earn 10 activation/cooperation points today to win a point", pt: "pts" }, bn: { h: "😴 আজ বিশ্রামে", n: "বিশ্রামের দিনের কার্যক্রম", ok: "✅ কার্যক্রমের পয়েন্ট পাওয়া গেছে", no: "আজ ১০ সক্রিয়করণ/সহযোগিতা পয়েন্ট করে ১ পয়েন্ট জিতুন", pt: "পয়েন্ট" } };
  function restCard(L, lang) { const r = (L.rests || []).filter(q => q.date === L.td); if (!r.length) return ""; const q = RT[lang] || RT.ar; return r.map(z => `<div class="card" style="margin-top:10px;border:2px dashed #d6741f"><b>${q.h}: ${E(clubName(null, L.by[z.id], lang))}</b><p class="mut" style="margin-top:4px">${q.n}: <b>${z.act}</b> / 10 ${q.pt} · ${z.ok ? q.ok : q.no}</p></div>`).join(""); }
  let LT = "today";
  function screen(D, lang, my, opt) {
    inject(); const L = compute(D, opt), x = lang; D.__L = L; const tab = LT;
    const rnd = L.curRound, nx = CP.addDays(L.td, 1);
    const head = `<div class="lgh"><img class="lgl" src="img/logo-h.png" alt="">${""}<h2>🏆 ${t(x, "title")}</h2><small>${t(x, "round")} ${rnd} ${t(x, "of")} ${L.rounds.length} · ${CP.dayName(L.td, x)} ${CP.short(L.td)}</small>${evHtml(L, L.td, x)}${nx <= L.lastDate ? evHtml(L, nx, x, ({ ar: "⏭️ <b>غداً:</b>", en: "⏭️ <b>Tomorrow:</b>", bn: "⏭️ <b>কাল:</b>" })[x]) : ""}<div class="ev" style="background:rgba(255,255,255,.1)">${t(x, "coopNote")}</div></div>`;
    const tabs = `<div class="lgt">${[["today", t(x, "today")], ["table", t(x, "table")], ["matches", t(x, "matches")], ["rules", "📜 " + t(x, "rules")]].map(([k, v]) => `<button data-lt="${k}" class="${tab === k ? "on" : ""}">${v}</button>`).join("")}</div>`;
    let body = "";
    if (L.finished) { const c = L.table[0], b = L.by[c.id]; body += `<div class="card cup"><div class="em">🏆</div><h2>${t(x, "champ")}</h2><div style="display:flex;justify-content:center;margin:8px 0">${badge(b)}</div><b style="font-size:20px">${E(clubName(D, b, x))}</b><p class="mut">${E(bName(b, x))} · ${c.pts} ${t(x, "pts")}</p><p>${t(x, "champSub")}</p></div>`; }
    if ((tab === "act" || tab === "coop") && my && opt && opt.acts) body += rlist(D, L, my, x, opt, tab);
    else if (tab === "today") {
      if (my && opt && opt.acts) body += rounds(D, L, my, x, opt);
      const ms = L.matches.filter(m => m.date === L.td), mine = my ? ms.find(m => m.a === my || m.b === my) : null;
      body += !ms.length ? `<div class="card">${t(x, "noday")}</div>` : (mine ? `<h3 class="mut">${t(x, "mine")}</h3>` + matchCard(D, L, mine, x, my) + `<h3 class="mut">${t(x, "all")}</h3>` + ms.filter(m => m !== mine).map(m => matchCard(D, L, m, x, my)).join("") : ms.map(m => matchCard(D, L, m, x, my)).join(""));
      body += restCard(L, x);
    } else if (tab === "table") {
      body += `<div class="card" style="padding:8px;overflow-x:auto"><table class="lgtb"><tr><th>#</th><th></th><th>${t(x, "pl")}</th><th>${t(x, "w")}</th><th>${t(x, "d")}</th><th>${t(x, "l")}</th><th>${t(x, "gd")}</th><th>${t(x, "pts")}</th><th>${t(x, "form")}</th></tr>${L.table.map((s, i) => { const b = L.by[s.id]; return `<tr class="${s.id === my ? "me" : ""} ${i < 3 ? "top" : ""}"><td>${i + 1}</td><td>${clubIc(b)} ${E(clubName(D, b, x))}${s.streak >= 3 ? ` <span title="${t(x, "streak")}">🔥${s.streak}</span>` : ""}</td><td>${s.pl}</td><td>${s.w}</td><td>${s.d}</td><td>${s.l}</td><td>${s.gd > 0 ? "+" : ""}${s.gd}</td><td><b>${s.pts}</b></td><td class="fm">${s.form.slice(-5).map(f => `<i class="${f}"></i>`).join("")}</td></tr>`; }).join("")}</table></div>`;
    } else if (tab === "matches") {
      body += L.rounds.map((_, ri) => { const ms = L.matches.filter(m => m.round === ri + 1); return `<h3 class="mut">${t(x, "round")} ${ri + 1} · ${CP.dayName(ms[0].date, x)} ${CP.short(ms[0].date)}</h3>` + ms.map(m => matchCard(D, L, m, x, my, false)).join(""); }).join("");
    } else body += rules(x);
    return head + tabs + body;
  }
  function bind(root, rerender, work) { (root || document).querySelectorAll("[data-lgtab]").forEach(b => b.onclick = () => { LT = b.dataset.lgtab; rerender(); window.scrollTo({ top: 0 }); }); (root || document).querySelectorAll("[data-lgdo]").forEach(b => b.onclick = () => { if (work) work("do:" + b.dataset.lgdo); }); (root || document).querySelectorAll("[data-lgwork]").forEach(b => b.onclick = () => { if (work) work(b.dataset.lgwork); }); (root || document).querySelectorAll("[data-lt]").forEach(b => b.onclick = () => { LT = b.dataset.lt; rerender(); window.scrollTo({ top: 0 }); }); }
  /* ---------- ورقة السياسات ---------- */
  const RULES = {
    ar: [
      ["🎯 الفكرة", ["كل نادٍ له اسم وشعار، ويلعب كل يوم مباراة ضد نادٍ آخر من الاثنين 14 إلى الأحد 20 ديسمبر. الأندية 7: عوقد (ويشمل عوقد مربع ب) والحصيلة والحي التجاري والسعادة والسعادة نستو والوادي وصلالة الوسطى.", "كل نادٍ يواجه كل نادٍ مرة واحدة، ويستريح يوماً واحداً فقط في الأسبوع. القرعة تُسحب مرة واحدة وتُثبَّت، ومن خسر اليوم يلعب غداً مباراة جديدة ولا يخرج أحد."]],
      ["⚽ المباراة = 3 جولات", ["💰 الإيراد: مقدار ارتفاع إيراد النادي عن أساسه هو.", "📣 التنشيط: نقاط المبادرات المعتمدة لفرعك (نشر، تسويق، تقييمات، تواصل…) وبلا حدّ لمجموع النقاط، لكن ويمكن تكرار المبادرة نفسها أكثر من مرة في اليوم، وكل مرة بإثباتها (صورة) وتُحسب بعد اعتمادها.", "🤝 التعاون: نقاط مساعدة فرع آخر، وبلا حدّ يومي أيضاً.", "من يفوز بجولة يأخذ نقطة، والتعادل نصف نقطة لكل طرف. نتيجة المباراة مجموع نقاط الجولات (مثال 2 – 1)."]],
      ["⚖️ لماذا الدوري عادل للفروع الصغيرة؟", ["لا يُقارَن فرع بفرع آخر بالأرقام الخام أبداً. كل نادٍ يُقارَن بنفسه.", "الأساس = متوسط إيراد النادي اليومي خلال الأسبوعين قبل بداية الدوري (30 نوفمبر – 13 ديسمبر).", "نتيجة الإيراد = إيراد اليوم ÷ المتوسط. مثال: متوسطه 60 وحقق 78 = 130%. ومتوسطه 400 وحقق 440 = 110%. الفائز بالجولة هو صاحب النتيجة الأعلى.", "أعلى نتيجة 150% حتى لا تحسم قفزة غير حقيقية من رقم صغير.", "إذا تساوت النتيجتان تماماً فالجولة تعادل.", "مصدر الإيراد: تقرير الإيراد اليومي من نت سويت."]],
      ["🏢 عوقد مربع ب والسعادة نستو", ["عوقد مربع ب جزء من نادي عوقد: إيراده ومتوسطه يُجمعان مع إيراد عوقد.", "السعادة نستو مؤجَّرة شهرياً فنتيجتها في جولة الإيراد ثابتة 100%.", "إذا حقق خصمها 100% أو أكثر فالجولة للخصم، ولا تفوز نستو إلا إذا حقق خصمها أقل من 100%."]],
      ["🤝 التنشيط والتعاون", ["تنشيطية (لفرعك): نشر، تسويق، تقييمات، تواصل… يمكن تكرار المبادرة أكثر من مرة في اليوم، لكل مرة إثباتها.", "تعاونية (لفرع آخر): أن تعطي فرعاً آخر شيئاً: ضيف، تصوير، مساندة، معلومة… وهي جولة قائمة بذاتها.", "الفرع الذي استلم المساعدة يسجّل «✅ استلمنا مساعدة» مع صورة، ويحصل على نقطتين.", "الحجوزات لا تدخل في نقاط الدوري.", "لا تُحسب أي مبادرة إلا بعد اعتماد الإدارة لها؛ ما هو بانتظار الاعتماد لا يدخل، والمرفوض يُحذف."]],
      ["😴 يوم الراحة", ["كل نادٍ يستريح يوماً واحداً في الأسبوع (لأن عدد الأندية فردي).", "لا نريد أن يتوقف الفريق في يوم راحته: إذا حقق 10 نقاط تنشيط أو تعاون في ذلك اليوم يربح نقطة نشاط في الترتيب.", "ويستطيع في يوم راحته مساعدة الأندية الأخرى بمبادرات التعاون."]],
      ["🏅 النقاط والترتيب", ["فوز بالمباراة = 3 نقاط، تعادل = نقطة، خسارة = صفر. لا يخرج أي نادٍ من الدوري. يوم الراحة فيه نقطة نشاط واحدة فقط (انظر قسم يوم الراحة).", "عند التساوي في النقاط يُرتَّب النادي بالترتيب التالي: (1) أكثر عدد أيام حقق فيها نتيجة إيراد 100% أو أكثر، (2) أعلى نقاط في جولة التعاون، (3) إيراد الأسبوع مقارنةً بمجموع متوسط الأسبوع.", "🏆 جائزة لأفضل 3 أندية في نهاية الأسبوع.", "🔥 ثلاثة انتصارات متتالية تظهر كسلسلة بجانب اسم النادي."]],
      ["🃏🛡️ الجوكر والدرع", ["لكل نادٍ جوكر واحد في الأسبوع: يضاعف نقاط جولاته في يوم يختاره.", "ولكل نادٍ درع واحد: يحوّل خسارة يوم يختاره إلى تعادل.", "يُبلَّغ اختيارك للإدارة قبل بداية اليوم، وتسجله الإدارة ويظهر للجميع."]],
      ["✅ الاعتماد والتحديث", ["الإيراد من تقرير النظام (نت سويت)، والمبادرات من اعتماد الإدارة.", "نتيجة مباراة اليوم لا تظهر اليوم: تراجعها الإدارة صباح اليوم التالي بعد تحديث الإيراد، ثم تُطلقها للجميع. التعادل يبقى تعادلاً.", "أي اعتراض يُرفع للإدارة قبل نهاية اليوم التالي، وتُراجَع الأرقام أمام الجميع."]],
      ["💛 روح الدوري", ["نتنافس لنتحسن جميعاً، لا لنسقط أحداً. الفوز الحقيقي هو أن يرتفع كل فرع عن مستواه.", "ساعد زميلك في فرع آخر وستكسب أنت أيضاً."]]
    ],
    en: [
      ["🎯 The idea", ["Every club has a name and badge and plays one match a day against another club, from Mon 14 to Sun 20 Dec. There are 7 clubs: Awqad (including Awqad Block B), Al Haseela, Commercial District, Al Saada, Saada Nesto, Al Wadi and Central Salalah.", "Everyone meets everyone once and rests one day only. The draw is made once and fixed. If you lose today you play a new match tomorrow. Nobody is knocked out."]],
      ["⚽ A match = 3 rounds", ["💰 Revenue: how much the club rose above its own base.", "📣 Activation: approved initiative points for your own branch (posting, marketing, reviews, outreach…), and the same initiative can be repeated several times a day (each with its own proof).", "🤝 Cooperation: points for helping another branch, also with no daily limit.", "Win a round = 1 point, a draw = half each. The match score is the sum of round points (e.g. 2 – 1)."]],
      ["⚖️ Why this is fair to small branches", ["Clubs are never compared with raw numbers. Each club is compared with itself.", "Base = the club's average daily revenue over the two weeks before the league (30 Nov – 13 Dec).", "Revenue score = the day's revenue ÷ that average. Example: average 60, made 78 = 130%. Average 400, made 440 = 110%. The higher score wins the round.", "The score is capped at 150% so one unreal jump from a tiny number cannot decide.", "If the two scores are exactly equal the round is a draw.", "Revenue source: the daily revenue report in NetSuite."]],
      ["🏢 Awqad Block B and Saada Nesto", ["Awqad Block B is part of the Awqad club: its revenue and average are added to Awqad.", "Saada Nesto is rented monthly, so its revenue-round score is fixed at 100%.", "If its opponent scores 100% or more the round goes to the opponent; Nesto wins only if the opponent scores under 100%."]],
      ["🤝 Activation and cooperation", ["Activation (your own branch): posting, marketing, reviews, outreach… the same initiative can be repeated within a day, each time with its own proof.", "Cooperation (for another branch): giving another branch something: a guest, photos, support, information… a round of its own.", "The branch that received help logs “✅ We received help” with a photo and gets 2 points.", "Bookings do not count in league points.", "No initiative counts until management approves it; pending ones do not count and rejected ones are removed."]],
      ["😴 Rest day", ["Each club rests one day a week (the number of clubs is odd).", "We do not want a club to go quiet on its rest day: if it earns 10 activation or cooperation points that day it wins one activity point in the table.", "On its rest day it can also help other clubs through cooperation initiatives."]],
      ["🏅 Points and table", ["Win = 3 points, draw = 1, loss = 0. Nobody is eliminated. A rest day offers one activity point only (see Rest day).", "Ties on points are broken in this order: (1) most days with a revenue score of 100% or more, (2) most cooperation-round points, (3) the week's revenue against the week's total average.", "🏆 A prize for the top 3 clubs at the end of the week.", "🔥 Three wins in a row show as a streak next to the club name."]],
      ["🃏🛡️ Joker and Shield", ["Each club has one Joker per week: it doubles its round points on a day it chooses.", "Each club has one Shield: it turns a loss into a draw on a day it chooses.", "Tell management before the day starts. Management records it and everyone can see it."]],
      ["✅ Approval and updates", ["Revenue comes from the system report (NetSuite), initiatives from management approval.", "Today's match result is not shown today: it is announced the next morning after the revenue update, calculated automatically. A draw stays a draw.", "Any objection goes to management before the end of the next day and the numbers are reviewed openly."]],
      ["💛 The spirit", ["We compete so everyone improves, not to put anyone down. The real win is each branch rising above its own level.", "Help a colleague at another branch and you win too."]]
    ],
    bn: [
      ["🎯 ধারণা", ["প্রতিটি ক্লাবের নাম ও প্রতীক আছে, ১৪ থেকে ২০ ডিসেম্বর প্রতিদিন একটি ম্যাচ খেলে। ক্লাব ৭টি: আওকাদ (আওকাদ ব্লক বি সহ), আল হাসিলা, কমার্শিয়াল ডিস্ট্রিক্ট, আস-সাআদা, সাআদা নেস্তো, আল ওয়াদি ও সেন্ট্রাল সালালা।", "সবাই সবার সাথে একবার খেলে এবং সপ্তাহে একদিন বিশ্রাম নেয়। ড্র একবারই হয়। আজ হারলে কাল নতুন ম্যাচ, কেউ বাদ পড়ে না।"]],
      ["⚽ ম্যাচ = ৩ রাউন্ড", ["💰 আয়: ক্লাব নিজের ভিত্তির চেয়ে কতটা বাড়ল।", "📣 সক্রিয়করণ: নিজের শাখার অনুমোদিত উদ্যোগের পয়েন্ট (পোস্ট, মার্কেটিং, রিভিউ, যোগাযোগ…), দিনে কোনো সীমা নেই।", "🤝 সহযোগিতা: অন্য শাখাকে সাহায্যের পয়েন্ট, এখানেও দিনে কোনো সীমা নেই।", "রাউন্ড জিতলে ১ পয়েন্ট, ড্র হলে দুজনেই অর্ধেক। ম্যাচের ফল রাউন্ডের পয়েন্টের যোগফল (যেমন ২ – ১)।"]],
      ["⚖️ ছোট শাখার জন্য কেন ন্যায্য", ["কাঁচা সংখ্যা দিয়ে কখনো তুলনা হয় না। প্রতিটি ক্লাব নিজের সাথে তুলনা হয়।", "ভিত্তি = লিগ শুরুর আগের দুই সপ্তাহে (৩০ নভেম্বর – ১৩ ডিসেম্বর) ক্লাবের গড় দৈনিক আয়।", "আয়ের স্কোর = আজকের আয় ÷ গড়। উদাহরণ: গড় ৬০, হলো ৭৮ = ১৩০%। গড় ৪০০, হলো ৪৪০ = ১১০%। বেশি স্কোর রাউন্ড জেতে।", "সর্বোচ্চ স্কোর ১৫০%।", "দুই স্কোর হুবহু সমান হলে রাউন্ড ড্র।", "আয়ের উৎস: নেটসুইটের দৈনিক আয় রিপোর্ট।"]],
      ["🏢 আওকাদ ব্লক বি ও সাআদা নেস্তো", ["আওকাদ ব্লক বি আওকাদ ক্লাবের অংশ: আয় ও গড় একসাথে যোগ হয়।", "সাআদা নেস্তো মাসিক ভাড়ায়, তাই আয়ের রাউন্ডে তার স্কোর স্থির ১০০%।", "প্রতিপক্ষ ১০০% বা বেশি পেলে রাউন্ড প্রতিপক্ষের; নেস্তো জেতে কেবল প্রতিপক্ষ ১০০% এর কম পেলে।"]],
      ["🤝 সক্রিয়করণ ও সহযোগিতা", ["সক্রিয়করণ (নিজের শাখা): প্রতিটি উদ্যোগ দিনে ক্লাবপ্রতি একবার গণনা হয়।", "সহযোগিতা (অন্য শাখার জন্য): অন্য শাখাকে কিছু দেওয়া: অতিথি, ছবি, সহায়তা, তথ্য… এটি আলাদা রাউন্ড।", "যে শাখা সাহায্য পেল সে ছবিসহ «✅ সাহায্য পেয়েছি» লিখলে ২ পয়েন্ট পায়।", "বুকিং লিগের পয়েন্টে গণ্য নয়।", "ব্যবস্থাপনা অনুমোদন না করা পর্যন্ত কোনো উদ্যোগ গণনা হয় না।"]],
      ["😴 বিশ্রামের দিন", ["প্রতি ক্লাব সপ্তাহে একদিন বিশ্রাম নেয় (ক্লাবের সংখ্যা বিজোড় বলে)।", "বিশ্রামের দিনে চুপ থাকা চাই না: সেদিন ১০ সক্রিয়করণ বা সহযোগিতা পয়েন্ট করলে টেবিলে ১ কার্যক্রম পয়েন্ট পাবে।", "বিশ্রামের দিনেও সহযোগিতা উদ্যোগে অন্য ক্লাবকে সাহায্য করতে পারে।"]],
      ["🏅 পয়েন্ট ও টেবিল", ["জয় = ৩ পয়েন্ট, ড্র = ১, হার = ০। কেউ বাদ পড়ে না।", "পয়েন্ট সমান হলে ক্রম: (১) যত দিন আয়ের স্কোর ১০০% বা বেশি, (২) সহযোগিতা রাউন্ডের বেশি পয়েন্ট, (৩) সপ্তাহের আয় বনাম সপ্তাহের মোট গড়।", "🏆 সপ্তাহ শেষে সেরা ৩ ক্লাবের জন্য পুরস্কার।", "🔥 টানা তিন জয় ক্লাবের নামের পাশে ধারা হিসেবে দেখায়।"]],
      ["🃏🛡️ জোকার ও ঢাল", ["প্রতি ক্লাবের সপ্তাহে একটি জোকার: বেছে নেওয়া দিনে রাউন্ড পয়েন্ট দ্বিগুণ।", "একটি ঢাল: বেছে নেওয়া দিনের হারকে ড্র করে।", "দিন শুরুর আগে ব্যবস্থাপনাকে জানান।"]],
      ["✅ অনুমোদন ও আপডেট", ["আয় সিস্টেম রিপোর্ট (নেটসুইট) থেকে, উদ্যোগ ব্যবস্থাপনার অনুমোদনে।", "আজকের ম্যাচের ফল আজ দেখানো হয় না: ব্যবস্থাপনা পরদিন সকালে আয় আপডেটের পর পর্যালোচনা করে সবার জন্য প্রকাশ করে। ড্র মানে ড্র।", "যেকোনো আপত্তি পরদিনের শেষের আগে ব্যবস্থাপনাকে জানান।"]],
      ["💛 মনোভাব", ["আমরা প্রতিযোগিতা করি সবাই এগোতে, কাউকে নামাতে নয়।", "অন্য শাখার সহকর্মীকে সাহায্য করুন, আপনিও জিতবেন।"]]
    ]
  };
  function rules(lang) { inject(); return (RULES[lang] || RULES.ar).map(([h, items]) => `<div class="lgr"><h3>${h}</h3><ul>${items.map(i => `<li>${E(i)}</li>`).join("")}</ul></div>`).join(""); }
  /* ---------- لوحة الإدارة ---------- */
  let AD = null;
  function admin(D) {
    inject(); AD = D; const L = compute(D), x = "ar", cfg = L.cfg, g = CP.lgCfg(D), isOpen = String(g.open) === "1", dates = L.rounds.map((_, i) => CP.addDays(START, i));
    const dsel = (k, v) => `<select data-lc="${k}"><option value="">—</option>${dates.map(d => `<option value="${d}" ${v === d ? "selected" : ""}>${CP.dayName(d, "ar")} ${CP.short(d)}</option>`).join("")}</select>`;
    const baseTbl = `<table class="lgtb"><tr><th></th><th>الفرع / النادي</th><th>أساس الإيراد اليومي</th><th>ملاحظة</th><th>🃏 الجوكر</th><th>🛡️ الدرع</th></tr>${L.brs.map(b => `<tr><td>${clubIc(b)}</td><td>${E(bName(b, "ar"))}</td><td>${Math.round(L.base[b.id].rev)} <small class="mut">(فعلي ${Math.round(L.base[b.id].rawRev)})</small></td><td><small class="mut">${L.base[b.id].merged ? "يشمل مربع ب" : ""}${L.base[b.id].full ? "فرع مكتمل: الثبات = +3%" : ""}</small></td><td>${dsel("lg_joker_" + b.id, cfg["lg_joker_" + b.id])}</td><td>${dsel("lg_shield_" + b.id, cfg["lg_shield_" + b.id])}</td></tr>`).join("")}</table>`;
    const evOpts = sel => `<option value="">— بلا حدث —</option>` + Object.keys(EVT).map(k => `<option value="${k}" ${sel === k ? "selected" : ""}>${EVT[k].ic} ${k === "free" ? "حدث نصي فقط (بلا تأثير)" : EVT[k].ar[0]}</option>`).join("");
    const evs = `<table class="lgtb"><tr><th>اليوم</th><th>نوع الحدث</th><th>ملاحظة تظهر للشباب (عربي||English||বাংলা)</th><th>المعاينة</th></tr>${dates.map(d => { const e = L.evs[d] || {}; return `<tr><td>${CP.dayName(d, "ar")} ${CP.short(d)}</td><td><select data-evt="${d}">${evOpts(e.t || "")}</select></td><td><input data-evn="${d}" value="${E(e.n || "")}" placeholder="مثال: من يكسب اليوم يحصل على تقدير في المجموعة" style="width:100%"></td><td style="text-align:start;font-size:12px">${e.t || e.n ? evHtml(L, d, "ar", "").replace('class="ev"', 'style="color:#7b2a2a"') : "<small class='mut'>—</small>"}</td></tr>`; }).join("")}</table>`;
    const logT = (g.log || []).slice().reverse().map(r => `<tr><td>${r.a === "open" ? "🟢 فتح للكل" : "🔒 إغلاق"}</td><td>${E(new Date(r.t).toLocaleString("ar-OM", { dateStyle: "medium", timeStyle: "short" }))}</td><td>${E(r.by || "الإدارة")}</td></tr>`).join("");
    const relDays = CP.range(START, CP.addDays(L.td, -1)).filter(d => L.matches.some(m => m.date === d)), relCard = `<div class="card" style="border:2px solid #f2b544"><h2>🖼️ بوسترات الدوري التلقائية</h2><p class="mut" style="line-height:1.9">بوستر «مباريات اليوم» وبوستر «نتائج أمس» بهوية الحملة، يتعبآن تلقائياً من بيانات الدوري ويمكن تحميلهما كصورة للنشر.</p><a class="btn" style="text-decoration:none;display:inline-block" id="lgposters" href="posters.html?v=7" target="_blank" rel="noopener">🖼️ فتح البوسترات</a></div><div class="card" style="border:2px solid #17c3d4"><h2>📣 إطلاق وعرض النتائج للشباب</h2><p class="mut" style="line-height:1.9">نتائج أي يوم لا تظهر للشباب أبداً حتى تراجعها وتضغط «إطلاق». أنت ترى النتائج هنا دائماً للمراجعة.</p>${relDays.length ? relDays.map(d => { const on = !!(g.rel || {})[d]; return `<p style="margin:6px 0"><b>${CP.dayName(d, "ar")} ${CP.short(d)}</b> — ${on ? "✅ أُطلقت للشباب" : "🔒 لم تُطلق"} <button class="btn sm ${on ? "sec" : ""}" data-lgrel="${d}" data-to="${on ? 0 : 1}">${on ? "↩️ إخفاء النتائج" : "📣 إطلاق وعرض النتائج"}</button></p>`; }).join("") : `<p class="mut">لا توجد أيام منتهية بعد.</p>`}</div>`;
    const openCard = `<div class="card" style="border:2px solid ${isOpen ? "#2fa65a" : "#d9534f"}"><h2>${isOpen ? "🟢 الدوري مفتوح لكل الفروع" : "🔒 الدوري مغلق للشباب"}</h2><p class="mut" style="line-height:1.9">${isOpen ? "الشباب يرون الآن الدوري كاملاً من الصفحة الرئيسية." : "الشباب يرون «ينتظر إشارة البداية». لا يفتح تلقائياً أبداً؛ يفتح فقط عندما تضغط الزر."}</p><p><button class="btn" id="lgopen" style="${isOpen ? "background:#a33" : "background:#2a8f4f"}">${isOpen ? "🔒 إغلاق الدوري" : "🚀 فتح الدوري للكل"}</button> <span id="lgomsg" class="mut"></span></p>${logT ? `<h4 style="margin:12px 0 4px">سجل الفتح والإغلاق</h4><table class="lgtb"><tr><th>الإجراء</th><th>الوقت</th><th>بواسطة</th></tr>${logT}</table>` : `<p class="mut"><small>لا يوجد سجل بعد.</small></p>`}</div>`;
    const fx = L.rounds.map((ms, i) => `<tr><td>${i + 1}</td><td>${CP.dayName(dates[i], "ar")} ${CP.short(dates[i])}</td><td>${ms.map(([a, b]) => `${clubIc(L.by[a])} ${E(bName(L.by[a], "ar"))} × ${E(bName(L.by[b], "ar"))} ${clubIc(L.by[b])}`).join("<br>")}</td></tr>`).join("");
    const actsAll = (D.actions || []).filter(a => a.cat !== "auto" && a.cat !== "book" && !SYS(a.id) && !COOP_IDS.includes(a.id) && String(a.active) !== "0");
    const catN = { out: "التواصل", b2b: "الشركات", mkt: "النشر والتسويق", guest: "الضيوف", ready: "الجاهزية" }, byC = {}; actsAll.forEach(a => (byC[a.cat] = byC[a.cat] || []).push(a));
    const coopLive = COOP_IDS.map(id => (D.actions || []).find(a => a.id === id)).filter(Boolean), coopSeed = (CP.seedActions || []).filter(a => COOP_IDS.includes(a.id)), coopRows = coopSeed.length ? coopSeed : coopLive;
    const catalog = `<div class="card"><h2>📚 ما الذي يحسبه الدوري؟ (التنشيط والتعاون)</h2>
      <p class="mut" style="line-height:1.9">📣 <b>التنشيط</b> = أي مبادرة من القائمة أدناه + المبادرة الشخصية + مهام اليوم (الرئيسية والإضافية). لا حدّ أقصى لمجموع نقاط النادي في اليوم، ويمكن تكرار المبادرة نفسها في اليوم (لكل مرة إثباتها).<br>🤝 <b>التعاون</b> = مبادرات «ساعد فرعاً آخر» أدناه فقط. ولا حدّ يومي هنا أيضاً. («الحد اليومي» بجانب كل مبادرة هو عدد مرات تسجيلها في اليوم الواحد فقط، حماية من التكرار.)<br>🚫 لا تدخل في الدوري: الحجوزات (${(D.actions || []).filter(a => a.cat === "book").length} إنجازاً) والمبادرات التلقائية للعقود.</p>
      ${coopLive.length ? `<p style="color:#0d6b34;font-weight:800">✅ مبادرات التعاون مفعّلة (${coopLive.length}).</p>` : `<div style="background:#fff3cf;border-radius:12px;padding:10px 12px;line-height:1.9"><b>⚠️ مبادرات التعاون غير مفعّلة بعد.</b> إلى أن تفعّلها لن يجد الشباب أي مبادرة تعاون، وستنتهي جولة التعاون بالتعادل دائماً. <button class="btn sm" data-lgact="1">🔄 تفعيل مبادرات التعاون الآن</button></div>`}
      <h4 style="margin:12px 0 4px">🤝 مبادرات التعاون (${coopRows.length})</h4><div class="tw"><table class="hm"><tr><th>المبادرة</th><th>النقاط</th><th>الحد اليومي (مرات)</th><th>الحالة</th></tr>${coopRows.map(a => `<tr><td>${E(a.ar)}</td><td><b>${a.pts}</b></td><td>${a.cap}</td><td>${coopLive.some(x => x.id === a.id) ? "✅ مفعّلة" : "⏳ بانتظار التفعيل"}</td></tr>`).join("")}</table></div>
      <h4 style="margin:12px 0 4px">📣 مبادرات التنشيط (${actsAll.length})</h4>${Object.keys(byC).map(c => `<details><summary><b>${catN[c] || c}</b> · ${byC[c].length} مبادرة</summary><div class="tw"><table class="hm"><tr><th>المبادرة</th><th>النقاط</th><th>الحد اليومي (مرات)</th></tr>${byC[c].map(a => `<tr><td>${a.ic || ""} ${E(a.ar)}</td><td><b>${a.pts}</b></td><td>${a.cap}</td></tr>`).join("")}</table></div></details>`).join("")}</div>`;
    const timeline = `<div class="card"><h2>⏱️ كيف تُحسب النتائج ومتى يُعلن الفائز؟</h2><ol style="line-height:2.1;margin:6px 0;padding-inline-start:20px">
      <li><b>كل شيء يُحسب آلياً</b> من الأرقام الموجودة في النظام، ولا يتدخل أحد: الإيراد من رفع الإيراد اليومي (NetSuite)، والتنشيط والتعاون من إدخالات الشباب.</li>
      <li><b>نتيجة اليوم «جارية» طوال اليوم</b> لأن إيراد اليوم لم يكتمل بعد، وإدخالات الشباب تُحتسب فور إرسالها (المعتمدة وبانتظار التحقق معاً).</li>
      <li><b>صباح اليوم التالي تصير نهائية</b> بعد خطوتين منك: (1) رفع إيراد أمس. (2) اعتماد أو رفض إدخالات أمس. المرفوض يسقط، فقد تتغير النتيجة بعد رفضه.</li>
      <li><b>الإعلان:</b> كل صباح بعد الخطوتين (نحو الساعة 9) تنشر الترتيب في المجموعة، وتُحدّث شاشة المدير نفسها.</li>
      <li><b>الفائز بالمباراة</b> من جمع نقاط جولات أكثر (إيراد، تنشيط، تعاون)، والتعادل ممكن. <b>بطل الدوري</b> هو الأعلى نقاطاً في الترتيب بعد مباريات الأحد 20 ديسمبر.</li></ol></div>`;
    const SIM = "2026-12-07", simHtml = (() => { const hold = LT; try { LT = "table"; const t = screen(D, "ar", "", { start: SIM }).replace(/^[\s\S]*?(<div class="card" style="padding:8px)/, "$1"); LT = "matches"; const m = screen(D, "ar", "", { start: SIM }).replace(/^[\s\S]*?(<h3 class="mut">)/, "$1"); return `<h4>الترتيب بعد 7 جولات</h4>${t}<details><summary><b>كل المباريات (7)</b></summary>${m}</details>`; } finally { LT = hold; } })();
    const sim = `<div class="card" style="border:2px dashed #7b2a2a"><h2>🧪 تجربة تلقائية (لا تؤثر على الدوري الحقيقي)</h2><p class="mut" style="line-height:1.9">نشغّل الدوري بنفس القواعد على أيام أسبوع الحسم الماضي (7–13 ديسمبر) كأنها الأسبوع الأول، بإيراد وإدخالات هذه الأيام الفعلية. ليرى كل ما يحسبه الدوري وكيف يرتّب. أساس الإيراد هنا هو متوسط الأسبوع نفسه، فالفروق صغيرة، وجولة التعاون فارغة لأن مبادرات التعاون لم تُفعَّل في ذلك الأسبوع.</p><details><summary><b>عرض نتيجة التجربة</b></summary>${simHtml}</details></div>`;
    return openCard + reportCard(D, L) + relCard + timeline + catalog + sim + `<div class="card"><h2>🏆 الدوري الكبير · إعداد وإدارة</h2><p class="mut" style="line-height:1.9">الأساس لكل فرع = متوسط أسبوع الحسم. الجوكر والدرع والحدث اليومي تُسجَّل من هنا لأن الموظفين لا يكتبون في الإعدادات. بعد التسجيل اضغط «حفظ».</p>
    <div style="overflow-x:auto">${baseTbl}</div><p><button class="btn" data-pw="w3">📺 عرض أسبوع الدوري</button> <button class="btn" id="lgsave">💾 حفظ الجوكر والدرع والأحداث</button> <button class="btn sec" data-lgact="1">🔄 تفعيل مبادرات التعاون في قائمة النقاط</button> <span id="lgmsg" class="mut"></span></p></div>
    <div class="card"><h3>✨ حدث اليوم</h3><p class="mut" style="line-height:1.9">اختر لكل يوم حدثاً له تأثير حقيقي على النقاط (يظهر للشباب في أعلى شاشة الدوري، ويظهر «غداً» قبله بيوم). ثم اضغط «حفظ» في الأعلى.</p><div style="overflow-x:auto">${evs}</div></div>
    <div class="card"><h3>📅 جدول المباريات (ثابت)</h3><div style="overflow-x:auto"><table class="lgtb"><tr><th>#</th><th>اليوم</th><th>المباريات</th></tr>${fx}</table></div></div>
    <div class="card"><h3>📊 الترتيب الآن</h3>${(() => { D.__keep = LT; LT = "table"; const h = screen(D, "ar", ""); LT = D.__keep; return h.replace(/^[\s\S]*?(<div class="card" style="padding:8px)/, "$1"); })()}</div>
    <div class="card"><h3>📜 ورقة السياسات</h3>${rules("ar")}</div>`;
  }

  /* ---------- الكشف التفصيلي للنقاط (لوحة الإدارة) ---------- */
  let RPT = "";
  function reportData(D, L, d) {
    const mg = id => MERGE_DEFAULT[id] || id, act = {}; (D.actions || []).forEach(a => act[a.id] = a);
    const ents = id => (D.entries || []).filter(e => e.date === d && mg(e.branchId) === id && e.status !== "void").map(e => { const a = act[e.refId], id2 = e.refId || "", cat = COOP_IDS.includes(id2) || (a && a.cat === "coop") ? "coop" : (a ? a.cat : "init"); return { t: e.title || (a && a.ar) || id2, p: N(e.pts), st: e.status, cat, id: id2, note: String(e.note || "").replace(/^\[🤝[^\]]*\]\s*/, "").slice(0, 60) }; }).filter(r => r.cat !== "book" && (r.cat !== "auto" || r.id === "c_list10"));
    return L.matches.filter(m => m.date === d).map(m => ({ m, a: { id: m.a, e: ents(m.a) }, b: { id: m.b, e: ents(m.b) } }));
  }
  function reportCard(D, L) {
    const days = CP.range(START, L.td).filter(d => L.matches.some(m => m.date === d)).reverse(); if (!days.length) return "";
    if (!days.includes(RPT)) RPT = days.find(d => d < L.td) || days[0];
    const nm = id => clubIc(L.by[id]) + " " + E(bName(L.by[id], "ar")), pct = v => Math.round(v * 100) + "%", stT = s => s === "ok" ? "✅ معتمد" : s === "pending" ? "⏳ بانتظار" : "❌ مرفوض";
    const rowsE = (arr, cat) => { const r = arr.filter(x => (cat === "coop") === (x.cat === "coop")); return r.length ? r.map(x => `<div style="font-size:13px;margin:2px 0;${x.st === "ok" ? "" : "opacity:.55"}">${stT(x.st)} · <b>${x.p}</b> · ${E(x.t)}</div>`).join("") : `<small class="mut">لا شيء</small>`; };
    const sumOk = (arr, cat) => arr.filter(x => x.st === "ok" && (cat === "coop") === (x.cat === "coop")).reduce((z, x) => z + x.p, 0);
    const w3 = (r, A, B) => r === "A" ? "🏆 " + A : r === "B" ? "🏆 " + B : "🤝 تعادل";
    const body = reportData(D, L, RPT).map(({ m, a, b }) => {
      const nA = bName(L.by[m.a], "ar"), nB = bName(L.by[m.b], "ar"), st = m.played ? "" : " <small class='mut'>(جارية / لم تُعتمد)</small>";
      return `<div class="card" style="padding:10px;margin:10px 0;border:1px solid #cfe"><h4 style="margin:0 0 6px">${nm(m.a)} <b>${m.pa} – ${m.pb}</b> ${nm(m.b)}${st}</h4>
      <div style="overflow-x:auto"><table class="lgtb"><tr><th>الجولة</th><th>${E(nA)}</th><th>${E(nB)}</th><th>الفائز</th></tr>
      <tr><td>💰 الإيراد</td><td>${m.A.rev} ر.ع ÷ ${Math.round(L.base[m.a].rev)} = <b>${pct(m.A.score)}</b></td><td>${m.B.rev} ر.ع ${m.B.nostro ? "(ثابت 100%)" : "÷ " + Math.round(L.base[m.b].rev)} = <b>${pct(m.B.score)}</b></td><td>${w3(m.rr.rev, E(nA), E(nB))}</td></tr>
      <tr><td>📣 التنشيط</td><td><b>${sumOk(a.e, "init")}</b> نقطة</td><td><b>${sumOk(b.e, "init")}</b> نقطة</td><td>${w3(m.rr.init, E(nA), E(nB))}</td></tr>
      <tr><td>🤝 التعاون</td><td><b>${sumOk(a.e, "coop")}</b> نقطة</td><td><b>${sumOk(b.e, "coop")}</b> نقطة</td><td>${w3(m.rr.coop, E(nA), E(nB))}</td></tr></table></div>
      <details style="margin-top:6px"><summary><b>المبادرات التي بُني عليها الحساب</b></summary><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px"><div><b>${E(nA)}</b><br><u>📣 تنشيط</u>${rowsE(a.e, "init")}<u>🤝 تعاون</u>${rowsE(a.e, "coop")}</div><div><b>${E(nB)}</b><br><u>📣 تنشيط</u>${rowsE(b.e, "init")}<u>🤝 تعاون</u>${rowsE(b.e, "coop")}</div></div><small class="mut">المحسوب فقط ما هو «معتمد»؛ المعلّق والمرفوض ظاهر باهتاً للمراجعة.</small></details></div>`;
    }).join("");
    const rest = L.rests.filter(r => r.date === RPT).map(r => `<p style="margin:4px 0">😴 ${nm(r.id)} مرتاح: ${r.act} نقطة نشاط ${r.ok ? "→ ✅ نقطة راحة" : "→ لا نقطة (الحد الأدنى " + REST_MIN + ")"}</p>`).join("");
    return `<div class="card" style="border:2px solid #155e5c"><h2>📋 الكشف التفصيلي للنقاط</h2><p class="mut" style="line-height:1.9">لكل مباراة: كيف حُسبت كل جولة وما المبادرات المعتمدة خلفها. يتحدّث تلقائياً من النظام.</p>
    <p><select data-rpt>${days.map(d => `<option value="${d}" ${d === RPT ? "selected" : ""}>${CP.dayName(d, "ar")} ${CP.short(d)}</option>`).join("")}</select> <button class="btn sm" data-rptcopy>📋 نسخ ملخص نصي (واتساب)</button> <span id="rptmsg" class="mut"></span></p>${body}${rest}</div>`;
  }
  function reportText(D, L) {
    const sumOk = (arr, c) => arr.filter(x => x.st === "ok" && (c === "coop") === (x.cat === "coop")).reduce((z, x) => z + x.p, 0), pct = v => Math.round(v * 100) + "%";
    let t = `📋 كشف نقاط ${CP.dayName(RPT, "ar")} ${CP.short(RPT)} — ختامها مسك\n`;
    reportData(D, L, RPT).forEach(({ m, a, b }) => { const nA = bName(L.by[m.a], "ar"), nB = bName(L.by[m.b], "ar");
      t += `\n⚽ ${nA} ${m.pa} – ${m.pb} ${nB}\n💰 الإيراد: ${nA} ${m.A.rev} ر.ع (${pct(m.A.score)}) | ${nB} ${m.B.rev} ر.ع (${pct(m.B.score)})\n📣 التنشيط: ${sumOk(a.e, "init")} | ${sumOk(b.e, "init")}\n🤝 التعاون: ${sumOk(a.e, "coop")} | ${sumOk(b.e, "coop")}\n`; });
    return t + `\nالأساس = متوسط إيراد النادي (30 نوفمبر–13 ديسمبر). لكل جولة نقطة للفائز ونصف نقطة للتعادل.`;
  }
  /* ---------- مزامنة إشعارات التعاون: الإدارة تنشر من أرسل لمن، ليظهر للفرع المستلم ---------- */
  let SYNCING = false;
  async function syncCoop(D, A) {
    if (SYNCING || !D || !D.entries) return;
    if (!window.__xtDone) { window.__xtDone = 1; /* بنود إشعار التحويل المباشر: تُنشأ مرة واحدة إذا لم تكن موجودة */
      const have = new Set((D.actions || []).map(a => a.id)); (D.branches || []).forEach(b => { const id = "xt_" + b.id; if (/^b\d+$/.test(b.id) && !have.has(id)) A("upsert", { table: "Actions", row: { id, ic: "📨", ar: "إشعار تحويل ضيف إلى " + b.name_ar, en: "Referral notice", bn: "", pts: 0, cap: 0, cat: "ready", proof: "img", active: 1, order: 998 } }).catch(() => {}); }); }
    const g = CP.lgCfg(D), cx = {}, from = "2026-12-15"; /* بداية الإشعارات الإلزامية */
    const act = {}; (D.actions || []).forEach(a => act[a.id] = a);
    D.entries.forEach(e => { if (e.status === "rejected" || e.status === "void" || !e.date || e.date < from) return; const a = act[e.refId]; if (!(COOP_IDS.includes(e.refId) || (a && a.cat === "coop"))) return;
      const mt = String(e.note || "").match(/^\[🤝 (→|←) (b\d+)/); if (!mt || mt[1] !== "→") return; cx[e.id] = { f: e.branchId, t: mt[2], d: e.date, n: String(e.title || (a && a.ar) || "").replace(/^🤝\s*/, "").slice(0, 70), p: N(e.pts) }; });
    const vac = Object.assign({}, g.vac || {}), eV = {}; D.entries.forEach(e => { if (e.refId !== "v1" || e.status === "rejected" || e.status === "void") return; const k = e.createdAt || e.date; if (!eV[e.branchId] || k > eV[e.branchId].k) eV[e.branchId] = { k, e }; });
    Object.keys(eV).forEach(b => { const e = eV[b].e, codes = Array.from(new Set((String(e.note || "").toUpperCase().match(/[A-Z]{1,4}-?\d{2,4}/g) || []))); if (!vac[b] || e.date >= vac[b].d) vac[b] = { d: e.date, free: codes, by: "app", n: String(e.note || "").slice(0, 60) }; });
    if (JSON.stringify(cx) === JSON.stringify(g.cx || {}) && JSON.stringify(vac) === JSON.stringify(g.vac || {})) return; SYNCING = true;
    try { g.cx = cx; g.vac = vac; await saveG(A, g); } catch (e) { } finally { SYNCING = false; }
  }
  async function saveG(A, g) { return A("upsert", { table: "Actions", row: { id: "lgcfg", ic: "⚙️", ar: JSON.stringify(g), en: "إعدادات الدوري — لا تُعدَّل يدوياً", bn: "", pts: 0, cap: 0, cat: "auto", proof: "any", active: 0, order: 999 } }); }
  function adminBind(root, A, refresh, toast) {
    const rs = root.querySelector("[data-rpt]"); if (rs) rs.onchange = () => { RPT = rs.value; refresh(); };
    const rc = root.querySelector("[data-rptcopy]"); if (rc) rc.onclick = async () => { try { await navigator.clipboard.writeText(reportText(AD, compute(AD))); root.querySelector("#rptmsg").textContent = "✅ تم النسخ"; } catch (e) { root.querySelector("#rptmsg").textContent = "تعذّر النسخ"; } };
    const op = root.querySelector("#lgopen"); if (op) op.onclick = async () => {
      const g = CP.lgCfg(AD), to = String(g.open) === "1" ? 0 : 1;
      if (!confirm(to ? "هل تريد فتح الدوري الآن لكل الفروع؟ سيراه الشباب فوراً (خلال دقيقة)." : "هل تريد إغلاق الدوري عن الشباب؟")) return;
      op.disabled = true; g.open = to; g.log = (g.log || []).concat([{ t: new Date().toISOString(), a: to ? "open" : "close", by: "الإدارة" }]).slice(-20);
      const r = await saveG(A, g); toast(r && r.ok ? (to ? "فُتح الدوري للكل 🚀" : "أُغلق الدوري 🔒") : "تعذّر الحفظ"); await refresh(); };
    const lgp = root.querySelector("#lgposters"); if (lgp) lgp.onclick = () => { try { if (typeof PIN !== "undefined" && PIN) localStorage.setItem("cp-tv-pin", PIN); } catch (e) { } };
    root.querySelectorAll("[data-lgrel]").forEach(b => b.onclick = async () => { const d = b.dataset.lgrel, to = b.dataset.to === "1"; if (!confirm(to ? "إطلاق نتائج يوم " + d + " للشباب الآن؟ سيرونها خلال دقيقة." : "إخفاء نتائج يوم " + d + " عن الشباب؟")) return; b.disabled = true; const g = CP.lgCfg(AD); g.rel = g.rel || {}; if (to) g.rel[d] = 1; else delete g.rel[d]; g.log = (g.log || []).concat([{ t: new Date().toISOString(), a: (to ? "release " : "hide ") + d, by: "الإدارة" }]).slice(-20); const r = await saveG(A, g); toast(r && r.ok ? (to ? "أُطلقت النتائج للشباب 📣" : "أُخفيت النتائج") : "تعذّر الحفظ"); await refresh(); });
    const sv = root.querySelector("#lgsave"); if (sv) sv.onclick = async () => {
      const g = CP.lgCfg(AD); g.joker = {}; g.shield = {}; g.ev = {}; const legacy = {};
      root.querySelectorAll("[data-lc]").forEach(i => { const k = i.dataset.lc, v = i.value.trim(); if (/^lg_joker_/.test(k)) g.joker[k.slice(9)] = v; else if (/^lg_shield_/.test(k)) g.shield[k.slice(10)] = v; });
      root.querySelectorAll("[data-evt]").forEach(i => { const d = i.dataset.evt, n = (root.querySelector(`[data-evn="${d}"]`) || {}).value || ""; if (i.value || n.trim()) g.ev[d] = { t: i.value || "free", n: n.trim() }; });
      Object.keys(AD.config || {}).forEach(k => { if (/^lg_(joker|shield|ev)_/.test(k) && AD.config[k]) legacy[k] = ""; });
      const r = await saveG(A, g); if (Object.keys(legacy).length) await A("setConfig", { values: legacy });
      toast(r && r.ok === false ? "تعذّر الحفظ" : "تم الحفظ ✅"); await refresh(); };
    root.querySelectorAll("[data-lgact]").forEach(ac => ac.onclick = async () => { ac.disabled = true; let n = 0; const list = (CP.seedActions || []).filter(a => /^h\d/.test(a.id)); for (const row of list) { const r = await A("upsert", { table: "Actions", row }); if (r && r.ok) n++; } const keepIds = list.map(a => a.id); for (const x of (D.actions || [])) { if (COOP_IDS.includes(x.id) && !keepIds.includes(x.id) && String(x.active) !== "0") await A("upsert", { table: "Actions", row: Object.assign({}, x, { active: 0 }) }); } toast(`تم تفعيل ${n} من ${list.length} مبادرة تعاونية ✅`); ac.disabled = false; await refresh(); });
  }

  /* ---------- نظرة عامة ومتابعة لأسبوع الدوري (للإدارة) ---------- */
  function tableCard(D, L, x) {
    return `<div class="card" style="padding:8px;overflow-x:auto"><table class="lgtb"><tr><th>#</th><th></th><th>${t(x, "pl")}</th><th>${t(x, "w")}</th><th>${t(x, "d")}</th><th>${t(x, "l")}</th><th>${t(x, "gd")}</th><th>${t(x, "pts")}</th><th>${t(x, "form")}</th></tr>${L.table.map((s, i) => { const b = L.by[s.id]; return `<tr class="${i < 3 ? "top" : ""}"><td>${i + 1}</td><td>${clubIc(b)} ${E(bName(b, x))}${s.streak >= 3 ? ` 🔥${s.streak}` : ""}</td><td>${s.pl}</td><td>${s.w}</td><td>${s.d}</td><td>${s.l}</td><td>${s.gd > 0 ? "+" : ""}${s.gd}</td><td><b>${s.pts}</b></td><td class="fm">${s.form.slice(-5).map(f => `<i class="${f}"></i>`).join("")}</td></tr>`; }).join("")}</table></div>`;
  }
  function overview(D) {
    inject(); const L = compute(D), x = "ar", isOpen = String(CP.lgCfg(D).open) === "1", pre = L.td < START, showD = pre ? START : L.td, nx = CP.addDays(L.td, 1);
    const ms = L.matches.filter(m => m.date === showD);
    const head = `<div class="card" style="border:2px solid ${isOpen ? "#2fa65a" : "#d9534f"}"><h2>🏆 الدوري الكبير · ${pre ? "يبدأ الاثنين " + CP.short(START) : L.finished ? "انتهى الدوري" : "الجولة " + L.curRound + " من " + L.rounds.length}</h2>
      <p class="mut" style="line-height:1.9">${isOpen ? "🟢 مفتوح للشباب الآن." : "🔒 مغلق للشباب. لن يراه أحد حتى تضغط «فتح للكل» من تبويب «الدوري»."}</p>
      ${evHtml(L, showD, x, pre ? "📅 <b>حدث أول يوم:</b>" : "")}${!pre && nx <= L.lastDate ? evHtml(L, nx, x, "⏭️ <b>غداً:</b>") : ""}</div>`;
    const live = L.matches.filter(m => m.date === L.td);
    const act = (!pre && live.length) ? `<div class="card"><h3>📊 نشاط الأندية اليوم (مباشر)</h3><div class="tw"><table class="lgtb"><tr><th></th><th>النادي</th><th>💰 نمو الإيراد</th><th>📣 تنشيط</th><th>🤝 تعاون</th></tr>${live.map(m => [[m.a, m.A], [m.b, m.B]].map(([id, d]) => `<tr><td>${clubIc(L.by[id])}</td><td>${E(bName(L.by[id], x))}</td><td>${pctS(d.gRev)}</td><td><b>${Math.round(d.sInit)}</b></td><td><b>${Math.round(d.sCoop)}</b></td></tr>`).join("")).join("")}${(L.rests || []).filter(q => q.date === L.td).map(q => `<tr><td>${clubIc(L.by[q.id])}</td><td>${E(bName(L.by[q.id], x))} 😴</td><td colspan="3">يستريح اليوم · نشاطه ${Math.round(q.act)} / ${REST_MIN} ${q.ok ? "✅" : ""}</td></tr>`).join("")}</table></div><p class="mut" style="font-size:12.5px">اليوم جارٍ: يتغير الرقم مع كل إدخال جديد وتصير النتيجة نهائية صباح الغد بعد رفع الإيراد واعتماد الإدخالات.</p></div>` : "";
    const matches = `<div class="card"><h3>⚽ ${pre ? "مباريات أول يوم (قادمة)" : "مباريات اليوم"}</h3>${ms.length ? ms.map(m => matchCard(D, L, m, x, "")).join("") : "<p class='mut'>لا توجد مباراة اليوم.</p>"}${pre ? "" : restCard(L, x)}</div>`;
    return head + act + matches + `<div class="card"><h3>🏁 الترتيب الآن</h3>${tableCard(D, L, x)}</div>`;
  }
  function followL(D) {
    inject(); const L = compute(D), x = "ar", dates = L.rounds.map((_, i) => CP.addDays(START, i));
    const cell = (id, d, f) => { const m = L.matches.find(q => q.date === d && (q.a === id || q.b === id)); if (m) { if (!m.played) return ""; const S = m.a === id ? m.A : m.B; return f(S, m); } const r = (L.rests || []).find(q => q.date === d && q.id === id); return r && r.played ? `<span title="يوم راحة">😴${r.ok ? "✅" : ""}</span>` : (r ? "😴" : ""); };
    const hd = `<tr><th>النادي</th>${dates.map(d => `<th>${CP.dayName(d, x)}<br><small>${CP.short(d)}</small></th>`).join("")}</tr>`;
    const t1 = L.brs.map(b => `<tr><td>${clubIc(b)} <b>${E(bName(b, x))}</b></td>${dates.map(d => `<td>${cell(b.id, d, S => `<span class="${S.sInit + S.sCoop ? "" : "bad"}">${Math.round(S.sInit)} / ${Math.round(S.sCoop)}</span>`)}</td>`).join("")}</tr>`).join("");
    const t2 = L.brs.map(b => `<tr><td>${clubIc(b)} <b>${E(bName(b, x))}</b></td>${dates.map(d => `<td>${cell(b.id, d, S => `<span class="${S.score >= 1 ? "good" : "bad"}">${Math.round(S.score * 100) + "%"}</span>`)}</td>`).join("")}</tr>`).join("");
    const t3 = L.brs.map(b => { const s = L.table.find(z => z.id === b.id); return `<tr><td>${clubIc(b)} <b>${E(bName(b, x))}</b></td><td>${Math.round(L.base[b.id].rev)}</td><td>${s.pl}</td><td>${s.w} / ${s.d} / ${s.l}</td><td>${s.restPts || 0}</td><td><b>${s.pts}</b></td></tr>`; }).join("");
    return `<div class="card"><h2>📣🤝 المتابعة اليومية للأندية</h2><p class="mut" style="line-height:1.9">الرقم = نقاط التنشيط / نقاط التعاون لكل نادٍ في كل يوم. <span class="bad">الأحمر</span> يعني أن النادي لم يسجّل شيئاً ذلك اليوم، فتواصل معه. 😴 = يوم راحته (✅ إذا حقق نقطة النشاط).</p><div class="tw"><table class="lgtb">${hd}${t1}</table></div></div>
    <div class="card"><h3>💰 نمو الإيراد مقابل أساس كل نادٍ</h3><div class="tw"><table class="lgtb">${hd}${t2}</table></div></div>
    <div class="card"><h3>📋 ملخص الأندية</h3><div class="tw"><table class="lgtb"><tr><th>النادي</th><th>أساس الإيراد اليومي</th><th>لعب</th><th>فوز / تعادل / خسارة</th><th>نقاط الراحة</th><th>النقاط</th></tr>${t3}</table></div></div>`;
  }
  window.CPL = { SYS, overview, followL, EVT, evHtml, compute, screen, bind, rules, admin, adminBind, syncCoop, TX, COOP_IDS, clubName };
})();
