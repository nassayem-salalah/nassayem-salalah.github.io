/* 📞 رجّع عميلك + 💚 عائلة نسائم صلالة — بطاقتان في الشاشة الرئيسية لكل فرع (23 – 31 ديسمبر، مدة عروض ديسمبر)
   لا بيانات عملاء هنا. الصفحة winback.html تفتح مباشرة بجلسة الفرع، والأسماء والنتائج من خادم الحملة. */
(function () {
  const N = {"b1": [3, 0], "b2": [18, 94], "b3": [12, 7], "b4": [6, 7], "b5": [10, 6], "b6": [4, 13], "b7": [7, 0]}, LAST = "2026-12-31";
  const T = {
    ar: [["رجّع عميلك السابق", "رسائل جاهزة بلغة العميل، أرسلها بضغطة"], ["عائلة نسائم صلالة", "عمولة 10% لمن يجيب أهله وأصحابه"], "عميل"],
    en: [["Win back your guests", "Ready messages in the guest's language"], ["Nassayem Salalah family", "10% commission for bringing relatives and friends"], "guests"],
    bn: [["পুরনো অতিথিকে ফিরিয়ে আনুন", "অতিথির ভাষায় তৈরি মেসেজ, এক ট্যাপে পাঠান"], ["নাসায়েম সালালাহ পরিবার", "আত্মীয় ও বন্ধু আনলে ১০% কমিশন"], "অতিথি"]
  };
  const L = [["wbcard", "📞", "linear-gradient(135deg,#0b3b3a,#155e5c 55%,#1f8a7a)", "w"], ["fmcard", "💚", "linear-gradient(135deg,#5b3c06,#8a6212 55%,#b9892b)", "f"]];
  function mount(S, lang, home) {
    if (!home || !S || S.role !== "sales" || !N[S.id] || CP.today() > LAST) return;
    const m = document.querySelector("#app main"); if (!m) return; const t = T[lang] || T.ar;
    [1, 0].forEach(i => { const [id, ic, bg, k] = L[i]; if (!N[S.id][i] || document.getElementById(id)) return;
      const a = document.createElement("a"); a.id = id; a.href = "winback.html?k=" + k + (S.pv ? "&pv=" + S.id : "");
      a.style.cssText = "display:flex;align-items:center;gap:12px;text-decoration:none;color:#fff;border-radius:24px;padding:16px;margin-bottom:14px;box-shadow:0 12px 26px rgba(11,59,58,.28);background:" + bg;
      a.innerHTML = `<span style="font-size:30px;line-height:1">${ic}</span><span style="flex:1;min-width:0"><b style="display:block;font-size:17px">${t[i][0]}</b><small style="opacity:.95;font-size:13px">${t[i][1]}</small></span><span style="background:#ffe9a8;color:#5b3c06;border-radius:14px;padding:6px 10px;text-align:center;font-weight:800;font-size:12px;line-height:1.4"><b style="display:block;font-size:18px">${N[S.id][i]}</b>${t[2]}</span>`;
      m.prepend(a); });
  }
  window.CPW = { mount };
})();
