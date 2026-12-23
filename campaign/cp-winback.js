/* 📞 رجّع عميلك — بطاقة في الشاشة الرئيسية لكل فرع (23 – 31 ديسمبر، مدة عروض ديسمبر)
   لا بيانات عملاء هنا: قائمة كل فرع مشفّرة بمفتاحها في winback.html وتُفتح برابط تفعيل الفرع فقط.
   منفصلة عن نقاط الدوري والحصاد. */
(function () {
  const N = {"b1": 2, "b2": 18, "b3": 12, "b4": 9, "b5": 9, "b6": 3, "b7": 7}, LAST = "2026-12-31";
  const T = {
    ar: ["رجّع عميلك السابق", "رسائل جاهزة بلغة العميل، أرسلها بضغطة", "تم"],
    en: ["Win back your guests", "Ready messages in the guest's language", "Done"],
    bn: ["পুরনো অতিথিকে ফিরিয়ে আনুন", "অতিথির ভাষায় তৈরি মেসেজ, এক ট্যাপে পাঠান", "সম্পন্ন"]
  };
  function done(b) { try { return Object.keys(JSON.parse(localStorage.getItem("wb-state-" + b) || "{}")).length; } catch (e) { return 0; } }
  function mount(S, lang, home) {
    if (!home || !S || S.role !== "sales" || !N[S.id] || CP.today() > LAST || document.getElementById("wbcard")) return;
    const m = document.querySelector("#app main"); if (!m) return;
    const t = T[lang] || T.ar, a = document.createElement("a"); a.id = "wbcard"; a.href = "winback.html?b=" + S.id;
    a.style.cssText = "display:flex;align-items:center;gap:12px;text-decoration:none;color:#fff;border-radius:24px;padding:16px;margin-bottom:14px;background:linear-gradient(135deg,#0b3b3a,#155e5c 55%,#1f8a7a);box-shadow:0 12px 26px rgba(11,59,58,.28)";
    a.innerHTML = `<span style="font-size:30px;line-height:1">📞</span><span style="flex:1;min-width:0"><b style="display:block;font-size:17px">${t[0]}</b><small style="opacity:.92;font-size:13px">${t[1]}</small></span><span style="background:#ffe9a8;color:#5b3c06;border-radius:14px;padding:6px 10px;text-align:center;font-weight:800;font-size:12px;line-height:1.4">${t[2]}<b style="display:block;font-size:16px" dir="ltr">${done(S.id)} / ${N[S.id]}</b></span>`;
    m.prepend(a);
  }
  window.CPW = { mount };
})();
