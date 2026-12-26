/* ANKUZEF Defteri — Birlikte Çöz (CPM: ES, EF, LS, LF, bolluk, kritik yol)
   window.CPM: oku(q) sorudan projeyi çıkarır; coz(...) tabloyu adım adım doldurtur; sayfa(...) #birlikte bölümünü çizer. Test: araclar/test/birlikte.py
   Faaliyet: {h, ad?, on: [öncüller], t: süre} → hesap() es, ef, ard, ls, lf, s ekler. Yöntem kitaptaki gibi (B5 s. 10–19). */
(() => {
  "use strict";
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => Array.from(r.querySelectorAll(s));
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), sec = (a) => a[R(0, a.length - 1)];
  const kar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ve = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " ve " + a[a.length - 1]);
  const NIN = (h) => h + ("AI".includes(h) ? "'nın" : "'nin"), YI = (h) => h + ("AI".includes(h) ? "'yı" : "'yi");
  const hf = (n) => `${n}. haftada`;

  // ---------- hesap ----------
  function hesap(F0) {
    const F = F0.map((f) => Object.assign({}, f, { on: f.on.slice() })), B = {}; F.forEach((f) => (B[f.h] = f));
    const sira = [], gor = {}; const ziy = (f) => { if (gor[f.h]) return; gor[f.h] = 1; f.on.forEach((o) => ziy(B[o])); sira.push(f); }; F.forEach(ziy);
    sira.forEach((f) => { f.es = Math.max(0, ...f.on.map((o) => B[o].ef)); f.ef = f.es + f.t; f.ard = F.filter((x) => x.on.includes(f.h)).map((x) => x.h); });
    const T = Math.max(...F.map((f) => f.ef));
    sira.slice().reverse().forEach((f) => { f.lf = f.ard.length ? Math.min(...f.ard.map((a) => B[a].ls)) : T; f.ls = f.lf - f.t; f.s = f.ls - f.es; });
    const yollar = []; const yur = (y) => { const f = B[y[y.length - 1]]; if (!f.ard.length) yollar.push(y); else f.ard.forEach((a) => yur([...y, a])); }; F.filter((f) => !f.on.length).forEach((f) => yur([f.h]));
    return { F, B, sira, T, kritik: F.filter((f) => f.s === 0).map((f) => f.h), yollar: yollar.map((y) => ({ y, u: y.reduce((a, h) => a + B[h].t, 0) })) };
  }
  // sorudan proje: öncüllü tablo ya da "(A 4, B 3; C←A, D←A,B)" yazımı
  const duz = (s) => String(s || "").replace(/<[^>]+>/g, " ");
  function oku(q) {
    let F = null; const b = q.tablo && q.tablo.basliklar;
    if (b) { const oi = b.findIndex((x) => /öncül/i.test(x)), ti = b.findIndex((x) => /süre/i.test(x)); if (oi > 0 && ti > 0) F = q.tablo.satirlar.map((r) => ({ h: duz(r[0]).trim(), on: r[oi].match(/[A-Z]/g) || [], t: +r[ti] })); }
    const metin = duz(q.soru) + " " + duz(q.kok), m = metin.match(/\(([^()]*;[^()]*←[^()]*)\)/);
    if (!F && m) { const [a, c] = m[1].split(";"); F = a.split(",").map((x) => x.trim().split(/\s+/)).map(([h, t]) => ({ h, on: [], t: +t })); c.split(/(?=[A-Z]←)/).forEach((x) => { const [h, o] = x.trim().split("←"); const f = F.find((y) => y.h === h); if (f) f.on = o.match(/[A-Z]/g) || []; }); }
    if (!F || F.length < 3 || F.some((f) => !/^[A-Z]$/.test(f.h) || !(f.t > 0) || f.on.some((o) => !F.some((y) => y.h === o)))) return null;
    const bl = metin.match(/([A-Z]) faaliyetinin bolluk/);
    return Object.assign(hesap(F), { hedef: bl ? { tur: "bolluk", h: bl[1] } : /kritik (yol|faaliyet)/i.test(metin.replace(/Kritik yol yöntemine/i, "")) ? { tur: "kritik" } : { tur: "sure" } });
  }
  const TIPLER = [
    ["Tek faaliyetin sayıları verilmiş", "Süre, ES, LS gibi sayılar soruda hazır.", "Tablo çizme. Eksik sayıyı formülden bul: EF = ES + süre, LF = LS + süre, S = LS − ES."],
    ["Öncüllerin EF'leri verilmiş", "“Öncülleri B (EF = 18), C (EF = 16)…”", "EF'lerin <b>en büyüğü</b> bu faaliyetin ES'sidir. Sonra süreyi ekle."],
    ["Ardılların LS'leri verilmiş", "“Ardılları H (LS = 26), I (LS = 27)…”", "LS'lerin <b>en küçüğü</b> bu faaliyetin LF'sidir. Sonra süreyi çıkar."],
    ["Öncül ve süre tablosu verilmiş", "Tabloda “Öncül” sütunu var, ES ve LS yok.", "Uzun yol: ardılları yaz, ileri git (ES, EF), geri gel (LF, LS), çıkar (S)."],
    ["Yalnız süre ve ES verilmiş", "Tabloda “ES” var, “Öncül” yok. 2025-26 finalindeki biçim.", "Geri hesap gerekmez. Her satırda EF = ES + süre yaz; en büyük EF proje süresidir."],
  ];
  function tip(q) {
    if (q.bolum !== "b5") return 0; if (oku(q)) return 4;
    const b = (q.tablo && q.tablo.basliklar) || [], m = duz(q.soru); if (b.includes("ES")) return 5;
    if (/öncülleri .*EF =/i.test(m)) return 2; if (/ardılları .*LS =/i.test(m)) return 3; if (/ES = \d|en erken \d+.*en geç \d+/i.test(m)) return 1; return 0;
  }

  // ---------- şebeke çizimi (katmanlı yerleşim) ----------
  function sebeke(P, o = {}) {
    const lv = {}; P.sira.forEach((f) => (lv[f.h] = f.on.length ? Math.max(...f.on.map((x) => lv[x])) + 1 : 0));
    const L = Math.max(...Object.values(lv)) + 1, K = Array.from({ length: L }, () => []), kom = {}; P.F.forEach((f) => { K[lv[f.h]].push(f.h); kom[f.h] = []; });
    const kenar = []; P.F.forEach((f) => f.on.forEach((u) => { const z = [u]; for (let l = lv[u] + 1; l < lv[f.h]; l++) { const d = `${u}>${f.h}@${l}`; K[l].push(d); kom[d] = []; z.push(d); } z.push(f.h); for (let i = 1; i < z.length; i++) { kom[z[i - 1]].push(z[i]); kom[z[i]].push(z[i - 1]); } kenar.push([u, f.h, z]); }));
    const yer = (l, x) => (K[l].indexOf(x) + 0.5) / K[l].length;
    for (let t = 0; t < 6; t++) { const sirala = (l, kl) => { const p = {}; K[l].forEach((x) => { const n = kom[x].filter((y) => K[kl].includes(y)); p[x] = n.length ? n.reduce((a, y) => a + yer(kl, y), 0) / n.length : yer(l, x); }); K[l].sort((a, b) => p[a] - p[b]); }; for (let l = 1; l < L; l++) sirala(l, l - 1); for (let l = L - 2; l >= 0; l--) sirala(l, l + 1); }
    const W = L > 5 ? 54 : 64, H = 50, SA = 64, mk = Math.max(...K.map((k) => k.length)), YH = mk * SA, X = (l) => 4 + (L > 1 ? (l * (392 - W)) / (L - 1) : 160), C = {};
    K.forEach((k, l) => k.forEach((x, i) => (C[x] = [X(l), ((i + 0.5) * YH) / k.length + 2])));
    const D = o.dolu || {}, y = (h, a) => (D[h] && D[h][a] ? P.B[h][a] : "");
    const kr = o.kritik || [];
    const cz = kenar.map(([u, v, z]) => { let d = "", [px, py] = [C[u][0] + W, C[u][1]]; d = `M${px} ${py}`; for (let i = 1; i < z.length; i++) { const [x, yy] = C[z[i]], son = i === z.length - 1, hx = son ? x - 2 : x, mx = (px + hx) / 2; d += `C${mx} ${py} ${mx} ${yy} ${hx} ${yy}`; if (!son) d += `H${x + W}`; px = x + W; py = yy; } const k = kr.includes(u) && kr.includes(v) && P.B[u].ef === P.B[v].es; return `<path class="bc-ok ${k ? "kr" : ""} ${(o.ok || []).includes(u + v) ? "isik" : ""}" d="${d}" marker-end="url(#${k ? "bcuck" : "bcuc"})"/>`; }).join("");
    const uc = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path class="${c}" d="M0 0L10 5L0 10z"/></marker>`;
    const nd = P.F.map((f) => { const [x, c] = C[f.h], t = c - H / 2; return `<g class="bc-dugum ${kr.includes(f.h) ? "kr" : ""} ${o.simdi === f.h ? "simdi" : ""} ${(o.isik || []).includes(f.h) ? "isik" : ""}"><rect x="${x}" y="${t}" width="${W}" height="${H}" rx="4"/><rect class="serit" x="${x}" y="${t + 16}" width="${W}" height="18"/><text class="ad" x="${x + W / 2}" y="${t + 30}">${f.h} · ${f.t}</text><text x="${x + W * 0.25}" y="${t + 13}">${y(f.h, "es")}</text><text x="${x + W * 0.75}" y="${t + 13}">${y(f.h, "ef")}</text><text x="${x + W * 0.25}" y="${t + 46}">${y(f.h, "ls")}</text><text x="${x + W * 0.75}" y="${t + 46}">${y(f.h, "lf")}</text></g>`; }).join("");
    return `<svg class="bc-ag" viewBox="0 0 400 ${YH + 6}" role="img" aria-label="Proje şebekesi: ${P.F.map((f) => `${f.h}${f.on.length ? " öncülü " + f.on.join(", ") : ""}`).join("; ")}"><defs>${uc("bcuc", "bc-uc")}${uc("bcuck", "bc-uc kr")}</defs>${cz}${nd}</svg>`;
  }

  // ---------- tablo ----------
  const ALAN = [["es", "ES"], ["ef", "EF"], ["ard", "Ardıl"], ["ls", "LS"], ["lf", "LF"], ["s", "S"]];
  function tablo(P, o = {}) {
    const D = o.dolu || {}, isik = o.isik || [], kr = o.kritik || [];
    return `<div class="bc-sar"><table class="bc-tablo"><colgroup><col style="width:7%"><col style="width:14%"><col style="width:11%"><col style="width:10%"><col style="width:10%"><col style="width:15%"><col style="width:11%"><col style="width:11%"><col style="width:11%"></colgroup><thead><tr><th><abbr title="Faaliyet">F.</abbr></th><th>Öncül</th><th>Süre</th>${ALAN.map(([, a]) => `<th>${a}</th>`).join("")}</tr></thead><tbody>${P.F.map((f) => `<tr class="${kr.includes(f.h) ? "kr" : ""}"><th scope="row"${f.ad ? ` title="${f.ad}"` : ""}>${f.h}</th><td class="${isik.includes(f.h + "on") ? "isik" : ""}">${f.on.join(", ") || "–"}</td><td class="${isik.includes(f.h + "t") ? "isik" : ""}">${f.t}</td>${ALAN.map(([a, ad]) => {
      const d = D[f.h] && D[f.h][a], v = d ? (a === "ard" ? f.ard.join(", ") || "yok" : f[a]) : "", c = `${isik.includes(f.h + a) ? "isik" : ""} ${o.simdi === f.h + a ? "simdi" : ""} ${(o.yeni || []).includes(f.h + a) ? "yeni" : ""} ${a === "ls" ? "ayir" : ""} ${a === "ard" ? "ayir" : ""}`;
      return `<td class="${c}">${o.tikla && !d ? `<button type="button" data-hucre="${f.h},${a}" aria-label="${f.h} ${ad}">${o.simdi === f.h + a ? "?" : ""}</button>` : d ? v : o.simdi === f.h + a ? "?" : ""}</td>`;
    }).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  // ---------- adım metinleri: soru, beklenen, yanlışın nedeni, vurgulanacak yerler ----------
  function istem(P, h, a) {
    const f = P.B[h], B = P.B;
    if (a === "ard") return { soru: `<b>${h}</b> bitince kim başlayabilir? Öncül sütununda <b>${h}</b> yazan satırları bul.`, tur: "harf", dogru: f.ard, isik: P.F.map((x) => x.h + "on"), ok: f.ard.map((x) => h + x),
      neden: (v) => { const geri = v.find((x) => f.on.includes(x)); if (geri) return `${geri}, ${NIN(h)} <b>öncülü</b>; ondan önce geliyor. Bize ondan sonra gelen lazım.`; const fz = v.find((x) => !f.ard.includes(x)); if (fz) return `${fz} satırının Öncül sütununda ${h} yazmıyor.`; return `Eksik var: Öncül sütununda ${h} yazan ${v.length ? "başka satır da" : "satır"} var.`; }, acik: f.ard.length ? `${NIN(h)} ardılı: ${ve(f.ard)}.` : `${h} kimsenin öncülü değil; ardılı yok. Proje onunla bitebilir.` };
    if (a === "es") { const E = f.on.map((o) => B[o].ef), mk = Math.max(0, ...E), mn = Math.min(...E), top = E.reduce((x, y) => x + y, 0), son = f.on.find((o) => B[o].ef === mk);
      return { soru: !f.on.length ? `${NIN(h)} öncülü yok; kimseyi beklemiyor. En erken kaçıncı haftada başlar?` : f.on.length === 1 ? `${h}, ${YI(f.on[0])} bekliyor. ${f.on[0]} en erken ${hf(E[0])} bitiyor. <b>${h}</b> en erken kaçıncı haftada başlar?` : `${h}, ${ve(f.on.map(YI))} bekliyor. ${f.on.map((o, i) => `${o} ${hf(E[i])}`).join(", ")} bitiyor. <b>${h}</b> en erken kaçıncı haftada başlar?`, tur: "sayi", dogru: f.es, isik: f.on.map((o) => o + "ef"), ok: f.on.map((o) => o + h),
        neden: (v) => (!f.on.length ? "Beklediği kimse yoksa hemen başlar: 0." : v === f.ef ? "Süreyi şimdi ekleme; o EF olur. Önce başlangıcı bul." : E.length > 1 && v === mn ? `${hf(mn)[0].toUpperCase() + hf(mn).slice(1)} ${son} daha bitmedi. ${h} hepsini beklemek zorunda.` : E.length > 1 && v === top ? "Toplama yok. Öncüller aynı anda yürüyor; en son biteni beklemek yeter." : `Öncüllerin EF'lerine bak: ${E.join(", ")}. En büyüğünü al.`),
        acik: f.on.length ? `ES(${h}) = ${E.length > 1 ? `maks (${E.join(", ")})` : `EF(${f.on[0]})`} = ${f.es}` : `ES(${h}) = 0` }; }
    if (a === "ef") return { soru: `${h} en erken ${hf(f.es)} başlıyor ve ${f.t} hafta sürüyor. En erken kaçıncı haftada biter?`, tur: "sayi", dogru: f.ef, isik: [h + "es", h + "t"], neden: () => `Başlangıca süreyi ekle: ${f.es} + ${f.t}.`, acik: `EF(${h}) = ${f.es} + ${f.t} = ${f.ef}` };
    if (a === "T") { const top = P.F.reduce((x, y) => x + y.t, 0); return { soru: `İleri hesap bitti. EF'ler: ${P.F.map((x) => x.ef).join(", ")}. Proje kaçıncı haftada biter?`, tur: "sayi", dogru: P.T, isik: P.F.map((x) => x.h + "ef"), neden: (v) => (v === top ? "Bütün süreleri toplama; bazı faaliyetler aynı anda yürüyor." : "Proje, en son biten faaliyetle biter: EF'lerin en büyüğü."), acik: `Proje süresi = maks (EF) = ${P.T} hafta` }; }
    if (a === "lf") { const E = f.ard.map((x) => B[x].ls), mn = Math.min(...E), mk = Math.max(...E), dar = f.ard.find((x) => B[x].ls === mn);
      return { soru: !f.ard.length ? `${NIN(h)} ardılı yok. Son teslim tarihi projenin bitişi: ${hf(P.T).replace("haftada", "hafta")}. <b>${h}</b> en geç kaçıncı haftada bitmeli?` : f.ard.length === 1 ? `${h} biterse ${f.ard[0]} başlayacak. ${f.ard[0]} en geç ${hf(E[0])} başlamalı. <b>${h}</b> en geç kaçıncı haftada bitmeli?` : `${h} bitmeden ${ve(f.ard)} başlayamaz. En geç başlamaları gereken haftalar: ${f.ard.map((x, i) => `${x} ${E[i]}`).join(", ")}. <b>${h}</b> en geç kaçıncı haftada bitmeli?`, tur: "sayi", dogru: f.lf, isik: f.ard.map((x) => x + "ls"), ok: f.ard.map((x) => h + x),
        neden: (v) => (v === f.ls ? "Süreyi şimdi çıkarma; o LS olur. Önce en geç bitişi bul." : f.ard.length > 1 && v === mk && mk !== mn ? `${h}, ${hf(mk)} biterse ${dar} ${hf(mn)} başlayamaz ve proje gecikir.` : v === f.ef && f.ef !== f.lf ? `${f.ef} onun EF'si: en <b>erken</b> bitişi. Şimdi en <b>geç</b> bitişi arıyoruz.` : f.ard.length && v === P.T ? `${P.T} projenin sonu. Ama ondan önce ${ve(f.ard)} ${f.ard.length > 1 ? "başlayacak" : "başlayacak"}; ${h} daha erken bitmeli.` : f.ard.length ? `Ardılların LS'lerine bak: ${E.join(", ")}. En küçüğünü al.` : `Ardılı yoksa LF = proje süresi: ${P.T}.`),
        acik: f.ard.length ? `LF(${h}) = ${E.length > 1 ? `min (${E.join(", ")})` : `LS(${f.ard[0]})`} = ${f.lf}` : `LF(${h}) = proje süresi = ${f.lf}` }; }
    if (a === "ls") return { soru: `${h} en geç ${hf(f.lf)} bitmeli ve ${f.t} hafta sürüyor. En geç kaçıncı haftada başlamalı?`, tur: "sayi", dogru: f.ls, isik: [h + "lf", h + "t"], neden: (v) => (v === f.lf + f.t ? "Geri geliyoruz: süre eklenmez, <b>çıkarılır</b>." : `En geç bitişten süreyi çıkar: ${f.lf} − ${f.t}.`), acik: `LS(${h}) = ${f.lf} − ${f.t} = ${f.ls}` };
    if (a === "s") return { soru: `${h} en erken ${hf(f.es)}, en geç ${hf(f.ls)} başlayabilir. Arada kaç hafta bolluk var?`, tur: "sayi", dogru: f.s, isik: [h + "es", h + "ls"], neden: (v) => (v === f.lf - f.es ? "LF − ES aldın. İki <b>başlangıcı</b> (LS − ES) ya da iki <b>bitişi</b> (LF − EF) çıkar." : v === f.t ? "Bu faaliyetin süresi. Bolluk, iki başlangıç arasındaki fark." : `LS − ES = ${f.ls} − ${f.es}.`), acik: `S(${h}) = ${f.ls} − ${f.es} = ${f.s}` };
    return { soru: "Bolluğu <b>0</b> olan faaliyetler kritiktir; hiç gecikemezler. Hangileri?", tur: "harf", dogru: P.kritik, isik: P.F.map((x) => x.h + "s"), neden: (v) => { const y = v.find((x) => !P.kritik.includes(x)); return y ? `${NIN(y)} ${B[y].s} hafta bolluğu var; kritik değil.` : "Eksik var. S sütununda 0 olanların hepsini seç."; }, acik: `Kritik faaliyetler: ${P.kritik.join(", ")}. Süreleri toplamı proje süresini verir.` };
  }
  const eksik = (P, D, h, a) => { // bu hücre için önce ne lazım?
    const f = P.B[h], var_ = (x, y) => D[x] && D[x][y];
    if (a === "es") { const e = f.on.filter((o) => !var_(o, "ef")); return e.length ? `Önce ${ve(e.map((x) => `${NIN(x)} EF'si`))} lazım: ${h} onları bekliyor.` : ""; }
    if (a === "ef") return var_(h, "es") ? "" : `Önce ${NIN(h)} ES'si lazım: EF = ES + süre.`;
    if (a === "lf") { if (!var_(h, "ard")) return `Önce ${NIN(h)} ardılını yaz; en geç bitişi ondan sonra gelenler belirler.`; if (!f.ard.length) return P.F.every((x) => var_(x.h, "ef")) ? "" : "Ardılı yok; LF'si proje süresi olacak. Önce bütün EF'leri bitir, proje süresi ortaya çıksın."; const e = f.ard.filter((o) => !var_(o, "ls")); return e.length ? `Önce ${ve(e.map((x) => `${NIN(x)} LS'si`))} lazım. Geri hesap sondan başlar.` : ""; }
    if (a === "ls") return var_(h, "lf") ? "" : `Önce ${NIN(h)} LF'si lazım: LS = LF − süre.`;
    if (a === "s") return var_(h, "es") && var_(h, "ls") ? "" : `Bolluk için ${NIN(h)} hem ES'si hem LS'si lazım.`;
    return "";
  };
  const ASAMA = [["ard", "Ardıllar", "Tabloda yalnız öncül yazıyor. Geri gelirken <b>ardıl</b> lazım olacak; önce onu bulalım."], ["ileri", "İleri: ES, EF", "Baştan sona git. Soru: <b>en erken</b> ne zaman?"], ["T", "Proje süresi", ""], ["geri", "Geri: LF, LS", "Soru değişti. Projenin son günü belli; bu bir <b>son teslim tarihi</b>. Sondan başa gel ve sor: kimse gecikmesin diye <b>en geç</b> ne zaman?"], ["s", "Bolluk", "En geç başlangıç ile en erken başlangıç arasındaki boşluk."]];
  const asamaNo = (a) => ({ ard: 0, es: 1, ef: 1, T: 2, lf: 3, ls: 3, s: 4, kr: 4 }[a]);
  function cevapMetni(P) {
    const y = P.hedef, f = y.h && P.B[y.h];
    return { sure: `Proje süresi <b>${P.T} hafta</b>.`, bolluk: f && `${NIN(y.h)} bolluk zamanı <b>${f.s} hafta</b>.`, kritik: `Kritik yol <b>${P.yollar.filter((x) => x.u === P.T).map((x) => x.y.join("–")).join(" ve ")}</b>.`, ls: f && `${y.h} en geç <b>${hf(f.ls)}</b> başlamalı.`, lf: f && `${y.h} en geç <b>${hf(f.lf)}</b> bitmeli.`, gecikme: f && `${NIN(y.h)} bolluğu ${f.s} hafta. ${y.k} hafta gecikirse proje <b>${Math.max(0, y.k - f.s)} hafta</b> uzar.` }[y.tur];
  }

  // ---------- çözücü ----------
  /* o: {rehber: true adım adım sorar / false istediği hücreyi seçer, altHTML, bitince(), sonHTML} */
  function coz(kok, P, o) {
    const D = {}; P.F.forEach((f) => (D[f.h] = {})); const n = P.F.length, uzun = n > 6; let kuyruk = [], simdi = null, girdi = "", secim = [], mesaj = null, yeni = [], gunluk = [], yanlis = 0, bitti = false, krBulundu = false;
    const say = {}; // sorulan sayısı: kolay toplama ve çıkarmayı ilk ikiden sonra site yapar
    if (o.rehber) {
      if (P.hedef.tur !== "sure") P.F.forEach((f) => kuyruk.push([f.h, "ard"]));
      P.sira.forEach((f) => kuyruk.push([f.h, "es"], [f.h, "ef"])); kuyruk.push(["", "T"]);
      if (P.hedef.tur !== "sure") { P.sira.slice().reverse().forEach((f) => kuyruk.push([f.h, "lf"], [f.h, "ls"])); P.F.forEach((f) => kuyruk.push([f.h, "s"])); kuyruk.push(["", "kr"]); }
    }
    const kendi = ([h, a]) => { const f = P.B[h], s = say[a] || 0; if (a === "ef" || a === "ls") return s >= 2; if (a === "s") return s >= 2 && !(P.hedef.h === h); if (a === "es") return s >= 1 && (uzun ? f.on.length < 2 && s >= 2 : !f.on.length); if (a === "lf") return s >= 1 && (uzun ? f.ard.length < 2 && s >= 2 : !f.ard.length); if (a === "ard") return uzun && s >= 3; return false; };
    const yazHucre = (h, a) => { if (a === "kr") krBulundu = true; else if (a !== "T") { D[h][a] = true; yeni.push(h + a); } gunluk.push(istem(P, h, a).acik); };
    const ilerle = () => { yeni = []; let oto = 0; while (kuyruk.length && kendi(kuyruk[0])) { yazHucre(...kuyruk.shift()); oto++; } simdi = kuyruk[0] || null; if (!simdi) bitir(); return oto; };
    const bitir = () => { bitti = true; simdi = null; if (P.hedef.tur !== "sure") krBulundu = true; if (o.bitince) o.bitince(); };
    const dogru = () => { const [h, a] = simdi; say[a] = (say[a] || 0) + 1; const i = istem(P, h, a); yanlis = 0; girdi = ""; secim = []; const once = [h, a];
      if (o.rehber) { kuyruk.shift(); yazHucre(...once); const oto = ilerle(); if (!yeni.includes(once[0] + once[1])) yeni.push(once[0] + once[1]); mesaj = { ok: true, m: `${i.acik}${oto ? ` <span class="soluk">Kolay ${oto > 1 ? "hesapları" : "hesabı"} ben doldurdum.</span>` : ""}` }; }
      else { yeni = []; yazHucre(h, a); simdi = null; mesaj = { ok: true, m: i.acik }; }
      ciz();
      const sd = kok.parentElement && $("details[data-soru][open]", kok.parentElement); // ilk cevaptan sonra soru kapanır, tablo ve tuşlar ekrana sığar
      if (sd) { sd.open = false; $(".bc", kok).scrollIntoView({ block: "start" }); } };
    const kontrol = () => { if (!simdi) return; const i = istem(P, ...simdi); let v, ok; if (i.tur === "sayi") { if (girdi === "") return; v = +girdi; ok = v === i.dogru; } else { v = secim.filter((x) => x !== "yok"); if (!secim.length) return; ok = v.length === i.dogru.length && v.every((x) => i.dogru.includes(x)); }
      if (ok) return dogru(); yanlis++; mesaj = { ok: false, m: `${i.neden(v)}` }; girdi = ""; ciz(); };
    const goster = () => dogru();
    const tusla = (t) => { if (t === "sil") girdi = girdi.slice(0, -1); else if (girdi.length < 3) girdi += t; mesaj = mesaj && !mesaj.ok ? null : mesaj; ciz(); };
    function panel() {
      if (bitti) return `<div class="bc-panel bitti"><p class="bc-soru">${cevapMetni(P)}</p>${o.sonHTML || ""}<details><summary>Bütün hesaplar</summary><ol class="bc-gunluk">${gunluk.map((x) => `<li>${x}</li>`).join("")}</ol></details></div>`;
      const ms = mesaj ? `<p class="bc-mesaj ${mesaj.ok ? "ok" : "hata"}" role="status">${mesaj.m}</p>` : "";
      if (!simdi) return `<div class="bc-panel">${ms}<p class="bc-soru">${gunluk.length ? "Sıradaki kutuya dokun." : "Boş bir kutuya dokun ve doldur. Hangi sırayla gideceğine sen karar ver."}</p><button type="button" class="dugme ikincil kucuk" data-ipucu>Sırada ne var? İpucu ver</button></div>`;
      const [h, a] = simdi, i = istem(P, h, a), as = ASAMA[asamaNo(a)], ilk = o.rehber && as[2] && !(say[a] || (a === "ef" && say.es) || (a === "ls" && say.lf) || (a === "kr" && say.s));
      const gir = i.tur === "sayi" ? `<div class="bc-gir"><output class="bc-ekran" aria-label="Cevabın">${girdi || "&nbsp;"}</output><div class="bc-tuslar">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((x) => `<button type="button" data-t="${x}">${x}</button>`).join("")}<button type="button" data-t="sil" aria-label="Sil">⌫</button><button type="button" class="tamam" data-kontrol ${girdi === "" ? "disabled" : ""}>Tamam</button></div></div>`
        : `<div class="bc-harfler">${P.F.filter((x) => x.h !== h).map((x) => `<button type="button" data-h="${x.h}" aria-pressed="${secim.includes(x.h)}">${x.h}</button>`).join("")}${a === "ard" ? `<button type="button" data-h="yok" aria-pressed="${secim.includes("yok")}">Kimse</button>` : ""}<button type="button" class="tamam" data-kontrol ${secim.length ? "" : "disabled"}>Tamam</button></div>`;
      const sorulacak = o.rehber || o._ipucu ? i.soru : `<b>${h}</b> için <b>${(ALAN.find((x) => x[0] === a) || [])[1]}</b> kaç?`.replace("Ardıl</b> kaç?", "ardıl</b> kim?");
      return `<div class="bc-panel">${ms}${ilk ? `<p class="bc-neden">${as[2]}</p>` : ""}<p class="bc-soru">${sorulacak}</p>${gir}<div class="bc-alt">${!o.rehber && !o._ipucu ? `<button type="button" class="dugme ikincil kucuk" data-ac>İpucu</button>` : ""}<button type="button" class="dugme ikincil kucuk" data-goster>${yanlis ? "Cevabı göster" : "Bilmiyorum, göster"}</button></div></div>`;
    }
    function ciz() {
      const i = simdi && (o.rehber || o._ipucu) ? istem(P, ...simdi) : {}, kr = krBulundu ? P.kritik : [], no = bitti ? 5 : simdi ? asamaNo(simdi[1]) : -1;
      const od = document.activeElement && kok.contains(document.activeElement) ? document.activeElement.dataset : null;
      kok.innerHTML = `<section class="bc" aria-label="Birlikte çöz">${o.rehber ? `<ol class="bc-asama">${ASAMA.filter((_, j) => P.hedef.tur !== "sure" || j === 1 || j === 2).map((x) => { const j = ASAMA.indexOf(x); return `<li class="${j < no ? "gecti" : j === no ? "simdi" : ""}">${x[1]}</li>`; }).join("")}</ol>` : ""}
        ${sebeke(P, { dolu: D, simdi: simdi && simdi[0], ok: simdi && simdi[1] === "ard" && !yanlis ? [] : i.ok, kritik: kr })}
        <p class="bc-anahtar">Kutuda üst sıra ES ve EF, alt sıra LS ve LF.</p>
        ${tablo(P, { dolu: D, simdi: simdi && simdi[0] + simdi[1], isik: i.isik, yeni, kritik: kr, tikla: !o.rehber && !bitti })}
        ${panel()}${o.altHTML && !bitti ? o.altHTML : ""}</section>`;
      $$("[data-t]", kok).forEach((b) => (b.onclick = () => tusla(b.dataset.t)));
      $$("[data-h]", kok).forEach((b) => (b.onclick = () => { const x = b.dataset.h; if (x === "yok") secim = secim.includes("yok") ? [] : ["yok"]; else { secim = secim.filter((y) => y !== "yok"); secim = secim.includes(x) ? secim.filter((y) => y !== x) : [...secim, x]; } ciz(); }));
      $$("[data-kontrol]", kok).forEach((b) => (b.onclick = kontrol)); $$("[data-goster]", kok).forEach((b) => (b.onclick = goster));
      $$("[data-ac]", kok).forEach((b) => (b.onclick = () => { o._ipucu = true; ciz(); }));
      $$("[data-hucre]", kok).forEach((b) => (b.onclick = () => sec_(b.dataset.hucre.split(","))));
      $$("[data-ipucu]", kok).forEach((b) => (b.onclick = () => { const y = siradaki(); if (y) { sec_(y); o._ipucu = true; ciz(); } }));
      if (o.bagla) o.bagla(kok, { bitir: () => { bitir(); ciz(); } });
      if (od) { const y = Object.entries(od).map(([k, v]) => $(`[data-${k}${v ? `="${v}"` : ""}]`, kok)).find(Boolean); if (y && !y.disabled) y.focus({ preventScroll: true }); }
    }
    const siradaki = () => { const s = [...P.sira.flatMap((f) => [[f.h, "es"], [f.h, "ef"]]), ...P.F.map((f) => [f.h, "ard"]), ...P.sira.slice().reverse().flatMap((f) => [[f.h, "lf"], [f.h, "ls"]]), ...P.F.map((f) => [f.h, "s"])]; return s.find(([h, a]) => !D[h][a]); };
    const sec_ = ([h, a]) => { o._ipucu = false; girdi = ""; secim = []; yeni = []; const e = eksik(P, D, h, a); if (e) { simdi = null; mesaj = { ok: false, m: e }; } else { simdi = [h, a]; mesaj = null; } ciz(); };
    const tus = (e) => { if (!document.body.contains(kok) || !$(".bc", kok)) return document.removeEventListener("keydown", tus); if (!simdi || bitti || e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select")) return; const i = istem(P, ...simdi); if (i.tur === "sayi" && /^\d$/.test(e.key)) tusla(e.key); else if (i.tur === "sayi" && e.key === "Backspace") tusla("sil"); else if (e.key === "Enter" && !(e.target.closest("button, a") && !e.target.closest(".bc-tuslar"))) kontrol(); else return; e.preventDefault(); };
    document.addEventListener("keydown", tus);
    if (o.rehber) ilerle(); ciz();
    CPM.aktif = { beklenen: () => (simdi ? istem(P, ...simdi) : null), simdi: () => simdi, bitti: () => bitti, P };
  }

  // ---------- hikâyeli projeler ----------
  const HIKAYE = [
    ["Düğün hazırlığı", [["Salon tutma", ""], ["Davetli listesi", ""], ["Davetiye basımı", "AB"], ["Menü seçimi", "A"], ["Masa düzeni", "CD"]]],
    ["Ev taşıma", [["Ev tutma", ""], ["Eşya ayıklama", ""], ["Boya badana", "A"], ["Paketleme", "B"], ["Taşınma", "CD"]]],
    ["Mağaza açılışı", [["Dükkân kiralama", ""], ["Tadilat", "A"], ["Personel alımı", "A"], ["Ürün siparişi", "A"], ["Açılış", "BCD"]]],
    ["Şirketin internet sitesi", [["İhtiyaç analizi", ""], ["Tasarım", "A"], ["İçerik yazımı", "A"], ["Yazılım", "B"], ["Test", "CD"]]],
    ["Seminer düzenleme", [["Konu belirleme", ""], ["Konuşmacı bulma", "A"], ["Salon ayarlama", "A"], ["Afiş hazırlama", "B"], ["Duyuru", "BC"], ["Kayıt alma", "DE"]]],
    ["Yeni ürün çıkarma", [["Pazar araştırması", ""], ["Bütçe", ""], ["Ürün tasarımı", "A"], ["Fiyatlandırma", "AB"], ["Deneme üretimi", "C"], ["Satışa başlama", "DE"]]],
  ];
  function projeUret(kac, kosul) {
    for (let d = 0; d < 400; d++) { const [ad, F] = sec(HIKAYE.filter((x) => !kac || x[1].length <= kac)); const P = hesap(F.map(([a, on], i) => ({ h: "ABCDEF"[i], ad: a, on: on.split(""), t: R(1, 8) })));
      if (P.yollar.filter((y) => y.u === P.T).length !== 1 || !P.F.some((f) => f.s > 0) || new Set(P.F.map((f) => f.t)).size < P.F.length - 1) continue; if (kosul && !kosul(P)) continue; P.ad = ad; return P; }
  }
  const tabloSoru = (P) => `<div class="tablo-sar"><table class="veri"><thead><tr><th>Faaliyet</th><th>Öncül</th><th>Süre (hafta)</th></tr></thead><tbody>${P.F.map((f) => `<tr><td>${f.h}${f.ad ? ` · ${f.ad}` : ""}</td><td>${f.on.join(", ") || "-"}</td><td>${f.t}</td></tr>`).join("")}</tbody></table></div>`;
  function soruUret(turler, kac, kosul) {
    const P = projeUret(kac, kosul), tur = sec(turler), ad = P.F.filter((f) => f.s > 0), f = tur === "ls" || tur === "lf" ? sec(P.F.filter((x) => x.ard.length)) : sec(ad), k = f.s + R(-1, 3); let d, c = [], m;
    P.hedef = { tur, h: f.h, k: Math.max(1, k) }; const say = (x, y) => { d = String(x); c = y.map(String); }, isim = `${f.h} (${f.ad})`;
    if (tur === "bolluk") { m = `${isim} faaliyetinin bolluk zamanı kaç haftadır?`; say(f.s, [0, f.lf - f.es, f.t, P.T - f.ef, f.ls]); }
    if (tur === "ls") { m = `Proje gecikmesin isteniyorsa ${isim} en geç kaçıncı haftada başlamalıdır?`; say(f.ls, [f.es, f.lf, f.ef, P.T - f.t]); }
    if (tur === "lf") { m = `Proje gecikmesin isteniyorsa ${isim} en geç kaçıncı haftada bitmelidir?`; say(f.lf, [f.ef, f.ls, P.T, Math.max(...f.ard.map((a) => P.B[a].ls))]); }
    if (tur === "gecikme") { const g = P.hedef.k; m = `${isim} faaliyeti ${g} hafta gecikirse proje kaç hafta uzar?`; say(Math.max(0, g - f.s), [g, 0, f.s, g + f.s]); }
    if (tur === "sure") { m = "Proje en erken kaç haftada tamamlanır?"; say(P.T, [P.F.reduce((a, x) => a + x.t, 0), Math.max(...P.F.map((x) => x.t)), P.T - 1]); }
    if (tur === "kritik") { m = "Projenin kritik yolu hangisidir?"; const y = P.yollar.find((x) => x.u === P.T); d = y.y.join("–"); c = P.yollar.filter((x) => x !== y).map((x) => x.y.join("–")); const H = P.F.map((x) => x.h); c.push(H.join("–"), H.filter((x) => x !== H[1]).join("–"), H.slice(0, -2).concat(H.slice(-1)).join("–"), H.slice(1).join("–"), H.slice(0, 3).join("–")); }
    const s = [...new Set([d, ...c])].filter((x) => x === d || tur === "kritik" || +x >= 0).slice(0, 5); for (let i = 1; s.length < 5; i++) { const x = String(+d + (i % 2 ? 1 : -1) * Math.ceil(i / 2)); if (+x >= 0 && !s.includes(x)) s.push(x); }
    const sk = tur === "kritik" ? kar(s) : s.sort((a, b) => a - b);
    return { P, soru: `<p class="bc-hikaye"><b>${P.ad}</b> projesinin faaliyetleri aşağıdadır.</p>${tabloSoru(P)}<div class="soru-metin">${m}</div>`, sik: sk.map((x) => (tur === "kritik" ? x : x)), dogru: sk.indexOf(d) };
  }

  // ---------- bölüm sayfası ----------
  const ADIM = [
    ["neden", "Neden geriye gidiyoruz?", "2 dakikalık animasyon. LS ve LF'nin mantığı günlük bir örnekle"],
    ["1", "Birlikte çözelim", "Her adımda ne yapacağını söylerim, sen doldurursun"],
    ["2", "Yarı yarıya", "Tabloyu sen doldur, sırayı sen seç. Takılınca ipucu iste"],
    ["3", "Tek başına", "Sınavdaki gibi: tablo, soru, 5 şık. Kâğıda çöz, sonra karşılaştır"],
    ["tip", "Bu hangi tip?", "Beş soru biçimini tanı, ilk hamleyi seç"],
    ["kisayol", "Kısa yol", "Geri hesap yapmadan bolluk bulma ve sağlama"],
  ];
  // api: {oku, yaz, isaret() bölüm adımını bitir, sorular: [soru], soruHTML(q), film: "#izle/..."}
  const ilerleme = (api) => { const i = api.oku("birlikte", {}); if (api.oku("izle", {})[api.film]) i.neden = i.neden || 1; return i; };
  function liste(api) {
    const il = ilerleme(api), sirada = ADIM.find(([id]) => !il[id]);
    return `<ol class="yol bc-yol">${ADIM.map(([id, ad, alt], i) => `<li><a href="${id === "neden" ? "#izle/" + api.film : "#birlikte/" + id}" class="${il[id] ? "tamam" : sirada && sirada[0] === id ? "simdi" : ""}"><span class="yno">${il[id] ? "✓" : i + 1}</span><span><span class="yad">${ad}</span>${sirada && sirada[0] === id ? '<span class="etiket-simdi">sıradaki</span>' : ""}<br><span class="yalt">${alt}</span></span><span class="ysag">${il[id] && id !== "neden" ? `${il[id]} kez` : ""}</span></a></li>`).join("")}</ol>
      <h2>Sitedeki sorularla</h2><p class="soluk">Konu testi ve denemelerdeki tablolu sorular. Birini seç, aynı tabloyu birlikte dolduralım.</p>
      <ul class="satirlar">${api.sorular.map((q) => { const P = oku(q); return `<li><a class="satir" href="#birlikte/soru/${q.id}"><span><span class="ad">${{ sure: "Proje süresi", kritik: "Kritik yol" }[P.hedef.tur] || `${NIN(P.hedef.h)} bolluğu`} · ${P.F.length} faaliyet</span><br><span class="alt">${api.kaynak(q)}</span></span><span class="sag">Birlikte çöz</span></a></li>`; }).join("")}</ul>`;
  }
  function sayfa(kok, alt, alt2, api) {
    const bas = (ad, acik) => `<a class="geri-link" href="#birlikte">← Birlikte Çöz</a><h1>${ad}</h1>${acik ? `<p class="soluk">${acik}</p>` : ""}<div data-ic></div>`;
    const arti = (id) => { const i = api.oku("birlikte", {}); i[id] = (i[id] || 0) + 1; api.yaz("birlikte", i); if (i[1] && i[2] && i[3]) api.isaret(); api.menu(); };
    const sikHTML = (s, cev) => `<ul class="secenekler">${s.sik.map((x, j) => `<li><button class="secenek ${cev === undefined ? "" : j === s.dogru ? "dogru-sik" : j === cev ? "yanlis-sik" : ""}" data-sik="${j}" ${cev !== undefined ? "disabled" : ""}><span class="harf">${"ABCDE"[j]})</span><span class="metin">${x}${/^\d+$/.test(x) ? "" : ""}</span></button></li>`).join("")}</ul>`;
    if (!alt) { kok.innerHTML = `<h1>Birlikte Çöz: bolluk ve kritik yol</h1><p class="soluk">ES, EF, LS, LF sorularını adım adım, destek azalarak öğren. Yukarıdan aşağıya git.</p>${liste(api)}`; return; }
    if (alt === "soru") { const q = api.sorular.find((x) => x.id === alt2); if (!q) { location.hash = "#birlikte"; return; } const P = oku(q);
      kok.innerHTML = bas("Birlikte çöz", "") + ""; const ic = $("[data-ic]", kok); ic.innerHTML = `<details class="kutu bc-sorukutu" data-soru open><summary>Soru</summary>${api.soruHTML(q)}</details><div data-coz></div>`;
      coz($("[data-coz]", ic), P, { rehber: true, bitince: () => arti("1"), sonHTML: `<p>Doğru şık: <b>${"ABCDE"[q.dogru]}) ${q.secenekler[q.dogru]}</b></p><div class="dugmeler"><a class="dugme" href="#birlikte/3">Benzerini tek başına çöz</a><a class="dugme ikincil" href="#birlikte">Listeye dön</a></div>` }); return; }
    if (alt === "1") { kok.innerHTML = bas("Birlikte çözelim", "Sayı istenince tuşlara bas. Kolay toplama ve çıkarmaları iki kez yaptıktan sonra ben doldururum."); const yeni = () => { const s = soruUret(["bolluk"], 5, (P) => P.F.some((f) => f.ard.length > 1 && new Set(f.ard.map((a) => P.B[a].ls)).size > 1)); const ic = $("[data-ic]", kok);
        ic.innerHTML = `<details class="kutu bc-sorukutu" data-soru open><summary>Soru</summary>${s.soru}</details><div data-coz></div>`; coz($("[data-coz]", ic), s.P, { rehber: true, bitince: () => arti("1"), sonHTML: `<div class="dugmeler"><a class="dugme fosfor-d" href="#birlikte/2">Sıradaki: Yarı yarıya</a><button class="dugme ikincil" data-yeni>Bir tane daha</button></div>`, bagla: (k) => { const y = $("[data-yeni]", k); if (y) y.onclick = () => { yeni(); window.scrollTo({ top: 0 }); }; } }); }; yeni(); return; }
    if (alt === "2") { kok.innerHTML = bas("Yarı yarıya", "Bütün tabloyu doldurman gerekmiyor; soruya yetecek kadarını doldur, sonra şıkkı seç."); const yeni = () => { const s = soruUret(["bolluk", "bolluk", "ls", "lf"], 5); const ic = $("[data-ic]", kok); let yn = null;
        ic.innerHTML = `<details class="kutu bc-sorukutu" data-soru open><summary>Soru</summary>${s.soru}</details><div data-coz></div>`;
        const o = { rehber: false, altHTML: `<div class="kutu bc-cevap"><h3>Cevabın</h3>${sikHTML(s)}<p class="bc-mesaj hata" data-yn hidden></p></div>`, sonHTML: "", bagla: (k, m) => { $$("[data-sik]", k).forEach((b) => { if (yn && yn.has(+b.dataset.sik)) { b.classList.add("yanlis-sik"); b.disabled = true; } b.onclick = () => { if (+b.dataset.sik === s.dogru) { arti("2"); m.bitir(); } else { yn = yn || new Set(); yn.add(+b.dataset.sik); b.classList.add("yanlis-sik"); b.disabled = true; const p = $("[data-yn]", k); p.hidden = false; p.textContent = "Bu değil. Tabloda bu soru için gereken kutuları kontrol et."; } }; }); const y = $("[data-yeni]", k); if (y) y.onclick = () => { yeni(); window.scrollTo({ top: 0 }); }; } };
        o.sonHTML = `<p>Doğru şık: <b>${"ABCDE"[s.dogru]}) ${s.sik[s.dogru]}</b></p><div class="dugmeler"><a class="dugme fosfor-d" href="#birlikte/3">Sıradaki: Tek başına</a><button class="dugme ikincil" data-yeni>Bir tane daha</button></div>`; CPM.testSoru = s; coz($("[data-coz]", ic), s.P, o); }; yeni(); return; }
    if (alt === "3") { kok.innerHTML = bas("Tek başına", "Kâğıda tabloyu çiz, çöz, şıkkı seç. Sonra dolu tabloyla karşılaştır."); let d = 0, t = 0; const yeni = () => { const s = soruUret(["bolluk", "kritik", "sure", "ls", "lf", "gecikme"], 6); const ic = $("[data-ic]", kok); CPM.testSoru = s;
        const ciz = (cev) => { const dolu = {}; s.P.F.forEach((f) => (dolu[f.h] = { es: 1, ef: 1, ard: 1, ls: 1, lf: 1, s: 1 }));
          ic.innerHTML = `<div class="ilerleme-yazi"><span>${t ? `${d} / ${t} doğru` : "Başlayalım"}</span></div><article class="kutu">${s.soru}${sikHTML(s, cev)}${cev === undefined ? "" : `<div class="geri ${cev === s.dogru ? "" : "yanlis"}" role="status"><h3>${cev === s.dogru ? "Doğru." : "Yanlış."} Cevap ${"ABCDE"[s.dogru]}) ${s.sik[s.dogru]}</h3><p>${cevapMetni(s.P)}</p></div>${sebeke(s.P, { dolu, kritik: s.P.kritik })}${tablo(s.P, { dolu, kritik: s.P.kritik, isik: s.P.hedef.tur === "bolluk" || s.P.hedef.tur === "gecikme" ? [s.P.hedef.h + "es", s.P.hedef.h + "ls", s.P.hedef.h + "s"] : ["ls", "lf"].includes(s.P.hedef.tur) ? [s.P.hedef.h + s.P.hedef.tur] : [] })}`}</article>
          <div class="dugmeler">${cev === undefined ? "" : `<button class="dugme" data-yeni>Yeni soru</button>`}<button class="dugme ${cev !== undefined && cev !== s.dogru ? "fosfor-d" : "ikincil"}" data-birlikte>${cev === undefined ? "Takıldım, birlikte çözelim" : "Bu soruyu birlikte çözelim"}</button></div><div data-coz></div>`;
          $$("[data-sik]", ic).forEach((b) => (b.onclick = () => { const c = +b.dataset.sik; t++; if (c === s.dogru) { d++; arti("3"); } ciz(c); })); const y = $("[data-yeni]", ic); if (y) y.onclick = () => { yeni(); window.scrollTo({ top: 0 }); };
          $("[data-birlikte]", ic).onclick = (e) => { e.target.remove(); const c = $("[data-coz]", ic); coz(c, s.P, { rehber: true }); c.scrollIntoView({ behavior: "smooth" }); }; }; ciz(); }; yeni(); return; }
    if (alt === "tip") return tipSayfa(kok, bas, +alt2 || 0, arti);
    if (alt === "kisayol") return kisayol(kok, bas, arti);
    location.hash = "#birlikte";
  }

  // ---------- bu hangi tip? ----------
  const t1 = () => { const es = R(3, 14), t = R(2, 8), s = R(1, 5), ls = es + s; return sec([
    { m: `Bir işin süresi ${t} haftadır. İşe en erken ${es}., en geç ${ls}. haftada başlanabilmektedir. İş en geç kaçıncı haftada bitmelidir?`, d: ls + t, c: `LF = LS + süre = ${ls} + ${t} = ${ls + t}` },
    { m: `Bir işin süresi ${t} haftadır. İşe en erken ${es}., en geç ${ls}. haftada başlanabilmektedir. İşin bolluk zamanı kaç haftadır?`, d: s, c: `S = LS − ES = ${ls} − ${es} = ${s}. Süre burada kullanılmaz.` },
    { m: `Bir faaliyet için EF = ${es + t} ve LF = ${ls + t} bulunmuştur. Bu faaliyet projeyi uzatmadan en çok kaç hafta gecikebilir?`, d: s, c: `S = LF − EF = ${ls + t} − ${es + t} = ${s}` },
    { m: `Bolluk zamanı ${s} hafta olan bir iş en erken ${es}. haftada başlayabiliyor. Bu iş en geç kaçıncı haftada başlamalıdır?`, d: ls, c: `S = LS − ES, öyleyse LS = ES + S = ${es} + ${s} = ${ls}` }]); };
  const uc = (a, b) => { const x = kar(Array.from({ length: b - a + 1 }, (_, i) => a + i)); return x.slice(0, 3); };
  const t2 = () => { const e = uc(8, 20), t = R(2, 8), mk = Math.max(...e); return sec([{ m: `Öncülleri B (EF = ${e[0]}), C (EF = ${e[1]}) ve D (EF = ${e[2]}) olan, ${t} hafta süren F faaliyeti en erken kaçıncı haftada biter?`, d: mk + t, c: `ES = maks (${e.join(", ")}) = ${mk}; EF = ${mk} + ${t} = ${mk + t}` }, { m: `Boya, elektrik ve su tesisatı işleri en erken sırayla ${e.join("., ")}. haftada bitiyor. Üçü de bitmeden başlayamayan mobilya montajı en erken kaçıncı haftada başlar?`, d: mk, c: `Üçünü de bekler: maks (${e.join(", ")}) = ${mk}` }]); };
  const t3 = () => { const e = uc(14, 28), t = R(2, 8), mn = Math.min(...e); return sec([{ m: `Ardılları G (LS = ${e[0]}), H (LS = ${e[1]}) ve I (LS = ${e[2]}) olan, ${t} hafta süren F faaliyeti en geç kaçıncı haftada başlamalıdır?`, d: mn - t, c: `LF = min (${e.join(", ")}) = ${mn}; LS = ${mn} − ${t} = ${mn - t}` }, { m: `Bir tasarım işi bitmeden baskı, montaj ve tanıtım başlayamıyor. Bunlar en geç sırayla ${e.join("., ")}. haftada başlamalı. Tasarım en geç kaçıncı haftada bitmelidir?`, d: mn, c: `Hiçbiri gecikmesin: min (${e.join(", ")}) = ${mn}` }]); };
  const t4 = () => { const s = soruUret(["bolluk", "sure"], 5); return { m: s.soru, P: s.P }; };
  const t5 = () => { const a = R(1, 3), b = a + R(2, 4), d = R(1, 2), c = d + R(1, 4), e = R(3, 8), S = [["A", a, 0], ["B", b, 0], ["C", c, b], ["D", d, b], ["E", e, b + c]], tb = `<div class="tablo-sar"><table class="veri"><thead><tr><th>Faaliyet</th><th>Süre</th><th>ES</th><th>EF</th></tr></thead><tbody>${S.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td></td></tr>`).join("")}</tbody></table></div>`;
    return sec([{ m: `${tb}Projenin beklenen tamamlanma süresi kaç haftadır?`, d: b + c + e, c: `EF'ler: ${S.map((r) => r[1] + r[2]).join(", ")}. En büyüğü ${b + c + e}.` }, { m: `${tb}E faaliyetinin öncüllerinden biri kesinlikle hangisidir?`, harf: ["A", "B", "C", "D"], d: "C", c: `E ${b + c}. haftada başlıyor. EF'si tam ${b + c} olan C (${b} + ${c}); E onun bitmesini beklemiş. 2025-26 finalinin 3. sorusu böyleydi.` }]); };
  function tipSayfa(kok, bas, ac, arti) {
    kok.innerHTML = bas("Bu hangi tip?", "Soruyu çözmeden önce verilenlere bak. Verilen bilgi, ilk hamleyi söyler."); const ic = $("[data-ic]", kok);
    const kart = `<details class="kutu bc-tipler" ${ac ? "open" : ""}><summary>5 tip ve ilk hamleleri</summary><ol>${TIPLER.map((t, i) => `<li class="${ac === i + 1 ? "secili" : ""}"><b>${t[0]}</b><br><span class="soluk">Nasıl tanırsın: ${t[1]}</span><br>İlk hamle: ${t[2]}</li>`).join("")}</ol></details>`;
    const L = kar([[1, t1], [2, t2], [3, t3], [4, t4], [5, t5]]).map(([no, u]) => Object.assign({ no }, u())); let i = 0, d = 0;
    const ciz = (c, g, son, ilkDogru) => { // c: seçilen tip, g: girilen sayı
      if (i >= L.length) { arti("tip"); ic.innerHTML = `<div class="kutu"><h3>${d} / 5 tipi ilk denemede tanıdın</h3><p>${d === 5 ? "Artık sorunun hangi yoldan çözüleceğini görüyorsun." : "Yanlış tanıdığın tipin ipucunu yukarıdaki listeden bir kez daha oku."}</p><div class="dugmeler"><button class="dugme" data-yeni>Yeni 5 soru</button><a class="dugme ikincil" href="#birlikte">Listeye dön</a></div></div>${kart}`; $("[data-yeni]", ic).onclick = () => tipSayfa(kok, bas, 0, arti); return; }
      const q = L[i], bil = c === q.no; CPM.testTip = q;
      ic.innerHTML = `<div class="ilerleme-yazi"><span>Soru ${i + 1} / 5</span><span>${d} doğru</span></div><article class="kutu"><div class="soru-metin">${q.m}</div></article>
        <div class="kutu"><h3>1. Bu hangi tip?</h3><div class="bc-tipsec">${TIPLER.map((t, j) => `<button type="button" class="secenek ${c === j + 1 ? (bil ? "dogru-sik" : "yanlis-sik") : ""}" data-tip="${j + 1}" ${bil ? "disabled" : ""}><span class="metin">${t[0]}</span></button>`).join("")}</div>
        ${c && !bil ? `<p class="bc-mesaj hata" role="status">Verilenlere bir daha bak. ${TIPLER[c - 1][0]} tipinde şunu görürdün: ${TIPLER[c - 1][1]}</p>` : ""}
        ${bil ? `<p class="bc-mesaj ok">Evet. İlk hamle: ${TIPLER[q.no - 1][2]}</p>` : ""}</div>
        ${bil ? `<div class="kutu"><h3>2. Şimdi çöz</h3>${q.P ? `<p>Bu tip uzun yoldur. Birlikte dolduralım ya da kâğıda çözüp geç.</p><div class="dugmeler"><button class="dugme" data-uzun>Birlikte çöz</button><button class="dugme ikincil" data-gec>Geç</button></div><div data-coz></div>`
          : son !== undefined ? `<p class="bc-mesaj ${son ? "ok" : "hata"}" role="status">${son ? "Doğru." : `Cevap ${q.d}.`} ${q.c}</p><button class="dugme" data-gec>Sonraki</button>`
          : q.harf ? `<div class="bc-harfler">${q.harf.map((x) => `<button type="button" data-hv="${x}">${x}</button>`).join("")}</div>` : `<form class="dugmeler" data-f><input class="girdi" name="v" inputmode="numeric" autocomplete="off" style="width:6em" aria-label="Cevabın"><button class="dugme">Tamam</button></form>`}</div>` : ""}${kart}`;
      $$("[data-tip]", ic).forEach((b) => (b.onclick = () => { const x = +b.dataset.tip; if (x === q.no && ilkDogru !== false) d++; ciz(x, undefined, undefined, x === q.no ? ilkDogru : false); }));
      const f = $("[data-f]", ic); if (f) { f.onsubmit = (e) => { e.preventDefault(); const v = f.v.value.trim(); if (v === "") return; ciz(c, v, +v === q.d, ilkDogru); }; f.v.focus({ preventScroll: true }); }
      $$("[data-hv]", ic).forEach((b) => (b.onclick = () => ciz(c, b.dataset.hv, b.dataset.hv === q.d, ilkDogru)));
      const gc = $("[data-gec]", ic); if (gc) gc.onclick = () => { i++; ciz(); window.scrollTo({ top: 0 }); }; const uz = $("[data-uzun]", ic); if (uz) uz.onclick = () => { uz.remove(); coz($("[data-coz]", ic), q.P, { rehber: true }); $("[data-gec]", ic).textContent = "Sonraki"; };
    }; ciz();
  }

  // ---------- kısa yol: bolluk = proje süresi − faaliyetten geçen en uzun yol ----------
  function kisayol(kok, bas, arti) {
    kok.innerHTML = bas("Kısa yol", "Bolluk = proje süresi − o faaliyetten geçen <b>en uzun</b> yol. Geri hesap yapmadan aynı sonucu verir."); const ic = $("[data-ic]", kok), P = projeUret(6, (p) => p.F.some((f) => f.s > 0)), f = sec(P.F.filter((x) => x.s > 0)), ad = (y) => y.y.join("–"), gec = P.yollar.filter((y) => y.y.includes(f.h)), en = Math.max(...gec.map((y) => y.u));
    P.hedef = { tur: "bolluk", h: f.h }; CPM.testYol = { T: P.T, en, s: f.s }; let as = 0, ms = null; const Y = kar(P.yollar);
    const ciz = () => { const top = (y) => y.y.map((h) => P.B[h].t).join(" + ") + " = " + y.u;
      ic.innerHTML = `<article class="kutu"><p class="bc-hikaye"><b>${P.ad}</b></p><div class="soru-metin">${f.h} (${f.ad}) faaliyetinin bolluk zamanı kaç haftadır?</div></article>${sebeke(P, { isik: as ? [f.h] : [], kritik: as ? P.kritik : [] })}
        <div class="kutu"><h3>Baştan sona bütün yollar</h3><div class="bc-yollar">${Y.map((y, j) => `<button type="button" class="secenek ${as > 1 && y.y.includes(f.h) && y.u === en ? "dogru-sik" : ""}" data-y="${j}" ${as > 1 || (as === 1 && !y.y.includes(f.h)) ? "disabled" : ""}><span class="metin"><b>${ad(y)}</b> &nbsp; ${top(y)}</span></button>`).join("")}</div>
        ${ms ? `<p class="bc-mesaj ${ms[0] ? "ok" : "hata"}" role="status">${ms[1]}</p>` : ""}
        <p class="bc-soru">${as === 0 ? "1. En uzun yolu seç. O, kritik yoldur ve proje süresini verir." : as === 1 ? `2. Şimdi yalnızca <b>${f.h}</b> geçen yollara bak. En uzunu hangisi?` : as === 2 ? `3. ${P.T} − ${en} kaç eder?` : `${NIN(f.h)} bolluğu <b>${f.s} hafta</b>.`}</p>
        ${as === 2 ? `<form class="dugmeler" data-f><input class="girdi" name="v" inputmode="numeric" autocomplete="off" style="width:6em" aria-label="Cevabın"><button class="dugme">Tamam</button></form>` : ""}
        ${as === 3 ? `<p>Neden? ${f.h} kendi yolunda ${en} hafta ister, proje ise ${P.T} hafta. Aradaki ${f.s} hafta ${NIN(f.h)} boşluğudur. Tabloyla da aynı: LS − ES = ${f.ls} − ${f.es} = ${f.s}.</p><div class="dugmeler"><button class="dugme" data-yeni>Bir tane daha</button><a class="dugme ikincil" href="#birlikte">Listeye dön</a></div>` : ""}</div>
        <div class="not">Bu yöntem kitapta açıkça yazmaz; kitabın ES, LS ve kritik yol tanımlarından çıkar (B5 s. 7, 10–11). Sınavda yollar azsa hızlıdır; yollar çoksa tabloyu kullan.</div>`;
      $$("[data-y]", ic).forEach((b) => (b.onclick = () => { const y = Y[+b.dataset.y]; if (as === 0) { if (y.u === P.T) { as = 1; ms = [1, `Proje süresi ${P.T} hafta.`]; } else ms = [0, `${ad(y)} ${y.u} hafta. Daha uzunu var.`]; } else if (y.u === en) { as = 2; ms = [1, `${ad(y)}: ${en} hafta.`]; } else ms = [0, `${NIN(f.h)} geçtiği daha uzun bir yol var. En uzununu almazsan bolluğu fazla bulursun.`]; ciz(); }));
      const F = $("[data-f]", ic); if (F) { F.onsubmit = (e) => { e.preventDefault(); if (F.v.value.trim() === "") return; if (+F.v.value === f.s) { as = 3; ms = null; arti("kisayol"); } else ms = [0, `Proje süresinden çıkar: ${P.T} − ${en}.`]; ciz(); }; F.v.focus({ preventScroll: true }); }
      const yn = $("[data-yeni]", ic); if (yn) yn.onclick = () => { kisayol(kok, bas, arti); window.scrollTo({ top: 0 }); }; }; ciz();
  }

  const CPM = (window.CPM = { oku, hesap, tip, TIPLER, coz, sayfa, liste, sebeke, soruUret, projeUret, aktif: null });
})();
