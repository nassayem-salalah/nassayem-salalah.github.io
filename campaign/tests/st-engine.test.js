/* اختبارات محرك «الاستدامة» — تشغيل: node campaign/tests/st-engine.test.js */
"use strict";
const assert = require("assert");
const ST = require("../st-core.js");

const BR = [{ id: "a", name_ar: "فرع أ" }, { id: "b", name_ar: "فرع ب" }, { id: "n", name_ar: "نستو" }];
function base(over) {
  return Object.assign({
    cfg: { nestoId: "n" }, branches: BR,
    hist: { a: {}, b: {} }, tgt: {}, col: {}, nesto: {}, chal: {}, paid: {},
    staff: [{ id: "sa", name: "موظف أ", branchId: "a", start: "2026-01-01" }, { id: "sb", name: "موظف ب", branchId: "b", start: "2026-01-01" }],
    ent: []
  }, over || {});
}
const ok = (m, b, kind, qty, extra) => Object.assign({ id: Math.random().toString(36), month: m, branchId: b, kind, qty: qty || 1, status: "ok" }, extra || {});
let pass = 0; const t = (name, fn) => { fn(); pass++; console.log("✓ " + name); };

t("فرع حقق الهدف فقط = 25", () => {
  const S = base(); S.hist.a = { "2027-01": 1000, "2026-12": 1200, "2026-01": 1100 }; S.hist.b = { "2027-01": 100 }; S.tgt["2027-01"] = { a: 1000, b: 1000 }; S.col["2027-01"] = { a: .95 }; // الشركة لم تحقق هدفها
  const r = ST.compute(S, "2027-01"), x = r.branches.find(y => y.id === "a");
  assert.strictEqual(x.hits.target, true); assert.strictEqual(x.hits.growth, false); assert.strictEqual(x.hits.momentum, false);
  assert.strictEqual(r.staff.find(y => y.s.id === "sa").total, 25);
});

t("فرع حقق كل شيء = 75 + 3 إضافات + فريق + تحدٍ", () => {
  const S = base(); S.hist.a = { "2027-01": 2000, "2026-12": 1500, "2026-11": 1400, "2026-01": 1200 }; for (let i = 2; i <= 12; i++) S.hist.a[ST.addMonth("2027-01", -i)] = S.hist.a[ST.addMonth("2027-01", -i)] || 1000;
  S.tgt["2027-01"] = { a: 1500 }; S.col["2027-01"] = { a: .9 };
  S.ent = [ok("2027-01", "a", "rev", 5), ok("2027-01", "a", "init", 4), ok("2027-01", "a", "field", 3)];
  S.chal["2027-01"] = { a: { amount: ST.challengeMin(S, "a", "2027-01") } }; // = 1500×1.1 = 1650 ≤ 2000
  const x = ST.compute(S, "2027-01").staff.find(y => y.s.id === "sa");
  assert.strictEqual(x.total, 25 * 3 + 10 * 3 + 10 + 30); // الفريق: الشركة (فرع أ فقط له هدف) حققت
  assert.strictEqual(x.payable, true); // 90% بالضبط يُصرف
});

t("شهر أكتوبر: النمو بمقارنة السنة الماضية فقط", () => {
  const S = base(); S.hist.a = { "2027-10": 900, "2027-09": 3000, "2026-10": 800 }; S.tgt["2027-10"] = { a: 2000 };
  const x = ST.compute(S, "2027-10").branches.find(y => y.id === "a");
  assert.strictEqual(x.season, false); assert.strictEqual(x.hits.growth, true);
  S.hist.a["2027-01"] = 900; S.hist.a["2026-12"] = 3000; S.hist.a["2026-01"] = 800; S.tgt["2027-01"] = { a: 2000 };
  assert.strictEqual(ST.compute(S, "2027-01").branches.find(y => y.id === "a").hits.growth, false); // يناير: الشهر السابق مطلوب
});

