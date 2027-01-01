/* İzleyerek çöz / animasyonlu ders verisinin tarayıcısız denetimi:  node araclar/test/izle_statik.js <ders>
   Yapı (kimlik, adım, her yanlış şıkkın nedeni, çıkmış soruyla eşleşme, anlatım uzunluğu) ve her adımda görünen yazıların
   taşması, kartına sığması, birbirine binmesi. Yazı genişliği yaklaşık hesaplanır; son söz gerçek tarayıcının. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ders = process.argv[2] || "hzpz", kok = path.join(__dirname, "../../public", ders);
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(kok, "izle.js"), "utf8"), ctx);
const IZLE = ctx.window.IZLE, hata = [];
const SORU = {}; fs.readdirSync(path.join(kok, "sorular")).forEach((f) => [].concat(JSON.parse(fs.readFileSync(path.join(kok, "sorular", f)))).forEach((v) => (v.sorular || []).forEach((q) => (SORU[q.id] = q))));
const icinde = (ar, i) => ar.split(",").some((p) => { const m = p.trim().match(/^(\d+)(-(\d*))?$/); if (!m) { throw new Error("bozuk aralık: " + ar); } const a = +m[1]; return i >= a && i <= (m[2] ? (m[3] ? +m[3] : 1e9) : a); });
const gen = (t, b, kalin) => [...t].reduce((a, c) => a + (/[iılIj.,:;'’!|()· tfr]/.test(c) ? 0.33 : /[mwMW]/.test(c) ? 0.86 : /[A-ZÇĞİÖŞÜ]/.test(c) ? 0.67 : 0.55), 0) * b * (kalin ? 1.05 : 1);
function ogeler(svg) { // küçük etiket ağacı gezgini
  const yig = [], cikti = []; const re = /<(\/?)([a-z]+)([^>]*?)(\/?)>([^<]*)/gi; let m, son = null;
  while ((m = re.exec(svg))) {
    const [, kapa, ad, oz, tek, metin] = m;
    if (kapa) { const u = yig.pop(); if (!u || u.ad !== ad) throw new Error(`etiket uyumsuz: ${u && u.ad} / ${ad}`); continue; }
    const a = {}; oz.replace(/([\w-]+)="([^"]*)"/g, (_, k, v) => { if (k in a) throw new Error(`çift öznitelik ${k}: ${oz}`); a[k] = v; });
    const d = { ad, a, atalar: yig.slice() };
    if (ad === "text") { d.metin = metin; cikti.push(d); } else if (ad === "rect") cikti.push(d);
    if (!tek) yig.push(d);
  }
  if (yig.length) throw new Error("kapanmayan etiket " + yig.map((x) => x.ad)); return cikti;
}
const ids = new Set(); let kelimeTop = 0;
for (const f of IZLE) {
  const h = (x) => hata.push(`${f.id}: ${x}`);
  if (ids.has(f.id)) h("aynı kimlik"); ids.add(f.id);
  for (const k of ["ad", "kisa", "alt", "sayfa", "sahne", "bolum"]) if (!f[k]) h(k + " yok");
  if (f.soruId && !SORU[f.soruId]) h("soru yok " + f.soruId);
  if (f.tur === "ders" && !(f.akil || []).length) h("akılda kalsın yok");
  const N = f.adimlar.length; if (!f.adimlar.some((a) => a.sor)) h("hiç soru yok"); if (f.adimlar[N - 1].sor) h("son adım soru olamaz");
  f.adimlar.forEach((a, i) => {
    const w = a.s.replace(/<[^>]+>/g, "").split(/\s+/).length; kelimeTop += w; if (w > 40) h(`adım ${i}: ${w} kelime`);
    if (a.sor) { if (!(a.sor.dogru in a.sor.sik)) h(`adım ${i}: doğru şık yok`); a.sor.sik.forEach((_, j) => { if (j !== a.sor.dogru && !(a.sor.neden || {})[j]) h(`adım ${i}: ${j}. şıkkın nedeni yok`); }); if ((a.sor.neden || {})[a.sor.dogru]) h(`adım ${i}: doğru şıkka neden yazılmış`); }
  });
  let og; try { og = ogeler(f.sahne); } catch (e) { h(e.message); continue; }
  if (!f.tur) continue; // sayısal çözümlerin sahneleri elle kurulmuş; gerçek tarayıcı testi var
  const H = +f.sahne.match(/viewBox="0 0 400 (\d+)"/)[1];
  for (let i = 0; i < N; i++) {
    const gorunur = (d) => [d, ...d.atalar].every((x) => !x.a["data-g"] || icinde(x.a["data-g"], i)) && ![d, ...d.atalar].some((x) => (x.a["data-s"] || "").split(";").some((p) => p.split(":")[1] === "silik" && icinde(p.split(":")[0], i)));
    const kay = (d) => [d, ...d.atalar].reduce((t, x) => { if (!x.a["data-kay"]) return t; const [ar, k] = x.a["data-kay"].split("|"); if (!icinde(ar, i)) return t; const [a, b] = k.split(",").map(Number); return [t[0] + a, t[1] + b]; }, [0, 0]);
    const kut = og.filter((d) => d.ad === "text" && gorunur(d)).map((d) => {
      const c = d.a.class || "", b = +((d.a.style || "").match(/font-size:([\d.]+)px/) || [])[1] || (/kucuk-y/.test(c) ? 11.5 : 14), g = gen(d.metin, b, /kalin|y-|beyaz|sayi/.test(c)), [kx, ky] = kay(d), x = +d.a.x + kx, y = +d.a.y + ky;
      const sol = /orta/.test(c) ? x - g / 2 : d.a["text-anchor"] === "end" ? x - g : x; return { t: d.metin, sol, sag: sol + g, ust: y - b * 0.75, alt: y + b * 0.2, d, kx };
    });
    kut.forEach((a, j) => {
      if (a.sol < -2 || a.sag > 402 || a.ust < -1 || a.alt > H + 1) h(`adım ${i} taşma: ${a.t} (${a.sol.toFixed(0)}–${a.sag.toFixed(0)}, alt ${a.alt.toFixed(0)}/${H})`);
      const kart = a.d.atalar.slice().reverse().find((x) => /kart|ad-serit/.test(x.a.class || "")); if (kart) { const r = og.find((x) => x.ad === "rect" && x.atalar.includes(kart)); const rx = +r.a.x + a.kx; if (a.sol < rx + 2 || a.sag > rx + +r.a.width - 2) h(`adım ${i} karta sığmıyor: ${a.t} (${(a.sag - a.sol).toFixed(0)} > ${r.a.width})`); }
      kut.slice(j + 1).forEach((b) => { const x = Math.min(a.sag, b.sag) - Math.max(a.sol, b.sol), y = Math.min(a.alt, b.alt) - Math.max(a.ust, b.ust); if (x > 1.5 && y > 2) h(`adım ${i} çakışma: ${a.t} / ${b.t}`); });
    });
    // görünen kartlar birbirinin yazısını örtmesin
    const krt = og.filter((d) => d.ad === "rect" && d.atalar.some((x) => /kart/.test(x.a.class || "")) && gorunur(d)).map((d) => { const [kx, ky] = kay(d); return { s: +d.a.x + kx, u: +d.a.y + ky, w: +d.a.width, h: +d.a.height, k: d.atalar[d.atalar.length - 1] }; });
    krt.forEach((r) => kut.forEach((a) => { if (a.d.atalar.includes(r.k)) return; const x = Math.min(a.sag, r.s + r.w) - Math.max(a.sol, r.s), y = Math.min(a.alt, r.u + r.h) - Math.max(a.ust, r.u); if (x > 2 && y > 2) h(`adım ${i} kartın altında: ${a.t}`); }));
  }
}
// aynı satırı adım adım yazma
const gor = new Set(), oz = hata.filter((x) => { const k = x.replace(/adım \d+ /, ""); if (gor.has(k)) return false; gor.add(k); return true; });
console.log(oz.join("\n") || "İzle (statik): hepsi geçti"); console.log(`${IZLE.length} film, ${IZLE.reduce((a, f) => a + f.adimlar.length, 0)} adım, ${IZLE.reduce((a, f) => a + f.adimlar.filter((x) => x.sor).length, 0)} ara soru, ${kelimeTop} kelime`);
process.exit(hata.length ? 1 : 0);
