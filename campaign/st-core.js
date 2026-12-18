/* نظام «الاستدامة» – حوافز نسائم صلالة الدائمة (2027) | st-core.js
   محرك الحساب + الإعدادات الافتراضية + بيانات التجربة.
   يعمل في المتصفح (window.ST) وفي Node للاختبارات (module.exports).
   كل المبالغ والنسب والحدود والأشهر تأتي من الإعدادات (cfg) ولا تُكتب ثابتة في الحساب. */
(function (root) {
  "use strict";

  /* ---------------- الإعدادات الافتراضية (تُعدَّل من صفحة الإعدادات) ---------------- */
  const DEFAULTS = {
    lvlTarget: 25,          // مستوى الهدف (ر.ع)
    lvlGrowth: 25,          // مستوى النمو
    lvlMomentum: 25,        // مستوى الزخم
    addon: 10,              // كل إضافة (تقييمات/مبادرات/انتشار)
    minReviews: 5,          // حد التقييمات الشهري للفرع
    minInits: 4,            // حد المبادرات المعتمدة
    minField: 3,            // حد النشاط الميداني
    team: 10,               // نجاح الفريق لكل موظف
    challenge: 30,          // التحدي
    challengeUp: 10,        // الحد الأدنى للتحدي = أفضل شهر في آخر 12 شهراً + هذه النسبة %
    challengeDays: 5,       // الإعلان في أول X أيام من الشهر
    streak: 30,             // الاستمرارية
    streakN: 3,             // عدد الأشهر المتتالية
    taskBaisa: 200,         // قيمة المهمة اليومية المعتمدة بالبيسة
    collect: 90,            // نسبة التحصيل اللازمة لصرف الحافز %
    prevMonths: "11,12,1,2,3,4,5", // الأشهر التي تُطبّق فيها مقارنة «الشهر السابق»
    prorate: 1,             // احتساب الحافز بنسبة أيام الدوام
    nestoId: "b7",          // الفرع المؤجّر شهرياً بالكامل
    nestoMin: 300,          // الحد الأدنى لقيمة الإحالات (ر.ع) لاحتساب نمو/زخم نستو
    nestoOk: 0,             // اعتماد المدير لقاعدة نستو (وضاح فقط)
    open: 0,                // فتح للموظفين (مقفل حتى تضغطه الإدارة)
    debtAmt: 20,            // حافز تحصيل المديونية (ر.ع)
    debtPct: 70,            // ... إذا صفّى هذه النسبة % فأكثر من مديونية أول الشهر
    lateAmt: 10,            // حافز إضافي للمتأخرين (ر.ع)
    latePct: 50             // ... إذا صفّى هذه النسبة % فأكثر من مديونية العملاء المتأخرين
  };

  /* ---------------- أدوات الأشهر ---------------- */
  const num = x => Number(x) || 0;
  const has = x => x !== undefined && x !== null && x !== "" && !isNaN(Number(x));
  function addMonth(m, n) { const y = +m.slice(0, 4), mo = +m.slice(5, 7) - 1 + n, d = new Date(Date.UTC(y, mo, 1)); return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0"); }
  const monthNo = m => +m.slice(5, 7);
  const daysIn = m => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).getUTCDate();
  function monthsBetween(a, b) { const o = []; for (let m = a; m <= b; m = addMonth(m, 1)) o.push(m); return o; }
  const MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTHS_BN = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  const monthName = (m, lang) => ((lang === "en" ? MONTHS_EN : lang === "bn" ? MONTHS_BN : MONTHS_AR)[monthNo(m) - 1]) + " " + m.slice(0, 4);

  const cfgOf = S => Object.assign({}, DEFAULTS, (S && S.cfg) || {});
  const prevSet = c => String(c.prevMonths || "").split(/[,\s،]+/).map(Number).filter(Boolean);
  const inPrevSeason = (c, m) => prevSet(c).includes(monthNo(m));
  const revOf = (S, b, m) => { const h = (S.hist || {})[b] || {}; return has(h[m]) ? num(h[m]) : undefined; };
  const tgtOf = (S, b, m) => { const t = (S.tgt || {})[m] || {}; return has(t[b]) ? num(t[b]) : undefined; };
  const colOf = (S, b, m) => { const t = (S.col || {})[m] || {}; return has(t[b]) ? num(t[b]) : undefined; };
  const okEnt = (S, m, b, kind) => (S.ent || []).filter(e => e.month === m && e.branchId === b && e.kind === kind && e.status === "ok");
  const qtyOf = arr => arr.reduce((s, e) => s + (num(e.qty) || 1), 0);
  const amtOf = arr => arr.reduce((s, e) => s + num(e.amount), 0);
  const gt = (a, b) => a !== undefined && b !== undefined && a > b;

  /** الفروع الرئيسية فقط (الفرع التابع مثل «عوقد مربع ب» يُحسب مع فرعه الأم) */
  const topBranches = S => (S.branches || []).filter(b => !b.parent && String(b.active) !== "0");

  /** إيراد الإحالات المعتمدة لنستو في شهر */
  const nestoRef = (S, b, m) => amtOf(okEnt(S, m, b, "ref"));

  /** الحد الأدنى للتحدي = أفضل شهر للفرع في آخر 12 شهراً + نسبة */
  function challengeMin(S, b, m) {
    const c = cfgOf(S); let best = 0;
    for (let i = 1; i <= 12; i++) { const v = revOf(S, b, addMonth(m, -i)); if (v !== undefined && v > best) best = v; }
    return Math.ceil(Math.round(best * (100 + num(c.challengeUp)) * 100) / 10000);
  }

  /** هل حقق الفرع هدفه في شهر (مع قاعدة نستو) */
  function targetHit(S, b, m) {
    const c = cfgOf(S);
    if (b === c.nestoId) { const n = ((S.nesto || {})[m] || {}); return num(n.full) === 1 && num(n.onTime) === 1; }
    const r = revOf(S, b, m), t = tgtOf(S, b, m); return r !== undefined && t !== undefined && t > 0 && r >= t;
  }

  /** عدّاد الاستمرارية: يعدّ الأشهر المتتالية المحققة، ويُصرف عند الوصول للعدد ثم يبدأ من جديد */
  function streakAt(S, b, m) {
    const c = cfgOf(S), N = Math.max(1, num(c.streakN) || 3);
    let start = "9999-99"; Object.keys(S.tgt || {}).forEach(k => { if (k < start) start = k; });
    Object.keys(S.nesto || {}).forEach(k => { if (k < start) start = k; });
    if (start > m) return { count: targetHit(S, b, m) ? 1 : 0, award: false, N };
    let count = 0, award = false;
    monthsBetween(start, m).forEach(mm => { award = false; if (targetHit(S, b, mm)) { count++; if (count >= N) { award = true; count = 0; } } else count = 0; });
    return { count: award ? N : count, award, N };
  }

  /** حساب فرع واحد في شهر واحد */
  function branchCalc(S, br, m) {
    const c = cfgOf(S), b = br.id, isNesto = b === c.nestoId;
    const rev = revOf(S, b, m), tgt = tgtOf(S, b, m), prev = revOf(S, b, addMonth(m, -1)), ly = revOf(S, b, addMonth(m, -12)), pp = revOf(S, b, addMonth(m, -2));
    const season = inPrevSeason(c, m), missing = [];
    if (!isNesto) { if (rev === undefined) missing.push("إيراد الشهر"); if (tgt === undefined) missing.push("الهدف"); if (ly === undefined) missing.push("نفس الشهر السنة الماضية"); if (season && prev === undefined) missing.push("الشهر السابق"); }
    const H = {};
    H.target = targetHit(S, b, m);
    let gRev = rev, gPrev = prev, gLy = ly, gPp = pp;
    if (isNesto) { // نستو: النمو والزخم من قيمة الإحالات المعتمدة
      gRev = nestoRef(S, b, m); gPrev = nestoRef(S, b, addMonth(m, -1)); gLy = nestoRef(S, b, addMonth(m, -12)); gPp = nestoRef(S, b, addMonth(m, -2));
      if (!(gRev >= num(c.nestoMin))) gRev = undefined;
    }
    H.growth = season ? gt(gRev, gPrev) && gt(gRev, gLy) : gt(gRev, gLy);
    H.momentum = H.target && gt(gRev, gPrev) && gt(gRev, gLy) && gt(gRev, gPp);
    const nRev = qtyOf(okEnt(S, m, b, "rev")), nInit = qtyOf(okEnt(S, m, b, "init")), nField = qtyOf(okEnt(S, m, b, "field"));
    H.reviews = nRev >= num(c.minReviews) && num(c.minReviews) > 0;
    H.inits = nInit >= num(c.minInits) && num(c.minInits) > 0;
    H.field = nField >= num(c.minField) && num(c.minField) > 0;
    const ch = ((S.chal || {})[m] || {})[b], chMin = challengeMin(S, b, m);
    H.challenge = !!(ch && num(ch.amount) >= chMin && rev !== undefined && rev >= num(ch.amount));
    const st = streakAt(S, b, m); H.streak = st.award;
    const items = {
      target: H.target ? num(c.lvlTarget) : 0, growth: H.growth ? num(c.lvlGrowth) : 0, momentum: H.momentum ? num(c.lvlMomentum) : 0,
      reviews: H.reviews ? num(c.addon) : 0, inits: H.inits ? num(c.addon) : 0, field: H.field ? num(c.addon) : 0,
      challenge: H.challenge ? num(c.challenge) : 0, streak: H.streak ? num(c.streak) : 0, team: 0
    };
    const col = colOf(S, b, m), payable = col !== undefined && col * 100 >= num(c.collect);
    return { id: b, b: br, m, rev, tgt, prev, ly, pp, season, pct: tgt ? (rev || 0) / tgt : 0, hits: H, items, counts: { reviews: nRev, inits: nInit, field: nField },
      challenge: { declared: ch ? num(ch.amount) : 0, min: chMin }, streak: st, col, payable, missing, isNesto, nestoPending: isNesto && num(c.nestoOk) !== 1, nestoRef: isNesto ? nestoRef(S, b, m) : undefined };
  }

  /** نسبة أيام دوام الموظف في الشهر */
  function staffFactor(S, s, m) {
    const c = cfgOf(S); if (num(c.prorate) !== 1) return 1;
    const d0 = m + "-01", d1 = m + "-" + String(daysIn(m)).padStart(2, "0");
    const a = s.start && s.start > d0 ? s.start : d0, z = s.end && s.end < d1 ? s.end : d1;
    if (a > z) return 0;
    const n = Math.round((Date.parse(z + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 864e5) + 1;
    return Math.min(1, n / daysIn(m));
  }

  /** المديونية: قائمة أول الشهر (open) مقابل آخر رصيد مرفوع (cur). العميل غير الموجود في cur = صفّى كامل مديونيته.
   *  pick(row) يحدد الأسطر المحسوبة (فرع، أو موظف داخل فرع). يرجع null إذا لا توجد أسطر. */
  function debtStats(S, m, pick) {
    const d = (S.debt || {})[m]; if (!d || !(d.open || []).length) return null;
    const key = x => x.b + "|" + String(x.c).trim(), cur = {}; (d.cur || d.open).forEach(x => cur[key(x)] = (cur[key(x)] || 0) + num(x.a));
    const G = { open: 0, left: 0, oopen: 0, oleft: 0, late: [] }, used = {};
    d.open.forEach(x => { const k = key(x), avail = Math.max(0, (cur[k] || 0) - (used[k] || 0)), left = Math.min(num(x.a), avail); used[k] = (used[k] || 0) + left;
      if (pick && !pick(x)) return; G.open += num(x.a); G.left += left; if (num(x.o)) { G.oopen += num(x.a); G.oleft += left; if (left > 0) G.late.push({ c: x.c, a: num(x.a), left }); } });
    if (!G.open) return null;
    G.pct = (G.open - G.left) / G.open; G.opct = G.oopen ? (G.oopen - G.oleft) / G.oopen : 0; G.idx = G.oopen ? (2 * G.opct + G.pct) / 3 : G.pct; return G;
  }
  /** مديونية موظف: أسطره بالاسم إن وُجدت في عمود «الموظف» لفرعه، وإلا كل مديونية الفرع */
  function staffDebt(S, s, m) {
    const d = (S.debt || {})[m]; if (!d || !(d.open || []).length) return null;
    const nm = String(s.name || "").trim(), mine = nm && d.open.some(x => x.b === s.branchId && String(x.e || "").trim() === nm);
    return debtStats(S, m, x => x.b === s.branchId && (!mine || String(x.e || "").trim() === nm));
  }

  const r3 = x => Math.round(x * 1000) / 1000;
  const sumItems = it => Object.values(it).reduce((s, v) => s + num(v), 0);

  /** الحساب الكامل لشهر: الفروع + الموظفون + الإجماليات */
  function compute(S, m) {
    const c = cfgOf(S), brs = topBranches(S);
    const B = brs.map(br => branchCalc(S, br, m));
    const withT = B.filter(x => !x.isNesto && x.tgt !== undefined);
    const compRev = withT.reduce((s, x) => s + (x.rev || 0), 0), compTgt = withT.reduce((s, x) => s + x.tgt, 0);
    const teamHit = compTgt > 0 && compRev >= compTgt;
    B.forEach(x => { x.items.team = teamHit ? num(c.team) : 0; x.hits.team = teamHit; x.base = sumItems(x.items);
      // نستو: كل بنود القاعدة الخاصة معلّقة حتى يعتمدها المدير
      x.held = x.nestoPending ? x.items.target + x.items.growth + x.items.momentum : 0; });
    const taskVal = num(c.taskBaisa) / 1000;
    const staff = (S.staff || []).filter(s => String(s.active) !== "0").map(s => {
      const x = B.find(y => y.id === s.branchId); const f = staffFactor(S, s, m);
      const tasks = (S.ent || []).filter(e => e.month === m && e.kind === "task" && e.staffId === s.id && e.status === "ok");
      const tq = qtyOf(tasks), tAmt = r3(tq * taskVal);
      if (!x || f === 0) return { s, x, factor: f, items: {}, tasks: tq, taskAmt: tAmt, gross: tAmt, held: 0, total: tAmt, payable: x ? x.payable : false };
      const items = {}; Object.keys(x.items).forEach(k => items[k] = r3(x.items[k] * f));
      const debt = staffDebt(S, s, m), dHit = !!(debt && debt.pct * 100 >= num(c.debtPct) - 1e-9), lHit = !!(debt && debt.oopen > 0 && debt.opct * 100 >= num(c.latePct) - 1e-9);
      items.debt = dHit ? r3(num(c.debtAmt) * f) : 0; items.late = lHit ? r3(num(c.lateAmt) * f) : 0;
      const held = r3(x.held * f), gross = r3(x.base * f + items.debt + items.late + tAmt), total = r3(gross - held);
      return { s, x, factor: f, items, tasks: tq, taskAmt: tAmt, gross, held, total, payable: x.payable, debt, debtHits: { debt: dHit, late: lHit } };
    });
    const expected = r3(staff.reduce((t, r) => t + r.total, 0));
    const payNow = r3(staff.filter(r => r.payable).reduce((t, r) => t + r.total, 0));
    return { m, cfg: c, branches: B, staff, company: { rev: compRev, tgt: compTgt, teamHit, pct: compTgt ? compRev / compTgt : 0 },
      totals: { expected, payNow, deferred: r3(expected - payNow), hit: B.filter(x => x.hits.target).length, n: B.length,
        col: (() => { const v = B.filter(x => x.col !== undefined && x.rev); const r = v.reduce((t, x) => t + x.rev, 0); return r ? v.reduce((t, x) => t + x.rev * x.col, 0) / r : undefined; })() } };
  }

  /** كشف الشهر: المستحق الآن + المؤجَّل من أشهر سابقة وصل تحصيله للنسبة ولم يُصرف */
  function statement(S, m) {
    const R = compute(S, m), paid = S.paid || {}, released = [];
    for (let i = 1; i <= 12; i++) {
      const mm = addMonth(m, -i); if (!(S.tgt || {})[mm] && !(S.nesto || {})[mm]) continue;
      const P = compute(S, mm);
      P.staff.forEach(r => { if (r.total > 0 && r.payable && !((paid[mm] || {})[r.s.id])) released.push({ month: mm, r }); });
    }
    return { R, released };
  }

  /* ---------------- بيانات التجربة (وهمية بالكامل) ---------------- */
  const DEMO_BRANCHES = [
    { id: "b1", name_ar: "الحصيلة", base: 9800 }, { id: "b2", name_ar: "الحي التجاري", base: 7600 }, { id: "b3", name_ar: "السعادة", base: 4700 },
    { id: "b4", name_ar: "عوقد", base: 3900 }, { id: "b5", name_ar: "صلالة الوسطى", base: 2800 }, { id: "b6", name_ar: "الوادي", base: 1900 }, { id: "b7", name_ar: "السعادة نستو", base: 2000 }
  ];
  const SEASON = [1, .95, .9, .85, .8, 1.9, 3.2, 3.6, 2.4, .75, .9, 1.05];
  function demoState(branches) {
    const brs = (branches && branches.length ? branches.filter(b => !b.parent && String(b.active) !== "0").map(b => ({ id: b.id, name_ar: b.name_ar, name_en: b.name_en, name_bn: b.name_bn, base: (num(b.monthly) || 3000) * .92 })) : DEMO_BRANCHES);
    let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const hist = {}, tgt = {}, col = {}, nesto = {};
    const months = monthsBetween("2025-01", "2027-03");
    brs.forEach((b, bi) => { hist[b.id] = {};
      months.forEach((m, i) => { const yr = m < "2026-01" ? 1 : m < "2027-01" ? 1.08 : 1.14; hist[b.id][m] = Math.round(b.base * SEASON[monthNo(m) - 1] * yr * (.86 + rnd() * .28)); });
    });
    monthsBetween("2026-10", "2027-03").forEach(m => { tgt[m] = {}; col[m] = {}; brs.forEach(b => { tgt[m][b.id] = Math.round(b.base * SEASON[monthNo(m) - 1] * 1.1 / 50) * 50; col[m][b.id] = Math.round((.82 + rnd() * .18) * 100) / 100; }); nesto[m] = { full: 1, onTime: rnd() > .2 ? 1 : 0 }; });
    // اجعل يناير 2027 قصة واضحة: الحصيلة تحقق كل شيء، الوادي يحقق الهدف فقط، صلالة الوسطى تحصيلها أقل من 90%
    const j = "2027-01";
    if (hist.b1) { hist.b1[j] = Math.round(tgt[j].b1 * 1.22); col[j].b1 = .97; hist.b1["2026-12"] = Math.round(tgt["2026-12"].b1 * 1.05); hist.b1["2026-11"] = Math.round(tgt["2026-11"].b1 * 1.02); }
    if (hist.b6) { hist.b6[j] = tgt[j].b6; hist.b6["2026-12"] = tgt[j].b6 + 300; col[j].b6 = .93; }
    if (hist.b5) { hist.b5[j] = Math.round(tgt[j].b5 * 1.08); col[j].b5 = .78; }
    const names = ["باسل", "رحيم", "كريم", "سومون", "أنور", "جمال", "فاروق", "ناصر", "حسين", "مامون", "ريان", "شفيق", "عارف", "منير"];
    const staff = []; brs.forEach((b, i) => { for (let k = 0; k < (i < 2 ? 2 : 1); k++) staff.push({ id: "s" + b.id + k, name: names[staff.length % names.length] + " (تجريبي)", branchId: b.id, start: k === 1 && i === 1 ? "2027-01-16" : "2026-01-01", end: "", active: 1 }); });
    const ent = []; let n = 0; const E = (m, b, kind, extra) => ent.push(Object.assign({ id: "d" + (n++), month: m, branchId: b, kind, qty: 1, note: "بيانات تجريبية", status: "ok", by: "تجربة", at: m + "-10T08:00:00Z" }, extra || {}));
    if (hist.b1) { E(j, "b1", "rev", { qty: 6 }); E(j, "b1", "init", { qty: 5 }); E(j, "b1", "field", { qty: 3 }); }
    if (hist.b2) { E(j, "b2", "rev", { qty: 2 }); E(j, "b2", "init", { qty: 4 }); E(j, "b2", "init", { qty: 1, status: "pending" }); E(j, "b2", "field", { qty: 1, status: "sup" }); }
    if (hist.b7) { E(j, "b7", "ref", { amount: 420, note: "إحالة عميلين إلى الحصيلة (تجريبي)" }); E("2026-12", "b7", "ref", { amount: 260 }); E("2026-01", "b7", "ref", { amount: 150 }); }
    staff.slice(0, 4).forEach((s, i) => E(j, s.branchId, "task", { staffId: s.id, qty: 10 + i * 4 }));
    const chal = { [j]: {} }; if (hist.b1) chal[j].b1 = { amount: challengeMin({ hist, cfg: {} }, "b1", j), at: j + "-03" };
    return { cfg: Object.assign({}, DEFAULTS), branches: brs, hist, tgt, col, nesto, staff, ent, chal, paid: {}, ali: {}, audit: [] };
  }

  /** شاشة الموظف: لكل فرع، تقدّم كل موظف فيه فقط (بدون أسماء عملاء أو أرقام فروع أخرى).
   *  ينشرها المدير في st_pub، والخادم يرسل لكل فرع جزءه فقط. */
  function staffView(S, m, today) {
    const c = cfgOf(S), R = compute(S, m), out = {};
    const dim = daysIn(m), cur = today && String(today).slice(0, 7) === m ? Number(String(today).slice(8, 10)) : 0;
    const left = cur ? Math.max(1, dim - cur + 1) : (today && String(today).slice(0, 7) < m ? dim : 0);
    R.staff.forEach(r => {
      const x = r.x, b = r.s.branchId, have = x.rev || 0, f = r.factor;
      const gGrowth = x.isNesto ? undefined : (x.season ? Math.max(x.prev || 0, x.ly || 0) : (x.ly || 0)) + 1;
      const gMom = x.isNesto ? undefined : Math.max(x.tgt || 0, x.prev || 0, x.ly || 0, x.pp || 0) + 1;
      const lv = (k, goal) => ({ k, ok: !!x.hits[k], amt: r3(num(c[{ target: "lvlTarget", growth: "lvlGrowth", momentum: "lvlMomentum" }[k]]) * f),
        goal: goal ? Math.round(goal) : 0, gap: goal ? Math.max(0, Math.round(goal - have)) : 0, daily: goal && left ? Math.round(Math.max(0, goal - have) / left) : 0 });
      const ad = (k, minK) => ({ k, ok: !!x.hits[k], have: x.counts[k], need: num(c[minK]), amt: r3(num(c.addon) * f) });
      const d = r.debt, dv = d ? { pct: Math.round(d.pct * 100), goal: num(c.debtPct), ok: r.debtHits.debt, amt: r3(num(c.debtAmt) * f),
        gap: Math.max(0, Math.round(d.open * num(c.debtPct) / 100 - (d.open - d.left))),
        late: d.oopen ? { pct: Math.round(d.opct * 100), goal: num(c.latePct), ok: r.debtHits.late, amt: r3(num(c.lateAmt) * f), gap: Math.max(0, Math.round(d.oopen * num(c.latePct) / 100 - (d.oopen - d.oleft))) } : null } : null;
      (out[b] = out[b] || []).push({ id: r.s.id, name: r.s.name, total: r.total, payable: !!r.payable, held: r.held, rev: Math.round(have), isNesto: !!x.isNesto, left,
        levels: x.isNesto ? [] : [lv("target", x.tgt), lv("growth", gGrowth), lv("momentum", gMom)],
        adds: [ad("reviews", "minReviews"), ad("inits", "minInits"), ad("field", "minField")],
        team: !!x.hits.team, streak: { n: x.streak.count, of: x.streak.N }, debt: dv, col: x.col === undefined ? null : Math.round(x.col * 100), colMin: num(c.collect) });
    });
    return { m, at: today || "", b: out };
  }

  /* ---------------- 2027: تجهيز السنة ومتابعتها ---------------- */
  const round50 = v => Math.round(v / 50) * 50;

  /** مولّد الأهداف: هدف كل شهر = إيراد نفس الشهر في السنة السابقة × (1 + النمو %)، مقرّباً لأقرب 50.
   *  pct نسبة عامة، per = { رمز الفرع: نسبة خاصة }. الفرع بلا إيراد سابق لا يُقترح له هدف، ونستو له قاعدته الخاصة. */
  function planTargets(S, year, pct, per) {
    const c = cfgOf(S), out = {};
    monthsBetween(year + "-01", year + "-12").forEach(m => { out[m] = {};
      topBranches(S).forEach(b => { if (b.id === c.nestoId) return; const base = revOf(S, b.id, addMonth(m, -12)); if (base === undefined || base <= 0) return;
        const p = per && has(per[b.id]) ? num(per[b.id]) : num(pct); out[m][b.id] = Math.max(50, round50(base * (100 + p) / 100)); }); });
    return out;
  }

  /** وسام السنة (تقدير فقط بلا مبلغ): عدد الأشهر التي حقق فيها الفرع هدفه أثناء دوام الموظف */
  const BADGES = [[12, "💎", "ماسي"], [9, "🥇", "ذهبي"], [6, "🥈", "فضي"], [3, "🥉", "برونزي"]];
  function badgeOf(n) { const t = BADGES.find(x => n >= x[0]); return t ? { min: t[0], icon: t[1], name: t[2] } : null; }

  /** خريطة السنة: لكل فرع 12 خانة (محقق / لم يحقق / بانتظار الإيراد)، وأطول سلسلة، وإجماليات السنة والعائد، وأبطال السنة */
  function yearView(S, year, upTo) {
    const ms = monthsBetween(year + "-01", year + "-12"), Rs = {};
    ms.filter(m => (!upTo || m <= upTo) && ((S.tgt || {})[m] || (S.nesto || {})[m])).forEach(m => Rs[m] = compute(S, m));
    const branches = topBranches(S).map(b => {
      const cells = ms.map(m => { const R = Rs[m], x = R && R.branches.find(y => y.id === b.id); if (!x) return { m, st: "none" };
        const done = x.isNesto ? has(((S.nesto || {})[m] || {}).full) : x.rev !== undefined && x.tgt !== undefined;
        return { m, st: !done ? "wait" : x.hits.target ? "hit" : "miss", pct: !x.isNesto && x.tgt ? x.pct : undefined }; });
      let run = 0, best = 0; cells.forEach(z => { run = z.st === "hit" ? run + 1 : 0; if (run > best) best = run; });
      return { b, cells, hits: cells.filter(z => z.st === "hit").length, played: cells.filter(z => z.st === "hit" || z.st === "miss").length, best };
    });
    const T = { inc: 0, rev: 0, tgt: 0, above: 0, months: 0 }, staff = {};
    Object.keys(Rs).sort().forEach(m => { const R = Rs[m]; if (!R.branches.some(x => x.rev !== undefined)) return; T.months++;
      T.inc += R.totals.expected; T.rev += R.company.rev; T.tgt += R.company.tgt;
      R.branches.forEach(x => { if (!x.isNesto && x.rev !== undefined && x.tgt !== undefined && x.rev > x.tgt) T.above += x.rev - x.tgt; });
      R.staff.forEach(r => { const k = r.s.id, o = staff[k] = staff[k] || { s: r.s, total: 0, hits: 0 }; o.total += r.total; if (r.factor > 0 && r.x && r.x.hits.target) o.hits++; }); });
    T.inc = r3(T.inc); T.roi = T.inc > 0 ? T.above / T.inc : undefined;
    const stars = Object.values(staff).map(o => Object.assign(o, { total: r3(o.total), badge: badgeOf(o.hits) })).sort((a, b) => b.hits - a.hits || b.total - a.total);
    return { year, months: ms, branches, totals: T, stars };
  }

  /** جاهزية السنة: ما ينقص قبل أن يبدأ الحساب الحقيقي بشكل صحيح */
  function readiness(S, year) {
    const c = cfgOf(S), all = topBranches(S), brs = all.filter(b => b.id !== c.nestoId), prev = monthsBetween((+year - 1) + "-01", (+year - 1) + "-12"), ms = monthsBetween(year + "-01", year + "-12");
    const of = brs.length * 12, histN = brs.reduce((t, b) => t + prev.filter(m => revOf(S, b.id, m) !== undefined).length, 0), tgtN = brs.reduce((t, b) => t + ms.filter(m => tgtOf(S, b.id, m) !== undefined).length, 0);
    const staff = (S.staff || []).filter(s => String(s.active) !== "0"), noStaff = all.filter(b => !staff.some(s => s.branchId === b.id)).map(b => b.id);
    const debt = (((S.debt || {})[year + "-01"] || {}).open || []).length, nesto = all.some(b => b.id === c.nestoId);
    return [
      { k: "hist", ok: of > 0 && histN === of, have: histN, of },
      { k: "tgt", ok: of > 0 && tgtN === of, have: tgtN, of },
      { k: "staff", ok: staff.length > 0 && !noStaff.length, have: staff.length, miss: noStaff },
      { k: "nesto", ok: !nesto || num(c.nestoOk) === 1 },
      { k: "debt", ok: debt > 0, have: debt }
    ];
  }

  /** توقع آخر الشهر بنفس سرعة الأيام الماضية. day = رقم اليوم داخل الشهر (0 = لم يبدأ).
   *  سرعة آخر أسبوع تُحسب من لقطات S.snap[m] (تاريخ ← إيراد كل فرع حتى ذلك اليوم). */
  function forecast(S, m, day) {
    const c = cfgOf(S), dim = daysIn(m), d = Math.max(0, Math.min(dim, Math.round(num(day)))), left = dim - d, snaps = (S.snap || {})[m] || {};
    const sdays = Object.keys(snaps).map(k => ({ day: num(k.slice(8, 10)), v: snaps[k] })).filter(x => x.day > 0 && x.day <= d - 5).sort((a, b) => b.day - a.day), ref = sdays[0];
    const rows = (S.branches || []).filter(b => b.id !== c.nestoId).map(b => {
      const rev = num((S.hist[b.id] || {})[m]), tgt = num(((S.tgt || {})[m] || {})[b.id]), pace = d ? rev / d : 0, proj = d ? Math.round(pace * dim) : 0;
      const rp = ref && has((ref.v || {})[b.id]) ? Math.max(0, (rev - num(ref.v[b.id])) / (d - ref.day)) : null;
      return { b, rev, tgt, pace: Math.round(pace), proj, projPct: tgt ? proj / tgt : 0, need: tgt && left ? Math.round(Math.max(0, tgt - rev) / left) : 0,
        recent: rp === null ? null : Math.round(rp), projRecent: rp === null ? null : Math.round(rev + rp * left) };
    }).filter(x => x.rev || x.tgt);
    const sum = k => rows.reduce((t, x) => t + num(x[k]), 0), T = { rev: sum("rev"), tgt: sum("tgt"), proj: sum("proj") };
    T.pace = d ? Math.round(T.rev / d) : 0; T.projPct = T.tgt ? T.proj / T.tgt : 0; T.need = T.tgt && left ? Math.round(Math.max(0, T.tgt - T.rev) / left) : 0;
    T.projRecent = rows.length && rows.every(x => x.projRecent !== null) ? sum("projRecent") : null;
    return { m, day: d, dim, left, rows, totals: T, refDay: ref ? ref.day : 0 };
  }

  /** كل الأسابيع: 1-7، 8-14، 15-21، 22-آخر الشهر. التراكمي من آخر لقطة داخل الأسبوع، والأسبوع الحالي من إيراد اليوم. */
  function weekView(S, m, day) {
    const c = cfgOf(S), dim = daysIn(m), d = Math.max(0, Math.min(dim, Math.round(num(day)))), snaps = (S.snap || {})[m] || {};
    const brs = (S.branches || []).filter(b => b.id !== c.nestoId), tgt = brs.reduce((t, b) => t + num(((S.tgt || {})[m] || {})[b.id]), 0);
    const tot = v => brs.reduce((t, b) => t + num((v || {})[b.id]), 0), live = {}; brs.forEach(b => live[b.id] = num((S.hist[b.id] || {})[m]));
    const W = [[1, 7], [8, 14], [15, 21], [22, dim]]; let prev = 0;
    const weeks = W.map(([a, z], i) => {
      if (a > d) return { n: i + 1, from: a, to: z, st: "next", cum: null, add: null };
      let cum = null, at = 0;
      if (d <= z) { cum = tot(live); at = d; }
      else Object.keys(snaps).forEach(k => { const dd = num(k.slice(8, 10)); if (dd >= a && dd <= z && dd >= at) { at = dd; cum = tot(snaps[k]); } });
      const w = { n: i + 1, from: a, to: z, st: d <= z && d < dim ? "now" : "done", cum, at, add: cum === null ? null : Math.max(0, cum - prev), pct: cum !== null && tgt ? cum / tgt : null };
      if (cum !== null) prev = cum; return w;
    });
    return { m, day: d, dim, tgt, weeks };
  }

  const ST = { DEFAULTS, num, has, addMonth, monthNo, daysIn, monthsBetween, monthName, cfgOf, inPrevSeason, challengeMin, targetHit, streakAt, branchCalc, staffFactor, compute, statement, demoState, topBranches, debtStats, staffDebt, staffView, planTargets, badgeOf, yearView, readiness, forecast, weekView };
  if (typeof module !== "undefined" && module.exports) module.exports = ST; else root.ST = ST;
})(typeof window !== "undefined" ? window : globalThis);