t("نستو: الهدف = مؤجّر 100% ومحصّل في موعده، والنمو من الإحالات، ومعلّق حتى اعتماد المدير", () => {
  const S = base(); S.hist.a = { "2027-01": 1 }; S.tgt["2027-01"] = { a: 1000 }; S.nesto["2027-01"] = { full: 1, onTime: 1 }; S.col["2027-01"] = { n: 1 };
  S.staff.push({ id: "sn", name: "موظف نستو", branchId: "n", start: "2026-01-01" });
  S.ent = [ok("2027-01", "n", "ref", 1, { amount: 400 }), ok("2026-12", "n", "ref", 1, { amount: 100 }), ok("2026-01", "n", "ref", 1, { amount: 50 })];
  let x = ST.compute(S, "2027-01"), b = x.branches.find(y => y.id === "n"), s = x.staff.find(y => y.s.id === "sn");
  assert.strictEqual(b.hits.target, true); assert.strictEqual(b.hits.growth, true);
  assert.strictEqual(s.gross, 75); assert.strictEqual(s.total, 0); // كل البنود محجوزة حتى يعتمد وضاح
  S.cfg.nestoOk = 1; s = ST.compute(S, "2027-01").staff.find(y => y.s.id === "sn"); assert.strictEqual(s.total, 75);
  S.ent[0].amount = 200; // أقل من الحد الأدنى 300
  assert.strictEqual(ST.compute(S, "2027-01").branches.find(y => y.id === "n").hits.growth, false);
});

t("تحصيل أقل من 90% يؤجّل الحافز ولا يلغيه", () => {
  const S = base(); S.hist.a = { "2027-01": 1000 }; S.tgt["2027-01"] = { a: 1000 }; S.col["2027-01"] = { a: .85 };
  let r = ST.compute(S, "2027-01"); assert.strictEqual(r.totals.payNow, 0); assert.strictEqual(r.totals.deferred, 25 + 10 + 10); // موظف ب يأخذ نجاح الفريق أيضاً
  S.col["2027-01"].a = .91; S.tgt["2027-02"] = { a: 1 }; // تحصيل يناير اكتمل لاحقاً
  const st = ST.statement(S, "2027-02"); assert.strictEqual(st.released.length, 1); assert.strictEqual(st.released[0].month, "2027-01");
});

t("تحدٍّ أقل من الحد الأدنى لا يُحسب", () => {
  const S = base(); S.hist.a = { "2027-01": 5000, "2026-07": 3000 }; S.tgt["2027-01"] = { a: 1000 };
  assert.strictEqual(ST.challengeMin(S, "a", "2027-01"), 3300);
  S.chal["2027-01"] = { a: { amount: 3200 } }; assert.strictEqual(ST.compute(S, "2027-01").branches[0].hits.challenge, false);
  S.chal["2027-01"] = { a: { amount: 3300 } }; assert.strictEqual(ST.compute(S, "2027-01").branches[0].hits.challenge, true);
  S.chal["2027-01"] = { a: { amount: 6000 } }; assert.strictEqual(ST.compute(S, "2027-01").branches[0].hits.challenge, false); // أعلن ولم يحقق
});

t("موظف نصف شهر يأخذ نسبة أيامه", () => {
  const S = base(); S.hist.a = { "2027-01": 1000 }; S.tgt["2027-01"] = { a: 1000 }; S.staff[0].start = "2027-01-17"; // 15 يوماً من 31
  const x = ST.compute(S, "2027-01").staff.find(y => y.s.id === "sa");
  assert.strictEqual(x.factor, 15 / 31); assert.strictEqual(x.total, Math.round(35 * 15 / 31 * 1000) / 1000);
  S.cfg.prorate = 0; assert.strictEqual(ST.compute(S, "2027-01").staff.find(y => y.s.id === "sa").total, 35);
});

