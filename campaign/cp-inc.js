/* حوافز حملة «ختامها مسك» | cp-inc.js
   الحساب من تقرير NetSuite «محقق وأهداف البنايات» (لا من الإيراد اليومي).
   البيانات في صف مخفي id="inc" (Actions): {open,ver,at,rows:{b1:{t,a}},stages:[{from,nat,mul}]}
   الأرقام والنسب كلها من الصف، لا من الكود. window.CPI */
(function () {
  "use strict";
  const ROW = "inc";
  const DEF_STAGES = [{ from: 0.7, nat: 0.0075, mul: 1.2 }, { from: 0.86, nat: 0.01, mul: 1.6 }, { from: 1, nat: 0.015, mul: 2 }, { from: 1.3, nat: 0.02, mul: 2.5 }];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const f3 = v => (Math.round((v || 0) * 1000) / 1000).toFixed(3);
  const f0 = v => Math.round(v || 0).toLocaleString("en-US");
  const f2 = v => (Math.round((v || 0) * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const num = x => Number(x) || 0;

  const T = {
    ar: { cap: "حافز حملة ختامها مسك", before: "حافزك الطبيعي", now: "حافزك الآن", omr: "ر.ع", st: ["لم تبدأ المراحل", "المرحلة الأولى", "المرحلة الثانية", "المرحلة الثالثة", "المرحلة الرابعة"], of: "من هدف", done: "الإيراد المحقق", boost: "معامل الحملة", next: "التالي", hello: "حافز بنايتك حتى الآن", sub: "حسب تقرير NetSuite الرسمي · بتاريخ", top: "وصلتم لأعلى مرحلة. حافظوا عليها حتى آخر يوم.", first: "باقي {need} ر.ع من الإيراد لتبدأ المرحلة الأولى ({p}%) ويصير حافز البناية {amt} ر.ع.", nx: "باقي {need} ر.ع من الإيراد لتنتقل للمرحلة {n} ({p}%) ويصير حافز البناية {amt} ر.ع أو أكثر.", none: "لا توجد أرقام لبنايتك بعد.", gain: "زيادة الحملة" },
    en: { cap: "Khitamuha Misk campaign incentive", before: "Normal incentive", now: "Your incentive now", omr: "OMR", st: ["Not started", "Stage 1", "Stage 2", "Stage 3", "Stage 4"], of: "of target", done: "Achieved revenue", boost: "Campaign boost", next: "Next", hello: "Your branch incentive so far", sub: "Per the official NetSuite report · dated", top: "You reached the top stage. Keep it up to the last day.", first: "{need} OMR more revenue to start Stage 1 ({p}%) and the branch incentive becomes {amt} OMR.", nx: "{need} OMR more revenue to reach Stage {n} ({p}%) and the branch incentive becomes {amt} OMR or more.", none: "No figures for your branch yet.", gain: "Campaign gain" },
    bn: { cap: "খিতামুহা মিস্ক ক্যাম্পেইন ইনসেনটিভ", before: "সাধারণ ইনসেনটিভ", now: "আপনার ইনসেনটিভ এখন", omr: "OMR", st: ["শুরু হয়নি", "ধাপ ১", "ধাপ ২", "ধাপ ৩", "ধাপ ৪"], of: "লক্ষ্যের", done: "অর্জিত আয়", boost: "ক্যাম্পেইন গুণক", next: "পরবর্তী", hello: "এ পর্যন্ত আপনার শাখার ইনসেনটিভ", sub: "অফিসিয়াল NetSuite রিপোর্ট অনুযায়ী · তারিখ", top: "আপনারা সর্বোচ্চ ধাপে পৌঁছেছেন। শেষ দিন পর্যন্ত ধরে রাখুন।", first: "ধাপ ১ ({p}%) শুরু করতে আরও {need} OMR আয় দরকার, তখন শাখার ইনসেনটিভ হবে {amt} OMR।", nx: "ধাপ {n} ({p}%) এ যেতে আরও {need} OMR আয় দরকার, তখন শাখার ইনসেনটিভ হবে {amt} OMR বা তার বেশি।", none: "আপনার শাখার জন্য এখনও কোনো তথ্য নেই।", gain: "ক্যাম্পেইন বাড়তি" }
  };
  const fill = (t, o) => String(t).replace(/\{(\w+)\}/g, (_, k) => o[k] !== undefined ? o[k] : "");

  function cfg(D) {
    const r = ((D && D.actions) || []).find(a => a.id === ROW); if (!r) return null;
    let c; try { c = JSON.parse(r.ar); } catch (e) { return null; }
    if (!c || typeof c !== "object") return null;
    c.rows = c.rows || {}; c.stages = Array.isArray(c.stages) && c.stages.length ? c.stages : DEF_STAGES; return c;
  }
  const isOpen = D => { const c = cfg(D); return !!(c && num(c.open) === 1); };

  /** حساب بناية واحدة */
  function calc(c, id) {
    const x = c.rows[id]; if (!x || !num(x.t)) return null;
    const t = num(x.t), a = num(x.a), S = c.stages, pct = a / t; let si = -1;
    S.forEach((s, i) => { if (pct >= num(s.from)) si = i; });
    /* fix = حافز مقطوع (لا يضاعف بالحملة) */
    const rate = si >= 0 ? S[si] : null, fix = num(x.fix), base = rate ? a * num(rate.nat) : 0, nat = base + fix, now = (rate ? base * num(rate.mul) : 0) + fix;
    const nx = S[si + 1] || null; let next = null;
    if (nx) { const at = t * num(nx.from); next = { n: si + 2, p: Math.round(num(nx.from) * 100), at, need: Math.max(0, at - a), amt: at * num(nx.nat) * num(nx.mul) + fix, nat: at * num(nx.nat) + fix }; }
    return { id, t, a, fix, pct, si, stage: si + 1, nat, now, gain: now - nat, mul: rate ? num(rate.mul) : 0, next, top: !nx };
  }
  function all(D) { const c = cfg(D); if (!c) return []; return (D.branches || []).filter(b => /^b\d+$/.test(b.id) && c.rows[b.id]).map(b => ({ b, r: calc(c, b.id) })).filter(x => x.r); }

  /* ---------- الأنماط ---------- */
  function css() {
    if (document.getElementById("cpi-css")) return; const s = document.createElement("style"); s.id = "cpi-css";
    s.textContent = `
.ic-wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:16px}
.ic{position:relative;overflow:hidden;border-radius:22px;padding:20px 20px 18px;color:#fff;background:linear-gradient(155deg,#0b2a5b 0%,#12408a 55%,#0d3a66 100%);box-shadow:0 14px 34px rgba(11,42,91,.28);isolation:isolate;animation:icUp .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*90ms)}
.ic:before{content:"";position:absolute;inset:-40% -30% auto auto;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(245,179,1,.32),transparent 65%);z-index:-1}
.ic:after{content:"";position:absolute;inset:auto auto -30% -20%;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(47,208,232,.25),transparent 65%);z-index:-1}
@keyframes icUp{from{opacity:0;transform:translateY(22px) scale(.97)}to{opacity:1;transform:none}}
.ic .h{display:flex;justify-content:space-between;align-items:center;gap:10px}
.ic .nm{font-size:21px;font-weight:900}
.ic .chip{padding:4px 12px;border-radius:99px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);font-size:12.5px;font-weight:800;white-space:nowrap}
.ic .chip.g{background:linear-gradient(90deg,#F5B301,#FFD666);color:#0B2A5B;border-color:transparent}
.ic .rev{margin-top:10px;font-size:13px;color:#cfe0fb}.ic .rev b{color:#fff;font-size:15px}
.ic .bar{height:12px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden;margin:8px 0 2px;position:relative}
.ic .bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#2FD0E8,#7FE6F5);transition:width 1.3s .4s cubic-bezier(.2,.8,.2,1)}
.ic .bar i.g{background:linear-gradient(90deg,#F5B301,#FFD666)}
.ic .pc{display:flex;justify-content:space-between;font-size:12px;color:#cfe0fb}
.ic .money{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.ic .m{border-radius:16px;padding:11px 12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);text-align:center}
.ic .m small{display:block;font-size:12px;color:#cfe0fb;font-weight:700}
.ic .m b{display:block;font-size:24px;font-weight:900;margin-top:3px}
.ic .m.old b{color:#9fb6da;text-decoration:line-through;text-decoration-thickness:3px;text-decoration-color:#ff6b6b}
.ic .m.new{background:linear-gradient(145deg,#F5B301,#FFD666);border-color:transparent;color:#0B2A5B;box-shadow:0 0 0 0 rgba(245,179,1,.6);animation:icGlow 2.4s ease-in-out infinite}
.ic .m.new small{color:#5a4200}.ic .m.new b{font-size:28px;color:#0B2A5B}
@keyframes icGlow{50%{box-shadow:0 0 0 8px rgba(245,179,1,0)}0%{box-shadow:0 0 0 0 rgba(245,179,1,.55)}}
.ic .gain{margin-top:8px;text-align:center;font-size:13px;font-weight:800;color:#FFD666}
.ic .msg{margin-top:12px;padding:11px 13px;border-radius:14px;background:rgba(255,255,255,.1);border-inline-start:4px solid #F5B301;font-size:14px;line-height:1.8;font-weight:700}
.ic.top .msg{border-color:#2FD0E8}
.icx{max-width:560px;margin:0 auto;padding:8px 14px 40px}
.icx .hl{text-align:center;margin:6px 0 14px}.icx .hl h2{margin:0;font-size:22px;color:var(--ink,#0b1b3a)}.icx .hl p{margin:4px 0 0;font-size:13px;color:var(--mut,#5b7877)}
.icx .ic{animation-delay:.1s}
.icx .go{display:block;width:100%;margin-top:18px;padding:15px;border:0;border-radius:16px;background:linear-gradient(90deg,#F5B301,#FFD666);color:#0B2A5B;font-size:18px;font-weight:900;font-family:inherit;cursor:pointer;box-shadow:0 8px 20px rgba(245,179,1,.35)}
.ica-st{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.ica-tb{width:100%;border-collapse:collapse;font-size:13.5px}.ica-tb th,.ica-tb td{padding:7px 8px;border-bottom:1px solid #eee;text-align:center}.ica-tb td:first-child,.ica-tb th:first-child{text-align:start}
.ica-tb.ich{font-size:12px}.ica-tb.ich th,.ica-tb.ich td{padding:6px 2px}
.ica-tb input{width:96px;padding:6px;border:1px solid #cfd8e3;border-radius:8px;text-align:center;font-family:inherit}
`; document.head.appendChild(s);
  }

  /* ---------- بطاقة ---------- */
  function card(D, id, lang, i) {
    const c = cfg(D), z = T[lang] || T.ar, r = c && calc(c, id); const b = (D.branches || []).find(x => x.id === id) || {};
    if (!r) return `<div class="ic"><div class="h"><span class="nm">${esc(b["name_" + lang] || b.name_ar || id)}</span></div><div class="msg">${z.none}</div></div>`;
    const nm = b["name_" + lang] || b.name_ar || id, pc = Math.round(r.pct * 1000) / 10, stName = z.st[r.stage];
    const toNext = r.next ? Math.min(100, r.a / r.next.at * 100) : 100;
    let msg;
    if (r.top) msg = z.top;
    else if (r.stage === 0) msg = fill(z.first, { need: f2(r.next.need), p: r.next.p, amt: f2(r.next.amt) });
    else msg = fill(z.nx, { need: f2(r.next.need), n: r.next.n, p: r.next.p, amt: f2(r.next.amt) });
    return `<div class="ic ${r.top ? "top" : ""}" style="--i:${i || 0}"><div class="h"><span class="nm">${esc(nm)}</span><span class="chip ${r.stage ? "g" : ""}">${esc(stName)}${r.mul ? " · <bdi dir=\"ltr\">×" + r.mul + "</bdi>" : ""}</span></div>
      <div class="rev">${z.done}: <b>${f2(r.a)}</b> ${z.of} <b>${f0(r.t)}</b> · <b><bdi dir="ltr">${pc}%</bdi></b></div>
      <div class="bar"><i class="${r.top ? "g" : ""}" data-w="${toNext.toFixed(1)}"></i></div>
      <div class="money"><div class="m old"><small>${z.before}</small><b>${f2(r.nat)}</b></div><div class="m new"><small>${z.now}</small><b>${f2(r.now)} <span style="font-size:13px">${z.omr}</span></b></div></div>
      ${r.gain > 0 ? `<div class="gain">+${f2(r.gain)} ${z.omr} · ${z.gain}</div>` : ""}
      ${r.fix ? `<div class="gain">${{ ar: "يشمل " + f2(r.fix) + " ر.ع مقطوع عن السنوي · الهدف للمبيعات الأخرى", en: "Includes " + f2(r.fix) + " OMR fixed (annual leases)", bn: "বার্ষিক ভাড়ার নির্দিষ্ট " + f2(r.fix) + " OMR সহ" }[lang] || ""}</div>` : ""}
      <div class="msg">${esc(msg)}</div></div>`;
  }
  const animate = root => setTimeout(() => (root || document).querySelectorAll(".ic .bar i[data-w]").forEach(e => e.style.width = e.dataset.w + "%"), 60);

  /* ---------- شاشة الموظف: تظهر مرة لكل تعميم ---------- */
  const seenKey = (D, id) => { const c = cfg(D); return "cp-inc:" + id + ":" + (c ? c.ver || c.at || "" : ""); };
  function pending(D, S, force) {
    if (!S || S.role !== "sales" || !window.CPI) return false; const c = cfg(D); if (!c || !c.rows[S.id]) return false;
    if (S.pv) return !!force;
    if (num(c.open) !== 1) return false;
    try { return !localStorage.getItem(seenKey(D, S.id)); } catch (e) { return true; }
  }
  function markSeen(D, S) { try { localStorage.setItem(seenKey(D, S.id), "1"); } catch (e) {} }
  function screen(D, lang, id) {
    css(); const c = cfg(D), z = T[lang] || T.ar;
    return `<main class="icx"><div class="hl"><h2>💰 ${z.hello}</h2><p>${z.sub} ${esc(c.at || "")}</p></div>${card(D, id, lang, 0)}<button class="go" id="icgo">${z.next} ${lang === "ar" || lang === "bn" ? "◀" : "▶"}</button></main>`;
  }
  function bindScreen(root, done) { animate(root); const b = root.querySelector("#icgo"); if (b) b.onclick = done; }

  /* ---------- تفاصيل الأشهر السابقة (الإدارة فقط؛ البيانات من الصف المخفي inc.hist) ---------- */
  function histHtml(h, r) {
    if (!h || !h.length) return "";
    const tr = (m, t, a, g) => `<tr><td>${esc(m)}</td><td>${f0(t)}</td><td>${f2(a)}</td><td><bdi dir="ltr">${Math.round(a / t * 100)}%</bdi></td><td><b>${f2(g)}</b></td></tr>`;
    return `<details class="card" style="margin-top:8px;padding:10px 14px"><summary style="cursor:pointer;font-weight:800">📋 عرض التفاصيل — الأشهر السابقة</summary><div style="overflow-x:auto"><table class="ica-tb ich"><tr><th>الشهر</th><th>الهدف</th><th>المحقق</th><th>%</th><th>الحافز</th></tr>${h.map(x => tr(x[0], num(x[1]), num(x[2]), num(x[3]))).join("")}<tr style="background:#fff6d9"><td>ديسمبر 26 العادي</td><td>${f0(r.t)}</td><td>${f2(r.a)}</td><td><bdi dir="ltr">${Math.round(r.pct * 100)}%</bdi></td><td><b>${f2(r.nat)}</b></td></tr><tr style="background:#ffe9a8"><td>ديسمبر 26 الحملة</td><td>${f0(r.t)}</td><td>${f2(r.a)}</td><td><bdi dir="ltr">${Math.round(r.pct * 100)}%</bdi></td><td><b>${f2(r.now)}</b></td></tr></table></div></details>`;
  }

  /* ---------- كيف طلع الحافز (الإدارة فقط) ---------- */
  function howHtml(c, r) {
    const li = t => `<li>${t}</li>`, n = v => `<bdi dir="ltr">${v}</bdi>`, st = c.stages[r.si], pc = n((Math.floor(r.pct * 1000) / 10).toFixed(1) + "%");
    const steps = [li(`النسبة: المحقق ${n(f2(r.a))} ÷ الهدف ${n(f0(r.t))} = <b>${pc}</b>`)];
    if (!st) steps.push(li(`أقل من ${n(Math.round(num(c.stages[0].from) * 100) + "%")}، فلا يوجد حافز على المبيعات بعد.`));
    else {
      const base = r.a * num(st.nat);
      steps.push(li(`المرحلة: ${T.ar.st[r.stage]} (من ${n(Math.round(num(st.from) * 100) + "%")})`));
      steps.push(li(`الحافز الطبيعي: ${n(f2(r.a))} × ${n((num(st.nat) * 100).toFixed(2) + "%")} = <b>${f2(base)}</b>`));
      steps.push(li(`مع الحملة: ${n(f2(base))} × ${n(num(st.mul))} = <b>${f2(base * num(st.mul))}</b>`));
    }
    if (r.fix) steps.push(li(`يضاف مقطوع السنوي ${n(f2(r.fix))} (لا يضاعف) = <b>${f2(r.now)}</b> ر.ع`));
    const split = [["الاستقبال", 45], ["موظفو الخدمات", 30], ["الإشراف والتسويق", 10], ["الصيانة", 10], ["المغسلة", 5]];
    return `<details class="card" style="margin-top:8px;padding:10px 14px"><summary style="cursor:pointer;font-weight:800">🧮 كيف طلع الحافز؟</summary><ol style="line-height:2.1;margin:8px 0;padding-inline-start:20px">${steps.join("")}</ol>${r.now > 0 ? `<table class="ica-tb ich"><tr><th>التوزيع</th><th>النسبة</th><th>ر.ع</th></tr>${split.map(x => `<tr><td>${x[0]}</td><td>${n(x[1] + "%")}</td><td>${f2(r.now * x[1] / 100)}</td></tr>`).join("")}<tr><td><b>الإجمالي</b></td><td>${n("100%")}</td><td><b>${f2(r.now)}</b></td></tr></table><p class="mut" style="font-size:12px;margin:6px 0 0">التوزيع بنسب كشوف الحوافز السابقة.</p>` : ""}</details>`;
  }

  /* ---------- صفحة الإدارة ---------- */
  function admin(ctx) {
    css(); let busy = false;
    const draw = () => {
      const D = ctx.getD(); if (!D) return; const c = cfg(D) || { rows: {}, stages: DEF_STAGES, open: 0, at: "" }, list = all(D), open = num(c.open) === 1;
      const bs = (D.branches || []).filter(b => /^b\d+$/.test(b.id));
      const tot = list.reduce((s, x) => ({ nat: s.nat + x.r.nat, now: s.now + x.r.now }), { nat: 0, now: 0 });
      document.getElementById("app").innerHTML = ctx.hero("💰 حوافز الحملة · ختامها مسك") + `<main class="wrap">
      <p><button class="btn sec sm" id="icback">↩ القوالب</button></p>
      <div class="card" style="border:2px solid ${open ? "#2e9d57" : "#bbb"}"><h2>📣 التعميم للموظفين</h2>
        <p class="sub" style="line-height:1.9">${open ? "🟢 <b>معمَّم الآن:</b> تظهر بطاقة الحافز لكل موظف أول ما يدخل الرابط (مرة لكل تعميم)، ثم يكمل إلى الحصاد." : "🔒 <b>غير معمَّم:</b> الموظفون لا يرون شيئاً. البطاقات أدناه للإدارة فقط."} الحساب من تقرير NetSuite «محقق وأهداف البنايات» وليس الإيراد اليومي.</p>
        <div class="ica-st"><button class="btn" id="icopen">${open ? "🔁 إعادة التعميم بالأرقام الحالية" : "📣 تعميم للموظفين"}</button>${open ? `<button class="btn sec" id="icclose">⏸️ إيقاف التعميم</button>` : ""}<small class="mut">آخر تحديث للأرقام: ${esc(c.at || "—")}</small></div></div>
      <div class="card"><h2>📊 الإجمالي</h2><p class="sub">حافز كل البنايات: الطبيعي <b>${f2(tot.nat)}</b> · مع الحملة <b>${f2(tot.now)}</b> · الزيادة <b>${f2(tot.now - tot.nat)}</b> ر.ع</p></div>
      <div class="ic-wrap" id="icgrid">${list.sort((x, y) => y.r.pct - x.r.pct).map((x, i) => `<div>${card(D, x.b.id, "ar", i)}${howHtml(c, x.r)}${histHtml(c.hist && c.hist[x.b.id], x.r)}</div>`).join("")}</div>
      <div class="card"><h2>🧮 كيف يُحسب الحافز؟</h2>
        <ol style="line-height:2.1;margin:0 0 12px;padding-inline-start:22px"><li><b>نسبة التحقيق</b> = إيراد البناية المحقق في تقرير NetSuite ÷ هدفها لديسمبر.</li><li><b>المرحلة</b> تتحدد بالنسبة: من 70% الأولى، من 86% الثانية، من 100% الثالثة، من 130% الرابعة. أقل من 70% لا يوجد حافز.</li><li><b>الحافز الطبيعي</b> = المحقق × نسبة المرحلة (الجدول أدناه).</li><li><b>حافز الحملة</b> = الحافز الطبيعي × معامل الحملة للمرحلة.</li><li><b>الزيادة</b> = حافز الحملة − الحافز الطبيعي. وكلما انتقلت البناية لمرحلة أعلى ارتفعت النسبة والمعامل معاً.</li></ol>
        ${(() => { const e = (list.find(x => x.b.id === "b3") || list[0]); if (!e) return ""; const r = e.r, S = c.stages, st = S[r.si] || S[0], nm = esc(e.b.name_ar); const nat = r.a * num(st.nat), now = nat * num(st.mul); if (r.si < 0) return `<p style="margin:0">مثال ${nm}: نسبته ${(r.pct * 100).toFixed(2)}% وهي أقل من 70%، فلا يوجد حافز بعد.</p>`; return `<div style="background:#f6f9fd;border:1px solid #d9e4f3;border-radius:14px;padding:12px 14px;line-height:2"><b>مثال: ${nm}</b><br>1) المحقق ${f2(r.a)} ÷ الهدف ${f0(r.t)} = <b dir="ltr">${(r.pct * 100).toFixed(2)}%</b> ← ${T.ar.st[r.stage]}<br>2) الحافز الطبيعي = ${f2(r.a)} × <span dir="ltr">${(num(st.nat) * 100).toFixed(2)}%</span> = <b>${f2(nat)}</b> ر.ع<br>3) حافز الحملة = ${f2(nat)} × <span dir="ltr">${num(st.mul)}</span> = <b style="color:#b7790d">${f2(now)}</b> ر.ع<br>4) زيادة الحملة = ${f2(now)} − ${f2(nat)} = <b>${f2(now - nat)}</b> ر.ع</div>`; })()}
        <p class="mut" style="font-size:12.5px;margin:10px 0 0">الأرقام تتحدث مع تقرير NetSuite كل يوم، والحافز النهائي يُحسب على تقرير آخر الشهر. لا يُصرف أي حافز إلا بعد اعتماد الإدارة (تعميم 14 ديسمبر 2026).</p></div>
      <div class="card" style="margin-top:16px"><h2>✏️ أرقام التقرير</h2><p class="mut" style="font-size:12.5px">انسخ من تقرير NetSuite: الهدف والمحقق لكل بناية، ثم احفظ. البطاقات تتحدث فوراً، والموظفون لا يرون التغيير إلا بعد «تعميم».</p>
        <div style="overflow-x:auto"><table class="ica-tb"><tr><th>البناية</th><th>هدف ديسمبر</th><th>محقق ديسمبر</th></tr>${bs.map(b => { const x = c.rows[b.id] || {}; return `<tr><td>${esc(b.name_ar)}</td><td><input data-r="${b.id}" data-k="t" type="number" step="0.01" inputmode="decimal" value="${x.t != null ? x.t : ""}"></td><td><input data-r="${b.id}" data-k="a" type="number" step="0.01" inputmode="decimal" value="${x.a != null ? x.a : ""}"></td></tr>`; }).join("")}</table></div>
        <p style="margin-top:10px"><label class="mut" style="font-size:12.5px">تاريخ التقرير (يظهر للموظف)</label><br><input id="icat" style="width:100%;max-width:340px;padding:8px;border:1px solid #cfd8e3;border-radius:8px;font-family:inherit" value="${esc(c.at || "")}"></p>
        <button class="btn" id="icsave">💾 حفظ الأرقام</button></div>
      <div class="card"><h2>📐 المراحل (من ملف الحوافز)</h2><div style="overflow-x:auto"><table class="ica-tb"><tr><th>المرحلة</th><th>من نسبة الهدف</th><th>الحافز الطبيعي من الإيراد</th><th>معامل الحملة</th></tr>${c.stages.map((s, i) => `<tr><td>${T.ar.st[i + 1]}</td><td>${Math.round(num(s.from) * 100)}%</td><td>${(num(s.nat) * 100).toFixed(2)}%</td><td>×${num(s.mul)}</td></tr>`).join("")}</table></div>
        <p class="mut" style="font-size:12.5px;margin:8px 0 0">الحساب لحافز البناية كلها، ولا يوزَّع هنا على الموظفين.</p></div>
      </main>`;
      animate(document); bindAll();
    };
    const save = async patch => {
      if (busy) return; busy = true; const D = ctx.getD(); const row = (D.actions || []).find(a => a.id === ROW) || { id: ROW, ic: "💰", cat: "auto", pts: 0, cap: 0, proof: "any", active: 0, order: 997, en: "بيانات حوافز الحملة — لا تُعدَّل يدوياً" };
      const c = Object.assign({ rows: {}, stages: DEF_STAGES, open: 0, at: "" }, cfg(D) || {}, patch);
      const r = await ctx.A("upsert", { table: "Actions", row: Object.assign({}, row, { ar: JSON.stringify(c) }) }); busy = false;
      if (r && r.ok) { ctx.toast("تم الحفظ ✅"); if (ctx.refresh) await ctx.refresh(); draw(); } else ctx.toast("⚠️ لم يُحفظ: " + ((r && r.error) || ""));
    };
    const bindAll = () => {
      const $ = s => document.querySelector(s);
      $("#icback").onclick = ctx.back;
      $("#icsave").onclick = () => { const D = ctx.getD(), c = cfg(D) || { rows: {} }, rows = {}; document.querySelectorAll("[data-r]").forEach(i => { const id = i.dataset.r; rows[id] = rows[id] || Object.assign({}, c.rows[id] || {}); if (i.value !== "") rows[id][i.dataset.k] = num(i.value); }); Object.keys(rows).forEach(k => { if (rows[k].t == null || rows[k].a == null) delete rows[k]; }); save({ rows, at: $("#icat").value.trim() }); };
      $("#icopen").onclick = () => { if (confirm("تعميم بطاقة الحافز لكل الموظفين الآن؟")) save({ open: 1, ver: String(Date.now()) }); };
      const cl = $("#icclose"); if (cl) cl.onclick = () => save({ open: 0 });
    };
    draw(); if (ctx.bindHero) ctx.bindHero();
  }

  window.CPI = { cfg, calc, all, isOpen, card, animate, screen, bindScreen, pending, markSeen, admin, T };
})();
