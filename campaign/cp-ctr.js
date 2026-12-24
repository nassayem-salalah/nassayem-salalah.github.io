/* العقود الجديدة يوماً بيوم | cp-ctr.js
   المصدر: عقود NetSuite حسب تاريخ العقد (ناقص الإشعارات الدائنة)، ومجموعها = «محقق» تقرير «محقق وأهداف البنايات».
   البيانات في صف مخفي id="ctr" (Actions): {at, dec:{b1:[31]}, nov:{b1:[31]}} . window.CPC */
(function () {
  "use strict";
  const num = x => Number(x) || 0, f = v => Math.round(v).toLocaleString("en-US");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function cfg(D) { const r = ((D && D.actions) || []).find(a => a.id === "ctr"); if (!r) return null; try { const c = JSON.parse(r.ar); return c && c.dec ? c : null; } catch (e) { return null; } }
  const sumDays = (o, n) => Array.from({ length: n }, (_, i) => Object.keys(o || {}).reduce((s, b) => s + num(o[b][i]), 0));
  /** المطلوب من عقود جديدة: هدف كل يوم = (الهدف − مجموع العقود قبله) ÷ الأيام المتبقية ومعها اليوم نفسه */
  function calc(D, SS) {
    const c = cfg(D); if (!c) return null;
    const n = SS.days, k = SS.dn, tot = SS.target, dec = sumDays(c.dec, n), nov = sumDays(c.nov, n), S = (a, x) => a.slice(0, x).reduce((s, v) => s + v, 0);
    const tg = dec.map((_, i) => Math.max(0, tot - S(dec, Math.min(i, k))) / (n - Math.max(i < k ? i : k, 0)));
    const done = S(dec, k), before = S(dec, k - 1), l7 = dec.slice(Math.max(1, k - 8), k - 1);
    return { c, n, k, tot, dec, nov, tg, done, before, rem: Math.max(0, tot - done), today: tg[k - 1], next: k < n ? tg[k] : 0, avg7: l7.length ? l7.reduce((s, v) => s + v, 0) / l7.length : 0, novSame: S(nov, k - 1) };
  }
  function chart(R, bw) {
    const { n, k, dec, nov, tg } = R, h = 190, top = 22, w = n * bw;
    /* يوم 1 فيه تجديد كل العقود الشهرية فيكون أعلى بكثير: نقصّ عموده حتى تبقى بقية الأيام مقروءة */
    const mx = Math.max(...tg, ...dec.slice(1), ...nov.slice(1), 1) * 1.12, bh = v => Math.min(Math.max(v, 0), mx) / mx * h, Y = v => top + h - bh(v);
    let p = ""; tg.forEach((t, i) => { const y = Y(t).toFixed(1); p += (i ? ` L${i * bw} ${y}` : `M0 ${y}`) + ` L${(i + 1) * bw} ${y}`; });
    const cw = bw * .36, bar = (v, x, col, tc) => v > 0 ? `<rect x="${x}" y="${Y(v)}" width="${cw}" height="${bh(v)}" rx="4" fill="${col}"/>${v > mx ? `<path d="M${x - 1} ${top + 16} l${cw / 2 + 1} -7 l${cw / 2 + 1} 7" fill="none" stroke="#fff" stroke-width="3"/>` : ""}<text x="${x + cw / 2}" y="${Y(v) - 4}" text-anchor="middle" font-size="9" font-weight="700" fill="${tc}">${f(v)}</text>` : "";
    const g = dec.map((v, i) => { const x = i * bw, t = i === k - 1, fut = i >= k, hit = !fut && !t && v >= tg[i];
      return `<g><title>${i + 1} ديسمبر · عقود جديدة ${f(v)} · نفس اليوم من نوفمبر ${f(nov[i])} · المطلوب ${f(tg[i])}</title>${t ? `<rect x="${x + 1}" y="${top - 18}" width="${bw - 2}" height="${h + 58}" rx="8" fill="var(--soft)"/>` : ""}${fut ? "" : bar(v, x + bw * .1, hit ? "#2fa65a" : "#2f6fe4", "var(--ink)")}${bar(nov[i], x + bw * .1 + cw + 2, "#f2b705", "#9a7400")}<text x="${x + bw / 2}" y="${top + h + 15}" text-anchor="middle" font-size="11" fill="var(--mut)" font-weight="${t ? 800 : 400}">${String(i + 1).padStart(2, "0")}</text><text x="${x + bw / 2}" y="${top + h + 29}" text-anchor="middle" font-size="9" fill="var(--amb)">${f(tg[i])}</text></g>`; }).join("");
    return `<div id="ctsc" data-k="${k}" style="overflow-x:auto;direction:ltr;max-width:100%;-webkit-overflow-scrolling:touch;padding-bottom:4px"><svg width="${w}" height="${top + h + 36}" style="display:block">${g}<path d="${p}" fill="none" stroke="var(--amb)" stroke-width="2" stroke-dasharray="5 4"/></svg></div>`;
  }
  function card(D, SS) {
    const R = calc(D, SS); if (!R) return "";
    const df = R.before - R.novSame, up = df >= 0, ln = x => `<div style="display:flex;gap:10px 14px;flex-wrap:wrap;align-items:center;background:var(--soft);border-radius:12px;padding:10px 12px;margin:6px 0">${x}</div>`;
    const kp = (t, v, s, col) => `<div class="kpi"><small>${t}</small><b${col ? ` style="color:${col}"` : ""}>${v}</b><span class="mut">${s}</span></div>`;
    return `<div class="card" id="ctcard" style="min-width:0;overflow:hidden"><h2>📝 العقود الجديدة مقابل المطلوب يومياً</h2><p class="sub">من تقرير «محقق وأهداف البنايات» · آخر تحديث: ${esc(R.c.at)}</p>
    <div class="kpis">${kp("المحقق من التقرير", f(R.done), `${(R.done / R.tot * 100).toFixed(1)}% من ${f(R.tot)}`)}${kp("المتبقي للهدف", f(R.rem), `${R.n - R.k + 1} أيام مع اليوم`)}${kp("المطلوب اليوم", f(R.today), R.next ? `بدون عقود إضافية اليوم يصير ${f(R.next)} من الغد` : "آخر يوم", "#c77700")}${kp("متوسط آخر 7 أيام", f(R.avg7), "عقود جديدة يومياً", R.avg7 >= R.today ? "var(--ok)" : "#c0392b")}</div>
    ${R.k > 1 ? ln(`<b>من 1 إلى ${R.k - 1} ديسمبر:</b><b style="color:#2f6fe4">■ ديسمبر 2026: ${f(R.before)}</b><b style="color:#9a7400">■ نوفمبر 2026: ${f(R.novSame)}</b><b style="color:${up ? "var(--ok)" : "#c0392b"}">${up ? "▲ +" : "▼ "}${f(df)} ر.ع${R.novSame ? ` (${up ? "+" : ""}${(df / R.novSame * 100).toFixed(1)}%)` : ""}</b>`) : ""}
    <p class="sub">الخط البرتقالي = المطلوب من عقود جديدة كل يوم = (الهدف − المحقق قبله) ÷ الأيام المتبقية · الأخضر = حقق مطلوب يومه</p>${chart(R, 46)}
    <p class="mut" style="margin:6px 0 0;font-size:12px">◀ ▶ اسحب يميناً ويساراً · <b style="color:#2f6fe4">■ أزرق</b> = عقود اليوم في ديسمبر · <b style="color:#f2b705">■ أصفر</b> = نفس اليوم من نوفمبر · الرقم البرتقالي = المطلوب لذلك اليوم · يوم 1 مرتفع لأن العقود الشهرية تتجدد فيه (عموده مقصوص)</p></div>`;
  }
  /** بعد الرسم: توسيع الأعمدة ليظهر نحو 9 أيام، والتمرير إلى اليوم */
  function fit(D, SS) { let s = document.getElementById("ctsc"); if (!s) return; const R = calc(D, SS), bw = Math.max(44, s.clientWidth / 9); s.outerHTML = chart(R, bw); s = document.getElementById("ctsc"); s.scrollLeft = Math.max(0, (R.k + 1) * bw - s.clientWidth); }
  window.CPC = { cfg, calc, card, fit };
})();