t("الاستمرارية: 30 في الشهر الثالث ثم يبدأ العدّ من جديد", () => {
  const S = base(); ["2027-01", "2027-02", "2027-03", "2027-04"].forEach(m => { S.hist.a[m] = 1000; S.tgt[m] = { a: 1000 }; });
  assert.strictEqual(ST.compute(S, "2027-02").branches[0].hits.streak, false);
  assert.strictEqual(ST.compute(S, "2027-03").branches[0].hits.streak, true);
  const s4 = ST.streakAt(S, "a", "2027-04"); assert.strictEqual(s4.award, false); assert.strictEqual(s4.count, 1);
});

t("المهام اليومية تُجمع بالبيسة", () => {
  const S = base(); S.ent = [ok("2027-01", "a", "task", 12, { staffId: "sa" }), ok("2027-01", "a", "task", 3, { staffId: "sa", status: "pending" })];
  assert.strictEqual(ST.compute(S, "2027-01").staff.find(y => y.s.id === "sa").taskAmt, 2.4);
});

t("بيانات التجربة تعمل بدون أخطاء", () => {
  const S = ST.demoState(); const r = ST.compute(S, "2027-01");
  assert.ok(r.staff.length > 0); assert.ok(r.totals.expected > 0);
});

// ── المديونية: +20 عند تصفية 70% من رصيد أول الشهر، +10 عند تصفية 50% من المتأخرين ──
const dS = (open, cur) => { const S = base(); S.debt = { "2027-01": { open, cur } }; return S; };
const stf = (S, id) => ST.compute(S, "2027-01").staff.find(y => y.s.id === id);
t("المديونية: 70% بالضبط = +20", () => {
  const x = stf(dS([{ b: "a", c: "ع1", a: 100, o: 0 }], [{ b: "a", c: "ع1", a: 30 }]), "sa");
  assert.strictEqual(x.items.debt, 20); assert.strictEqual(x.items.late, 0); assert.strictEqual(x.debtHits.debt, true);
});
t("المديونية: 69% = لا شيء", () => {
  const x = stf(dS([{ b: "a", c: "ع1", a: 100, o: 0 }], [{ b: "a", c: "ع1", a: 31 }]), "sa");
  assert.strictEqual(x.items.debt, 0); assert.strictEqual(x.total, 0);
});
t("المتأخرون: 50% منهم = +10 حتى لو الإجمالي أقل من 70%", () => {
  const x = stf(dS([{ b: "a", c: "ع1", a: 100, o: 0 }, { b: "a", c: "م1", a: 100, o: 1 }], [{ b: "a", c: "ع1", a: 100 }, { b: "a", c: "م1", a: 50 }]), "sa");
  assert.strictEqual(x.items.late, 10); assert.strictEqual(x.items.debt, 0); assert.strictEqual(x.total, 10);
});
t("الاثنان معاً = +30، والعميل المحذوف من الرصيد الحالي = صفّى كامل", () => {
  const x = stf(dS([{ b: "a", c: "ع1", a: 100, o: 0 }, { b: "a", c: "م1", a: 100, o: 1 }], [{ b: "a", c: "ع1", a: 40 }]), "sa");
  assert.strictEqual(x.total, 30);
});
t("بدون متأخرين لا يوجد حافز متأخرين", () => {
  const x = stf(dS([{ b: "a", c: "ع1", a: 100, o: 0 }], []), "sa");
  assert.strictEqual(x.items.debt, 20); assert.strictEqual(x.items.late, 0);
});
t("لم يُرفع رصيد حالي بعد = 0%", () => {
  const x = stf(dS([{ b: "a", c: "ع1", a: 100, o: 0 }], null), "sa");
  assert.strictEqual(x.items.debt, 0); assert.strictEqual(x.debt.pct, 0);
});
t("اسم الموظف في العمود: تُحسب أسطره فقط", () => {
  const S = dS([{ b: "a", e: "موظف أ", c: "ع1", a: 100, o: 0 }, { b: "a", e: "موظف آخر", c: "ع2", a: 100, o: 0 }], [{ b: "a", c: "ع2", a: 100 }]);
  S.staff.push({ id: "sx", name: "موظف آخر", branchId: "a", start: "2026-01-01" });
  assert.strictEqual(stf(S, "sa").items.debt, 20); assert.strictEqual(stf(S, "sx").items.debt, 0);
  assert.strictEqual(stf(S, "sb").debt, null); // فرع ب ليس له مديونية
});
t("المديونية تُحسب بنسبة أيام العمل", () => {
  const S = dS([{ b: "a", c: "ع1", a: 100, o: 0 }], []); S.staff[0].start = "2027-01-17"; // 15 يوماً من 31
  assert.strictEqual(stf(S, "sa").items.debt, Math.round(20 * 15 / 31 * 1000) / 1000);
});

