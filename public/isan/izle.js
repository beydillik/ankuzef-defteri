/* Veri ve İş Analitiği — İzleyerek çöz (elle yazılır; motor: ../ortak/izle.js, test: araclar/test/izle.py)
   Bölüm 4 ve 5: her sayısal soru türünden bir çözüm. Yöntem ve formüller kitaptaki gibi (B4 s. 6–38, B5 s. 9–28). */
(() => {
  "use strict";
  const OK_UC = `<defs><marker id="izok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path class="ok-uc" d="M0 0L10 5L0 10z"/></marker><marker id="izokk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="ok-uc" d="M0 0L10 5L0 10z"/></marker></defs>`;
  const svg = (y, ad, ic) => `<svg viewBox="0 0 400 ${y}" role="img" aria-label="${ad}">${OK_UC}${ic}</svg>`;

  // ---------- şebeke (2. ve 3. çözüm): 2025-26 Final S3'ün süreleri ve ES'leri; öncüller o tabloya uyacak biçimde eklendi ----------
  const W = 104, YER = { A: [6, 8], B: [6, 163], C: [148, 112], D: [148, 214], E: [290, 112] }, SURE = { A: 2, B: 5, C: 4, D: 1, E: 7 };
  const merkez = (f, h) => { const [x, y] = YER[f]; return { ES: [x + 35, y + 13], EF: [x + 87, y + 13], LS: [x + 35, y + 63], LF: [x + 87, y + 63] }[h]; };
  // hücre: {g: görünme adımı, gec, v: fosfor adımları, soru: "?" adımları}
  function hucre(f, h, deger, o) {
    const [x, y] = YER[f], sol = h === "ES" || h === "LS", ust = h[0] === "E"; const X = x + (sol ? 0 : 52), Y = y + (ust ? 0 : 50), [mx, my] = merkez(f, h);
    return `<g class="hucre"${o.v ? ` data-v="${o.v}"` : ""}><rect x="${X}" y="${Y}" width="52" height="26"/><text class="kucuk-y" x="${X + 4}" y="${Y + 17}">${h}</text>
      <text class="sayi orta" x="${mx}" y="${my + 6}" data-g="${o.g}"${o.gec ? ` data-gec="${o.gec}"` : ""}>${deger}</text>${o.soru ? `<text class="sayi orta" x="${mx}" y="${my + 6}" data-g="${o.soru}">?</text>` : ""}</g>`;
  }
  const serit = (f, s) => { const [x, y] = YER[f]; return `<g class="ad-serit"${s ? ` data-s="${s}"` : ""}><rect x="${x}" y="${y + 26}" width="${W}" height="24"/><text class="orta" x="${x + W / 2}" y="${y + 43}">${f} · ${SURE[f]} hafta</text></g>`; };
  function oklar(H, kritik) {
    const m = (f) => YER[f][1] + H / 2, y = { AE: `M110 ${m("A")}H342V${YER.E[1] - 1}`, BC: `M110 ${m("B")}L147 ${m("C")}`, BD: `M110 ${m("B")}L147 ${m("D")}`, CE: `M252 ${m("C")}H289`, DE: `M252 ${m("D")}H342V${YER.E[1] + H + 1}` };
    return Object.entries(y).map(([k, d]) => `<g class="kenar"${kritik && kritik[k] ? ` data-s="${kritik[k]}"` : ""}><path class="ok" d="${d}" marker-end="url(#izok)"/></g>`).join("");
  }
  const ucan = (n, a, b, adim) => { const [x1, y1] = merkez(...a), [x2, y2] = merkez(...b); return `<g class="ucan" data-g="${adim}" style="--x1:${x1}px;--y1:${y1}px;--x2:${x2}px;--y2:${y2}px"><rect x="-15" y="-13" width="30" height="26" rx="13"/><text class="sayi orta" y="6">${n}</text></g>`; };
  const TABLO = { basliklar: ["Faaliyet", "Öncül", "Süre (hafta)"], satirlar: [["A", "-", "2"], ["B", "-", "5"], ["C", "B", "4"], ["D", "B", "1"], ["E", "A, C, D", "7"]] };
  const SAYI_NOT = "Süreler 2025-26 Güz Final S3'ün tablosundan. O soruda öncüller verilmemişti; öncül sütununu tabloya uyacak biçimde biz ekledik.";

  // ---------- 1. Gantt ----------
  const gx = (t) => 34 + t * 17.4;
  const cubuk = [[0, 4, "1"], [4, 8, "2"], [12, 4, "3"], [16, 3, "5"], [19, 1, "5"]];
  const gantt = svg(262, "Kritik faaliyetlerin uç uca eklendiği Gantt şeması",
    [0, 4, 8, 12, 16, 20].map((t) => `<path class="kesik" opacity=".45" d="M${gx(t)} 8V222"/><text class="orta kucuk-y" x="${gx(t)}" y="238">${t}</text>`).join("") +
    `<path class="cizgi" d="M${gx(0)} 222H392"/><text class="orta kucuk-y" x="${gx(10)}" y="256">Hafta</text>` +
    cubuk.map(([b, s, g], i) => `<text class="kucuk-y" x="2" y="${29 + i * 32}">K${i + 1}</text><rect class="kritik-c uza" data-g="${g}-"${i === 4 ? ' data-gec="800"' : ""} x="${gx(b)}" y="${12 + i * 32}" width="${s * 17.4}" height="24"/><text class="beyaz orta" data-g="${g}-" data-gec="${i === 4 ? 1300 : 600}" x="${gx(b + s / 2)}" y="${29 + i * 32}">${s}</text>` +
      (i ? `<path class="kesik" data-g="${g}-" d="M${gx(b)} ${36 + (i - 1) * 32}V${12 + i * 32}"/>` : "")).join("") +
    `<text class="sayi" data-g="4" x="${gx(16) + 8}" y="${29 + 3 * 32}">?</text>` +
    `<g data-g="6-"><text class="kucuk-y" x="2" y="${29 + 5 * 32}">X</text><rect class="gri-c" x="${gx(4)}" y="${12 + 5 * 32}" width="${5 * 17.4}" height="24"/><rect class="bolluk-c" x="${gx(9)}" y="${12 + 5 * 32}" width="${3 * 17.4}" height="24"/><text class="beyaz orta" x="${gx(6.5)}" y="${29 + 5 * 32}">5</text><text class="kucuk-y" x="${gx(12) + 6}" y="${29 + 5 * 32}">3 hafta bolluk (örnek)</text></g>`);

  // ---------- 4. PERT beklenen süre: 6 sütun, ortalama 13 ----------
  const U = 8.5, TB = 196, kx = (i) => 24 + i * 60;
  const PD = [6, 14, 14, 14, 14, 16], ORT = 13;
  let dolu = 6;
  const pert = svg(244, "a, dört kez m ve b sütunlarının ortalaması", PD.map((v, i) => {
    const c = i === 0 ? "a-c" : i === 5 ? "b-c" : "m-c", g = i > 1 && i < 5 ? "1-" : "0-", taban = Math.min(v, ORT), ek = v - ORT; let r = "";
    if (ek > 0) { r = `<rect class="${c} buyu" data-g="${g}" data-gec="${i * 90}" data-kay="6-|${kx(0) - kx(i)},${(v - dolu - ek) * U}" x="${kx(i)}" y="${TB - v * U}" width="52" height="${ek * U}"/>`; dolu += ek; }
    // kayan parçada .buyu dönüşümü ile data-kay çakışmasın diye sarmala
    r = r.replace(/ data-kay="([^"]+)"/, "").replace(/^<rect/, `<g data-kay="${(r.match(/data-kay="([^"]+)"/) || [])[1]}"><rect`) + (r ? "</g>" : "");
    return `<rect class="${c} buyu" data-g="${g}" data-gec="${i * 90}" x="${kx(i)}" y="${TB - taban * U}" width="52" height="${taban * U}"/>${r}<text class="beyaz orta" data-g="${g}" data-gec="${i * 90 + 300}" x="${kx(i) + 26}" y="${TB - 10}" style="font-size:17px">${v}</text>`;
  }).join("") + `<path class="cizgi" d="M14 ${TB}H386"/>
    <text class="orta" x="${kx(0) + 26}" y="214">a</text><text class="orta kucuk-y" x="${kx(0) + 26}" y="230">iyimser</text>
    <text class="orta" data-g="0" x="${kx(1) + 26}" y="214">m</text><text class="orta kucuk-y" data-g="0" x="${kx(1) + 26}" y="230">genellikle</text>
    <g data-g="1-"><path class="cizgi" d="M${kx(1)} 201v5H${kx(4) + 52}v-5"/><text class="orta" x="${(kx(1) + kx(4) + 52) / 2}" y="224">m, dört kez</text></g>
    <text class="orta" x="${kx(5) + 26}" y="214">b</text><text class="orta kucuk-y" x="${kx(5) + 26}" y="230">kötümser</text>
    <g data-g="5-"><path class="ort" d="M14 ${TB - ORT * U}H386"/><text class="sayi" x="14" y="${TB - 16.4 * U}">μ = 13</text></g>`);

  // ---------- 5. varyans / standart sapma ----------
  const vx = (t) => 32 + (t - 3) * 14;
  const nokta = (t, ad, alt, sinif, s) => `<g${s ? ` data-s="${s}"` : ""}><circle class="${sinif}" cx="${vx(t)}" cy="70" r="7"/><text class="sayi orta" x="${vx(t)}" y="50">${t}</text><text class="orta kucuk-y" x="${vx(t)}" y="32">${ad}</text></g>`;
  const sapma = svg(226, "a ile b arasındaki uzaklığın altıya bölünmesi", `<path class="cizgi" d="M18 70H384"/>` +
    nokta(3, "a · iyimser", "", "a-c") + nokta(20, "m", "", "m-c", "2-:silik") + nokta(27, "b · kötümser", "", "b-c").replace(/<text class="orta kucuk-y" x="368"/, '<text class="orta kucuk-y" x="362"') +
    `<g data-g="2"><path class="cizgi" d="M${vx(3)} 92H${vx(27)}" marker-end="url(#izok)" marker-start="url(#izokk)"/><text class="sayi orta" x="200" y="114">27 − 3 = 24</text></g>` +
    Array.from({ length: 6 }, (_, i) => `<g data-g="3-" data-gec="${i * 160}"><rect class="fos" x="${vx(3 + i * 4)}" y="82" width="56" height="26"/><text class="sayi orta" x="${vx(5 + i * 4)}" y="101" style="fill:#1f2a44">4</text></g>`).join("") +
    `<g data-g="3-" data-gec="1000"><path class="cizgi" d="M32 114v5h56v-5"/><text class="sayi" x="32" y="138">σ = 4</text></g>
     <g data-g="4-">${Array.from({ length: 16 }, (_, i) => `<rect class="alan" x="${232 + (i % 4) * 16}" y="${132 + Math.floor(i / 4) * 16}" width="16" height="16" stroke="var(--vurgu)"/>`).join("")}<text class="kucuk-y orta" x="264" y="211">4 × 4 = 16 kare</text><text class="sayi" x="308" y="170">σ² = 16</text></g>`);

  // ---------- 6. güven aralığı ----------
  const ax = (t) => 200 + (t - 20) * 21, cy = (t) => 150 - 112 * Math.exp(-((t - 20) ** 2) / 18);
  const egri = (a, b) => { let d = ""; for (let t = a; t <= b + 1e-9; t += (b - a) / 40) d += `${d ? "L" : "M"}${ax(t).toFixed(1)} ${cy(t).toFixed(1)}`; return d; };
  const aralik = svg(228, "Projenin süresinin yüzde 95 güven aralığı", `
    <path class="alan" data-g="4-" d="${egri(14.12, 20)}V150H${ax(14.12)}Z"/><path class="alan" data-g="5-" d="${egri(20, 25.88)}V150H${ax(20)}Z"/>
    <path class="cizgi" d="${egri(11.5, 28.5)}"/><path class="cizgi" d="M14 150H386"/>
    <path class="kesik" d="M200 38V150"/><text class="sayi orta" x="200" y="171">20</text><text class="orta kucuk-y" x="200" y="187">μ</text>
    <g data-g="2"><path class="cizgi" d="M200 90H${ax(23)}" marker-end="url(#izok)"/><text class="sayi" x="${ax(23) + 8}" y="88">σ = 3</text></g>
    <text class="sayi" data-g="5-" x="208" y="126">%95</text>
    <g data-g="4-"><path class="cizgi" d="M200 204H${ax(14.12) + 2}" marker-end="url(#izok)"/><text class="orta" x="${ax(17.06)}" y="222">− 5,88</text><text class="sayi orta" x="${ax(14.12)}" y="171" data-g="4-" data-gec="500">14,12</text></g>
    <g data-g="5-"><path class="cizgi" d="M200 204H${ax(25.88) - 2}" marker-end="url(#izok)"/><text class="orta" x="${ax(22.94)}" y="222">+ 5,88</text><text class="sayi orta" x="${ax(25.88)}" y="171" data-g="5-" data-gec="500">25,88</text></g>`);

  // =================== BÖLÜM 4 ===================
  // Şebeke çizici: dugum {ad: [x, y, etiket yönü]}, kenar [[a, b, uzunluk | [[değer, adımlar, gecikme]...], sınıf aralıkları, {t: yazının yeri 0-1, ok: true}]]
  function ag(dugum, kenar, o = {}) {
    const R0 = 15, P = (a) => dugum[a];
    const k = kenar.map(([a, b, w, s, x = {}]) => {
      const [x1, y1] = P(a), [x2, y2] = P(b), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, t = x.t || 0.5;
      const d = `M${(x1 + ux * R0).toFixed(1)} ${(y1 + uy * R0).toFixed(1)}L${(x2 - ux * (R0 + (x.ok ? 2 : 0))).toFixed(1)} ${(y2 - uy * (R0 + (x.ok ? 2 : 0))).toFixed(1)}`;
      const tx = (x1 + (x2 - x1) * t).toFixed(1), ty = (y1 + (y2 - y1) * t + 5.5).toFixed(1);
      const yaz = (Array.isArray(w) ? w : [[w, "0-"]]).map(([v, g, gec]) => `<text class="sayi orta uzunluk" x="${tx}" y="${ty}" data-g="${g}"${gec ? ` data-gec="${gec}"` : ""}>${v}</text>`).join("");
      return [`<g class="bag"${s ? ` data-s="${s}"` : ""}><path class="hale" d="${d}"/><path class="hat" d="${d}"${x.ok ? ' marker-end="url(#izok)"' : ""}/></g>`, `<g class="bag-yazi"${s ? ` data-s="${s}"` : ""}>${yaz}</g>`];
    });
    const n = Object.entries(dugum).map(([a, [x, y]]) => `<g class="dugum"${(o.kume || {})[a] ? ` data-s="${o.kume[a]}:kume"` : ""}><circle cx="${x}" cy="${y}" r="${R0}"/><text class="orta" x="${x}" y="${y + 5}">${a}</text></g>`).join("");
    const e = Object.entries(o.etiket || {}).map(([a, [v, g, gec, v2]]) => { const [x, y, yon] = P(a), Y = yon === "alt" ? y + 19 : y - 41; return `<g class="etiket-kare" data-g="${g}"${gec ? ` data-gec="${gec}"` : ""}><rect x="${x - 17}" y="${Y}" width="34" height="22"/><text class="orta" x="${x}" y="${Y + 16}">${v}</text></g>`; }).join("");
    const gez = (o.gezen || []).map(([yol, g, sinif]) => `<circle class="gezen ${sinif || ""}" r="7" data-g="${g}" style="offset-path:path('M${yol.map((a) => P(a)[0] + " " + P(a)[1]).join("L")}')"/>`).join("");
    return k.map((x) => x[0]).join("") + gez + k.map((x) => x[1]).join("") + n + e;
  }

  // ---------- 1. döngü sayısı ----------
  const yuva = [0, 1, 2, 3].map((i) => 66 + i * 70);
  const dongu = svg(176, "Merkezden merkeze dört durak: her durakta kalan seçenek sayısı", `
    <path class="cizgi" d="M20 70H380"/>
    <g class="dugum" data-s="0-:kume"><circle cx="22" cy="70" r="16"/><text class="orta" x="22" y="75">M</text></g><g class="dugum" data-s="0-:kume"><circle cx="378" cy="70" r="16"/><text class="orta" x="378" y="75">M</text></g>` +
    yuva.map((x, i) => { const g = i === 0 ? "3-" : "4-", gec = i ? (i - 1) * 600 : 0; return `<g class="hucre" data-v="${i === 0 ? "3" : "4"}"><rect x="${x}" y="48" width="58" height="44" rx="6"/><text class="orta kucuk-y" x="${x + 29}" y="38">${i + 1}. durak</text></g><text class="orta" style="font-size:24px;font-weight:700" x="${x + 29}" y="78" data-g="${g}" data-gec="${gec}">${4 - i}</text><text class="orta kucuk-y" x="${x + 29}" y="110" data-g="${g}" data-gec="${gec}">seçenek</text>${i ? `<text class="sayi orta" x="${x - 6}" y="140" data-g="5-">×</text>` : ""}<text class="sayi orta" x="${x + 29}" y="140" data-g="5-">${4 - i}</text>`; }).join("") +
    `<text class="orta kucuk-y" x="200" y="166" data-g="0-2">M: merkez · duraklar: 4 sipariş</text>`);

  // ---------- 2. gezgin satıcı: 2025-26 Final S4 ----------
  const GS = { M: [46, 112], "Ş1": [200, 26], "Ş2": [354, 112], "Ş3": [200, 198] };
  const gezgin = svg(226, "Merkez ve üç şubenin birbirine uzaklıkları", ag(GS, [
    ["M", "Ş1", 3, "2,3,4:secili;7-:kritik"], ["M", "Ş2", 5, "3,4,5:secili;7-:kritik", { t: 0.3 }], ["M", "Ş3", 6, "2,5:secili;7-:silik"],
    ["Ş1", "Ş2", 4, "2,5:secili;7-:silik"], ["Ş1", "Ş3", 2, "3,4,5:secili;7-:kritik", { t: 0.3 }], ["Ş2", "Ş3", 1, "2,3,4:secili;7-:kritik"]],
    { gezen: [[["M", "Ş1", "Ş2", "Ş3", "M"], "2"], [["M", "Ş1", "Ş3", "Ş2", "M"], "3,4,7-"], [["M", "Ş2", "Ş1", "Ş3", "M"], "5"]], kume: { M: "0-" } }));

  // ---------- 3. en kısa yol: 2025-26 Final S2 ----------
  const EK = { 1: [30, 132, "alt"], 2: [122, 62, "ust"], 3: [122, 210, "alt"], 4: [222, 52, "ust"], 5: [218, 162, "alt"], 6: [306, 88, "ust"], 7: [370, 176, "alt"] };
  const enkisa = svg(254, "Yedi şehir ve aralarındaki yollar", ag(EK, [
    [1, 2, 30, "1,2:aday;3-:secili;11-:kritik"], [1, 3, 25, "1:aday;2-:secili;11-:silik"], [2, 3, 10, "2:aday;3-:silik"], [2, 4, 20, "4,5,6:aday;7-:silik"], [2, 5, 8, "4:aday;5-:secili;11-:kritik"],
    [3, 5, 15, "2,3,4:aday;5-:silik"], [4, 5, 1, "6:aday;7-:secili;11-:silik"], [4, 6, 12, "7:aday;8-:silik"], [5, 6, 9, "6,7:aday;8-:secili;11-:kritik"], [5, 7, 24, "6,7,8,9:aday;10-:silik"], [6, 7, 12, "9:aday;10-:secili;11-:kritik"]],
    { kume: { 1: "1-", 2: "3-", 3: "2-", 4: "7-", 5: "5-", 6: "8-", 7: "10-" }, etiket: { 1: ["0", "1-"], 3: ["25", "2-", 400], 2: ["30", "3-", 400], 5: ["38", "5-", 400], 4: ["39", "7-", 400], 6: ["47", "8-", 400], 7: ["59", "10-", 400] }, gezen: [[[1, 2, 5, 6, 7], "11-"]] }));

  // ---------- 4. en kısa yol ağacı: 2025-26 Final S9 ----------
  const AG = { 1: [24, 120], 2: [104, 40], 3: [90, 200], 4: [188, 124], 5: [250, 28], 6: [286, 128], 7: [236, 214], 8: [376, 124] };
  const agac = svg(240, "Sekiz şehir ve aralarındaki mesafeler", ag(AG, [
    [1, 2, 15, "1-:secili"], [1, 3, 20, "1:aday;2-:secili"], [2, 5, 32, "2,3,4,5,6:aday;7-:silik"], [2, 4, 26, "2,3:aday;4-:secili"], [3, 4, 30, "3:aday;4-:silik"], [3, 7, 35, "3,4:aday;5-:silik"],
    [4, 5, 18, "5,6:aday;7-:silik"], [4, 7, 16, "5-:secili"], [5, 6, 14, "7-:secili"], [5, 8, 22, "8:aday;9-:silik"], [6, 8, 18, "7:aday;8-:secili"], [6, 7, 12, "6-:secili"], [7, 8, 24, "6,7,8:aday;9-:silik"]],
    { kume: { 1: "0-", 2: "1-", 3: "2-", 4: "4-", 7: "5-", 6: "6-", 5: "7-", 8: "8-" } }));

  // ---------- 5. maksimum akış: Gözden Geçirelim S8 ----------
  const MA = { 1: [28, 124], 2: [138, 34], 3: [138, 214], 4: [236, 124], 5: [372, 124] };
  const D = (ilk, ...sonra) => { const r = [[ilk, "0-"]]; sonra.forEach(([v, a]) => { r[r.length - 1][1] = r[r.length - 1][1].replace(/-$/, "") + "-" + (a - 1); r.push([v, a + "-", 500]); }); return r; };
  const akis = svg(244, "Beş şehir arasındaki hatların kalan kapasiteleri", ag(MA, [
    [1, 2, D(500, [150, 2], [0, 4]), "1:aday;2,4:akan;5-:silik", { ok: 1 }], [1, 3, D(400, [250, 6], [150, 7]), "5:aday;6,7:akan", { ok: 1 }], [2, 4, D(150, [0, 4]), "4:akan;5-:silik", { ok: 1, t: 0.55 }], [2, 5, D(350, [0, 2]), "1:aday;2:akan;3-:silik", { ok: 1, t: 0.42 }],
    [3, 4, D(250, [100, 6]), "5:aday;6:akan", { ok: 1, t: 0.55 }], [3, 5, D(100, [0, 7]), "7:akan;8-:silik", { ok: 1, t: 0.42 }], [4, 5, D(300, [150, 4], [0, 6]), "5:aday;4,6:akan;7-:silik", { ok: 1 }]],
    { kume: { 1: "0-", 5: "0-" }, gezen: [[[1, 2, 5], "2", "surekli"], [[1, 2, 4, 5], "4", "surekli"], [[1, 3, 4, 5], "6", "surekli"], [[1, 3, 5], "7", "surekli"]] }) +
    [["2-3", 350], ["4-5", 500], ["6", 650], ["7-", 750]].map(([g, v]) => `<text class="sayi orta" x="352" y="168" data-g="${g}" data-gec="700">${v}</text>`).join("") + `<text class="orta kucuk-y" x="352" y="184" data-g="2-">5'e ulaşan</text>`);

  const BOLUM4 = [
    { id: "b4-dongu", bolum: "b4", kisa: "Döngü sayısı", ad: "Gezgin satıcı: olası döngü sayısı", alt: "(m − 1)! kuralı ve nedeni", sayfa: "B4 s. 9",
      soru: { soru: "Bir kurye merkezden çıkıp 4 siparişi birer kez dağıtacak ve merkeze dönecektir. Olası bütün döngülerin sayısı kaçtır?", secenekler: ["4", "6", "10", "24", "120"], dogru: 3 }, sahne: dongu,
      hesap: `<p data-g="1">m = ?</p><p data-g="2">m = 4 + 1 = <b>5</b> &nbsp; (m − 1)! = 4!</p><p data-g="3">1. durak: <b>4</b></p><p data-g="4">4, sonra <b>3</b>, <b>2</b>, <b>1</b></p><p data-g="5">4 × 3 × 2 × 1 = ?</p><p data-g="6-">4! = 4 × 3 × 2 × 1 = <b>24</b></p>`,
      adimlar: [
        { s: "Kurye merkezden çıkıyor, dört siparişe birer kez uğruyor ve merkeze dönüyor. Bu, gezgin satıcı problemidir. Kaç farklı sıra olabilir?" },
        { s: "Kitabın kuralı: döngü sayısı = (m − 1)!. m, düğüm sayısıdır.", ses: "Kitabın kuralı: döngü sayısı, m eksi 1 faktöriyel. m, düğüm sayısıdır.", sor: { soru: "Bu soruda m kaçtır?", sik: ["4", "5"], dogru: 1, neden: { 0: "4 yalnızca siparişlerin sayısı. Merkez de bir düğümdür." } } },
        { s: "4 sipariş ve 1 merkez: m = 5. Döngü sayısı (5 − 1)! = 4! olur. Neden bir eksik? Merkezin yeri belli; yalnızca duraklar sıralanıyor.", ses: "4 sipariş ve 1 merkez: m 5'tir. Döngü sayısı, 5 eksi 1, yani 4 faktöriyel olur. Neden bir eksik? Merkezin yeri belli; yalnızca duraklar sıralanıyor." },
        { s: "Birinci durak için 4 seçenek var." },
        { s: "Birine uğradı; ikinci durak için 3 seçenek kaldı. Sonra 2, en son 1." },
        { s: "Seçenek sayıları çarpılır.", sor: { soru: "4 × 3 × 2 × 1 kaç eder?", sik: ["10", "24", "120"], dogru: 1, neden: { 0: "10, sayıların toplamı. Faktöriyelde çarpılır.", 2: "120, 5'in faktöriyeli. Merkezi çıkarmayı unuttun." } } },
        { s: "4 × 3 × 2 × 1 = 24. Cevap <b>24 döngü</b>. Kitaptaki örnekte 3 sipariş vardı: 3 × 2 × 1 = 6 döngü." },
      ], atolye: "gs-dongu" },

    { id: "b4-gezgin", bolum: "b4", kisa: "Gezgin satıcı", ad: "Gezgin satıcı: en kısa döngü", alt: "2025-26 Final S4", soruId: "c2025f-04", sayfa: "B4 s. 6–10, 42–43", sahne: gezgin, satir: 3,
      hesap: `<p data-g="1">(4 − 1)! = 6 döngü</p><p data-g="2-">1–2–3: 3 + 4 + 1 + 6 = <b>14</b></p><p data-g="3">1–3–2: 3 + 2 + 1 + 5 = ?</p><p data-g="4-">1–3–2: 3 + 2 + 1 + 5 = <b>11</b></p><p data-g="5-">2–1–3: 5 + 4 + 2 + 6 = <b>17</b></p>`,
      adimlar: [
        { s: "Dağıtıcı merkezden çıkacak, üç şubeye birer kez uğrayıp merkeze dönecek. Çizgilerin üstündeki sayılar kilometre. En kısa döngüyü arıyoruz." },
        { s: "Merkezle birlikte 4 düğüm var: 3 × 2 × 1 = 6 döngü. Soruda gidiş ve dönüş aynı uzunlukta; bir döngünün tersi de aynı çıkar. O yüzden 3 hesap yeter." },
        { s: "Birinci döngü: merkez, 1, 2, 3, merkez. 3 + 4 + 1 + 6 = 14 km." },
        { s: "İkinci döngü: merkez, 1, 3, 2, merkez.", sor: { soru: "Toplam kaç kilometre?", sik: ["6", "11", "14"], dogru: 1, neden: { 0: "3 + 2 + 1 ile durdun. 2'den merkeze dönüşü de ekle: 5 km.", 2: "14 bir önceki döngünün uzunluğu. Bu kez sıra 1, 3, 2." } } },
        { s: "3 + 2 + 1 = 6, merkeze dönüş 5 daha: 11 km. Son adımı unutma: döngü <b>merkezde</b> biter." },
        { s: "Üçüncü döngü: merkez, 2, 1, 3, merkez. 5 + 4 + 2 + 6 = 17 km." },
        { s: "Üç sonuç hazır: 14, 11 ve 17.", sor: { soru: "Doğru cevap hangisi?", sik: ["M-1-2-3-M, 11 km", "M-1-3-2-M, 11 km", "M-2-3-1-M, 14 km"], dogru: 1, neden: { 0: "Kilometre doğru ama güzergah yanlış: bu sıra 14 km tutuyor.", 2: "Bu, en kısa döngünün tersi; uzunluğu 14 değil 11 km." } } },
        { s: "En kısa döngü <b>M-1-3-2-M, 11 kilometre</b>. Sınav şıklarında güzergah ile kilometre bilerek karıştırılıyor; ikisi birlikte doğru olmalı." },
        { s: "Gidiş ve dönüş farklıysa (Gözden Geçirelim S10: merkezden S1'e 200, S1'den merkeze 220 metre) tersi eşit çıkmaz. O zaman 6 döngünün hepsini hesapla; her adımda çıktığın yerin satırını oku." },
      ], atolye: "gs" },

    { id: "b4-enkisa", bolum: "b4", kisa: "En kısa yol", ad: "En kısa yol", alt: "2025-26 Final S2", soruId: "c2025f-02", sayfa: "B4 s. 11–21", sahne: enkisa, satir: 2,
      hesap: `<p data-g="1">1–2: 30 &nbsp; 1–3: <b>25</b></p><p data-g="2">1–2: <b>30</b> &nbsp; 3–2: 25 + 10 = 35 &nbsp; 3–5: 25 + 15 = 40</p><p data-g="3">küme: 1, 3, 2</p><p data-g="4">3–5: 25 + 15 &nbsp; 2–5: 30 + 8 &nbsp; 2–4: 30 + 20 = 50</p><p data-g="5">2–5: 30 + 8 = <b>38</b></p><p data-g="6">5–4: 38 + 1 = <b>39</b> &nbsp; 2–4: 50 &nbsp; 5–6: 47 &nbsp; 5–7: 62</p><p data-g="7">5–6: 38 + 9 = <b>47</b> &nbsp; 4–6: 39 + 12 = 51 &nbsp; 5–7: 62</p><p data-g="8">küme: 1, 3, 2, 5, 4, 6</p><p data-g="9">5–7: 38 + 24 &nbsp; 6–7: 47 + 12</p><p data-g="10">6–7: 47 + 12 = <b>59</b></p><p data-g="11-">30 + 8 + 9 + 12 = <b>59</b></p>`,
      adimlar: [
        { s: "Tabloyu şebekeye çevirdik: 7 şehir, 11 yol. 1'den 7'ye en kısa yolu arıyoruz. Dönüş yok; bu, gezgin satıcı değil <b>en kısa yol</b> modeli." },
        { s: "Kitabın yöntemi <b>kalıcı küme</b>. Başlangıç 1 kümede, etiketi 0. 1'den iki yol çıkıyor: 2'ye 30, 3'e 25. En küçüğü 25." },
        { s: "3 kümeye girer; karesine başlangıçtan uzaklığı yazılır: 25. Şimdi kümeden çıkan bütün yollara bak. Hep <b>başlangıçtan toplamı</b> hesapla. En küçüğü 1'den 2'ye: 30." },
        { s: "2 kümeye girer, etiketi 30. 3 üzerinden gelmek 35 olurdu; daha uzun, o yolu bırak." },
        { s: "5'e iki yoldan varılıyor: 3'ten 15 km, 2'den 8 km.", sor: { soru: "5'in etiketi kaç olur?", sik: ["8", "38", "40"], dogru: 1, neden: { 0: "8 yalnızca son yolun uzunluğu. Başlangıçtan 2'ye kadar olan 30'u da ekle.", 2: "40, 3 üzerinden gelince çıkıyor: 25 + 15. 2 üzerinden gelmek daha kısa." } } },
        { s: "2 üzerinden 30 + 8 = 38, 3 üzerinden 25 + 15 = 40. Küçük olan geçerli: 5'in etiketi 38." },
        { s: "5'ten çıkan yollar eklendi. 4'e 38 + 1 = 39; doğrudan 2'den gelmek 50 idi. 6'ya 47, 7'ye 62. En küçüğü 39: sırada 4 var." },
        { s: "4 kümeye girdi. 6'ya 4'ten gidersen 39 + 12 = 51, 5'ten gidersen 38 + 9 = 47. En küçüğü 47: sırada 6 var." },
        { s: "6 kümeye girer, etiketi 47. Dışarıda yalnızca hedef, 7 kaldı." },
        { s: "7'ye iki yoldan varılıyor: 5'ten doğrudan 24 km, 6'dan 12 km.", sor: { soru: "7'nin etiketi kaç olur?", sik: ["59", "62", "12"], dogru: 0, neden: { 1: "62 doğrudan 5'ten gitmek: 38 + 24. 6 üzerinden daha kısa. Sınavdaki tuzak şık da bu.", 2: "12 yalnızca son yol. 6'nın etiketini de ekle." } } },
        { s: "6 üzerinden 47 + 12 = 59, doğrudan 62. Hedefin etiketi 59; hedef kümeye girince durulur." },
        { s: "Geriye doğru izle: 7'ye 6'dan, 6'ya 5'ten, 5'e 2'den, 2'ye 1'den geldik. 30 + 8 + 9 + 12 = 59. Cevap <b>59 km</b>." },
      ], atolye: "enkisa" },

    { id: "b4-agac", bolum: "b4", kisa: "Yol ağacı", ad: "En kısa yol ağacı", alt: "2025-26 Final S9", soruId: "c2025f-09", sayfa: "B4 s. 22–28", sahne: agac, satir: 2,
      hesap: `<p data-g="0">8 şehir → 7 bağlantı</p><p data-g="1-7"><b>15</b><span data-g="2-"> + <b>20</b></span><span data-g="4-"> + <b>26</b></span><span data-g="5-"> + <b>16</b></span><span data-g="6-"> + <b>12</b></span><span data-g="7-"> + <b>14</b></span></p><p data-g="8-9">15 + 20 + 26 + 16 + 12 + 14 + 18 = <b>121</b> km</p><p data-g="10">121 × 1.000 = <b>121.000</b> m</p><p data-g="11-">cevap: <b>121.000</b> metre</p>`,
      adimlar: [
        { s: "Bu kez tek bir hedef yok: 8 şehrin <b>hepsi</b> birbirine bağlanacak ve toplam kablo en az olacak. 8 şehir için 7 bağlantı gerekir." },
        { s: "1'den başla. 1'e bağlı iki yol var: 15 ve 20. Kısa olanı seç: 2 bağlandı." },
        { s: "Artık 1 ve 2 bağlı. İkisinden çıkan yollar: 20, 26 ve 32. En kısası 20: 3 bağlandı." },
        { s: "Bağlı olanlar 1, 2 ve 3. Çıkan yollar sarı.", sor: { soru: "Sıradaki bağlantı hangisi?", sik: ["2–4 (26)", "3–4 (30)", "3–7 (35)"], dogru: 0, neden: { 1: "4'e 2'den 26 ile bağlanmak daha kısa.", 2: "35, sarı yolların en uzunu. En kısasını seç." } } },
        { s: "En kısası 26: 4 bağlandı. Burada başlangıçtan toplama bakmıyoruz; yalnızca <b>o bağlantının kendi uzunluğuna</b> bakıyoruz. 3 ile 4 arası artık gereksiz, döngü yapar." },
        { s: "4'ten 7'ye 16, 5'e 18. En kısası 16: 7 bağlandı." },
        { s: "7'den 6'ya 12. Bütün adayların en kısası: 6 bağlandı." },
        { s: "6'dan 5'e 14: 5 bağlandı. 4 ile 5 arası 18, ama iki ucu da artık bağlı; eklersen döngü olur, atla." },
        { s: "Yalnızca 8 kaldı. 5'ten 22, 6'dan 18, 7'den 24. En kısası 18. 7 bağlantı tamam." },
        { s: "Toplam 121 kilometre. Şimdi soruya geri dön: kaç <b>metre</b> kablo soruluyor.", sor: { soru: "Cevap hangisi?", sik: ["121", "12.100", "121.000"], dogru: 2, neden: { 0: "121 kilometre. Soru metre istiyor.", 1: "1 kilometre 1.000 metredir; 100 ile çarpmışsın." } } },
        { s: "121 × 1.000 = 121.000 metre. Şekildeki sayılar kilometre, şıklar metre; birimi hep kontrol et." },
        { s: "Karıştırma: <b>en kısa yolda</b> başlangıçtan toplama bakılır ve tek hedef vardır. <b>En kısa yol ağacında</b> yalnızca bağlantının kendisine bakılır ve herkes bağlanır." },
      ], atolye: "agac" },

    { id: "b4-akis", bolum: "b4", kisa: "Maksimum akış", ad: "Maksimum akış", alt: "Gözden Geçirelim S8", soruId: "gg-b4-08", sayfa: "B4 s. 30–38, 42", sahne: akis, satir: 2,
      hesap: `<p data-g="1">1–2–5: min (500, 350) = ?</p><p data-g="2">500 − 350 = <b>150</b> &nbsp; 350 − 350 = <b>0</b></p><p data-g="3">ters 1–2: 50 + 350 = 400 &nbsp; ters 2–5: 35 + 350 = 385</p><p data-g="4">min (150, 150, 300) = <b>150</b></p><p data-g="5">min (400, 250, 150) = ?</p><p data-g="6">min (400, 250, 150) = <b>150</b></p><p data-g="7">min (250, 100) = <b>100</b></p><p data-g="8-">350 + 150 + 150 + 100 = <b>750</b></p>`,
      adimlar: [
        { s: "Bu kez sayılar uzunluk değil <b>kapasite</b>: o hattan en çok ne kadar elektrik geçer. Soru: 1'den 5'e en çok kaç MWH ulaştırılabilir? Tablodaki kayıp sütunu burada kullanılmaz.", ses: "Bu kez sayılar uzunluk değil kapasite: o hattan en çok ne kadar elektrik geçer. Soru: 1'den 5'e en çok kaç megavat saat ulaştırılabilir? Tablodaki kayıp sütunu burada kullanılmaz." },
        { s: "Hedefe giden bir yol seç: 1–2–5. Birinci hattın kapasitesi 500, ikincinin 350.", sor: { soru: "Bu yoldan en çok kaç gönderilir?", sik: ["350", "500", "850"], dogru: 0, neden: { 1: "2'den sonra yalnızca 350 geçebilir; kalan 150 orada sıkışır.", 2: "Kapasiteler toplanmaz. Yolu en dar yeri belirler." } } },
        { s: "Yolun en dar yeri kadar: 350. Bu miktarı yoldaki iki hattan da düş. 1 ile 2 arasında 150 kaldı, 2 ile 5 arası doldu." },
        { s: "Kitap aynı miktarı ters kapasitelere de ekler: 50 + 350 = 400 ve 35 + 350 = 385. Bu soruda ters yöne gerek olmuyor; ileri kapasiteleri izlemek yeter." },
        { s: "İkinci yol: 1–2–4–5. Kalan kapasiteler 150, 150 ve 300; en küçüğü 150. Gönder ve düş. Toplam 500 oldu." },
        { s: "Üçüncü yol: 1–3–4–5. Şekildeki <b>kalan</b> kapasitelere bak.", sor: { soru: "Kaç gönderilir?", sik: ["400", "250", "150"], dogru: 2, neden: { 0: "400 yalnızca ilk hattın kapasitesi. Yolun en küçüğünü al.", 1: "4 ile 5 arasında 300 vardı ama 150'sini az önce kullandık. 150 kaldı." } } },
        { s: "4 ile 5 arasında 150 kalmıştı; 150 gönderilir ve o hat da dolar. Toplam 650." },
        { s: "Son yol: 1–3–5. 1 ile 3 arasında 250, 3 ile 5 arasında 100 kalmış; 100 gönderilir. Toplam 750." },
        { s: "5'e giren üç hat da doldu; hedefe akış sağlayan yol kalmadı. Toplam: 350 + 150 + 150 + 100 = <b>750 MWH</b>.", ses: "5'e giren üç hat da doldu; hedefe akış sağlayan yol kalmadı. Toplam: 350 + 150 + 150 + 100 = 750 megavat saat." },
        { s: "Hızlı kontrol: hedefe giren kapasitelerin toplamı aşılamaz. 350 + 100 + 300 = 750; biz de 750 bulduk. 900 şıkkı ise 1'den <b>çıkan</b> kapasite: 500 + 400. Hepsi 5'e ulaşamaz." },
      ], atolye: "akis" },
  ];

  window.IZLE = [
    ...BOLUM4,
    { id: "b5-gantt", bolum: "b5", kisa: "Gantt toplamı", ad: "Gantt: kritik sürelerin toplamı", alt: "2025-26 Final S17", soruId: "c2025f-17", sayfa: "B5 s. 9", sahne: gantt,
      hesap: `<p data-g="1-6"><span data-g="1-">4</span><span data-g="2-"> + 8</span><span data-g="3-"> + 4</span><span data-g="5-"> + 3 + 1</span><span data-g="5-" data-gec="1200"> = <b>20</b></span></p>`,
      adimlar: [
        { s: "Soruda beş <b>kritik</b> faaliyetin süresi verilmiş: 4, 8, 4, 3 ve 1. Kritik faaliyetin bolluğu yoktur: biri biter bitmez sıradaki başlar." },
        { s: "Birinci faaliyet 0'da başlar, 4 hafta sürer. 4. haftada biter." },
        { s: "İkincisi tam orada, 4. haftada başlar ve 8 hafta sürer. 4 + 8 = 12, yani 12. haftada biter." },
        { s: "Üçüncüsü 12'de başlar, 4 hafta sürer. 16. haftadayız." },
        { s: "Geriye 3 ve 1 haftalık iki faaliyet kaldı.", sor: { soru: "Proje kaçıncı haftada biter?", sik: ["8", "19", "20"], dogru: 2, neden: { 0: "8 yalnızca en uzun faaliyetin süresi. Öbürleri onunla aynı anda yapılamıyor; hepsi sırayla ekleniyor.", 1: "Son 1 haftalık faaliyeti unuttun." } } },
        { s: "16 + 3 = 19; 19 + 1 = 20. Kritik faaliyetlerin süreleri toplanır: proje <b>20 hafta</b> sürer." },
        { s: "Dikkat: soruda kritik <b>olmayan</b> bir faaliyet de verilirse toplama katma. Gri çubuk gibi, kritik yolla aynı anda yürür; projeyi uzatmaz." },
      ], atolye: "gantt-toplam" },

    { id: "b5-erken", bolum: "b5", kisa: "ES, EF, süre", ad: "En erken süreler ve proje süresi (ES, EF)", alt: "Soldan sağa; öncüllerin en büyük EF'si", sayfa: "B5 s. 10–15",
      soru: { tablo: TABLO, tabloOnce: true, soru: "Tablodaki projenin beklenen tamamlanma süresi kaç haftadır?", secenekler: ["9", "13", "16", "17", "19"], dogru: 2 }, not: SAYI_NOT,
      sahne: svg(272, "A, B, C, D ve E faaliyetlerinin şebekesi: en erken süreler", oklar(50) + 
        [["A", 0, 2, { g: "2-", v: "2" }, { g: "3-", v: "3,6", gec: 500 }], ["B", 0, 5, { g: "2-", v: "2" }, { g: "3-", v: "3,4", gec: 900 }],
         ["C", 5, 9, { g: "4-", v: "4", gec: 950 }, { g: "5-", v: "5,6,7", gec: 500 }], ["D", 5, 6, { g: "4-", v: "4", gec: 950 }, { g: "5-", v: "5,6", gec: 900 }],
         ["E", 9, 16, { g: "7-", v: "6,7", gec: 950, soru: "6" }, { g: "8-", v: "8,9,10", gec: 500 }]].map(([f, a, b, x, y]) => hucre(f, "ES", a, x) + hucre(f, "EF", b, y) + serit(f)).join("") +
        ucan(5, ["B", "EF"], ["C", "ES"], "4") + ucan(5, ["B", "EF"], ["D", "ES"], "4") + ucan(9, ["C", "EF"], ["E", "ES"], "7")),
      hesap: `<p data-g="1">EF = ES + süre</p><p data-g="2">öncülü yoksa ES = 0</p><p data-g="3">A: 0 + 2 = <b>2</b> &nbsp; B: 0 + 5 = <b>5</b></p><p data-g="4">C ve D: ES = B'nin EF'si = <b>5</b></p><p data-g="5">C: 5 + 4 = <b>9</b> &nbsp; D: 5 + 1 = <b>6</b></p><p data-g="6">E: ES = maks (2, 9, 6) = ?</p><p data-g="7">E: ES = maks (2, 9, 6) = <b>9</b></p><p data-g="8">E: 9 + 7 = <b>16</b></p><p data-g="9">Proje süresi = maks (EF) = ?</p><p data-g="10-">Proje süresi = <b>16 hafta</b></p>`,
      adimlar: [
        { s: "Önce tabloyu şebekeye çeviririz. Ok <b>öncülden</b> çıkar, <b>ardıla</b> girer. C'nin öncülü B: ok B'den C'ye. E'nin öncülleri A, C ve D: E'ye üç ok girer." },
        { s: "Her kutunun üstünde iki yer var. ES: en erken başlama. EF: en erken tamamlanma. Kural: EF = ES + süre." },
        { s: "Soldan başlarız. A ve B'nin öncülü yok, hemen başlayabilirler. İkisinde de ES = 0." },
        { s: "Süreyi ekle. A: 0 + 2 = 2. B: 0 + 5 = 5." },
        { s: "C ve D, B'yi bekliyor. B 5'te bitiyor; öyleyse ikisi de en erken 5'te başlar. B'nin EF'si, C ve D'nin ES'si olur." },
        { s: "Yine süreyi ekle. C: 5 + 4 = 9. D: 5 + 1 = 6." },
        { s: "Şimdi en çok hata yapılan yer. E'nin üç öncülü var: A 2'de, C 9'da, D 6'da bitiyor.", sor: { soru: "E en erken kaçta başlar?", sik: ["2", "6", "9", "17"], dogru: 2, neden: { 0: "2'de yalnızca A bitti. C ve D daha sürüyor.", 1: "6'da C hâlâ bitmedi; C 9'da bitiyor.", 3: "Toplama yok. Öncüller aynı anda yürüyor; en son biteni beklemek yeter." } } },
        { s: "E hepsini beklemek zorunda; en son biten C, 9'da. Öncüllerin EF'lerinden <b>en büyüğü</b> alınır: ES = 9." },
        { s: "E: 9 + 7 = 16." },
        { s: "Bütün EF'ler hazır: 2, 5, 9, 6 ve 16.", sor: { soru: "Proje kaç haftada tamamlanır?", sik: ["9", "16", "19"], dogru: 1, neden: { 0: "9'da C bitiyor, ama E daha başlamadı.", 2: "19 bütün sürelerin toplamı. Bazı faaliyetler aynı anda yürüdüğü için proje bundan kısa sürer." } } },
        { s: "Proje, en son biten faaliyetle biter: EF'lerin en büyüğü. Cevap <b>16 hafta</b>." },
      ], atolye: "cpm-sure" },

    { id: "b5-gec", bolum: "b5", kisa: "LS, LF, bolluk", ad: "En geç süreler, bolluk ve kritik yol (LS, LF, S)", alt: "Sağdan sola; ardılların en küçük LS'si", sayfa: "B5 s. 11, 15–19",
      soru: { tablo: TABLO, tabloOnce: true, soru: "Aynı projede (süresi 16 hafta) A faaliyetinin bolluk zamanı ve projenin kritik yolu hangisidir?", secenekler: ["0 hafta; A-E", "3 hafta; B-C-E", "7 hafta; A-E", "7 hafta; B-C-E", "7 hafta; B-D-E"], dogru: 3 }, not: SAYI_NOT,
      sahne: svg(318, "Aynı şebeke: en geç süreler, bolluk ve kritik yol", oklar(76, { BC: "11-:kritik", CE: "11-:kritik" }) +
        [["A", 0, 2, 7, 9, { g: "5-", gec: 500, v: "5" }, { g: "4-", gec: 950, v: "4" }, 7], ["B", 0, 5, 0, 5, { g: "8-", gec: 500, v: "8" }, { g: "7-", gec: 950, v: "6,7", soru: "6" }, 0],
         ["C", 5, 9, 5, 9, { g: "5-", gec: 700, v: "5,6,7" }, { g: "4-", gec: 950, v: "4" }, 0], ["D", 5, 6, 8, 9, { g: "5-", gec: 900, v: "5,6" }, { g: "4-", gec: 950, v: "4" }, 3],
         ["E", 9, 16, 9, 16, { g: "3-", gec: 500, v: "3,4" }, { g: "2-", v: "2" }, 0]].map(([f, a, b, c, d, x, y, s], i) => { const [X, Y] = YER[f];
          return hucre(f, "ES", a, { g: "0-", v: "9" }) + hucre(f, "EF", b, f === "E" ? { g: "0-", v: "2" } : { g: "0-" }) + hucre(f, "LS", c, Object.assign({}, x, { v: x.v + ",9" })) + hucre(f, "LF", d, y) + serit(f, s ? "" : "11-:kritik") +
            `<g class="hap" data-g="9-" data-gec="${i * 250}"${s ? "" : ' data-s="11-:kritik"'}><rect x="${X}" y="${Y + 79}" width="48" height="20" rx="10"/><text class="orta" x="${X + 24}" y="${Y + 94}">S = ${s}</text></g>`; }).join("") +
        ucan(9, ["E", "LS"], ["A", "LF"], "4") + ucan(9, ["E", "LS"], ["C", "LF"], "4") + ucan(9, ["E", "LS"], ["D", "LF"], "4") + ucan(5, ["C", "LS"], ["B", "LF"], "7")),
      hesap: `<p data-g="1">LS = LF − süre</p><p data-g="2">LF = proje süresi = <b>16</b></p><p data-g="3">E: 16 − 7 = <b>9</b></p><p data-g="4">A, C, D: LF = E'nin LS'si = <b>9</b></p><p data-g="5">A: 9 − 2 = <b>7</b> &nbsp; C: 9 − 4 = <b>5</b> &nbsp; D: 9 − 1 = <b>8</b></p><p data-g="6">B: LF = min (5, 8) = ?</p><p data-g="7">B: LF = min (5, 8) = <b>5</b></p><p data-g="8">B: 5 − 5 = <b>0</b></p><p data-g="9">S = LS − ES &nbsp; A: 7 − 0 = <b>7</b> &nbsp; D: 8 − 5 = <b>3</b></p><p data-g="10">S = 0 olanlar: B, C, E</p><p data-g="11">B-C-E: 5 + 4 + 7 = <b>16</b></p><p data-g="12-">LF = LS + süre = 7 + 3 = <b>10</b></p>`,
      adimlar: [
        { s: "ES ve EF'leri önceki çözümde bulduk; proje 16 hafta. Şimdi soru şu: her faaliyet, projeyi geciktirmeden <b>en geç</b> ne zaman yapılabilir?" },
        { s: "Alt satırdaki LS en geç başlama, LF en geç tamamlanma. Bu kez <b>sondan başa</b> gideriz ve süreyi çıkarırız: LS = LF − süre." },
        { s: "Sondan başla. E'nin ardılı yok, projenin son günü biter: LF = 16." },
        { s: "E: 16 − 7 = 9. E en geç 9'da başlamalı." },
        { s: "A, C ve D'nin tek ardılı E. E en geç 9'da başlayacaksa üçü de en geç 9'da bitmeli. E'nin LS'si, onların LF'si olur." },
        { s: "Süreleri çıkar. A: 9 − 2 = 7. C: 9 − 4 = 5. D: 9 − 1 = 8." },
        { s: "B'nin iki ardılı var. C en geç 5'te, D en geç 8'de başlamalı.", sor: { soru: "B en geç kaçta bitmeli?", sik: ["5", "8", "13"], dogru: 0, neden: { 1: "B 8'de biterse C 5'te başlayamaz ve proje gecikir.", 2: "Toplama yok. İki sınırdan daha erken olanı seç." } } },
        { s: "Daha erken olan sınır geçerli. Ardılların LS'lerinden <b>en küçüğü</b> alınır: LF = 5. İleri giderken en büyük, geri gelirken en küçük." },
        { s: "B: 5 − 5 = 0. B hemen başlamak zorunda." },
        { s: "Bolluk, en geç başlama ile en erken başlamanın farkı: S = LS − ES. A: 7 − 0 = 7. D: 8 − 5 = 3. B, C ve E'de fark sıfır." },
        { s: "Bolluğu sıfır olan faaliyetler <b>kritiktir</b>; hiç gecikemezler.", sor: { soru: "Kritik yol hangisi?", sik: ["A-E", "B-C-E", "B-D-E"], dogru: 1, neden: { 0: "A'nın 7 hafta bolluğu var; A kritik değil.", 2: "D'nin 3 hafta bolluğu var; D kritik değil." } } },
        { s: "Kritik yol B-C-E. Sağlama yap: 5 + 4 + 7 = 16, proje süresine eşit. A ise 7 hafta gecikse de proje uzamaz. Cevap: <b>7 hafta; B-C-E</b>." },
        { s: "Sınavda tek faaliyet de sorulabilir (Gözden Geçirelim S5): süresi 3 hafta, en geç 7'de başlıyor. Aynı kuralı tersine çevir: LF = LS + süre = 7 + 3 = 10." },
      ], atolye: "cpm-bolluk", atolyeler: ["cpm-bolluk", "cpm-kritik"] },

    { id: "b5-pert", bolum: "b5", kisa: "PERT süresi", ad: "PERT: beklenen süre", alt: "2025-26 Final S6", soruId: "c2025f-06", sayfa: "B5 s. 21, 24", sahne: pert,
      hesap: `<p data-g="0">a = 6 &nbsp; m = 14 &nbsp; b = 16</p><p data-g="1">μ = (a + 4m + b) / 6</p><p data-g="2">4 × 14 = <b>56</b></p><p data-g="3">6 + 56 + 16 = <b>78</b></p><p data-g="4">μ = 78 / 6 = ?</p><p data-g="5-">μ = 78 / 6 = <b>13</b></p>`,
      adimlar: [
        { s: "Önce üç süreyi harfleriyle eşleştir. İyimser a = 6, genellikle m = 14, kötümser b = 16." },
        { s: "PERT, en olası süreye daha çok ağırlık verir: m <b>dört kez</b> sayılır. Bir a, dört m, bir b; toplam altı sütun. Formüldeki 6 buradan gelir." },
        { s: "Önce çarpma: 4 × 14 = 56." },
        { s: "Sonra topla: 6 + 56 + 16 = 78." },
        { s: "Altı sütunun toplamı 78.", sor: { soru: "Beklenen süre kaç?", sik: ["12", "13", "26"], dogru: 1, neden: { 0: "12, üç sayının düz ortalaması: 36 / 3. m'yi dört kez saymayı unuttun.", 2: "78'i 3'e böldün. Altı sütun var, 6'ya bölünür." } } },
        { s: "78 / 6 = 13. Beklenen süre <b>13 hafta</b>." },
        { s: "Gözünle de kontrol et: 13'ün üstünde kalan parçalar, a'nın eksiğini tam dolduruyor. Sonuç hep a ile b arasında ve m'ye yakın çıkar; çıkmıyorsa işlemi yeniden yap." },
      ], atolye: "pert-mu" },

    { id: "b5-sapma", bolum: "b5", kisa: "Sapma, varyans", ad: "PERT: standart sapma ve varyans", alt: "Gözden Geçirelim S10", soruId: "gg-b5-10", sayfa: "B5 s. 21, 33", sahne: sapma,
      hesap: `<p data-g="0">a = 3 &nbsp; m = 20 &nbsp; b = 27</p><p data-g="1">σ = (b − a) / 6</p><p data-g="2">b − a = 27 − 3 = <b>24</b></p><p data-g="3">σ = 24 / 6 = <b>4</b></p><p data-g="4">σ² = 4 × 4 = <b>16</b></p><p data-g="5">standart sapma = ?</p><p data-g="6-">standart sapma = <b>4</b></p>`,
      adimlar: [
        { s: "Yine üç süre var: a = 3, m = 20, b = 27. Ama bu kez süre değil, <b>standart sapma</b> soruluyor: sürenin ne kadar oynayabileceği." },
        { s: "Formül: σ = (b − a) / 6.", ses: "Formül: σ eşittir, b ile a arasındaki fark, bölü 6.", sor: { soru: "Bu hesapta hangi sayılar kullanılır?", sik: ["Yalnız a ve b", "a, m ve b"], dogru: 0, neden: { 1: "Formülde m yok. m yalnız beklenen süre hesabına girer." } } },
        { s: "m'yi bırak. En kötü ile en iyi süre arasındaki uzaklık: 27 − 3 = 24." },
        { s: "Bu uzaklığı 6 eşit parçaya böl: 24 / 6 = 4. Bir parça, standart sapmadır: σ = 4." },
        { s: "Varyans, standart sapmanın karesidir: 4 × 4 = 16. σ² = 16." },
        { s: "Elimizde iki sonuç var: 4 ve 16. Soruya geri dön.", sor: { soru: "Standart sapma soruldu. Cevap hangisi?", sik: ["4", "16", "24"], dogru: 0, neden: { 1: "16 varyans. Standart sapmada kare alınmaz.", 2: "24, b − a farkı; 6'ya bölmeyi unuttun." } } },
        { s: "Standart sapma <b>4</b>. Soru varyansı sorsaydı cevap 16 olurdu. Kitabın cevap anahtarı burada 2 diyor; kitabın kendi formülüyle sonuç 4'tür." },
      ], atolye: "pert-var" },

    { id: "b5-aralik", bolum: "b5", kisa: "%95 aralık", ad: "%95 güven aralığı", alt: "Gözden Geçirelim S9", soruId: "gg-b5-09", sayfa: "B5 s. 22, 27–28, 32–33", sahne: aralik,
      hesap: `<p data-g="0">μ = 20 &nbsp; σ² = 9</p><p data-g="1">μ ± 1,96 × σ</p><p data-g="2">σ = √9 = <b>3</b></p><p data-g="3">1,96 × 3 = <b>5,88</b></p><p data-g="4">20 − 5,88 = <b>14,12</b></p><p data-g="5">20 + 5,88 = <b>25,88</b></p><p data-g="6-"><b>14,12 ile 25,88</b></p>`,
      adimlar: [
        { s: "Projenin beklenen süresi μ = 20, varyansı σ² = 9. Proje %95 olasılıkla hangi iki süre arasında biter?" },
        { s: "Kural: ortalamadan 1,96 tane <b>standart sapma</b> geri git, 1,96 tane ileri git.", sor: { soru: "Öyleyse 1,96 hangi sayıyla çarpılır?", sik: ["9", "3", "20"], dogru: 1, neden: { 0: "9 varyans. Önce karekökünü al.", 2: "20 ortalama; aralığın ortası. Çarpılan sayı standart sapma." } } },
        { s: "Bize varyans verildi, gereken standart sapma. Karekök al: √9 = 3." },
        { s: "Gidilecek uzaklık: 1,96 × 3 = 5,88." },
        { s: "Alt sınır için çıkar: 20 − 5,88 = 14,12." },
        { s: "Üst sınır için ekle: 20 + 5,88 = 25,88." },
        { s: "Proje %95 güvenle <b>14,12 ile 25,88</b> hafta arasında biter. Soruda faaliyetlerin varyansları tek tek verilirse önce <b>kritik</b> olanların varyanslarını topla, karekökü sonra al." },
      ], atolye: "pert-aralik" },
  ];
})();
