/* ⭐ تقييمات جوجل · السعادة 25 — بطاقة في الشاشة الرئيسية للفرع (23 ديسمبر – 1 يناير)
   لا بيانات عملاء هنا: القائمة مشفّرة في saada-reviews.html وتُفتح برابط التفعيل فقط.
   منفصلة عن نقاط الدوري والحصاد. */
(function () {
  const BR = "b3", LAST = "2027-01-05", PER = 61;
  const T = {
    ar: ["تقييمات جوجل · السعادة 25", "أرسل لعملائك رسالة التقييم بضغطة واحدة", "اليوم", "من"],
    en: ["Google reviews · Al Saada 25", "Send your guests the review message in one tap", "Today", "of"],
    bn: ["গুগল রিভিউ · আস-সাআদা ২৫", "এক ট্যাপে অতিথিদের রিভিউ মেসেজ পাঠান", "আজ", "/"]
  };
  function sentToday() { try { const s = JSON.parse(localStorage.getItem("sr-state-v1") || "{}"), d = CP.today(); return Object.values(s).filter(x => x.s === "ok" && x.d === d).length; } catch (e) { return 0; } }
  function mount(S, lang, home) {
    if (!home || !S || S.role !== "sales" || S.id !== BR || CP.today() > LAST || document.getElementById("srcard")) return;
    const m = document.querySelector("#app main"); if (!m) return;
    const t = T[lang] || T.ar, a = document.createElement("a"); a.id = "srcard"; a.href = "saada-reviews.html";
    a.style.cssText = "display:flex;align-items:center;gap:12px;text-decoration:none;color:#fff;border-radius:24px;padding:16px;margin-bottom:14px;background:linear-gradient(135deg,#0b3b3a,#155e5c 55%,#1f8a7a);box-shadow:0 12px 26px rgba(11,59,58,.28)";
    a.innerHTML = `<span style="font-size:30px;line-height:1">⭐</span><span style="flex:1;min-width:0"><b style="display:block;font-size:17px">${t[0]}</b><small style="opacity:.92;font-size:13px">${t[1]}</small></span><span style="background:#ffe9a8;color:#5b3c06;border-radius:14px;padding:6px 10px;text-align:center;font-weight:800;font-size:12px;line-height:1.4">${t[2]}<b style="display:block;font-size:16px">${sentToday()} ${t[3]} ${PER}</b></span>`;
    m.prepend(a);
  }
  window.CPR = { mount };
})();