t("شاشة الموظف: لكل فرع موظفوه فقط، وكم باقي لكل مستوى، بدون أسماء عملاء", () => {
  const S = dS([{ b: "a", c: "عميل سري", a: 100, o: 1 }], [{ b: "a", c: "عميل سري", a: 80 }]); S.hist.a = { "2027-01": 600 }; S.tgt["2027-01"] = { a: 1000 };
  const v = ST.staffView(S, "2027-01", "2027-01-22");
  assert.deepStrictEqual(Object.keys(v.b).sort(), ["a", "b"]); assert.strictEqual(v.b.a.length, 1); assert.strictEqual(v.b.a[0].id, "sa");
  const tg = v.b.a[0].levels[0]; assert.strictEqual(tg.gap, 400); assert.strictEqual(tg.daily, 40); // 10 أيام متبقية مع اليوم
  assert.strictEqual(v.b.a[0].debt.gap, 50); assert.strictEqual(v.b.a[0].debt.late.gap, 30); // 70% من 100 = 70 وحصّل 20؛ 50% = 50
  assert.ok(!JSON.stringify(v).includes("عميل سري"));
});

/* ---------------- 2027: مولّد الأهداف، خريطة السنة، الجاهزية ---------------- */
t("مولّد الأهداف: نفس الشهر السنة الماضية + النسبة، لأقرب 50، ونستو بلا هدف إيراد", () => {
  const S = base(); S.hist.a = { "2026-01": 1000, "2026-07": 4020 }; S.hist.b = { "2026-01": 2000 }; S.hist.n = { "2026-01": 900 };
  const P = ST.planTargets(S, "2027", 10, { b: 0 });
  assert.strictEqual(P["2027-01"].a, 1100); assert.strictEqual(P["2027-07"].a, 4400); // 4422 → 4400
  assert.strictEqual(P["2027-01"].b, 2000); // نسبة خاصة 0%
  assert.strictEqual(P["2027-02"].a, undefined); // لا إيراد سابق = لا اقتراح
  assert.strictEqual(P["2027-01"].n, undefined);
});
t("الوسام: 3 برونزي، 6 فضي، 9 ذهبي، 12 ماسي", () => {
  assert.strictEqual(ST.badgeOf(2), null); assert.strictEqual(ST.badgeOf(3).name, "برونزي"); assert.strictEqual(ST.badgeOf(8).name, "فضي"); assert.strictEqual(ST.badgeOf(11).name, "ذهبي"); assert.strictEqual(ST.badgeOf(12).name, "ماسي");
});
t("خريطة السنة: محقق/لم يحقق/بانتظار، أطول سلسلة، والعائد", () => {
  const S = base(); ["01", "02", "03", "04"].forEach(mm => { const m = "2027-" + mm; S.tgt[m] = { a: 1000, b: 1000 }; S.col[m] = { a: 1, b: 1 }; });
  S.hist.a = { "2027-01": 1200, "2027-02": 1100, "2027-03": 900 }; S.hist.b = { "2027-01": 500, "2027-02": 500, "2027-03": 500 };
  const Y = ST.yearView(S, "2027"), a = Y.branches.find(x => x.b.id === "a");
  assert.deepStrictEqual(a.cells.slice(0, 5).map(z => z.st), ["hit", "hit", "miss", "wait", "none"]);
  assert.strictEqual(a.hits, 2); assert.strictEqual(a.best, 2); assert.strictEqual(a.played, 3);
  assert.strictEqual(Y.totals.months, 3); assert.strictEqual(Y.totals.above, 300); // 200 + 100 فوق الهدف
  assert.strictEqual(Y.totals.inc, 50); // موظف أ: 25 يناير + 25 فبراير
  assert.strictEqual(Y.totals.roi, 6);
  assert.strictEqual(Y.stars[0].s.id, "sa"); assert.strictEqual(Y.stars[0].hits, 2);
});
t("الجاهزية: تكشف الناقص (إيراد السنة السابقة، الأهداف، الموظفين، نستو، المديونية)", () => {
  const S = base(); const R0 = ST.readiness(S, "2027"), g = k => R0.find(x => x.k === k);
  assert.strictEqual(g("hist").ok, false); assert.strictEqual(g("hist").of, 24); assert.strictEqual(g("tgt").ok, false);
  assert.deepStrictEqual(g("staff").miss, ["n"]); assert.strictEqual(g("nesto").ok, false); assert.strictEqual(g("debt").ok, false);
  ["a", "b"].forEach(b => ST.monthsBetween("2026-01", "2026-12").forEach(m => S.hist[b][m] = 1000));
  Object.assign(S.tgt, ST.planTargets(S, "2027", 10)); S.staff.push({ id: "sn", name: "ن", branchId: "n", start: "2026-01-01" }); S.cfg.nestoOk = 1;
  S.debt = { "2027-01": { open: [{ b: "a", c: "ع", a: 10, o: 0 }] } };
  assert.ok(ST.readiness(S, "2027").every(x => x.ok));
});

