/* cp-league.js — «الدوري الكبير» (الأسبوع الثالث 14–20 ديسمبر 2026): المحرك + الشاشات + ورقة السياسات */
(function () {
  const START = "2026-12-14", BASE_FROM = "2026-12-07", BASE_TO = "2026-12-13";
  const FULL_DEFAULT = ["b7", "b8"], MIN_REV = 15, MIN_BOOK = 25, CAP_G = 1, DRAW_G = 0.02, CAP_INIT = 10, CAP_INIT_COOP = 20, CAP_COOP = 20;
  const COOP_IDS = ["h1", "h2", "h3", "h4", "h5", "h6", "h7", "h8", "h9"];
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
      rev: "الإيراد", book: "الحجوزات", init: "المبادرات", live: "⏳ جارية — تُحسم بعد تحديث الإيراد", final: "✅ انتهت", soon: "قريباً",
      growth: "ارتفاع عن أساسه", pts: "نقاط", pl: "لعب", w: "فوز", d: "تعادل", l: "خسارة", gd: "فارق", form: "آخر المباريات",
      joker: "🃏 جوكر (×2)", shield: "🛡️ درع", event: "حدث اليوم", champ: "🏆 بطل الدوري الكبير", champSub: "كأس «ختامها مسك» — شكراً لكل فريق على روح التنافس والتعاون",
      mine: "مباراتك", all: "كل مباريات اليوم", vs: "ضد", win: "فاز", draw: "تعادل", base: "أساسه", noday: "لا توجد مباراة اليوم", nodata: "لا بيانات بعد",
      streak: "🔥 سلسلة انتصارات", teaser: "الدوري يبدأ الاثنين", coopNote: "ساعد فرعاً آخر لترفع نقاط المبادرات 🤝", sumTitle: "ملخص الدوري"
    },
    en: {
      title: "The Grand League", round: "Round", of: "of", today: "Today", table: "Table", matches: "Matches", rules: "Rules",
      rev: "Revenue", book: "Bookings", init: "Initiatives", live: "⏳ Live — settled after revenue update", final: "✅ Finished", soon: "Soon",
      growth: "growth vs own base", pts: "pts", pl: "P", w: "W", d: "D", l: "L", gd: "GD", form: "Form",
      joker: "🃏 Joker (×2)", shield: "🛡️ Shield", event: "Today's event", champ: "🏆 Grand League Champion", champSub: "The Khitamuha Misk Cup — thank you all for the spirit of rivalry and teamwork",
      mine: "Your match", all: "All matches today", vs: "vs", win: "won", draw: "draw", base: "base", noday: "No match today", nodata: "No data yet",
      streak: "🔥 Winning streak", teaser: "League starts Monday", coopNote: "Help another branch to raise your initiatives score 🤝", sumTitle: "League summary"
    },
    bn: {
      title: "মহা লিগ", round: "রাউন্ড", of: "/", today: "আজ", table: "টেবিল", matches: "ম্যাচ", rules: "নিয়ম",
      rev: "আয়", book: "বুকিং", init: "উদ্যোগ", live: "⏳ চলছে — আয় আপডেটের পর চূড়ান্ত", final: "✅ শেষ", soon: "শীঘ্রই",
      growth: "নিজের ভিত্তির তুলনায় বৃদ্ধি", pts: "পয়েন্ট", pl: "খে", w: "জয়", d: "ড্র", l: "হার", gd: "পার্থক্য", form: "ফর্ম",
      joker: "🃏 জোকার (×২)", shield: "🛡️ ঢাল", event: "আজকের ইভেন্ট", champ: "🏆 মহা লিগ চ্যাম্পিয়ন", champSub: "«খিতামুহা মিস্ক» কাপ — প্রতিযোগিতা ও সহযোগিতার জন্য সবাইকে ধন্যবাদ",
      mine: "আপনার ম্যাচ", all: "আজকের সব ম্যাচ", vs: "বনাম", win: "জিতেছে", draw: "ড্র", base: "ভিত্তি", noday: "আজ ম্যাচ নেই", nodata: "এখনো তথ্য নেই",
      streak: "🔥 জয়ের ধারা", teaser: "লিগ শুরু সোমবার", coopNote: "অন্য শাখাকে সাহায্য করে উদ্যোগের পয়েন্ট বাড়ান 🤝", sumTitle: "লিগের সারসংক্ষেপ"
    }
  };
  const t = (lang, k) => (TX[lang] || TX.ar)[k] || TX.ar[k] || k;
  const bName = (b, lang) => b ? (b["name_" + lang] || b.name_ar) : "";
  const clubName = (D, b, lang) => { const c = (D.config || {})["lg_name_" + b.id]; return (lang === "ar" && c) ? c : (CLUB[b.id] ? CLUB[b.id][LI[lang] || 0] : bName(b, lang)); };
  const clubIc = b => CLUB[b.id] ? CLUB[b.id][3] : "🏅", clubCol = b => CLUB[b.id] ? CLUB[b.id][4] : "#456";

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
  function compute(D) {
    const cfg = D.config || {}, td = CP.today(), brs = (D.branches || []).filter(b => String(b.active) !== "0").sort((a, b) => N(a.order) - N(b.order));
    const ids = brs.map(b => b.id), by = {}; brs.forEach(b => by[b.id] = b);
    const R = CP.salesStats(D, td).R.rev, act = {}; (D.actions || []).forEach(a => act[a.id] = a);
    const baseDays = CP.range(BASE_FROM, BASE_TO), rounds = fixtures(ids, cfg.lg_seed || "khitamuha-misk-2026");
    const live = e => e.status === "ok" || e.status === "pending";
    const books = {}, init = {}, coop = {};
    (D.contracts || []).forEach(c => { if (c.status === "void" || !c.createdDate) return; const k = c.branchId + "|" + c.createdDate; books[k] = (books[k] || 0) + N(c.amount); });
    (D.entries || []).forEach(e => {
      if (!live(e) || !e.date) return; const id = e.refId; let cat;
      if (COOP_IDS.includes(id)) cat = "coop"; else if (act[id]) cat = act[id].cat === "coop" ? "coop" : act[id].cat; else if (/^c_/.test(id || "")) cat = "auto"; else cat = "init";
      if (cat === "book" || cat === "auto") return; const k = e.branchId + "|" + e.date, p = N(e.pts);
      if (cat === "coop") coop[k] = (coop[k] || 0) + p; else init[k] = (init[k] || 0) + p;
    });
    const base = {}; ids.forEach(id => {
      const r = baseDays.reduce((s, d) => s + (R[id + "|" + d] || 0), 0) / baseDays.length, b = baseDays.reduce((s, d) => s + (books[id + "|" + d] || 0), 0) / baseDays.length;
      base[id] = { rev: Math.max(MIN_REV, r), book: Math.max(MIN_BOOK, b), rawRev: r, rawBook: b };
    });
    const day = (id, d) => {
      const rev = R[id + "|" + d] || 0, bk = books[id + "|" + d] || 0, ini = init[id + "|" + d] || 0, co = coop[id + "|" + d] || 0;
      const cap = co > 0 ? CAP_INIT_COOP : CAP_INIT, sInit = Math.min(ini, cap) + Math.min(co, CAP_COOP);
      return { rev, bk, ini, co, gRev: clamp((rev - base[id].rev) / base[id].rev, -CAP_G, CAP_G), gBook: clamp((bk - base[id].book) / base[id].book, -CAP_G, CAP_G), sInit };
    };
    const isFull = id => (cfg["lg_full_" + id] !== undefined && cfg["lg_full_" + id] !== "") ? String(cfg["lg_full_" + id]) === "1" : FULL_DEFAULT.includes(id);
    const cmp = (x, y, eps) => Math.abs(x - y) <= eps ? "D" : (x > y ? "A" : "B");
    const matches = [], std = {}; ids.forEach(id => std[id] = { id, pl: 0, w: 0, d: 0, l: 0, rf: 0, ra: 0, pts: 0, g: 0, form: [], streak: 0 });
    rounds.forEach((ms, ri) => {
      const date = CP.addDays(START, ri);
      ms.forEach(([a, b]) => {
        const A = day(a, date), B = day(b, date), played = date <= td, isLive = date === td;
        const fullM = isFull(a) || isFull(b), rr = { rev: fullM ? "D" : cmp(A.gRev, B.gRev, DRAW_G), book: fullM ? "D" : cmp(A.gBook, B.gBook, DRAW_G), init: cmp(A.sInit, B.sInit, 0), full: fullM };
        let pa = 0, pb = 0; Object.values(rr).filter(w => typeof w === "string").forEach(w => { if (w === "A") pa += 1; else if (w === "B") pb += 1; else { pa += .5; pb += .5; } });
        const jA = cfg["lg_joker_" + a] === date, jB = cfg["lg_joker_" + b] === date; if (jA) pa *= 2; if (jB) pb *= 2;
        let res = pa > pb ? "A" : (pa < pb ? "B" : "D"), shield = "";
        if (res === "B" && cfg["lg_shield_" + a] === date) { res = "D"; shield = "A"; } else if (res === "A" && cfg["lg_shield_" + b] === date) { res = "D"; shield = "B"; }
        const m = { date, round: ri + 1, a, b, A, B, rr, pa, pb, res, jA, jB, shield, played, live: isLive };
        matches.push(m);
        if (played) { const sa = std[a], sb = std[b]; sa.pl++; sb.pl++; sa.rf += pa; sa.ra += pb; sb.rf += pb; sb.ra += pa; sa.g += A.gRev + A.gBook; sb.g += B.gRev + B.gBook;
          if (res === "A") { sa.w++; sa.pts += 3; sb.l++; sa.form.push("W"); sb.form.push("L"); } else if (res === "B") { sb.w++; sb.pts += 3; sa.l++; sa.form.push("L"); sb.form.push("W"); } else { sa.d++; sb.d++; sa.pts++; sb.pts++; sa.form.push("D"); sb.form.push("D"); } }
      });
    });
    const table = Object.values(std).map(s => { s.gd = s.rf - s.ra; let k = 0; for (let i = s.form.length - 1; i >= 0 && s.form[i] === "W"; i--) k++; s.streak = k; return s; })
      .sort((x, y) => y.pts - x.pts || y.gd - x.gd || y.rf - x.rf || y.g - x.g || ids.indexOf(x.id) - ids.indexOf(y.id));
    const lastDate = CP.addDays(START, rounds.length - 1), finished = td > lastDate;
    return { td, brs, by, ids, rounds, matches, table, base, finished, lastDate, cfg, curRound: Math.min(rounds.length, Math.max(1, CP.range(START, td).length)), opened: td >= START };
  }
  /* ---------- نصوص التعليق ---------- */
  function comment(D, m, lang, L) {
    const a = L.by[m.a], b = L.by[m.b], na = clubName(D, a, lang), nb = clubName(D, b, lang);
    const w = m.res === "A" ? na : m.res === "B" ? nb : "";
    const best = [[m.A.gRev, na, "rev"], [m.B.gRev, nb, "rev"], [m.A.gBook, na, "book"], [m.B.gBook, nb, "book"]].sort((x, y) => y[0] - x[0])[0];
    const pct = Math.round(best[0] * 100), what = t(lang, best[2]);
    const hot = pct >= 5 ? ({ ar: ` · الأبرز: ${best[1]} (${what} +${pct}%)`, en: ` · Highlight: ${best[1]} (${what} +${pct}%)`, bn: ` · সেরা: ${best[1]} (${what} +${pct}%)` }[lang]) : "";
    const sc = `${m.pa}–${m.pb}`;
    if (!m.played) return "";
    if (m.res === "D") return ({ ar: `تعادل مشرّف بين ${na} و${nb} (${sc})${hot}`, en: `An honourable draw between ${na} and ${nb} (${sc})${hot}`, bn: `${na} ও ${nb} এর সম্মানজনক ড্র (${sc})${hot}` })[lang];
    const lo = m.res === "A" ? nb : na;
    return ({ ar: `${w} يتقدّم على ${lo} (${sc})${hot} — وغداً فرصة جديدة للجميع 💪`, en: `${w} edges ${lo} (${sc})${hot} — a fresh chance for everyone tomorrow 💪`, bn: `${w} এগিয়ে ${lo} এর বিপরীতে (${sc})${hot} — কাল সবার জন্য নতুন সুযোগ 💪` })[lang];
  }
  /* ---------- الشاشات ---------- */
  const css = `.lgh{border-radius:22px;color:#fff;padding:18px 16px;background:linear-gradient(155deg,#2c0f22,#7b2a2a 55%,#d6741f);box-shadow:0 12px 28px rgba(60,20,20,.28);margin-bottom:12px;position:relative;overflow:hidden}
.lgh h2{margin:0 0 2px;font-size:22px;color:#fff}.lgh small{opacity:.9}.lgh .ev{margin-top:10px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:8px 12px;font-size:13.5px;line-height:1.7}
.lgt{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;padding-bottom:2px}.lgt button{border:0;background:#fff;border:1px solid var(--line,#d6e9e7);padding:8px 16px;border-radius:99px;font:inherit;font-weight:800;color:#6b3a1a;cursor:pointer;white-space:nowrap}.lgt button.on{background:#7b2a2a;color:#fff;border-color:#7b2a2a}
.mc{background:#fff;border-radius:20px;padding:14px;box-shadow:0 6px 18px rgba(30,30,40,.1);margin-bottom:12px;border:1px solid #f0e4da}.mc.me{outline:3px solid #ffd36b}
.mc .vs{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;text-align:center}.mc .cl{display:flex;flex-direction:column;align-items:center;gap:4px;font-weight:800;font-size:14px}
.bdg{width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;color:#fff;box-shadow:0 4px 10px rgba(0,0,0,.2)}.mc .sc{font-size:30px;font-weight:900;color:#7b2a2a;letter-spacing:2px}
.mc .st{text-align:center;font-size:12px;margin-top:6px;color:#7a6a5a}.mc .rr{display:grid;grid-template-columns:1fr 92px 1fr;gap:6px;align-items:center;margin-top:8px;font-size:13px}.mc .rr .n{text-align:center;font-weight:800;color:#6b3a1a}
.mc .rr .v{padding:5px 8px;border-radius:10px;background:#f6f1ec;text-align:center}.mc .rr .v.w{background:#d6f3df;color:#0d6b34;font-weight:800}.mc .rr .v.d{background:#fff3cf}
.mc .cm{margin-top:10px;font-size:13px;line-height:1.8;color:#5a3a2a;background:#fff8ef;border-radius:12px;padding:8px 10px}.mc .tg{display:inline-block;margin:6px 4px 0;font-size:11.5px;background:#fff0c9;border-radius:99px;padding:2px 9px;font-weight:800}
.lgtb{width:100%;border-collapse:collapse;font-size:13px}.lgtb th,.lgtb td{padding:8px 5px;border-bottom:1px solid #f0e4da;text-align:center}.lgtb td:nth-child(2),.lgtb th:nth-child(2){text-align:start}.lgtb th{background:#fff4e8;color:#6b3a1a}.lgtb tr.me td{background:#fff6dc;font-weight:800}.lgtb tr.top td:first-child{color:#d6741f;font-weight:900}
.fm i{display:inline-block;width:9px;height:9px;border-radius:50%;margin:0 1.5px}.fm .W{background:#2fa65a}.fm .D{background:#f0b429}.fm .L{background:#d9534f}
.lgr{border-radius:16px;background:#fff;padding:14px 16px;margin-bottom:10px;border:1px solid #f0e4da;line-height:1.95;font-size:14px}.lgr h3{margin:0 0 6px;font-size:16px;color:#7b2a2a}.lgr ul{margin:6px 0;padding-inline-start:20px}
.cup{text-align:center;padding:18px 10px}.cup .em{font-size:64px}`;
  function inject() { if (document.getElementById("cplcss")) return; const s = document.createElement("style"); s.id = "cplcss"; s.textContent = css; document.head.appendChild(s); }
  const pctS = g => (g >= 0 ? "+" : "") + Math.round(g * 100) + "%";
  function badge(b) { return `<div class="bdg" style="background:${clubCol(b)}">${clubIc(b)}</div>`; }
  function matchCard(D, L, m, lang, my, detail) {
    const a = L.by[m.a], b = L.by[m.b], me = my && (m.a === my || m.b === my), S = t(lang, "base");
    const row = (ic, nm, va, vb, w, fmt) => `<div class="rr"><div class="v ${w === "A" ? "w" : w === "D" ? "d" : ""}">${fmt(va)}</div><div class="n">${ic} ${nm}</div><div class="v ${w === "B" ? "w" : w === "D" ? "d" : ""}">${fmt(vb)}</div></div>`;
    const g = x => pctS(x), ptsF = x => x + " " + t(lang, "pts");
    return `<div class="mc ${me ? "me" : ""}"><div class="vs"><div class="cl">${badge(a)}<span>${E(clubName(D, a, lang))}</span><small class="mut">${E(bName(a, lang))}</small></div>
      <div>${m.played ? `<div class="sc">${m.pa} – ${m.pb}</div>` : `<div class="sc" style="font-size:20px">${t(lang, "vs")}</div>`}</div>
      <div class="cl">${badge(b)}<span>${E(clubName(D, b, lang))}</span><small class="mut">${E(bName(b, lang))}</small></div></div>
      <div class="st">${t(lang, "round")} ${m.round} · ${CP.short(m.date)} · ${m.played ? (m.live ? t(lang, "live") : t(lang, "final")) : t(lang, "soon")}</div>
      ${m.jA || m.jB ? `<div style="text-align:center">${m.jA ? `<span class="tg">${E(clubName(D, a, lang))} ${t(lang, "joker")}</span>` : ""}${m.jB ? `<span class="tg">${E(clubName(D, b, lang))} ${t(lang, "joker")}</span>` : ""}</div>` : ""}
      ${m.shield ? `<div style="text-align:center"><span class="tg">${t(lang, "shield")} ${E(clubName(D, L.by[m.shield === "A" ? m.a : m.b], lang))}</span></div>` : ""}
      ${m.played && detail !== false ? row("💰", t(lang, "rev"), m.A.gRev, m.B.gRev, m.rr.rev, g) + row("🛏️", t(lang, "book"), m.A.gBook, m.B.gBook, m.rr.book, g) + row("🤝", t(lang, "init"), m.A.sInit, m.B.sInit, m.rr.init, ptsF) : ""}
      ${m.played && m.res !== undefined ? `<div class="cm">${E(comment(D, m, lang, L))}</div>` : ""}</div>`;
  }
  let LT = "today";
  function screen(D, lang, my) {
    inject(); const L = compute(D), x = lang; D.__L = L; const tab = LT;
    const ev = (D.config || {})["lg_ev_" + L.td], rnd = L.curRound;
    const head = `<div class="lgh"><h2>🏆 ${t(x, "title")}</h2><small>${t(x, "round")} ${rnd} ${t(x, "of")} ${L.rounds.length} · ${CP.dayName(L.td, x)} ${CP.short(L.td)}</small>${ev ? `<div class="ev">✨ <b>${t(x, "event")}:</b> ${E(ev)}</div>` : ""}<div class="ev" style="background:rgba(255,255,255,.1)">${t(x, "coopNote")}</div></div>`;
    const tabs = `<div class="lgt">${[["today", t(x, "today")], ["table", t(x, "table")], ["matches", t(x, "matches")], ["rules", "📜 " + t(x, "rules")]].map(([k, v]) => `<button data-lt="${k}" class="${tab === k ? "on" : ""}">${v}</button>`).join("")}</div>`;
    let body = "";
    if (L.finished) { const c = L.table[0], b = L.by[c.id]; body += `<div class="card cup"><div class="em">🏆</div><h2>${t(x, "champ")}</h2><div style="display:flex;justify-content:center;margin:8px 0">${badge(b)}</div><b style="font-size:20px">${E(clubName(D, b, x))}</b><p class="mut">${E(bName(b, x))} · ${c.pts} ${t(x, "pts")}</p><p>${t(x, "champSub")}</p></div>`; }
    if (tab === "today") {
      const ms = L.matches.filter(m => m.date === L.td), mine = my ? ms.find(m => m.a === my || m.b === my) : null;
      body += !ms.length ? `<div class="card">${t(x, "noday")}</div>` : (mine ? `<h3 class="mut">${t(x, "mine")}</h3>` + matchCard(D, L, mine, x, my) + `<h3 class="mut">${t(x, "all")}</h3>` + ms.filter(m => m !== mine).map(m => matchCard(D, L, m, x, my)).join("") : ms.map(m => matchCard(D, L, m, x, my)).join(""));
    } else if (tab === "table") {
      body += `<div class="card" style="padding:8px;overflow-x:auto"><table class="lgtb"><tr><th>#</th><th></th><th>${t(x, "pl")}</th><th>${t(x, "w")}</th><th>${t(x, "d")}</th><th>${t(x, "l")}</th><th>${t(x, "gd")}</th><th>${t(x, "pts")}</th><th>${t(x, "form")}</th></tr>${L.table.map((s, i) => { const b = L.by[s.id]; return `<tr class="${s.id === my ? "me" : ""} ${i < 3 ? "top" : ""}"><td>${i + 1}</td><td>${clubIc(b)} ${E(clubName(D, b, x))}${s.streak >= 3 ? ` <span title="${t(x, "streak")}">🔥${s.streak}</span>` : ""}</td><td>${s.pl}</td><td>${s.w}</td><td>${s.d}</td><td>${s.l}</td><td>${s.gd > 0 ? "+" : ""}${s.gd}</td><td><b>${s.pts}</b></td><td class="fm">${s.form.slice(-5).map(f => `<i class="${f}"></i>`).join("")}</td></tr>`; }).join("")}</table></div>`;
    } else if (tab === "matches") {
      body += L.rounds.map((_, ri) => { const ms = L.matches.filter(m => m.round === ri + 1); return `<h3 class="mut">${t(x, "round")} ${ri + 1} · ${CP.dayName(ms[0].date, x)} ${CP.short(ms[0].date)}</h3>` + ms.map(m => matchCard(D, L, m, x, my, false)).join(""); }).join("");
    } else body += rules(x);
    return head + tabs + body;
  }
  function bind(root, rerender) { (root || document).querySelectorAll("[data-lt]").forEach(b => b.onclick = () => { LT = b.dataset.lt; rerender(); window.scrollTo({ top: 0 }); }); }
  /* ---------- ورقة السياسات ---------- */
  const RULES = {
    ar: [
      ["🎯 الفكرة", ["كل فرع «نادٍ» له اسم وشعار، ويلعب كل يوم مباراة ضد فرع آخر من الاثنين 14 إلى الأحد 20 ديسمبر (7 جولات، كل فرع يواجه كل فرع مرة واحدة).", "القرعة تُسحب مرة واحدة وتُثبَّت، ولا تتغير. من خسر اليوم يلعب غداً مباراة جديدة ولا يخرج أحد من الدوري."]],
      ["⚽ المباراة = 3 جولات", ["💰 الإيراد: يُقاس بمقدار ارتفاع إيراد الفرع عن أساسه هو.", "🛏️ الحجوزات: يُقاس بمقدار ارتفاع قيمة حجوزات اليوم عن أساس الفرع نفسه.", "🤝 المبادرات: نقاط المبادرات المعتمدة (تنشيطية + تعاونية).", "من يفوز بجولة يأخذ نقطة، والتعادل نصف نقطة لكل طرف. نتيجة المباراة هي مجموع نقاط الجولات (مثال 2 – 1)."]],
      ["⚖️ لماذا الدوري عادل للفروع الصغيرة؟", ["لا يُقارَن فرع بفرع آخر بالأرقام الخام أبداً. كل فرع يُقارَن بنفسه.", "الأساس = متوسط إيراد الفرع اليومي (وكذلك حجوزاته) خلال أسبوع الحسم 7–13 ديسمبر. اخترنا أسبوعاً كاملاً من 7 أيام حتى يشمل كل أيام الأسبوع فلا تؤثر المصادفة.", "نسبة الارتفاع = (رقم اليوم − الأساس) ÷ الأساس. مثال: فرع أساسه 60 وحقق 78 = +30%. وفرع أساسه 400 وحقق 440 = +10%. الفائز بالجولة هو الأول.", "سقف النسبة +100% وأدنى −100%، حتى لا تحسم قفزة غير حقيقية من رقم صغير جداً.", "حد أدنى للأساس (15 ر.ع للإيراد، 25 ر.ع للحجوزات) حتى لا يشوّه رقم صغير جداً الحساب.", "إذا كان الفارق بين الفرعين أقل من نقطتين مئويتين (2%) تُعدّ الجولة تعادلاً."]],
      ["🏢 الفروع المكتملة الإشغال", ["بعض الفروع مؤجَّرة بالكامل (مثل السعادة نستو وعوقد مربع ب)، فلا يمكن أن يرتفع إيرادها أو حجوزاتها مهما اجتهدت.", "لذلك أي مباراة يكون أحد طرفيها فرعاً مكتملاً تُعدّ جولتا الإيراد والحجوزات فيها تعادلاً لكلا الطرفين، وتُحسم المباراة بجولة المبادرات والتعاون.", "هكذا يتنافس الفرع الصغير المكتمل بجهده في المبادرات والتعاون، ولا يخسر خصمه شيئاً."]],
      ["🤝 المبادرات: تنشيط وتعاون", ["تنشيطية (لفرعك): نشر، تسويق، تقييمات، تواصل… الحد الأقصى 10 نقاط في اليوم.", "تعاونية (لفرع آخر): تحويل ضيف، تصوير، متابعة، مساندة… نقاطها أعلى، وحدها اليومي 20 نقطة.", "إذا نفّذ الفرع مبادرة تعاونية معتمدة في اليوم يرتفع حد التنشيطية من 10 إلى 20.", "الفرع الذي استلم المساعدة يسجّل «✅ استلمنا مساعدة» مع صورة، ويحصل على نقطتين.", "الحجوزات لا تدخل في نقاط المبادرات أبداً، فلها جولتها الخاصة.", "ما لم تعتمده الإدارة يسقط، والمبادرة المرفوضة لا تُحسب."]],
      ["🏅 النقاط والترتيب", ["فوز بالمباراة = 3 نقاط، تعادل = نقطة، خسارة = صفر.", "عند التساوي: فارق نقاط الجولات، ثم مجموع نقاط الجولات، ثم مجموع نسب الارتفاع.", "🔥 ثلاثة انتصارات متتالية تظهر كسلسلة بجانب اسم النادي."]],
      ["🃏🛡️ الجوكر والدرع", ["لكل فرع جوكر واحد في الأسبوع: يضاعف نقاط جولاته في يوم يختاره.", "ولكل فرع درع واحد: يحوّل خسارة يوم يختاره إلى تعادل.", "يُبلَّغ اختيارك للإدارة قبل بداية اليوم، وتسجله الإدارة ويظهر للجميع."]],
      ["✅ الاعتماد والتحديث", ["الإيراد من تقرير النظام (نت سويت)، والحجوزات من العقود المسجلة، والمبادرات من اعتماد الإدارة.", "نتيجة اليوم الحالي «جارية» ومؤقتة، وتُحسم بعد تحديث الإيراد في اليوم التالي. تُحسب النتائج آلياً دون تدخل يدوي.", "أي اعتراض يُرفع للإدارة قبل نهاية اليوم التالي، وتُراجَع الأرقام أمام الجميع."]],
      ["💛 روح الدوري", ["نتنافس لنتحسن جميعاً، لا لنسقط أحداً. الفوز الحقيقي هو أن يرتفع كل فرع عن مستواه.", "ساعد زميلك في فرع آخر وستكسب أنت أيضاً."]]
    ],
    en: [
      ["🎯 The idea", ["Every branch is a “club” with a name and badge. Each day it plays one match against another branch, from Mon 14 to Sun 20 Dec (7 rounds, everyone meets everyone once).", "The draw is made once and fixed. If you lose today you play a new match tomorrow. Nobody is knocked out."]],
      ["⚽ A match = 3 rounds", ["💰 Revenue: measured by how much the branch rose above its own base.", "🛏️ Bookings: measured by how much the day's booking value rose above the branch's own base.", "🤝 Initiatives: approved initiative points (activation + cooperation).", "Win a round = 1 point, a draw = half each. The match score is the sum of round points (e.g. 2 – 1)."]],
      ["⚖️ Why this is fair to small branches", ["Branches are never compared with raw numbers. Each branch is compared with itself.", "Base = the branch's average daily revenue (and bookings) during Decisive Week, 7–13 Dec. A full 7-day week covers every weekday, so luck does not decide.", "Growth = (today − base) ÷ base. Example: base 60, made 78 = +30%. Base 400, made 440 = +10%. The first wins the round.", "Growth is capped at +100% and −100% so one unreal jump from a tiny number cannot decide.", "Minimum bases (15 OMR revenue, 25 OMR bookings) stop a tiny number from distorting the maths.", "If the two branches differ by less than 2 percentage points the round is a draw."]],
      ["🏢 Fully-occupied branches", ["Some branches are fully let (such as Saada Nesto and Awqad Block B), so their revenue and bookings cannot rise however hard they work.", "So in any match where one side is a fully-occupied branch, the revenue and bookings rounds are a draw for both, and the match is decided by initiatives and cooperation.", "That way a small full branch competes through its effort, and its opponent loses nothing."]],
      ["🤝 Initiatives: activation and cooperation", ["Activation (your own branch): posting, marketing, reviews, outreach… maximum 10 points per day.", "Cooperation (for another branch): referring a guest, photos, follow-ups, support… higher points, up to 20 per day.", "If a branch does one approved cooperation initiative that day, its activation cap rises from 10 to 20.", "The branch that received help logs “✅ We received help” with a photo and gets 2 points.", "Bookings never count in initiative points. They have their own round.", "Whatever management does not approve does not count. Rejected initiatives are removed."]],
      ["🏅 Points and table", ["Win = 3 points, draw = 1, loss = 0.", "Ties are broken by round-point difference, then total round points, then total growth.", "🔥 Three wins in a row show as a streak next to the club name."]],
      ["🃏🛡️ Joker and Shield", ["Each branch has one Joker per week: it doubles its round points on a day it chooses.", "Each branch has one Shield: it turns a loss into a draw on a day it chooses.", "Tell management before the day starts. Management records it and everyone can see it."]],
      ["✅ Approval and updates", ["Revenue comes from the system report (NetSuite), bookings from recorded contracts, initiatives from management approval.", "Today's result is “live” and provisional. It is settled after the next revenue update. Results are calculated automatically.", "Any objection goes to management before the end of the next day and the numbers are reviewed openly."]],
      ["💛 The spirit", ["We compete so everyone improves, not to put anyone down. The real win is each branch rising above its own level.", "Help a colleague at another branch and you win too."]]
    ],
    bn: [
      ["🎯 ধারণা", ["প্রতিটি শাখা একটি নাম ও ব্যাজসহ «ক্লাব»। সোমবার ১৪ থেকে রবিবার ২০ ডিসেম্বর প্রতিদিন অন্য শাখার সাথে একটি ম্যাচ (৭ রাউন্ড, সবাই সবার সাথে একবার)।", "ড্র একবারই হয়ে নির্ধারিত থাকে। আজ হারলে কাল নতুন ম্যাচ খেলবেন। কেউ বাদ যায় না।"]],
      ["⚽ ম্যাচ = ৩ রাউন্ড", ["💰 আয়: শাখা নিজের ভিত্তির চেয়ে কতটা বাড়ল তা দিয়ে।", "🛏️ বুকিং: দিনের বুকিং মূল্য নিজের ভিত্তির চেয়ে কতটা বাড়ল তা দিয়ে।", "🤝 উদ্যোগ: অনুমোদিত উদ্যোগের পয়েন্ট (সক্রিয়করণ + সহযোগিতা)।", "রাউন্ড জিতলে ১ পয়েন্ট, ড্র হলে অর্ধেক করে। ম্যাচের ফল রাউন্ড পয়েন্টের যোগফল (যেমন ২ – ১)।"]],
      ["⚖️ ছোট শাখার জন্য কেন ন্যায্য", ["কাঁচা সংখ্যায় কখনো এক শাখাকে অন্যের সাথে তুলনা করা হয় না। প্রতিটি শাখা নিজের সাথেই তুলনীয়।", "ভিত্তি = নিষ্পত্তি সপ্তাহে (৭–১৩ ডিসেম্বর) শাখার গড় দৈনিক আয় (এবং বুকিং)। পূর্ণ ৭ দিনের সপ্তাহ হওয়ায় ভাগ্যের প্রভাব থাকে না।", "বৃদ্ধি = (আজকের সংখ্যা − ভিত্তি) ÷ ভিত্তি। উদাহরণ: ভিত্তি ৬০, হয়েছে ৭৮ = +৩০%। ভিত্তি ৪০০, হয়েছে ৪৪০ = +১০%। প্রথমজন রাউন্ড জেতে।", "বৃদ্ধির সীমা +১০০% ও −১০০%, যাতে খুব ছোট সংখ্যা থেকে অবাস্তব লাফ ফল নির্ধারণ না করে।", "ভিত্তির সর্বনিম্ন সীমা (আয় ১৫ ও বুকিং ২৫ ওমানি রিয়াল)।", "দুই শাখার পার্থক্য ২ শতাংশ পয়েন্টের কম হলে রাউন্ড ড্র।"]],
      ["🏢 পূর্ণ ভাড়া হওয়া শাখা", ["কিছু শাখা সম্পূর্ণ ভাড়া দেওয়া (যেমন সাআদা নেস্তো ও আওকাদ ব্লক বি), তাই যত চেষ্টাই করুক আয় বা বুকিং বাড়ানো সম্ভব নয়।", "তাই যে ম্যাচে একপক্ষ পূর্ণ ভাড়া হওয়া শাখা, সেখানে আয় ও বুকিং রাউন্ড দুই পক্ষের জন্যই ড্র, আর ম্যাচের ফল ঠিক হয় উদ্যোগ ও সহযোগিতায়।", "এভাবে ছোট পূর্ণ শাখা নিজের চেষ্টায় প্রতিযোগিতা করে, প্রতিপক্ষও কিছু হারায় না।"]],
      ["🤝 উদ্যোগ: সক্রিয়করণ ও সহযোগিতা", ["সক্রিয়করণ (নিজের শাখা): পোস্ট, মার্কেটিং, রিভিউ, যোগাযোগ… দিনে সর্বোচ্চ ১০ পয়েন্ট।", "সহযোগিতা (অন্য শাখার জন্য): অতিথি পাঠানো, ছবি, ফলো-আপ, সহায়তা… বেশি পয়েন্ট, দিনে সর্বোচ্চ ২০।", "সেদিন একটি অনুমোদিত সহযোগিতা উদ্যোগ করলে সক্রিয়করণের সীমা ১০ থেকে ২০ হয়।", "যে শাখা সাহায্য পেল সে ছবিসহ «✅ আমরা সাহায্য পেয়েছি» নথিভুক্ত করে ২ পয়েন্ট পায়।", "বুকিং কখনো উদ্যোগের পয়েন্টে ধরা হয় না, এর আলাদা রাউন্ড আছে।", "ব্যবস্থাপনা যা অনুমোদন করে না তা গণনা হয় না।"]],
      ["🏅 পয়েন্ট ও টেবিল", ["জয় = ৩ পয়েন্ট, ড্র = ১, হার = ০।", "সমান হলে: রাউন্ড পয়েন্টের পার্থক্য, তারপর মোট রাউন্ড পয়েন্ট, তারপর মোট বৃদ্ধির হার।", "🔥 টানা তিন জয় ক্লাবের নামের পাশে ধারা হিসেবে দেখায়।"]],
      ["🃏🛡️ জোকার ও ঢাল", ["প্রতি শাখার সপ্তাহে একটি জোকার: নিজের পছন্দের দিনে রাউন্ড পয়েন্ট দ্বিগুণ।", "প্রতি শাখার একটি ঢাল: পছন্দের দিনের হারকে ড্রতে বদলে দেয়।", "দিন শুরুর আগে ব্যবস্থাপনাকে জানান। তারা নথিভুক্ত করবে এবং সবাই দেখতে পাবে।"]],
      ["✅ অনুমোদন ও আপডেট", ["আয় সিস্টেম রিপোর্ট (NetSuite) থেকে, বুকিং নথিভুক্ত চুক্তি থেকে, উদ্যোগ ব্যবস্থাপনার অনুমোদন থেকে।", "আজকের ফল «চলছে» ও সাময়িক। পরের আয় আপডেটের পর চূড়ান্ত হয়। ফল স্বয়ংক্রিয়ভাবে গণনা হয়।", "কোনো আপত্তি পরের দিন শেষ হওয়ার আগে ব্যবস্থাপনাকে জানান, সবার সামনে সংখ্যা পর্যালোচনা হবে।"]],
      ["💛 মনোভাব", ["আমরা প্রতিযোগিতা করি সবাই এগোতে, কাউকে নামাতে নয়। আসল জয় প্রতিটি শাখার নিজের স্তরের ওপরে ওঠা।", "অন্য শাখার সহকর্মীকে সাহায্য করুন, আপনিও জিতবেন।"]]
    ]
  };
  function rules(lang) { inject(); return (RULES[lang] || RULES.ar).map(([h, items]) => `<div class="lgr"><h3>${h}</h3><ul>${items.map(i => `<li>${E(i)}</li>`).join("")}</ul></div>`).join(""); }
  /* ---------- لوحة الإدارة ---------- */
  function admin(D) {
    inject(); const L = compute(D), x = "ar", cfg = D.config || {}, dates = L.rounds.map((_, i) => CP.addDays(START, i));
    const dsel = (k, v) => `<select data-lc="${k}"><option value="">—</option>${dates.map(d => `<option value="${d}" ${v === d ? "selected" : ""}>${CP.dayName(d, "ar")} ${CP.short(d)}</option>`).join("")}</select>`;
    const baseTbl = `<table class="lgtb"><tr><th></th><th>الفرع / النادي</th><th>أساس الإيراد اليومي</th><th>أساس الحجوزات اليومي</th><th>🃏 الجوكر</th><th>🛡️ الدرع</th></tr>${L.brs.map(b => `<tr><td>${clubIc(b)}</td><td>${E(bName(b, "ar"))}<br><small class="mut">${E(clubName(D, b, "ar"))}</small></td><td>${Math.round(L.base[b.id].rev)} <small class="mut">(فعلي ${Math.round(L.base[b.id].rawRev)})</small></td><td>${Math.round(L.base[b.id].book)} <small class="mut">(فعلي ${Math.round(L.base[b.id].rawBook)})</small></td><td>${dsel("lg_joker_" + b.id, cfg["lg_joker_" + b.id])}</td><td>${dsel("lg_shield_" + b.id, cfg["lg_shield_" + b.id])}</td></tr>`).join("")}</table>`;
    const evs = `<table class="lgtb"><tr><th>اليوم</th><th>حدث اليوم (يظهر في أعلى شاشة الدوري)</th></tr>${dates.map(d => `<tr><td>${CP.dayName(d, "ar")} ${CP.short(d)}</td><td><input data-lc="lg_ev_${d}" value="${E(cfg["lg_ev_" + d] || "")}" placeholder="مثال: اليوم كل حجز أسبوعي أو شهري يُحسب مرتين في جولة الحجوزات" style="width:100%"></td></tr>`).join("")}</table>`;
    const fx = L.rounds.map((ms, i) => `<tr><td>${i + 1}</td><td>${CP.dayName(dates[i], "ar")} ${CP.short(dates[i])}</td><td>${ms.map(([a, b]) => `${clubIc(L.by[a])} ${E(bName(L.by[a], "ar"))} × ${E(bName(L.by[b], "ar"))} ${clubIc(L.by[b])}`).join("<br>")}</td></tr>`).join("");
    return `<div class="card"><h2>🏆 الدوري الكبير · إعداد وإدارة</h2><p class="mut" style="line-height:1.9">الأساس لكل فرع = متوسط أسبوع الحسم. الجوكر والدرع والحدث اليومي تُسجَّل من هنا لأن الموظفين لا يكتبون في الإعدادات. بعد التسجيل اضغط «حفظ».</p>
    <div style="overflow-x:auto">${baseTbl}</div><p><button class="btn" data-pw="w3">📺 عرض أسبوع الدوري</button> <button class="btn" id="lgsave">💾 حفظ الجوكر والدرع والأحداث</button> <button class="btn sec" id="lgact">🔄 تفعيل مبادرات التعاون في قائمة النقاط</button> <span id="lgmsg" class="mut"></span></p></div>
    <div class="card"><h3>✨ حدث اليوم</h3><div style="overflow-x:auto">${evs}</div></div>
    <div class="card"><h3>📅 جدول المباريات (ثابت)</h3><div style="overflow-x:auto"><table class="lgtb"><tr><th>#</th><th>اليوم</th><th>المباريات</th></tr>${fx}</table></div></div>
    <div class="card"><h3>📊 الترتيب الآن</h3>${(() => { D.__keep = LT; LT = "table"; const h = screen(D, "ar", ""); LT = D.__keep; return h.replace(/^[\s\S]*?(<div class="card" style="padding:8px)/, "$1"); })()}</div>
    <div class="card"><h3>📜 ورقة السياسات</h3>${rules("ar")}</div>`;
  }
  function adminBind(root, A, refresh, toast) {
    const sv = root.querySelector("#lgsave"); if (sv) sv.onclick = async () => { const values = {}; root.querySelectorAll("[data-lc]").forEach(i => values[i.dataset.lc] = i.value.trim()); const r = await A("setConfig", { values }); toast(r && r.ok === false ? "تعذّر الحفظ" : "تم الحفظ ✅"); await refresh(); };
    const ac = root.querySelector("#lgact"); if (ac) ac.onclick = async () => { ac.disabled = true; let n = 0; const list = (CP.seedActions || []).filter(a => /^h\d/.test(a.id)); for (const row of list) { const r = await A("upsert", { table: "Actions", row }); if (r && r.ok) n++; } toast(`تم تفعيل ${n} من ${list.length} مبادرة تعاونية ✅`); ac.disabled = false; await refresh(); };
  }
  window.CPL = { compute, screen, bind, rules, admin, adminBind, TX, COOP_IDS, clubName };
})();
