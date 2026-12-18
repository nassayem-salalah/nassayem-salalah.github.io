/* هوية نسائم صلالة – زخرفة الترويسة، شريط البنايات، والشاشة الافتتاحية | cp-brand.js
   ملف بصري فقط: لا يقرأ ولا يرسل أي بيانات، ولا يغيّر منطق الحملة. */
(function () {
  const RM = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* احتياط فقط إذا لم تصل بيانات الفروع بعد (نفس أسماء الفروع في النظام) */
  const B0 = [["b1", "الحصيلة", "Al Haseelah", "আল-হাসিলা"], ["b2", "الحي التجاري", "Commercial District", "আল-হাই আত-তিজারি"], ["b3", "السعادة", "Al Saada", "আস-সাআদা"], ["b4", "عوقد", "Awqad", "আওকাদ"],
    ["b5", "صلالة الوسطى", "Salalah Al Wusta", "সালালাহ ওয়াস্তা"], ["b6", "الوادي", "Al Wadi", "আল-ওয়াদি"], ["b7", "السعادة نستو", "Al Saada Nesto", "আস-সাআদা নেস্টো"], ["b8", "عوقد مربع ب", "Awqad Block B", "আওকাদ ব্লক বি"]];
  const LI = { ar: 1, en: 2, bn: 3 };
  const TX = {
    ar: { t: "بنايات نسائم صلالة", s: n => n + " فروع · صلالة", camp: "ختامها مسك", co: "نسائم صلالة للشقق المفروشة", skip: "اضغط للمتابعة" },
    en: { t: "Nassayem Salalah buildings", s: n => n + " branches · Salalah", camp: "Khitamuha Misk", co: "Nassayem Salalah Furnished Apartments", skip: "Tap to continue" },
    bn: { t: "নাসায়েম সালালাহ ভবনসমূহ", s: n => n + "টি শাখা · সালালাহ", camp: "খিতামুহা মিস্ক", co: "নাসায়েম সালালাহ ফার্নিশড অ্যাপার্টমেন্টস", skip: "চালিয়ে যেতে চাপুন" }
  };
  const L = lang => TX[lang] || TX.ar;
  function list(D, lang) {
    const br = D && Array.isArray(D.branches) ? D.branches.filter(b => String(b.active) !== "0") : [];
    if (br.length) return br.slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).map(b => ({ id: b.id, n: b["name_" + lang] || b.name_ar }));
    return B0.map(x => ({ id: x[0], n: x[LI[lang] || 1] }));
  }

  /* أفق صلالة: أبراج مجرّدة بنوافذ تضيء وتنطفئ (بدون صور، رسم فقط) */
  const SKY = (() => {
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    let x = 0, back = "", front = "", win = "";
    while (x < 400) {
      const w = 22 + Math.round(rnd() * 26), h = 34 + Math.round(rnd() * 52), y = 100 - h;
      back += `<rect x="${x + 6}" y="${y - 14}" width="${w}" height="${h + 14}" rx="3"/>`;
      front += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
      for (let wy = y + 7; wy < 96; wy += 9) for (let wx = x + 5; wx < x + w - 5; wx += 8) if (rnd() > .55) win += `<rect class="w" style="animation-delay:${(rnd() * 6).toFixed(1)}s" x="${wx}" y="${wy}" width="3.4" height="4.2" rx=".8"/>`;
      x += w + 4 + Math.round(rnd() * 8);
    }
    return `<svg class="cpb-sky" viewBox="0 0 400 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="tb">${back}</g><g class="tf">${front}</g><g>${win}</g></svg>`;
  })();
  const DUST = Array.from({ length: 9 }, (_, i) => `<i style="--x:${(i * 11 + 5) % 100}%;--d:${(i * 0.9).toFixed(1)}s;--s:${7 + (i % 4)}s"></i>`).join("");

  /** طبقة الزخرفة داخل الترويسة */
  function deco(o) {
    o = o || {};
    return `<div class="cpb-deco ${o.admin ? "adm" : ""}" aria-hidden="true"><i class="cpb-orb o1"></i><i class="cpb-orb o2"></i><span class="cpb-dust">${DUST}</span>${SKY}</div>`;
  }

  /** شريط صور البنايات الحقيقية مع أسمائها */
  function strip(D, lang, o) {
    o = o || {}; lang = lang || "ar";
    const x = L(lang), bs = list(D, lang);
    const one = (b, dup) => `<figure class="cpb-b ${o.my === b.id ? "me" : ""} ${dup ? "dup" : ""}"${dup ? ' aria-hidden="true"' : ""}><span class="cpb-ph"><img src="img/${esc(b.id)}.jpg" alt="" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.remove()"></span><figcaption>${esc(b.n)}</figcaption></figure>`;
    return `<section class="cpb-strip ${o.wide ? "wide" : ""}"><div class="cpb-sh"><img src="img/logo-h.png" alt="نسائم صلالة"><b>${esc(x.t)}</b><small>${esc(x.s(bs.length))}</small></div>` +
      `<div class="cpb-mq"><div class="cpb-tr">${bs.map(b => one(b)).join("")}${bs.map(b => one(b, true)).join("")}</div></div></section>`;
  }

  /** شاشة افتتاحية قصيرة: مرة واحدة في كل جلسة، وتُتخطّى بلمسة */
  function intro() {
    try {
      if (window.top !== window || /[?&]pv=/.test(location.search) || RM() || sessionStorage.getItem("cpb-intro")) return;
      sessionStorage.setItem("cpb-intro", "1");
    } catch (e) { return; }
    let lang = "ar"; try { lang = /admin|istidama/.test(location.pathname) ? "ar" : (localStorage.getItem("cp-lang") || "ar"); } catch (e) {}
    const x = L(lang), bs = list(null, lang);
    const el = document.createElement("div");
    el.className = "cpb-intro"; el.setAttribute("role", "presentation");
    el.innerHTML = `<div class="cpb-in" dir="${lang === "ar" ? "rtl" : "ltr"}"><img class="cpb-lg" src="img/logo-h.png" alt="نسائم صلالة"><i class="cpb-line"></i>` +
      `<h2>${esc(x.camp)}</h2><p>${esc(x.co)}</p><div class="cpb-row">${bs.map((b, i) => `<span style="--i:${i}"><img src="img/${b.id}.jpg" alt="" onerror="this.remove()"></span>`).join("")}</div><small>${esc(x.skip)}</small></div>`;
    document.body.appendChild(el);
    const done = () => { if (!el.isConnected || el.classList.contains("out")) return; el.classList.add("out"); setTimeout(() => el.remove(), 650); };
    el.addEventListener("click", done); setTimeout(done, 2700);
  }

  window.CPB = { deco, strip, intro };
  if (document.body) intro(); else document.addEventListener("DOMContentLoaded", intro);
})();