t("التوقع: بنفس سرعة الشهر وسرعة آخر أسبوع، والمطلوب يومياً", () => {
  const S = base(); S.tgt["2027-01"] = { a: 3100, b: 1000 }; S.hist.a = { "2027-01": 1000 }; S.hist.b = { "2027-01": 0 };
  S.snap = { "2027-01": { "2027-01-03": { a: 100, b: 0 } } };
  const F = ST.forecast(S, "2027-01", 10), a = F.rows.find(x => x.b.id === "a");
  assert.strictEqual(a.pace, 100); assert.strictEqual(a.proj, 3100); assert.strictEqual(a.need, 100); // (3100-1000)/21
  assert.strictEqual(a.recent, 129); assert.strictEqual(a.projRecent, Math.round(1000 + 900 / 7 * 21));
  assert.strictEqual(F.rows.some(x => x.b.id === "n"), false); assert.strictEqual(F.totals.tgt, 4100); assert.strictEqual(F.refDay, 3);
  assert.strictEqual(ST.forecast(S, "2027-01", 2).totals.projRecent, null); // لا لقطة قبل 5 أيام
});
t("كل الأسابيع: تراكمي وإضافة كل أسبوع من اللقطات، والحالي من إيراد اليوم", () => {
  const S = base(); S.tgt["2027-01"] = { a: 2000, b: 2000 }; S.hist.a = { "2027-01": 1500 }; S.hist.b = { "2027-01": 500 };
  S.snap = { "2027-01": { "2027-01-06": { a: 300, b: 100 }, "2027-01-07": { a: 400, b: 100 }, "2027-01-14": { a: 900, b: 300 } } };
  const W = ST.weekView(S, "2027-01", 18).weeks;
  assert.deepStrictEqual(W.map(w => w.st), ["done", "done", "now", "next"]);
  assert.deepStrictEqual(W.map(w => w.cum), [500, 1200, 2000, null]); assert.deepStrictEqual(W.map(w => w.add), [500, 700, 800, null]);
  assert.strictEqual(W[2].pct, 0.5); assert.strictEqual(W[3].to, 31);
});

console.log(`\n${pass} اختبارات ناجحة`);
