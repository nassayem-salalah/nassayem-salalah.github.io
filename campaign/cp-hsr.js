/* هدف «شقة شهرية للحصيلة» | cp-hsr.js
   كل نادٍ هدفه عقد شهري واحد لشقة في الحصيلة. الإعداد في صف مخفي id="hsr" (Actions): {open, ver, to, units:[..]}
   التسجيل بإدخال refId="hsr_rent" (بصورة العقد، نقاطه صفر فلا يغيّر حساب الحصاد)، ويُحسب بعد اعتماد الإدارة. window.CPHSR */
(function () {
  "use strict";
  const ROW = "hsr", ACT = "hsr_rent", MERGE = { b8: "b4" }, num = x => Number(x) || 0;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const club = id => MERGE[id] || id, find = (D, id) => ((D && D.actions) || []).find(a => a.id === id);
  const T = {
    ar: { new: "هدف جديد لكل الفروع", h: "كل فرع يؤجّر شقة شهرية في الحصيلة", p: "نقفل ديسمبر يداً واحدة: عقد شهري واحد من كل فرع يرفع الحصيلة إلى هدفها.", mine: "هدف فرعك", one: "شقة شهرية واحدة في الحصيلة", ok: "✅ حقق فرعك الهدف. شكراً لكم!", wait: "⏳ سجّلتم عقداً، بانتظار اعتماد الإدارة", no: "لم يُسجّل عقد بعد", left: "باقي {n} أيام · حتى 31 ديسمبر", last: "اليوم آخر يوم!", prog: "{n} من {m} شقق", units: "شقق فاضية الآن", check: "تأكد من الشقة والسعر مع استقبال الحصيلة قبل الوعد", how: ["اعرض الحصيلة على كل من يسأل عن سكن شهري: موظف، عامل، شركة.", "نسّق مع استقبال الحصيلة ليرى الضيف الشقة ويوقّع العقد.", "سجّل العقد هنا بصورته ورقم الشقة."], wa: "📲 أرسل العرض واتساب", reg: "🏠 سجّلت عقداً", go: "فهمت، نبدأ!", act: "🏠 تأجير شقة شهرية في الحصيلة", hint: "صورة العقد أو لقطة نت سويت، واكتب رقم الشقة واسم الضيف", lab: "هدف الحصيلة", note: "رقم الشقة: ", msg: "السلام عليكم، لدينا شقق مفروشة للإيجار الشهري في نسائم صلالة، فرع الحصيلة. جاهزة للسكن ومناسبة للموظفين والشركات والعائلات. تواصل معنا للتفاصيل والمعاينة." },
    en: { new: "New goal for every branch", h: "Each branch rents one monthly unit in Al Haseelah", p: "Let's close December together: one monthly contract from each branch lifts Al Haseelah to its target.", mine: "Your branch goal", one: "One monthly unit in Al Haseelah", ok: "✅ Your branch reached the goal. Thank you!", wait: "⏳ Contract sent, waiting for approval", no: "No contract recorded yet", left: "{n} days left · until 31 December", last: "Today is the last day!", prog: "{n} of {m} units", units: "Vacant units now", check: "Confirm the unit and price with Al Haseelah reception before you promise", how: ["Offer Al Haseelah to anyone asking for monthly housing: employee, worker or company.", "Arrange with Al Haseelah reception for the guest to view the unit and sign.", "Record the contract here with its photo and unit number."], wa: "📲 Send offer on WhatsApp", reg: "🏠 I closed a contract", go: "Got it, let's start!", act: "🏠 Rent a monthly unit in Al Haseelah", hint: "Photo of the contract or NetSuite screenshot; write the unit number and guest name", lab: "Al Haseelah goal", note: "Unit no.: ", msg: "Hello, we have furnished apartments for monthly rent at Nassayem Salalah, Al Haseelah branch. Ready to move in, suitable for employees, companies and families. Contact us for details and viewing." },
    bn: { new: "সব শাখার জন্য নতুন লক্ষ্য", h: "প্রতিটি শাখা আল-হাসিলায় একটি মাসিক অ্যাপার্টমেন্ট ভাড়া দেবে", p: "সবাই মিলে ডিসেম্বর শেষ করি: প্রতি শাখা থেকে একটি মাসিক চুক্তি আল-হাসিলাকে লক্ষ্যে পৌঁছাবে।", mine: "আপনার শাখার লক্ষ্য", one: "আল-হাসিলায় একটি মাসিক অ্যাপার্টমেন্ট", ok: "✅ আপনার শাখা লক্ষ্য পূরণ করেছে। ধন্যবাদ!", wait: "⏳ চুক্তি পাঠানো হয়েছে, অনুমোদনের অপেক্ষায়", no: "এখনও কোনো চুক্তি নেই", left: "{n} দিন বাকি · ৩১ ডিসেম্বর পর্যন্ত", last: "আজ শেষ দিন!", prog: "{m} টির মধ্যে {n} টি", units: "এখন খালি", check: "কথা দেওয়ার আগে আল-হাসিলা রিসেপশনের সাথে ইউনিট ও দাম নিশ্চিত করুন", how: ["যে কেউ মাসিক বাসা চাইলে আল-হাসিলা দেখান: কর্মচারী, শ্রমিক বা কোম্পানি।", "অতিথি যেন অ্যাপার্টমেন্ট দেখে চুক্তি করতে পারেন, আল-হাসিলা রিসেপশনের সাথে ঠিক করুন।", "চুক্তির ছবি ও ইউনিট নম্বর দিয়ে এখানে জমা দিন।"], wa: "📲 হোয়াটসঅ্যাপে অফার পাঠান", reg: "🏠 চুক্তি হয়েছে", go: "বুঝেছি, শুরু করি!", act: "🏠 আল-হাসিলায় মাসিক অ্যাপার্টমেন্ট ভাড়া", hint: "চুক্তির ছবি বা নেটসুইট স্ক্রিনশট দিন; ইউনিট নম্বর ও অতিথির নাম লিখুন", lab: "আল-হাসিলা লক্ষ্য", note: "ইউনিট নম্বর: ", msg: "আসসালামু আলাইকুম, নাসায়েম সালালাহ আল-হাসিলা শাখায় মাসিক ভাড়ার জন্য ফার্নিশড অ্যাপার্টমেন্ট আছে। কর্মচারী, কোম্পানি ও পরিবারের জন্য উপযুক্ত। বিস্তারিত জানতে যোগাযোগ করুন।" }
  };
  const fill = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k]);
  function cfg(D) { const r = find(D, ROW); if (!r) return null; try { const c = JSON.parse(r.ar); return c && typeof c === "object" ? Object.assign({ to: "2026-12-31", from: "2026-12-26", units: [] }, c) : null; } catch (e) { return null; } }
  const isOpen = D => { const c = cfg(D); return !!(c && num(c.open) === 1); };
  function board(D, extra) {
    const c = cfg(D) || {}, seen = {}, E = (D.entries || []).concat(extra || []).filter(e => { if (e.refId !== ACT || e.date < c.from || e.status === "rejected" || e.status === "void" || seen[e.id]) return false; seen[e.id] = 1; return true; });
    const rows = (D.branches || []).filter(b => String(b.active) !== "0" && club(b.id) === b.id).sort((a, b) => num(a.order) - num(b.order)).map(b => { const m = E.filter(e => club(e.branchId) === b.id); return { b, ok: m.filter(e => e.status === "ok").length, wait: m.filter(e => e.status !== "ok").length }; });
    return { rows, ok: rows.reduce((s, r) => s + r.ok, 0), n: rows.length };
  }
  const daysLeft = c => Math.round((new Date(c.to + "T12:00:00Z") - new Date(CP.today() + "T12:00:00Z")) / 864e5) + 1;
  const CSS = `.hsr{position:relative;overflow:hidden;border-radius:22px;padding:18px;margin:0 0 14px;color:#fff;background:linear-gradient(150deg,#0b3b3a 0%,#155e5c 48%,#8a5d0f 130%);box-shadow:0 14px 30px rgba(11,59,58,.28);border:1.5px solid #e3bd5a}
.hsr .tg{display:inline-block;background:#e3bd5a;color:#2e2003;font-weight:800;font-size:12.5px;border-radius:99px;padding:4px 12px}.hsr h2{color:#ffe9a8;margin:10px 0 4px;font-size:21px;line-height:1.5}.hsr p{margin:0;line-height:1.8;opacity:.95}
.hsr .me{background:rgba(255,255,255,.12);border:1px solid rgba(255,233,168,.5);border-radius:16px;padding:12px;margin:12px 0}.hsr .me b{display:block;font-size:17px;color:#fff}.hsr .me small{opacity:.9}.hsr .st{margin-top:6px;font-weight:800;color:#ffe9a8}
.hsr .bar{height:10px;border-radius:99px;background:rgba(255,255,255,.2);overflow:hidden;margin:6px 0 10px}.hsr .bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#e3bd5a,#fff3cf)}
.hsr .cl{display:flex;flex-wrap:wrap;gap:6px}.hsr .cl span{border-radius:99px;padding:4px 10px;font-size:12.5px;font-weight:700;background:rgba(255,255,255,.12)}.hsr .cl .y{background:#2fa65a}.hsr .cl .w{background:#b9851a}
.hsr ol{margin:12px 0;padding-inline-start:20px;line-height:1.9}.hsr .bt{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.hsr .bt>*{flex:1 1 150px;min-height:48px;border:0;border-radius:14px;font:inherit;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none;padding:8px 12px}.hsr .p1{background:#e3bd5a;color:#2e2003}.hsr .p2{background:rgba(255,255,255,.16);color:#fff}
.hsr details{margin-top:10px}.hsr summary{cursor:pointer;font-weight:700;min-height:32px}.hsr .un{font-size:13px;line-height:1.9;margin-top:8px}`;
  function css() { if (document.getElementById("hsrcss")) return; const s = document.createElement("style"); s.id = "hsrcss"; s.textContent = CSS; document.head.appendChild(s); }
  function card(D, lang, id, o) {
    const c = cfg(D); if (!c) return ""; css(); o = o || {};
    const z = T[lang] || T.ar, B = board(D, o.entries), me = B.rows.find(r => r.b.id === club(id)), dl = daysLeft(c); if (dl < 1 && !o.full) return "";
    const steps = `<ol>${z.how.map(x => `<li>${x}</li>`).join("")}</ol>`, un = (c.units || []).length ? `<div class="un"><b>${z.units} (${c.units.length}):</b> <bdi dir="ltr">${c.units.map(esc).join(" · ")}</bdi><br>⚠️ ${z.check}</div>` : `<div class="un">⚠️ ${z.check}</div>`;
    return `<section class="hsr"><span class="tg">🎯 ${o.full ? z.new : z.lab}</span><h2>${z.h}</h2><p>${o.full ? z.p + "<br>" : ""}⏰ ${dl <= 1 ? z.last : fill(z.left, { n: dl })}</p>
    ${me ? `<div class="me"><small>${z.mine} · ${esc(me.b["name_" + lang] || me.b.name_ar)}</small><b>${z.one}</b><div class="st">${me.ok ? z.ok : me.wait ? z.wait : z.no}</div></div>` : ""}
    <b>${fill(z.prog, { n: B.ok, m: B.n })}</b><div class="bar"><i style="width:${Math.min(100, B.ok / B.n * 100)}%"></i></div>
    <div class="cl">${B.rows.map(r => `<span class="${r.ok ? "y" : r.wait ? "w" : ""}">${r.ok ? "✅" : r.wait ? "⏳" : "▫️"} ${esc(r.b["name_" + lang] || r.b.name_ar)}${r.ok > 1 ? " ×" + r.ok : ""}</span>`).join("")}</div>
    ${o.full ? steps + un : `<details><summary>${z.units}${(c.units || []).length ? ` (${c.units.length})` : ""}</summary>${steps}${un}</details>`}
    <div class="bt">${o.full ? `<button class="p1" id="hsrgo">${z.go}</button>` : `<button class="p1" data-hsrreg>${z.reg}</button><a class="p2" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(z.msg)}">${z.wa}</a>`}</div></section>`;
  }
  /* الإشعار: يظهر مرة لكل تعميم ثم يكمل الموظف */
  const key = (D, id) => "cp-hsr:" + id + ":" + ((cfg(D) || {}).ver || "");
  function pending(D, S, force) { if (!S || S.role !== "sales" || !cfg(D)) return false; if (S.pv) return !!force; if (!isOpen(D) || daysLeft(cfg(D)) < 1) return false; try { return !localStorage.getItem(key(D, S.id)); } catch (e) { return !window.HSRDONE; } }
  function markSeen(D, S) { try { localStorage.setItem(key(D, S.id), "1"); } catch (e) {} }
  const show = (D, S, force) => !!(S && S.role === "sales" && cfg(D) && (isOpen(D) || (S.pv && force)));
  function bind(root, ctx) { root.querySelectorAll("[data-hsrreg]").forEach(b => b.onclick = () => { const z = T[ctx.lang] || T.ar; ctx.open({ kind: "action", refId: ACT, title: z.act, pts: 0, ptsLabel: z.lab, ic: "🏠", hint: z.hint, needPhoto: true, note: z.note }); }); }

  function admin(ctx) {
    css(); let busy = false;
    const save = async patch => { if (busy) return; busy = true; const D = ctx.getD(), row = find(D, ROW) || { id: ROW, ic: "🎯", cat: "auto", pts: 0, cap: 0, proof: "any", active: 0, order: 995, en: "إعداد هدف الحصيلة — لا يُعدَّل يدوياً" };
      const r = await ctx.A("upsert", { table: "Actions", row: Object.assign({}, row, { ar: JSON.stringify(Object.assign({}, cfg(D) || {}, patch)) }) }); busy = false;
      if (r && r.ok) { ctx.toast("تم الحفظ ✅"); await ctx.refresh(); draw(); } else ctx.toast("⚠️ لم يُحفظ"); };
    const draw = () => { const D = ctx.getD(); if (!D) return; const c = cfg(D) || { units: [] }, on = isOpen(D), B = board(D);
      document.getElementById("app").innerHTML = ctx.hero("🎯 هدف الحصيلة") + `<main class="wrap"><p><button class="btn sec sm" id="hrb">↩ القوالب</button></p>
      <div class="card" style="border:2px solid ${on ? "#2e9d57" : "#bbb"}"><h2>${on ? "🟢 الهدف ظاهر لكل الفروع" : "🔒 الهدف غير ظاهر للفروع"}</h2><p class="sub">إشعار كامل الشاشة مرة واحدة لكل فرع، ثم بطاقة ثابتة في صفحة الحصاد. العقد يُحسب بعد اعتمادك له من «التحقق».</p><button class="btn" id="hron">${on ? "🔁 إعادة إرسال الإشعار" : "📣 إظهار الهدف للفروع"}</button> ${on ? `<button class="btn sec" id="hroff">⏸️ إخفاء</button>` : ""}</div>
      <div class="card"><h2>📊 التقدم: ${B.ok} من ${B.n}</h2><div class="tw"><table><tr><th>الفرع</th><th>معتمد</th><th>بانتظارك</th><th>الحالة</th></tr>${B.rows.map(r => `<tr><td><b>${esc(r.b.name_ar)}</b></td><td>${r.ok}</td><td>${r.wait}</td><td>${r.ok ? "✅ حقق" : r.wait ? "⏳ بانتظار الاعتماد" : "—"}</td></tr>`).join("")}</table></div></div>
      <div class="card"><h2>🏠 الشقق الفاضية المعروضة</h2><p class="sub">افصل بينها بفاصلة. احذف أي شقة غير جاهزة أو تأجّرت.</p><textarea id="hru" rows="3" style="width:100%" dir="ltr">${esc((c.units || []).join(", "))}</textarea><button class="btn" id="hrs" style="margin-top:8px">💾 حفظ</button></div>
      <h3>كما تظهر للفرع</h3>${card(D, "ar", "b3", {})}</main>`;
      const $ = s => document.querySelector(s); $("#hrb").onclick = ctx.back; $("#hron").onclick = () => { if (confirm("إرسال الإشعار لكل الفروع الآن؟")) save({ open: 1, ver: String(Date.now()) }); }; const f = $("#hroff"); if (f) f.onclick = () => save({ open: 0 });
      $("#hrs").onclick = () => save({ units: $("#hru").value.split(/[,،\s]+/).map(x => x.trim()).filter(Boolean) }); if (ctx.bindHero) ctx.bindHero(); };
    draw();
  }
  window.CPHSR = { cfg, isOpen, board, card, pending, markSeen, show, bind, admin, ACT };
})();
