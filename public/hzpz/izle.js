/* Hizmet Pazarlaması — animasyonlu dersler ve şaşırtan çıkmış soruların çözümü (elle yazılır; motor: ../ortak/izle.js)
   Kaynak: ders kitabı, Bölüm 4–6 (s. 83–137) ve Bölüm 1 s. 19. Günlük örneklerin bir kısmı bizim; tanım, liste ve adlar kitaptan.
   Test: node araclar/test/izle_statik.js hzpz  (tarayıcıyla: python3 araclar/test/izle.py <klasör> hzpz) */
(() => {
  "use strict";
  // ---------- sahne parçaları (viewBox 400 birim genişlik) ----------
  // o: g görünme, gec gecikme, v fosfor, s "adım:sınıf", kay "adım|dx,dy"
  const oz = (o = {}) => ["g", "gec", "v", "s", "kay"].map((k) => (o[k] !== undefined ? ` data-${k}="${o[k]}"` : "")).join("");
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" class="${o.c === undefined ? "orta" : o.c}"${o.b ? ` style="font-size:${o.b}px"` : ""}${oz(o)}>${t}</text>`;
  // kart: satırlar dizi ya da metin; alt: küçük satırlar
  const K = (x, y, w, h, t, o = {}) => {
    const a = [].concat(t), k = [].concat(o.alt || []), yuk = a.length * 17 + k.length * 14; let yy = y + (h - yuk) / 2 + 13;
    return `<g class="hucre kart ${o.sinif || ""}"${oz(o)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${a.map((s) => { const r = `<text class="orta kalin" x="${x + w / 2}" y="${yy}"${o.b ? ` style="font-size:${o.b}px"` : ""}>${s}</text>`; yy += 17; return r; }).join("")}${k.map((s) => { const r = `<text class="orta kucuk-y" x="${x + w / 2}" y="${yy - 2}">${s}</text>`; yy += 14; return r; }).join("")}</g>`;
  };
  const SERIT = (x, y, w, t, o = {}) => `<g class="ad-serit"${oz(o)}><rect x="${x}" y="${y}" width="${w}" height="24" rx="4"/><text class="orta" x="${x + w / 2}" y="${y + 17}"${o.b ? ` style="font-size:${o.b}px"` : ""}>${t}</text></g>`;
  const P = (x, y, renk, o = {}) => `<g class="kisi"${oz(o)}><circle class="${renk}" cx="${x}" cy="${y}" r="9"/><path class="${renk}" d="M${x - 15} ${y + 36}v-8a15 15 0 0 1 30 0v8z"/></g>`;
  const OK = (d, o = {}) => `<g class="kenar"${oz(o)}><path class="ok" d="${d}" marker-end="url(#hzok)"/></g>`;
  const G = (o, ...ic) => `<g${oz(o)}>${ic.join("")}</g>`;
  const X = (x, y, r, o = {}) => `<path class="carpi"${oz(o)} d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}"/>`;
  const TIK = (x, y, o = {}) => `<path class="tamam-i"${oz(o)} d="M${x - 7} ${y}l5 6l9 -12"/>`;
  const SVG = (h, ad, ...ic) => `<svg viewBox="0 0 400 ${h}" role="img" aria-label="${ad}"><defs><marker id="hzok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path class="ok-uc" d="M0 0L10 5L0 10z"/></marker></defs>${ic.join("")}</svg>`;
  const sor = (soru, sik, dogru, neden) => ({ soru, sik, dogru, neden });
  const NOT = "Günlük örneklerin bir kısmı bizim; tanımlar ve listeler kitaptan.";

  // =====================================================================
  // BÖLÜM 4 — İNSAN
  // =====================================================================
  const B4 = [
    { id: "b4-komisyon", kisa: "Komisyonun tarzı", ad: "Bu komisyon nasıl soruyor?", alt: "Vizenden çıkan kalıplar ve şık eleme", sayfa: "2026-27 Güz Vize", not: "Sayılar senin 2026-27 Güz Vize sorularından. Kutu ve tablo ayrımı kitabın metin akışından çıkarıldı.",
      sahne: SVG(250, "Komisyonun soru kalıpları, yabancı şık kurma yolları ve eleme adımları",
        G({ g: "0" }, ...[["13", "“değildir / yanlıştır”", 260, "b-c"], ["5", "tanım ver, kavramı sor", 100, "m-c"], ["2", "öncüllü (i, ii, iii)", 40, "gri-c"]].map(([n, t, w, c], i) => `<rect class="${c} uza" data-g="0" data-gec="${i * 500}" x="50" y="${34 + i * 66}" width="${w}" height="26" rx="4"/>` + T(26, 54 + i * 66, n, { c: "orta kalin", b: 20 }) + T(50, 26 + i * 66, t, { c: "kalin", b: 14 }))),
        G({ g: "1" }, ...[["14", "tablo, şekil, bilgi kutusu", 280, "m-c"], ["5", "maddeli liste", 100, "a-c"], ["1", "düz metin", 20, "gri-c"]].map(([n, t, w, c], i) => `<rect class="${c} uza" data-g="1" data-gec="${i * 500}" x="50" y="${34 + i * 66}" width="${w}" height="26" rx="4"/>` + T(26, 54 + i * 66, n, { c: "orta kalin", b: 20 }) + T(50, 26 + i * 66, t, { c: "kalin", b: 14 }))),
        G({ g: "2" }, SERIT(10, 12, 170, "İmaj"), SERIT(220, 12, 170, "Personel"), ...["semboller", "medya", "atmosfer", "etkinlikler"].map((t, i) => K(10, 44 + i * 36, 170, 30, t, { b: 13 })), K(220, 44, 170, 30, "duyarlılık", { b: 13, sinif: "tuzak" }), OK("M250 78C240 200 220 208 186 208", { g: "2", gec: 700 }), K(10, 192, 170, 32, "duyarlılık", { g: "2", gec: 1100, b: 13, s: "2:tuzak" }), T(305, 234, "komşu listeden ödünç", { c: "orta y-yanlis", b: 14 })),
        G({ g: "3" }, K(20, 20, 360, 56, "“… iki ana gruba ayrılır”", { alt: "kitapta" }), OK("M200 80V112", { g: "3" }), K(20, 116, 360, 56, "“… üç ana gruba ayrılır”", { alt: "sınavda", s: "3:tuzak" }), T(200, 212, "tek sözcük ya da sayı değişti", { c: "orta y-yanlis", b: 15 })),
        G({ g: "4-6" }, SERIT(10, 12, 186, "Mallar"), SERIT(204, 12, 186, "Hizmetler"), K(10, 44, 186, 40, "standart"), K(204, 44, 186, 40, "değişken"), OK("M110 88L290 122", { g: "4-6" }), OK("M290 88L110 122", { g: "4-6" }), K(10, 126, 186, 40, "değişken", { s: "4-:tuzak" }), K(204, 126, 186, 40, "standart", { s: "4-:tuzak" }), T(200, 206, "sütunlar yer değiştirdi", { c: "orta y-yanlis", b: 15 })),
        G({ g: "7" }, ...["Olumsuz sözcüğün altını çiz", "Hangi liste? Adını söyle", "Listede olanları tikle", "Kalanlar arasında seç"].map((t, i) => K(50, 10 + i * 58, 300, 42, `${i + 1}. ${t}`, { g: "7", gec: i * 600 }))),
        G({ g: "8" }, K(20, 14, 360, 46, "Aynı kavram iki şıkta", { alt: "iki ayrı tanım varsa biri yanlış", g: "8" }), K(20, 74, 360, 46, "“yalnızca, her zaman”", { alt: "kesin söz şüphelidir", g: "8", gec: 700 }), K(20, 134, 360, 46, "Tuhaf gelen şık", { alt: "çoğu zaman kitabın kendi sözü", g: "8", gec: 1400 })),
        G({ g: "9" }, K(14, 40, 110, 64, "8", { alt: "emin olduğun", b: 22 }), T(140, 80, "+", { c: "orta kalin", b: 22 }), K(156, 40, 110, 64, "6", { alt: "12’nin yarısı", b: 22, v: "9" }), T(282, 80, "=", { c: "orta kalin", b: 22 }), K(298, 40, 92, 64, "14", { alt: "doğru", b: 22 }), T(200, 150, "geçmek için 13 yeter", { c: "orta y-dogru", b: 16 }), T(200, 184, "yanlış götürmüyor: boş bırakma", { c: "orta kalin", b: 14 })),
        G({ g: "10" }, ...["A", "B", "C", "D", "E"].map((h, i) => K(14 + i * 76, 40, 66, 60, h, { alt: "4 kez", b: 20, g: "10", gec: i * 250 })), T(200, 146, "5 sınavın 4’ünde böyleydi", { c: "orta y-vurgu", b: 15 }), T(200, 176, "kural değil, yalnız eşitlik bozucu", { c: "orta kucuk-y" }))),
      adimlar: [
        { s: "Vizende 20 sorunun <b>13'ü</b> “hangisi değildir, hangisi yanlıştır” diye sordu. Beşi tanım verip kavramı istedi, ikisi öncüllüydü." },
        { s: "Sorular nereden geldi? <b>14'ü</b> tablo, şekil ve bilgi kutularından, beşi maddeli listelerden. Düz metinden yalnız bir soru var. Konuyu anlamak yetmiyor; <b>listeyi bilmek</b> gerekiyor." },
        { s: "Yabancı şık üç yoldan kuruluyor. Birincisi: <b>komşu listeden ödünç</b>. Duyarlılık gerçek bir değişken, ama imajın değil personelin." },
        { s: "İkincisi: <b>tek sözcük ya da sayı</b> değişiyor. Kitapta iki ana grup var; sınavda uzun cümlenin içinde üç oldu." },
        { s: "Üçüncüsü: <b>iki sütun yer değiştiriyor</b>. Mallar standart, hizmetler değişkendir; şıkta tersi yazıyordu." },
        { s: "Sıra sende.", sor: sor("“Düşük sıcaklık bilişsel karar verme eğilimini artırır.” Bu hangi oyun?", ["Komşu listeden ödünç", "Karşılıklar yer değiştirmiş", "Uydurma kavram"], 1, { 0: "Sıcaklık da bilişsel karar da aynı bulgunun içinde; başka listeden gelen yok.", 2: "İki kavram da kitapta var, yalnız eşleşmesi ters." }) },
        { s: "Evet. Düşük sıcaklık <b>duygusal</b>, yüksek sıcaklık <b>bilişsel</b> karara yöneltir. Mal ile hizmet satırındaki oyunun aynısı." },
        { s: "Arada kaldığında <b>elemeye</b> geç. Olumsuz sözcüğün altını çiz, hangi liste olduğunu söyle, listede olduğundan emin olduklarını tikle. Seçimi yalnız kalanlar arasında yap." },
        { s: "Üç ipucu daha. Aynı kavram iki şıkta iki ayrı tanımla geçiyorsa biri yanlıştır. “Yalnızca, her zaman” şüphelidir. Tuhaf gelen şık ise çoğu zaman <b>kitabın kendi sözüdür</b>." },
        { s: "Vizede 8 sorudan emindin, 12'sinde arada kaldın. O 12'yi <b>iki şıkka</b> indirebilirsen ortalama altısı tutar: 14 doğru. Geçmek için 13 yetiyor. Hiçbir soruyu boş bırakma." },
        { s: "En son çare: harfleri say. Elimizdeki beş sınavın dördünde her harf tam <b>dört kez</b> doğru cevaptı. Emin olduklarını say, eksik kalan harfe yönel. Bu bir kural değil; yalnız iki şık arasında kaldığında kullan." },
      ], akil: ["Üç oyun: komşu liste, tek sözcük, yer değiştirme.", "Önce ele, sonra seç; boş bırakma.", "Tablo, kutu ve listeleri düz metinden önce tekrar et."] },

    { id: "b4-kim", kisa: "Sahnede kimler var?", ad: "İnsan faktörü: sahnede kimler var?", alt: "Üç yoldan etki ve yarı zamanlı pazarlamacı", sayfa: "s. 85–86",
      sahne: SVG(236, "Restoranda personel, müşteri ve aynı hizmeti tüketen diğer insanlar",
        G({ g: "1-" }, P(40, 34, "m-c", { v: "1" }), T(40, 88, "arka aşama", { c: "orta kucuk-y" }), P(108, 34, "m-c", { v: "1" }), T(108, 88, "ön saf", { c: "orta kucuk-y" }), `<path class="kesik" d="M74 18V92"/>`),
        P(196, 34, "a-c", { v: "2" }), T(196, 88, "müşteri", { c: "orta kucuk-y" }),
        G({ g: "3-" }, P(276, 34, "gri-c", { v: "3" }), P(320, 34, "gri-c", { v: "3" }), P(364, 34, "gri-c", { v: "3" }), T(320, 88, "aynı anda tüketenler", { c: "orta kucuk-y" })),
        OK("M124 50H174", { g: "1-" }), OK("M254 50H218", { g: "3-" }),
        K(6, 108, 122, 48, "Personel", { g: "1-5,8-", v: "1", alt: "her aşamada katkı" }), K(138, 108, 116, 48, "Müşteri", { g: "2-5,8-", v: "2", alt: "ortak üretici" }), K(264, 108, 130, 48, "Diğer insanlar", { g: "3-5,8-", v: "3", alt: "atmosfer ve imaj" }),
        K(90, 174, 220, 40, "Şirket sahipleri?", { g: "4-5", s: "5:tuzak;5-:ustu" }),
        K(20, 112, 360, 42, "Hepsi: yarı zamanlı pazarlamacı", { g: "7", v: "7", alt: "Gummesson (2007)" }),
        T(200, 136, "“Yarı zamanlı pazarlamacı” kim?", { g: "6", c: "orta kalin" }),
        G({ g: "8-" }, ...["işe alma", "eğitim", "motive etme", "ödüllendirme"].map((t, i) => K(6 + i * 98, 170, 92, 28, t, { b: 12 })), T(200, 222, "yalnız personel kararı değil, pazarlama karması kararı", { c: "orta y-vurgu", b: 13 }))),
      adimlar: [
        { s: "Bir restoranda oturuyorsun. Hizmetin nasıl geçeceğini kim belirliyor? Kitap, geniş anlamda insan faktörünün hizmeti <b>üç yoldan</b> etkilediğini söyler." },
        { s: "Birincisi <b>personel</b>. Yalnız karşındaki garson değil, görmediğin aşçı da. Personel hizmetin her aşamasında kaliteye katkı verir." },
        { s: "İkincisi <b>müşterinin kendisi</b>. Arabasını tamirciye kendi götüren müşteri gibi, hizmete katılır. Kitap buna <b>ortak üretici</b> der." },
        { s: "Üçüncüsü, hizmeti <b>aynı anda tüketen diğer insanlar</b>. Dolu bir tiyatro salonu herkese hoş bir atmosfer yaratır; boş salon tersini yapar." },
        { s: "Sınav bu üçlüdeki bir ismi değiştirip şıklara koyuyor.", sor: sor("Geniş anlamda insan faktörü içinde hangisi yok?", ["Müşteriler", "Şirket sahipleri", "Hizmeti tüketen diğer insanlar"], 1, { 0: "Müşteri listede: hizmete katılır, ortak üreticidir.", 2: "Diğer insanlar listede: tiyatro salonu örneği." }) },
        { s: "Doğru. Şirket sahipleri ve pazarlama yöneticileri bu üçlüde yok. Geçen yılki finalin 6. sorusu tam böyle kurulmuştu." },
        { s: "Bir kavram daha var: Gummesson'un <b>yarı zamanlı pazarlamacı</b> sözü.", sor: sor("Gummesson'a göre yarı zamanlı pazarlamacı kimdir?", ["Pazarlama departmanı", "Hizmet sektöründeki tüm aktörler", "İşletme sahipleri"], 1, { 0: "Pazarlama departmanının işi zaten pazarlama. Kavram, pazarlamanın yalnız onlara ait olmadığını anlatır.", 2: "Kavram tek bir grubu değil, sürece katılan herkesi kapsar." }) },
        { s: "Hizmet sektöründeki <b>tüm aktörler</b>. Çünkü hepsinin davranışı, müşterinin aldığı çıktıyı doğrudan etkiler." },
        { s: "Bu yüzden işe alma, eğitim, motive etme ve ödüllendirme yalnız personel kararı sayılmaz; <b>pazarlama karması kararıdır</b>. Etkilediği iki şeyi de unutma: müşteri algısı ve hizmet kalitesi." },
      ], akil: ["Üçlü: personel, müşteriler, hizmeti tüketen diğer insanlar.", "Yarı zamanlı pazarlamacı = tüm aktörler (Gummesson).", "Tuzak: şirket sahipleri, pazarlama yöneticileri, pazarlama departmanı."] },

    { id: "b4-servqual", kisa: "SERVQUAL: beş boyut", ad: "SERVQUAL: bir otelde beş boyut", alt: "Güvenilirlik ile güvence, somut ile soyut tuzağı", sayfa: "s. 86–87",
      sahne: SVG(236, "SERVQUAL modelinin beş boyutu ve anlamları",
        G({ g: "0" }, K(80, 50, 240, 60, "SERVQUAL", { alt: "hizmet kalitesi ölçeği", b: 20 }), ...[0, 1, 2, 3, 4].map((i) => K(90 + i * 46, 134, 36, 36, String(i + 1))), T(200, 200, "beş boyut", { c: "orta y-vurgu" })),
        ...[["Güvenilirlik", "sürekli tutarlı ve doğru sunum"], ["Güvence", "bilgi ve nezaketle güven vermek"], ["Somut unsurlar", "giyim, bakım, görünüm, fiziksel boyut"], ["Empati", "kişisel ihtiyacı anlamak, özel ilgi"], ["Tepki verme", "talebe ve şikâyete hızlı, etkili yanıt"]].map(([a, b], i) => {
          const y = 6 + i * 45, o = { g: `${i + 1}-`, v: [`1,7`, `2,7`, `3,9`, "4", "5"][i], };
          return G({ s: i < 2 ? "8-9:silik" : "7:silik" }, K(4, y, 128, 38, a, { g: o.g, v: o.v }), T(142, y + 24, b, { c: "", g: i === 2 ? "3-8" : o.g, gec: 350, b: 13.5 }));
        }),
        K(150, 96, 246, 38, "Soyut unsurlar", { g: "9", s: "9:tuzak;9-:ustu" })),
      adimlar: [
        { s: "SERVQUAL hizmet kalitesini <b>beş boyutla</b> ölçer. Bir otele giriş yaptığını düşün; beşini sırayla yaşayacaksın." },
        { s: "Oda her gelişinde söz verildiği gibi: temiz ve hazır. Hizmetin sürekli <b>tutarlı ve doğru</b> sunulması: güvenilirlik." },
        { s: "Resepsiyon görevlisi işini biliyor ve nazik; için rahatlıyor. <b>Bilgi ve nezaketle</b> güven vermek: güvence." },
        { s: "Personelin giyimi, bakımı, genel görünümü. Hizmetin <b>fiziksel</b> boyutları: somut unsurlar." },
        { s: "Görevli, çocuğunla geldiğini görüp sana uygun odayı öneriyor. Kişisel ihtiyacı anlayıp <b>özel ilgi</b> göstermek: empati." },
        { s: "Klima bozuk; aradın, hemen geldiler. Talep ve şikâyete <b>hızlı ve etkili</b> yanıt: tepki verme." },
        { s: "Adı birbirine en çok benzeyen ikiliye bakalım.", sor: sor("“Hizmetin sürekli tutarlı ve doğru sunulması” hangisidir?", ["Güvence", "Güvenilirlik", "Tepki verme"], 1, { 0: "Güvence çalışanla ilgilidir: bilgisi ve nezaketiyle güven verir.", 2: "Tepki verme hızla ilgilidir: talebe çabuk yanıt." }) },
        { s: "Güvenilirlikte <b>hizmet</b> şaşmaz; güvencede <b>çalışan</b> güven verir. Tanımda “tutarlı” görürsen güvenilirlik, “bilgi ve nezaket” görürsen güvence." },
        { s: "Şimdi sınavın en sevdiği oyun.", sor: sor("Hangisi SERVQUAL boyutlarından değildir?", ["Empati", "Güvence", "Soyut unsurlar"], 2, { 0: "Empati dördüncü boyut: özel ilgi.", 1: "Güvence ikinci boyut: bilgi ve nezaket." }) },
        { s: "Boyutun adı <b>somut</b> unsurlar. Geçen yılki finalin 13. sorusunda tek harf değişti, “soyut” oldu. Listeyi kelimesi kelimesine bil." },
      ], akil: ["Güvenilirlik: tutarlı ve doğru. Güvence: bilgi ve nezaket.", "Somut unsurlar, empati (özel ilgi), tepki verme (hızlı yanıt).", "Tuzak: “soyut unsurlar” diye bir boyut yok."] },

    { id: "b4-davranis", kisa: "Tüketici davranışı", ad: "Tüketici davranışı: satın alma anından ibaret değil", alt: "Varsayımlar, roller, bilim dalları", sayfa: "s. 88–89",
      sahne: SVG(244, "Satın almanın öncesi, anı ve sonrası; beş tüketici rolü",
        G({ g: "0" }, P(200, 30, "a-c"), K(20, 96, 170, 46, "İhtiyaçlarını", { alt: "karşılamak" }), K(210, 96, 170, 46, "Toplumda kabul", { alt: "görmek" }), T(200, 166, "tüketicinin iki temel amacı", { c: "orta kucuk-y" })),
        G({ g: "1-3,6-" }, `<path class="cizgi" d="M14 78H386"/>`, K(10, 14, 116, 40, "Öncesi", { v: "2,7", alt: "araştırma", b: 14 }), K(142, 14, 116, 40, "Satın alma anı", { v: "2", s: "7-:silik" }), K(274, 14, 116, 40, "Sonrası", { v: "2,7", alt: "kullanma" }),
          ...[68, 200, 332].map((x) => `<circle class="m-c" cx="${x}" cy="78" r="6"/>`)),
        K(10, 98, 186, 34, "Güdülenmiş eylemdir", { g: "1-3,6-", v: "1" }), K(204, 98, 186, 34, "Değişen, gelişen süreçtir", { g: "2-3,6-", v: "2", b: 13.5 }), K(10, 140, 186, 34, "Karmaşıktır", { g: "3,6-", v: "3" }),
        G({ g: "4" }, ...["başlatıcı", "etkileyici", "karar verici", "satın alıcı", "kullanıcı"].map((t, i) => P(40 + i * 80, 40, ["a-c", "m-c", "b-c", "gri-c", "a-c"][i], { g: "4", gec: i * 350 }) + T(40 + i * 80, 96, t, { c: "orta kalin", g: "4", gec: i * 350, b: 13 })), T(200, 130, "aynı üründe beş ayrı rol", { c: "orta kucuk-y" })),
        K(204, 140, 186, 34, "Farklı rollerle ilgilenir", { g: "6-", b: 13.5 }), K(10, 182, 380, 34, "Çevreden etkilenir; gruba, aileye, kültüre göre farklılaşır", { g: "6-", b: 12.5 }),
        G({ g: "5" }, P(200, 92, "a-c"), ...[["çevre", 60, 60], ["sosyal gruplar", 330, 60], ["aile", 60, 170], ["kültür", 330, 170]].map(([t, x, y], i) => K(x - 50, y - 18, 100, 34, t, { g: "5", gec: i * 250, b: 13 }) + OK(`M${x < 200 ? x + 54 : x - 54} ${y}L${x < 200 ? 176 : 224} ${y < 100 ? 92 : 118}`, { g: "5", gec: i * 250 + 200 })))),
      adimlar: [
        { s: "<b>Tüketici</b>, ihtiyacını gidermek için bir malı bedel ödeyerek <b>nihai tüketim</b> amacıyla satın alan kişidir. İki temel amacı var: ihtiyaçlarını karşılamak ve toplumda kabul görmek." },
        { s: "Tüketici davranışı incelenirken bazı varsayımlardan yola çıkılır. İlki: davranış <b>güdülenmiş</b> bir eylemdir. Seni harekete geçiren bir neden vardır." },
        { s: "İkincisi: sürekli <b>değişen ve gelişen bir süreçtir</b>. Telefonu almadan önce başlar, alırken sürer, aldıktan sonra da devam eder." },
        { s: "Üçüncüsü: <b>karmaşıktır</b>. Ekmek alırken saniyeler, araba alırken aylar geçer; kararın zorluğu ve süresi değişir." },
        { s: "Dördüncüsü: <b>farklı rollerle</b> ilgilenir. Başlatıcı, etkileyici, karar verici, satın alıcı ve kullanıcı ayrı kişiler olabilir." },
        { s: "Son olarak <b>çevresel faktörlerden</b> etkilenir; sosyal gruplara, kişilere, ailelere ve kültürlere göre farklılık gösterir." },
        { s: "Geçen yılki finalin 16. sorusu bu listeden geldi.", sor: sor("Hangisi bu varsayımlardan değildir?", ["Karmaşık bir süreçtir", "Satın alma anına odaklanır", "Güdülenmiş eylemlerdir"], 1, { 0: "Karmaşıktır varsayımı listede: kararın zorluğu ve süresi değişir.", 2: "Listenin ilk maddesi bu." }) },
        { s: "Süreç satın almadan önce başlar, sonra da sürer; yani yalnız o ana <b>odaklanmaz</b>. Şık, varsayımın tam tersini söylüyordu." },
        { s: "Bir ayrıntı: alan <b>disiplinler arasıdır</b>; sosyoloji, psikoloji, antropoloji ve ekonomiden yararlanır. İlk açıklamalar ise büyük ölçüde ekonomi ve psikolojiye dayanıyordu." },
      ], akil: ["Öncesi, anı, sonrası: davranış bir süreçtir.", "Beş rol: başlatıcı, etkileyici, karar verici, satın alıcı, kullanıcı.", "Tuzak: “satın alma anına odaklanır”."] },

    { id: "b4-sepet", kisa: "Üç sepet: faktörler", ad: "Üç sepet: psikolojik, sosyo-kültürel, demografik", alt: "Sosyal sınıf hangi sepette?", sayfa: "s. 89–93",
      sahne: SVG(252, "Tüketici davranışını etkileyen faktörlerin üç sepete ayrılması",
        ...[["Psikolojik", ["Öğrenme", "Güdülenme", "Algılama", "Tutum", "Kişilik"], "1-", "1"], ["Sosyo-kültürel", ["Grup etkisi", "Aile", "Kültür"], "2-", "2,5"], ["Demografik", ["Yaş", "Cinsiyet", "Eğitim", "Meslek", "Gelir", "Coğrafi yerleşim"], "3-", "3"]].map(([ad, l, g, v], k) => {
          const x = 4 + k * 133; return SERIT(x, 4, 126, ad) + `<path class="kesik" d="M${x} 28V212H${x + 126}V28"/>` + l.map((t, i) => K(x + 6, 34 + i * 29, 114, 25, t, { g, gec: i * 180, v: k === 1 && t === "Aile" ? "7" : undefined, b: 12.5 })).join("");
        }),
        K(143, 121, 114, 25, "Sosyal sınıf", { g: "4-", v: "4,5", b: 12.5, kay: "4|0,101" }),
        T(200, 240, "gelir + meslek + eğitim ilişkisi, ama sosyal bir yapı", { g: "5", c: "orta kucuk-y" }),
        T(200, 240, "en önemli sosyal etken: aile", { g: "7-", c: "orta y-vurgu", b: 13 })),
      adimlar: [
        { s: "Bizi satın almaya iten her şeyi üç sepete ayıracağız. Kural basit: içimde mi, çevremde mi, kimlik bilgimde mi?" },
        { s: "<b>İçimde</b> olanlar psikolojik: öğrenme, güdülenme, algılama, tutum, kişilik." },
        { s: "<b>Çevremden</b> gelenler sosyo-kültürel: grup etkisi, aile, kültür. Bu sepette bir yer daha var." },
        { s: "Bir <b>forma yazacağın</b> bilgiler demografik: yaş, cinsiyet, eğitim, meslek, gelir, coğrafi yerleşim." },
        { s: "Elimizde bir kart kaldı: sosyal sınıf.", sor: sor("“Sosyal sınıf” hangi sepete girer?", ["Psikolojik", "Sosyo-kültürel", "Demografik"], 1, { 0: "Psikolojik olanlar kişinin içinde olup biter; sınıf toplumdaki yerindir.", 2: "Gelirle ilgili olduğu için akla gelir ama Tablo 1'de sosyo-kültürel sütundadır." }) },
        { s: "<b>Sosyo-kültürel</b>. Gelir, meslek ve eğitim arasındaki ilişkiyi anlatır ama toplumsal bir yapıdır. Kitabın bölüm sonundaki 6. soru bunu soruyor." },
        { s: "Bu sepetin bir de birincisi var.", sor: sor("Kitaba göre sosyal etkenlerin en önemlisi hangisi?", ["Kültür", "Aile", "Grup etkisi"], 1, { 0: "Kültür güçlüdür ama kitap dört etken içinde başkasını öne çıkarır.", 2: "Arkadaş ve iş grupları etkiler; kitabın “en önemli” dediği bu değil." }) },
        { s: "<b>Aile</b>. Algıyı, tutumu ve eylemi etkileyen güçlü bir faktör. Geleneksel ailede erkek, modern ailede kadın da söz sahibidir." },
        { s: "Algılama için bir ayrıntı: telefona ihtiyacın varken telefon reklamlarını daha dikkatli izlersin. Buna <b>algıda seçicilik</b> denir; algı özneldir, herkes aynı reklamdan farklı anlam çıkarabilir." },
      ], akil: ["Psikolojik: öğrenme, güdülenme, algılama, tutum, kişilik.", "Sosyo-kültürel: grup etkisi, sosyal sınıf, aile, kültür. En önemlisi aile.", "Tuzak: sosyal sınıf psikolojik ya da demografik değildir.", "Metin demografikler arasında “aile yapısı”nı da sayar (s. 93); Tablo 1'de yoktur."] },

    { id: "b4-warner", kisa: "Warner ve Freud", ad: "Detay avı: Warner'ın merdiveni ve Freud'un hakemi", alt: "Kolay unutulan iki liste", sayfa: "s. 91–92",
      sahne: SVG(250, "Warner'ın altı sosyal sınıfı ve Freud'un id, ego, süperego ayrımı",
        ...[["En üst", "soylu aileler, elit", "1"], ["Üstün altı", "yeni zengin", "1"], ["Ortanın üstü", "profesyonel meslek", "2"], ["Ortanın altı", "beyaz yaka", "2"], ["Altın üstü", "mavi yaka", "3"], ["Altın altı", "düşük gelir", "3"]].map(([a, b, n], i) => G({ g: "0-5" }, K(6 + i * 14, 6 + i * 39, 130, 32, a, { v: i === 3 ? `${n},5` : i === 4 ? `${n},5` : n }), T(146 + i * 14, 27 + i * 39, b, { c: "", g: `${n}-5`, gec: 300, b: 14 }))),
        G({ g: "6-" }, K(16, 20, 130, 54, "Süperego", { v: "6", alt: "ahlak, toplum değeri", b: 15 }), K(16, 168, 130, 54, "İd", { v: "6", alt: ["doğuştan, ilkel dürtü"], b: 15 }), K(236, 92, 140, 56, "Ego", { g: "6-", v: "8", alt: "uzlaştıran hakem", b: 15 }),
          OK("M150 48L234 104", { g: "6-", gec: 500 }), OK("M150 194L234 138", { g: "6-", gec: 500 }), OK("M81 78V164", { g: "6-" }), T(90, 126, "çatışma", { c: "y-yanlis", b: 12 }),
          T(306, 176, "at üzerindeki şövalye", { g: "8-", c: "orta y-vurgu", b: 13 }), T(200, 244, "mizaç doğuştan · karakter sonradan", { g: "9-", c: "orta kalin", b: 13.5 }))),
      adimlar: [
        { s: "Bu iki liste sınavda “garip” görünen detay sorularına çok uygun. Önce Amerikalı sosyolog <b>Warner</b>'ın altı basamaklı sosyal sınıf merdiveni." },
        { s: "Yukarıda iki basamak: <b>en üst</b>, soylu aileler. <b>Üstün altı</b>, yeni zengin olanlar." },
        { s: "Ortada iki basamak: <b>ortanın üstü</b>, profesyonel meslek sahipleri. <b>Ortanın altı</b>, beyaz yakalılar." },
        { s: "Aşağıda iki basamak: <b>altın üstü</b>, mavi yakalı işçiler. <b>Altın altı</b>, düşük gelirliler." },
        { s: "Merdivende en kolay karışan yer, yaka renkleri.", sor: sor("Beyaz yakalı çalışanlar hangi basamakta?", ["Ortanın üstü", "Ortanın altı", "Altın üstü"], 1, { 0: "Orada profesyonel meslek sahipleri var.", 2: "Orada mavi yakalı işçiler var." }) },
        { s: "<b>Ortanın altı</b>. Hemen bir basamak aşağıda, altın üstünde mavi yaka var. İki yaka yan yana durur: önce beyaz, altında mavi." },
        { s: "Şimdi Freud. <b>İd</b> doğuştan gelen ilkel dürtüdür, hemen doyum ister. <b>Süperego</b> ahlaki yöndür, sınır koyar. İkisi çatışır; <b>ego</b> dengeler." },
        { s: "Freud bir tanesini, şaha kalkmış atın üzerindeki şövalyeye benzetir.", sor: sor("O şövalye hangisi?", ["İd", "Ego", "Süperego"], 1, { 0: "İd daha çok atın kendisi gibi: dizginlenmesi gereken dürtü.", 2: "Süperego kuralları koyar; atı süren o değil." }) },
        { s: "<b>Ego</b>. İd ile süperegonun istekleri çatışınca uzlaştırmaya çalışan hakemdir." },
        { s: "Son ikili: kişiliğin doğuştan gelen kısmına <b>mizaç</b>, sonradan oluşan ve değişebilen kısmına <b>karakter</b> denir." },
      ], akil: ["Warner: soylu, yeni zengin, profesyonel, beyaz yaka, mavi yaka, düşük gelir.", "İd dürtü, süperego ahlak, ego hakem ve şövalye.", "Mizaç doğuştan, karakter sonradan."] },

    { id: "b4-katilim", kisa: "Katılım, bağlılık, SDL", ad: "Katılım üç, bağlılık iki, değer birlikte", alt: "Hizmet baskın mantık da burada", sayfa: "s. 93–97",
      sahne: SVG(244, "Müşteri katılımının üç boyutu, bağlılığın iki bileşeni ve hizmet baskın mantık",
        G({ g: "0-5" }, SERIT(6, 4, 388, "Müşteri katılımı: üç boyut"), ...[["Bilişsel", "düşünce seviyesi", "1"], ["Duygusal", "olumlu duygular", "2"], ["Davranışsal", "emek ve zaman", "3"]].map(([a, b, n], i) => K(6 + i * 132, 36, 124, 54, a, { g: `${n}-5`, v: n === "3" ? "3" : n, alt: b }))),
        G({ g: "4-5" }, SERIT(6, 120, 388, "Müşteri bağlılığı: iki bileşen"), K(6, 152, 190, 58, "Tutumsal", { v: "4", alt: ["duygusal ve bilişsel bağ,", "güven, tercih"] }), K(204, 152, 190, 58, "Davranışsal", { v: "4", alt: ["tekrar satın alma,", "tavsiye"] })),
        G({ g: "6-" }, SERIT(6, 4, 388, "Hizmet baskın mantık (SDL)"), P(56, 62, "m-c"), T(56, 116, "işletme", { c: "orta kalin" }), P(344, 62, "a-c"), T(344, 116, "müşteri", { c: "orta kalin" }), K(144, 52, 112, 44, "Değer", { v: "6,8", b: 17 }),
          OK("M82 74H142", { g: "6-" }), OK("M318 74H258", { g: "6-" }), T(200, 118, "birlikte yaratılır", { c: "orta y-vurgu", b: 13 })),
        ...[["1", "Hizmet, mübadelenin temel unsurudur"], ["2", "Çıktı değil, süreç odaklıdır"], ["3", "Değer tek taraflı değil, etkileşimle oluşur"]].map(([n, t], i) => G({ g: "7-", gec: i * 700 }, `<circle class="m-c" cx="24" cy="${150 + i * 32}" r="11"/>`, T(24, 155 + i * 32, n, { c: "orta beyaz" }), T(44, 155 + i * 32, t, { c: "", b: 14.5 })))),
      adimlar: [
        { s: "<b>Müşteri katılımı</b> kavramını ilk kez <b>Nordic okulu</b> geliştirdi. Amaç, memnuniyet ve sadakatin ötesinde kalıcı bir ilişki. Üç boyutu var." },
        { s: "<b>Bilişsel</b>: markayla ilgili düşünce seviyen. Aklında ne kadar yer tutuyor?" },
        { s: "<b>Duygusal</b>: markaya karşı olumlu duyguların." },
        { s: "<b>Davranışsal</b>: markaya harcadığın emek ve zaman." },
        { s: "<b>Müşteri bağlılığı</b> ise iki bileşenli. <b>Tutumsal</b>: duygusal ve bilişsel bağ, güven, tercih. <b>Davranışsal</b>: yeniden satın alma ve tavsiye etme." },
        { s: "İkisinde de “davranışsal” var; içerikleri farklı.", sor: sor("Markaya emek ve zaman harcamak hangisidir?", ["Katılımın davranışsal boyutu", "Bağlılığın tutumsal bileşeni", "Katılımın bilişsel boyutu"], 0, { 1: "Tutumsal bileşen duygu ve düşünce bağıdır; eylem değil.", 2: "Bilişsel boyut düşünce seviyesidir." }) },
        { s: "Katılım, <b>hizmet baskın mantıkla</b> açıklanır. İşletme değeri tek başına üretip dağıtmaz; değer müşteri ve diğer aktörlerle <b>birlikte yaratılır</b>." },
        { s: "Üç ilkesi var: hizmet mübadelenin temel unsurudur; yaklaşım çıktı değil süreç odaklıdır; değer etkileşimle oluşur. Mallar yalnız hizmeti kolaylaştıran <b>araçlardır</b>." },
        { s: "Bu kavram geçen yıl hem vizede hem finalde soruldu.", sor: sor("Müşteri değerinin hizmet etkileşimleriyle yaratıldığını vurgulayan yaklaşım hangisi?", ["İçsel pazarlama", "Marka değeri", "Hizmet baskın mantık"], 2, { 0: "İçsel pazarlama çalışana yöneliktir: memnuniyetini ve motivasyonunu artırır.", 1: "Marka değeri bir yaklaşım değil, markanın taşıdığı değerdir." }) },
        { s: "<b>Hizmet baskın mantık</b>. Soruda “birlikte yaratma”, “etkileşim” ya da “ürünler araçtır” geçiyorsa aklına bu gelsin." },
      ], akil: ["Katılım: bilişsel, duygusal, davranışsal (emek, zaman).", "Bağlılık: tutumsal, davranışsal (tekrar alma, tavsiye).", "SDL: değer birlikte yaratılır, mallar araçtır."] },

    { id: "b4-zincir", kisa: "Memnuniyet → sadakat", ad: "Memnuniyetten sadakate giden zincir", alt: "Hangisi önce, hangisi her zaman doğru değil?", sayfa: "s. 95–97, 102",
      sahne: SVG(232, "İçsel pazarlamadan müşteri sadakatine giden zincir",
        K(6, 10, 116, 48, ["İçsel", "pazarlama"], { g: "1-", v: "1", b: 14 }), OK("M124 34H140", { g: "2-" }), K(142, 10, 116, 48, ["Çalışan", "memnuniyeti"], { g: "2-", v: "2", b: 14 }), OK("M260 34H276", { g: "3-" }), K(278, 10, 116, 48, ["Hizmet", "kalitesi"], { g: "3-", v: "3", b: 14 }),
        OK("M336 60V92", { g: "4-" }), K(258, 94, 136, 52, ["Müşteri", "memnuniyeti"], { g: "0,4-", v: "0,4,6", b: 15 }), OK("M256 120H148", { g: "7-", v: "7" }), K(8, 94, 138, 52, ["Müşteri", "sadakati"], { g: "5-", v: "7", b: 15 }),
        T(202, 108, "öncülü", { g: "7-", c: "orta y-dogru", b: 13 }),
        G({ g: "8-" }, TIK(22, 172), T(40, 177, "memnun müşteri genellikle sadıktır", { c: "", b: 14 }), X(22, 204, 6), T(40, 209, "sadık müşteri her zaman memnundur", { c: "y-yanlis", b: 14 }))),
      adimlar: [
        { s: "<b>Müşteri memnuniyeti</b>: ürün ya da hizmetin beklentiyi karşılama derecesine göre yaşanan <b>tatmin duygusu</b>. Peki nereden gelir, neye götürür? Zinciri kuralım." },
        { s: "Zincir işletmenin içinde başlar. <b>İçsel pazarlama</b>, çalışana yönelik çalışmalardır; kitap Starbucks'ın düzenli eğitimlerini örnek verir." },
        { s: "Bu çalışmalar <b>çalışanın</b> memnuniyetini ve motivasyonunu artırır." },
        { s: "Motive çalışan daha iyi <b>hizmet kalitesi</b> demektir." },
        { s: "İyi hizmet de <b>müşteri memnuniyetini</b> artırır." },
        { s: "Son halka sadakat: belirli bir markayı yeniden satın almaya duyulan <b>derin bağlılık</b>." },
        { s: "Şimdi sıralamaya dikkat.", sor: sor("Hangisi kitaptaki ilişkiyi doğru anlatır?", ["Sadakat, memnuniyetin öncülüdür", "Memnuniyet, sadakatin öncülüdür", "İkisi aynı kavramdır"], 1, { 0: "Sıra ters. Önce memnun olursun, sonra bağlanırsın.", 2: "Memnuniyet bir tatmin duygusu, sadakat yeniden satın alma bağlılığıdır." }) },
        { s: "<b>Memnuniyet sadakatin öncülüdür</b>. Kotler'e göre sadakat, memnuniyetin bir sonucudur." },
        { s: "Ama zincir tersinden okunmaz: memnun müşteri genellikle sadıktır, <b>sadık müşteri ise her zaman memnun olmayabilir</b>. Hataların düzeleceğine inandığı için olumsuzluğu görmezden gelebilir." },
      ], akil: ["Tanımda “beklentiyi karşılama” ve “tatmin” varsa: memnuniyet.", "Memnuniyet önce, sadakat sonra.", "Tuzak: “sadık müşteri her zaman memnundur”."] },
  ].map((f) => Object.assign({ bolum: "b4", tur: "ders", not: NOT }, f));

  // =====================================================================
  // BÖLÜM 5 — SÜREÇ
  // =====================================================================
  const B5 = [
    { id: "b5-tablo", kisa: "Tablo 1: beş faaliyet", ad: "Tablo avı: beş faaliyet, üç sütun", alt: "Yeniden tasarımın katkıları ve zorlukları", sayfa: "s. 116", not: "Maddeler Tablo 1'den kısaltıldı.",
      sahne: SVG(236, "Yeniden tasarım faaliyetlerinin firmaya katkısı, müşteriye katkısı ve zorlukları",
        G({ g: "0" }, SERIT(10, 20, 380, "Yeniden tasarım faaliyeti"), ...["Firmaya katkı", "Müşteriye katkı", "Zorluk"].map((t, i) => K(10 + i * 129, 60, 122, 60, t, { g: "0", gec: 400 + i * 500, b: 14 })), T(200, 166, "5 satır × 3 sütun", { c: "orta y-vurgu" })),
        ...[["Değer katmayan adımları kaldırmak", ["verimlilik, üretkenlik", "kişiselleştirme gücü, farklılaştırır"], ["verimlilik ve hız, kişiselleştirme", "görev müşteriden firmaya geçer"], ["müşteri ve çalışan eğitimi gerekir"]], ["Kendi kendine hizmet", ["maliyet azalır, üretkenlik artar", "teknoloji itibarı, farklılaştırır"], ["hız, kontrol algısı", "para tasarrufu, kolay erişim"], ["müşteriyi role hazırlamak gerekir", "yüz yüze ilişki ve geri bildirim azalır"]], ["Doğrudan hizmet", ["konum sınırı kalkar, farklılaştırır", "müşteri tabanı genişler"], ["uygunluk, kolay erişim"], ["lojistik yük, maliyetli olabilir", "itibar ve güven ister"]], ["Hizmetleri bir araya toplamak", ["farklılaştırır, müşteriyi elde tutar", "kişi başı kullanım artar"], ["uygunluk, kişiselleştirme"], ["kapsamlı müşteri bilgisi ister", "boşa harcama gibi görünebilir"]], ["Fiziksel yönleri yeniden tasarlamak", ["çalışan tatmini, üretkenlik", "farklılaştırır"], ["uygunluk, işlev, ilgi artar"], ["kolay taklit edilir, harcama gerektirir", "müşteri beklentisini yükseltir"]]].map(([ad, f, m, z], i) => G({ g: `${i + 1}` }, SERIT(6, 8, 388, ad), ...[["Firmaya", f], ["Müşteriye", m], ["Zorluk", z]].map(([b, l], j) => `<g data-g="${i + 1}" data-gec="${300 + j * 900}"><rect class="sekil" x="6" y="${42 + j * 64}" width="388" height="56" rx="8"/>` + T(16, 75 + j * 64, b, { c: `kalin ${j === 2 ? "y-yanlis" : j ? "y-dogru" : "y-vurgu"}`, b: 14 }) + l.map((t, n) => T(104, (l.length > 1 ? 65 : 75) + j * 64 + n * 20, t, { b: 14, c: "metin" })).join("") + "</g>"))),
        G({ g: "6-7" }, ...["Değer katmayanı kaldır", "Kendi kendine", "Doğrudan", "Bir araya topla", "Fiziksel yönler"].map((t, i) => K(10, 10 + i * 44, 190, 36, t, { b: 13 }) + K(216, 10 + i * 44, 174, 36, "?", { g: "6" }) + K(216, 10 + i * 44, 174, 36, "farklılaştırır", { g: "7", gec: i * 250, v: "7", b: 13 }))),
        G({ g: "8-9" }, K(40, 40, 320, 50, "“Kolaylıkla taklit edilebilir”", { v: "8" }), OK("M200 94V128", { g: "9" }), K(40, 132, 320, 54, "Fiziksel yönlerin yeniden tasarımı", { g: "9", v: "9", b: 14 }))),
      adimlar: [
        { s: "Vizende tablolardan satır satır soru çıktı. Bölüm 5'in tek tablosu bu: <b>beş faaliyet</b>, her birinin firmaya katkısı, müşteriye katkısı ve zorluğu." },
        { s: "<b>Değer katmayan adımları kaldırmak</b>. Görev müşteriden firmaya geçer, hizmet hızlanır. Zorluğu: hem müşteriyi hem çalışanı eğitmek gerekir." },
        { s: "<b>Kendi kendine hizmet</b>, yani self-servis. Firma için ucuz; müşteri hız ve kontrol kazanır. Zorluğu: yüz yüze ilişki ve geri bildirim azalır." },
        { s: "<b>Doğrudan hizmet</b>: hizmet müşterinin ayağına gider. Konum sınırı kalkar, müşteri tabanı genişler. Zorluğu: lojistik yük, maliyet, bir de itibar ve güven ister." },
        { s: "<b>Bir araya toplamak</b>: paket. Müşteriyi elde tutar, kişi başı kullanımı artırır. Zorluğu: müşteriyi iyi tanımak gerekir; paket boşa harcama gibi görünebilir." },
        { s: "<b>Fiziksel yönler</b>: mekânı ve ekipmanı yenilemek. Çalışan tatminini de artırır. Zorluğu: kolay taklit edilir, harcama ister, müşterinin beklentisini yükseltir." },
        { s: "Beş satırın firma sütununda ortak tek bir madde var.", sor: sor("Beş faaliyetin hepsinde firmaya katkı olarak hangisi yazar?", ["Maliyeti azaltır", "Firmayı farklılaştırır", "Üretkenliği artırır"], 1, { 0: "Maliyet yalnız self-servis satırında.", 2: "Üretkenlik doğrudan hizmette ve bir araya toplamada yazmaz." }) },
        { s: "<b>Firmayı farklılaştırır</b>. “Hangisi yalnız şu faaliyetin katkısıdır” diye sorulursa bu şıkkı hemen ele." },
        { s: "Bir de zorluklardan.", sor: sor("“Kolaylıkla taklit edilebilir” hangi faaliyetin zorluğudur?", ["Kendi kendine hizmet", "Doğrudan hizmet", "Fiziksel yönlerin yeniden tasarımı"], 2, { 0: "Self-servisin zorluğu yüz yüze ilişkinin azalmasıdır.", 1: "Doğrudan hizmetin zorluğu lojistik yük ve maliyettir." }) },
        { s: "Dekoru rakip de satın alabilir; o yüzden <b>fiziksel yönler</b> kolay taklit edilir. Her zorluğu böyle bir görüntüye bağla." },
      ], akil: ["Hepsinin ortak katkısı: firmayı farklılaştırır.", "Self-servis: yüz yüze ilişki azalır. Doğrudan: lojistik yük.", "Paket: müşteri bilgisi ister. Fiziksel: kolay taklit edilir."] },

    { id: "b5-liste", kisa: "Üç liste", ad: "Liste avı: harita, sorular, izleme", alt: "Yabancı şıkkın saklanacağı listeler", sayfa: "s. 107, 110–112, 114",
      sahne: SVG(250, "Hizmet haritası öğeleri, yöneticinin soruları, izleme alanları ve restoran sırası",
        G({ g: "1" }, SERIT(6, 8, 388, "Hizmet haritasında: 10 öğe"), ...["karşılama faaliyetleri", "somut göstergeler", "müşterinin rolü", "görünürlük çizgisi", "arka plan faaliyetleri", "iletişim kanalları", "destek süreçleri", "hata noktaları", "bekleme süreleri", "standartlar, hedefler"].map((t, i) => K(6 + (i % 2) * 198, 40 + Math.floor(i / 2) * 41, 190, 34, t, { g: "1", gec: i * 300, b: 13 }))),
        G({ g: "2" }, SERIT(6, 8, 388, "Yöneticinin soruları: 3"), ...["Ne yapılması gerekiyor?", "Nasıl ve kim tarafından?", "Müşteri nasıl tepki veriyor?"].map((t, i) => K(40, 52 + i * 58, 320, 44, t, { g: "2", gec: i * 500 }))),
        G({ g: "3,5" }, SERIT(6, 8, 388, "İzleme ve iyileştirme: 5 alan"), ...["süreç faaliyetleri", "gerekli bilgiler", "oluşan ürünler (belge, hizmet)", "personel ve ekipman", "nasıl yapılacağını belirleyen belgeler"].map((t, i) => K(40, 40 + i * 41, 320, 34, t, { g: "3,5", gec: i * 400, v: i === 4 ? "5" : undefined, b: 13 }))),
        G({ g: "6-8" }, ...["rezervasyon", "karşılama, masa", "menü, sipariş", "mutfakta hazırlık", "servis", "hesap, ayrılış"].map((t, i) => { const r = i < 3, x = r ? 6 + i * 133 : 6 + (5 - i) * 133, y = r ? 30 : 140; return K(x, y, 122, 48, t, { g: i === 2 ? "6,8" : "6-8", v: i === 2 ? "8" : undefined, b: 12.5 }) + (i === 2 ? K(x, y, 122, 48, "?", { g: "7" }) : ""); }), OK("M128 54H137", { g: "6-8" }), OK("M261 54H270", { g: "6-8" }), OK("M333 80V136", { g: "6-8" }), OK("M272 164H263", { g: "6-8" }), OK("M139 164H130", { g: "6-8" })),
        G({ g: "0,4" }, ...["Harita", "Sorular", "İzleme"].map((t, i) => K(14 + i * 128, 70, 116, 70, t, { alt: ["10 öğe", "3 soru", "5 alan"][i], g: "0,4", gec: i * 400 })), T(200, 184, "belgeler hangisinde?", { g: "4", c: "orta y-vurgu", b: 15 }))),
      adimlar: [
        { s: "Bölüm 5'te birbirine karışan üç liste var. Komisyon yabancı şıkkı çoğu zaman <b>yandaki listeden</b> alıyor; o yüzden üçünü yan yana öğren." },
        { s: "<b>Hizmet haritasında on öğe</b> var. Müşterinin gördükleri, görünürlük çizgisi, arkadakiler; bir de hata noktaları, bekleme süreleri ve standartlar." },
        { s: "Yöneticinin süreci anlamak için sorduğu <b>üç soru</b>: ne yapılacak, nasıl ve kim tarafından, müşteri nasıl tepki veriyor. Fiyat ve rakip yok." },
        { s: "Sürecin izlenmesinde araştırılacak <b>beş alan</b>: faaliyetler, bilgiler, oluşan ürünler, personel ve ekipman, belgeler." },
        { s: "Ayırt edelim.", sor: sor("“Sürecin nasıl gerçekleştirileceğini belirleyen belgeler” hangi listede?", ["Hizmet haritası öğeleri", "İzleme alanları"], 1, { 0: "Haritada standart ve hedefler var; belgeler izleme listesinde." }) },
        { s: "<b>İzleme alanları</b>. Haritadaki “standartlar ve hedefler” ile karıştırma." },
        { s: "Son olarak bir sıra: kitaptaki <b>restoran süreci</b>. Rezervasyonla başlar, hesap ve ayrılışla biter." },
        { s: "Bir kutuyu kapattım.", sor: sor("Masaya yönlendirildikten sonra, mutfak hazırlığından önce ne olur?", ["Servis", "Menü ve sipariş", "Hesap"], 1, { 0: "Yemek hazırlanmadan servis edilemez.", 2: "Hesap en sonda." }) },
        { s: "<b>Menü ve sipariş</b>. Sıra sorusunu ezberle değil, olayı kendin yaşayarak çöz." },
      ], akil: ["Harita 10 öğe, yöneticinin sorusu 3, izleme alanı 5.", "Rakip, fiyat ve maliyet bu listelerin hiçbirinde yok."] },

    { id: "b5-surec", kisa: "Süreç nedir?", ad: "Süreç: ne değil, nasıl", alt: "Tanım ve iki bakış açısı", sayfa: "s. 106–108",
      sahne: SVG(236, "Restoran hizmetinin adımları; müşterinin ve firmanın bakışı",
        ...["yer ayırma", "karşılama", "sipariş", "servis", "hesap"].map((t, i) => K(4 + i * 81, 12, 68, 36, t, { g: "0-", gec: i * 250, v: "1", b: 12 }) + (i ? OK(`M${-8 + i * 81} 30H${3 + i * 81}`, { g: "1-" }) : "")),
        K(44, 72, 140, 44, "Ne yapılıyor?", { g: "2-3", s: "2-:silik", alt: "teknik kalite" }), K(216, 72, 140, 44, "Nasıl yapılıyor?", { g: "2-3", v: "2,3", alt: "işlevsel kalite" }), X(114, 94, 16, { g: "2-3", gec: 700 }),
        T(200, 146, "çıktı tüketimi değil, süreç tüketimi", { g: "3", c: "orta y-vurgu", b: 15 }),
        G({ g: "4-5,8" }, P(70, 78, "a-c"), T(70, 132, "müşteri gözü", { c: "orta kucuk-y" }), P(330, 78, "m-c"), T(330, 132, "firma gözü", { c: "orta kucuk-y" })),
        K(14, 142, 112, 36, "deneyim", { g: "5,8", v: "5" }), K(274, 142, 112, 36, "süreç", { g: "5,8", v: "5" }), OK("M200 52V150", { g: "5,8" }), T(200, 168, "aynı hizmet", { g: "5,8", c: "orta kucuk-y" }),
        ...["Ne yapılması gerekiyor?", "Nasıl ve kim tarafından?", "Müşteri nasıl tepki veriyor?"].map((t, i) => K(70, 74 + i * 46, 260, 36, t, { g: "6", gec: i * 500 })),
        T(200, 116, "“… adımları ve sırayı belirleyen”", { g: "7", c: "orta kalin", b: 15 }), T(200, 140, "“… bir işlem dizisi”", { g: "7", c: "orta kalin", b: 15 })),
      adimlar: [
        { s: "Bir restoranda yediğin yemek yalnız tabaktaki değildir. Rezervasyondan hesaba kadar bir yolculuk yaşarsın." },
        { s: "<b>Süreç</b> budur: hizmetin sunulması ve tamamlanması için gerekli <b>adımları ve sırayı</b> belirleyen işlem dizisi. Hizmet pazarlaması karmasının da bir unsurudur." },
        { s: "Süreç <b>ne</b> yapıldığını değil, <b>nasıl</b> yapıldığını gösterir. Nasıl kısmına işlevsel kalite, ne kısmına teknik kalite denir." },
        { s: "Bu yüzden kitap şöyle der: hizmet tüketimi, çıktı tüketimi değil <b>süreç tüketimidir</b>. Otelin odası güzel olsa da giriş bir saat sürüyorsa müşteri kaybedilir." },
        { s: "Aynı hizmete iki kişi bakıyor: müşteri ve firma.", sor: sor("Müşterinin bakış açısına göre hizmet nedir?", ["Süreç", "Deneyim", "Çıktı"], 1, { 0: "Süreç firmanın bakışıdır: tasarlar ve yönetir.", 2: "Müşteri sonuçtan da yararlanır ama kitap müşteri gözünü başka bir sözcükle anlatır." }) },
        { s: "Müşteri için hizmet bir <b>deneyimdir</b>. Firma için, o deneyimi yaratmak üzere tasarlanıp yönetilmesi gereken bir <b>süreçtir</b>. Sınavda bu ikisi yer değiştirebilir." },
        { s: "Yönetici süreci doğru anlamak için üç soru sorar: ne yapılmalı, nasıl ve kim tarafından yapılmalı, müşteri buna nasıl tepki veriyor?" },
        { s: "Geçen yılki finalin 14. sorusu doğrudan tanımdı.", sor: sor("Adımları ve sırayı belirleyen işlem dizisine ne denir?", ["Akış", "Sistem", "Süreç"], 2, { 0: "Tanımda faaliyet akışı geçer ama kavramın adı bu değil.", 1: "Süreç, işletim sistemlerinin nasıl çalıştığını açıklar; sistemin kendisi değildir." }) },
        { s: "<b>Süreç</b>. Kitap süreçlere hizmetlerin <b>mimarisi</b> de der: parçaların nasıl birbirine bağlandığını gösterirler." },
      ], akil: ["Tanım: adımlar + sıra + işlem dizisi = süreç.", "Müşteri gözü deneyim, firma gözü süreç.", "Nasıl: işlevsel kalite. Ne: teknik kalite."] },

    { id: "b5-dortlu", kisa: "Dört süreç türü", ad: "İki soruyla dört süreç türü", alt: "Kablolu yayın neden bilgi işleme değil?", sayfa: "s. 108–109",
      sahne: SVG(262, "İnsan ya da nesne, somut ya da soyut: dört hizmet süreci türü",
        SERIT(66, 4, 162, "Somut"), SERIT(234, 4, 162, "Soyut"), K(4, 32, 56, 104, "İnsan", { b: 14 }), K(4, 142, 56, 104, "Nesne", { b: 14 }),
        ...[[66, 32, "Kişi işleme", ["yolcu taşıma, restoran,", "güzellik salonu, spor,", "fizik tedavi"], "1", "1"], [234, 32, ["Zihinsel uyaran", "işleme"], ["sanat, konser, eğitim,", "kablolu yayın,", "yönetim danışmanlığı"], "2", "2,6"], [66, 142, "Sahiplik işleme", ["yük taşıma, tamir,", "temizlik, peyzaj,", "kuru temizleme, depo"], "3", "3"], [234, 142, "Bilgi işleme", ["bankacılık, sigorta,", "muhasebe, hukuk,", "yazılım danışmanlığı"], "4", "4"]].map(([x, y, a, k, n, v]) => K(x, y, 162, 104, a, { g: `${n}-8`, v, alt: k, b: 14 })),
        ...[[66, 32, ["Müşteri orada", "olmak zorunda"]], [234, 32, ["Etik standart", "ve gözetim"]], [66, 142, ["Katılım", "en düşük"]], [234, 142, ["Ağırlıklı olarak", "teknoloji"]]].map(([x, y, t], i) => K(x, y, 162, 104, t, { g: "9", gec: i * 500, v: "9" }))),
      adimlar: [
        { s: "Dört adı ezberlemek yerine iki soru sor. Hizmet <b>kime</b> uygulanıyor: insana mı, nesneye mi? İşlem <b>somut</b> mu, soyut mu?" },
        { s: "İnsanın <b>bedenine</b>, somut: <b>kişi işleme</b>. Otobüse binmek, restoranda yemek, fizik tedavi." },
        { s: "İnsanın <b>zihnine</b>, soyut: <b>zihinsel uyaran işleme</b>. Konser, eğitim, kablolu yayın, yönetim danışmanlığı." },
        { s: "Müşterinin <b>eşyasına</b>, somut: <b>sahiplik işleme</b>. Tamir, kuru temizleme, yük taşıma, depolama." },
        { s: "Müşterinin <b>bilgisine</b>, soyut: <b>bilgi işleme</b>. Bankacılık, sigorta, muhasebe, yasal hizmetler." },
        { s: "Finalin 10. sorusu bu tablodandı.", sor: sor("Kablolu yayın, konser ve yönetim danışmanlığı hangi sınıfta?", ["Nesnelerin işlenmesi, soyut", "İnsanların işlenmesi, soyut", "İnsanların işlenmesi, somut"], 1, { 0: "“Bilgi” gibi görünür ama eşyaya ya da kayda değil, senin zihnine yöneliktir.", 2: "Bedeninde bir işlem yapılmıyor; etki düşünce ve duyguda." }) },
        { s: "<b>İnsanların işlenmesi, soyut</b>. Yönetim danışmanlığına dikkat: burada. Yazılım danışmanlığı ise bilgi işlemede. Kitap ikisini ayrı yere koyar." },
        { s: "Bir de uydurma ad tuzağı var.", sor: sor("Hangisi süreç türlerinden değildir?", ["Sahiplik işleme", "Hizmet işleme", "Zihinsel uyaran işleme"], 1, { 0: "Listede: nesne ve somut.", 2: "Listede: insan ve soyut." }) },
        { s: "“<b>Hizmet işleme</b>” diye bir tür yok. Kitabın bölüm sonu sorusunda aynı tuzak “zaman işleme” adıyla geliyor." },
        { s: "Her türün bir imzası var: kişi işlemede müşteri orada olmak <b>zorunda</b>; zihinselde <b>etik</b> gerekir; sahiplikte katılım <b>en düşük</b>; bilgide ağırlık <b>teknolojide</b>." },
      ], akil: ["Kişi (beden), zihinsel uyaran (zihin), sahiplik (eşya), bilgi (kayıt).", "Yönetim danışmanlığı zihinsel uyaran; yazılım danışmanlığı bilgi işleme.", "Tuzak adlar: hizmet işleme, zaman işleme."] },

    { id: "b5-harita", kisa: "Akış şeması, harita", ad: "Akış şemasından hizmet haritasına", alt: "Görünürlük çizgisi ve arkasındakiler", sayfa: "s. 109–111",
      sahne: SVG(250, "Motel örneğinde akış şeması, görünürlük çizgisi ve arka plan faaliyetleri",
        G({ g: "0" }, K(90, 24, 220, 42, "Süreci belgelemek"), OK("M160 68L110 116"), OK("M240 68L290 116"), K(14, 120, 176, 50, "Akış şeması", { alt: "basit" }), K(210, 120, 176, 50, "Hizmet haritası", { alt: "ayrıntılı" })),
        ...["otopark", "giriş", "oda", "kahvaltı", "çıkış"].map((t, i) => K(4 + i * 81, 30, 68, 34, t, { g: "1-5", gec: i * 220, v: "1", b: 13 }) + (i ? OK(`M${-8 + i * 81} 47H${3 + i * 81}`, { g: "1-5" }) : "")),
        T(4, 18, "Akış şeması: basit", { g: "1", c: "kalin" }), T(4, 18, "Hizmet haritası: akış diyagramının daha karmaşık türü", { g: "2-5", c: "kalin", b: 13.5 }),
        `<path class="gorunurluk uza" data-g="2-" d="M4 112H396"/>`, T(396, 105, "görünürlük çizgisi", { g: "2-", c: "y-vurgu", b: 12 }).replace("<text ", '<text text-anchor="end" '),
        ...[["kayıt sistemi", 82], ["oda temizliği", 163], ["mutfak", 244]].map(([t, x], i) => K(x, 146, 74, 38, t.split(" "), { g: "3-5", gec: i * 250, v: "3", b: 12 }) + OK(`M${x + 37} 144V68`, { g: "3-5", gec: i * 250 + 200 })),
        T(4, 168, "arka plan", { g: "3-5", c: "kucuk-y" }),
        G({ g: "5" }, `<circle class="fos" cx="149" cy="32" r="7"/><circle class="b-c" cx="230" cy="32" r="7"/><circle class="fos" cx="110" cy="210" r="6"/><circle class="b-c" cx="206" cy="210" r="6"/>`, T(122, 215, "bekleme", { c: "kalin", b: 13 }), T(218, 215, "hata noktası", { c: "y-yanlis", b: 13 }), T(200, 238, "standartlar · iletişim kanalları · destek süreçleri", { c: "orta kalin", b: 13 })),
        ...[["İrtibat kişileri", 4, 8], ["Müşteri", 204, 8], ["Sistemler, operasyonel kaynak", 4, 52], ["Fiziksel kaynak, ekipman", 204, 52]].map(([t, x, y], i) => K(x, y, 192, 36, t, { g: "6-", gec: i * 350, v: "6", b: 12 })),
        K(60, 138, 280, 50, "Destek bölümü (arka ofis)", { g: "6-", v: "8", alt: "destek personeli burada" }), T(200, 218, "teknik kalite çoğunlukla buradan desteklenir", { g: "9", c: "orta y-vurgu", b: 13 })),
      adimlar: [
        { s: "Bir süreci tasarlamanın ya da incelemenin <b>ilk adımı</b> onu belgelemektir. Bunun iki yöntemi var." },
        { s: "Birincisi <b>akış şeması</b>. Müşterinin geçtiği adımların niteliğini ve sırasını <b>basitçe</b> gösterir. Bir motel örneği: otopark, giriş, oda, kahvaltı, çıkış." },
        { s: "İkincisi <b>hizmet haritalama</b>. Akış diyagramının <b>daha karmaşık</b> türüdür. Farkı şu çizgi: <b>görünürlük çizgisi</b>." },
        { s: "Çizginin altında müşterinin görmediği <b>arka plan</b> var: kayıt sistemi, oda temizliği, mutfak. Harita, departmanlara ortak bir dil sağlar." },
        { s: "Finalin 4. sorusunda iki boşluk vardı; sıralamayı ters çeviren şık en güçlü tuzaktı.", sor: sor("Süreci basit biçimde açıklayan hangisi?", ["Hizmet haritalama", "Akış şeması", "Süreç haritalama"], 1, { 0: "Haritalama karmaşık olandır; arka planı da gösterir.", 2: "Kitapta böyle bir yöntem adı geçmez; şık olarak uydurulmuş." }) },
        { s: "Haritada başka neler olur? Potansiyel <b>hata noktaları</b>, müşterinin <b>bekleme süreleri</b>, hizmet standartları ve hedefleri, iletişim kanalları, destek süreçleri." },
        { s: "Grönroos'un modelinde çizginin üstü <b>etkileşimli bölümdür</b> ve dört parçası vardır: irtibat kişileri, müşteri, sistemler ve operasyonel kaynaklar, fiziksel kaynaklar ve ekipman." },
        { s: "Bölüm sonu sorusu buradan.", sor: sor("Etkileşimli bölümde hangisi bulunmaz?", ["İrtibat kişileri", "Müşteri", "Destek personeli"], 2, { 0: "İrtibat kişileri müşteriyle yüz yüze olanlardır; çizginin üstündeler.", 1: "Müşteri de sistemin bir parçası sayılır." }) },
        { s: "<b>Destek personeli</b> çizginin arkasında, destek bölümündedir. Müşteri orayı nadiren görür ve önemini çoğu zaman fark etmez." },
        { s: "Son ayrıntı: özellikle <b>teknik kalite</b>, görünürlük çizgisinin gerisindeki faaliyetlerle desteklenir." },
      ], akil: ["Akış şeması basit, hizmet haritalama karmaşık.", "Çizginin üstü: irtibat kişileri, müşteri, sistemler, fiziksel kaynaklar.", "Çizginin arkası: destek bölümü, destek personeli."], not: "Kitabın Şekil 1'i de bir motel akış şemasıdır; şekil bu kaynaktan okunamadığı için buradaki adımları biz yazdık." },

    { id: "b5-duzey", kisa: "Katılım düzeyleri", ad: "Katılım düzeyi ve tasarımın beş unsuru", alt: "Sinema, kuaför, yoga", sayfa: "s. 112–113",
      sahne: SVG(244, "Düşük, orta ve yüksek katılım düzeyleri; tasarımda beş unsur",
        G({ g: "0" }, P(200, 40, "a-c"), ...["zihinsel", "fiziksel", "duygusal"].map((t, i) => K(20 + i * 124, 100, 112, 36, t)), T(200, 164, "müşterinin koyduğu eylem ve kaynaklar", { c: "orta kucuk-y" })),
        G({ g: "1-5" }, `<path class="cizgi" d="M10 196H392"/>`, ...[["Düşük", 40, "gri-c", "1", ["sinema, otobüs"], "yalnız orada olmak"], ["Orta", 86, "bolluk-c", "2,5", ["kuaför"], "bilgi, çaba, eşya"], ["Yüksek", 136, "m-c", "3", ["yoga, eğitim, sağlık,", "evlilik danışmanlığı"], "birlikte üretmek"]].map(([a, h, c, v, k, n], i) => { const x = 20 + i * 126, g = `${i + 1}-5`; return `<rect class="${c} buyu" data-g="${g}" x="${x}" y="${196 - h}" width="106" height="${h}" rx="4"/>` + K(x + 6, 196 - h - 32, 94, 27, a, { g, v }) + T(x + 53, 212, n, { g, c: "orta kucuk-y" }) + k.map((t, j) => T(x + 53, 226 + j * 13, t, { g, c: "orta kucuk-y kalin", b: 11.5 })).join(""); })),
        ...[["Farklılaşma", "müşteriye göre uyarlama"], ["Karmaşıklık", "faaliyet sayısı ve zorluğu"], ["Hizmet konumu", "sağlayıcı, müşteri, tarafsız yer, sanal"], ["Katılım ve etkileşim", "kanala göre de değişir"], ["Hizmetin kendisi", "süreç tabanlı ya da teknoloji tabanlı"]].map(([a, b], i) => G({ g: "6-", gec: i * 450 }, K(4, 6 + i * 46, 146, 38, a, { v: i < 2 ? "7,8" : i === 4 ? "9" : undefined, b: 13.5 }), T(158, 30 + i * 46, b, { c: "", b: 12 })))),
      adimlar: [
        { s: "Müşteri katılımı, üretim sırasında senin koyduğun <b>eylem ve kaynaklardır</b>: zihinsel, fiziksel, hatta duygusal. Üç düzeyi var." },
        { s: "<b>Düşük</b>: yalnız orada bulunman yeter. Sinema, otobüs. İşi çalışanlar ve sistemler yapar, hizmet standarttır." },
        { s: "<b>Orta</b>: bilgi verir, çaba harcar ya da eşya sağlarsın; biraz kişiselleştirme olur. Kitabın örneği <b>kuaför</b>." },
        { s: "<b>Yüksek</b>: sen olmadan hizmet oluşmaz, birlikte üretirsiniz. Yoga sınıfı, eğitim, sağlık, evlilik danışmanlığı." },
        { s: "Finalin 20. sorusu.", sor: sor("Saç yıkatıp kestirmek hangi düzeydedir?", ["Düşük", "Orta", "Üst-orta", "Yüksek"], 1, { 0: "Kuaför ne istediğini bilmek zorunda; yalnız oturman yetmez.", 2: "Kitapta böyle bir düzey yok. Yalnız üç düzey var.", 3: "Kuaförle işbirliği var ama hizmeti birlikte üretmek için yoga ya da eğitimdeki kadar çalışmıyorsun." }) },
        { s: "<b>Orta</b>. “Alt-orta” ve “üst-orta” şıkları uydurma; kitapta üç düzey var." },
        { s: "Şimdi tasarımda dikkate alınan <b>beş unsur</b>: farklılaşma, karmaşıklık, hizmet konumu, katılım ve etkileşim düzeyi, hizmetin kendisi." },
        { s: "İlk ikisi birbirine bağlı.", sor: sor("Farklılaşma arttıkça karmaşıklığa ne olur?", ["Artar", "Azalır", "Değişmez"], 0, { 1: "Her müşteriye ayrı uyarlama daha çok faaliyet demektir; azalmaz.", 2: "Kitap ikisi arasında doğrudan bir ilişki kurar." }) },
        { s: "<b>Artar</b>. Her müşteriye göre uyarladıkça faaliyet sayısı, dolayısıyla karmaşıklık yükselir." },
        { s: "Hizmetin kendisi: banka şubesi <b>süreç tabanlı</b>, insan ve etkileşim çok. İnternet bankacılığı <b>teknoloji tabanlı</b>, ikisi de az." },
      ], akil: ["Düşük: sinema, otobüs. Orta: kuaför. Yüksek: yoga, eğitim, sağlık, evlilik danışmanlığı.", "Farklılaşma artarsa karmaşıklık artar.", "Tuzak: alt-orta, üst-orta."] },

    { id: "b5-yeniden", kisa: "Yeniden yapılanma", ad: "Süreci hızlandırmak: sıralı değil, paralel", alt: "Ölü zaman, dört ölçüt, beş faaliyet", sayfa: "s. 115–117",
      sahne: SVG(246, "Sıralı ve paralel yürütülen işler; yeniden tasarımın ölçütleri ve faaliyet türleri",
        G({ g: "0-3" }, `<path class="cizgi" d="M20 150H390"/>`, T(20, 168, "başla", { c: "kucuk-y" }), `<rect class="m-c" x="20" y="30" width="150" height="34" rx="4"/>`, T(95, 52, "ana yemek", { c: "orta beyaz" }),
          G({ g: "0-1", s: "1:silik" }, `<rect class="gri-c" x="170" y="30" width="60" height="34"/>`, T(200, 52, "boş", { c: "orta beyaz" })), `<g data-kay="2-|-210,0" data-v="2"><g data-kay="1|-60,0"><rect class="a-c" x="230" y="80" width="110" height="34" rx="4"/>${T(285, 102, "sebze", { c: "orta beyaz" })}</g></g>`,
          T(200, 196, "ölü zaman: kimsenin iş yapmadığı aralık", { g: "0", c: "orta kucuk-y" }), T(200, 196, "ölü zaman kaldırıldı", { g: "1", c: "orta y-dogru" }), T(200, 196, "aynı anda: süre kısaldı", { g: "2", c: "orta y-dogru" })),
        G({ g: "4" }, K(10, 30, 184, 44, "Dış çevre değişir", { v: "4", alt: "teknoloji, ihtiyaç, pandemi", b: 14 }), K(206, 30, 184, 44, "İçeride bozulma", { v: "4", alt: "bürokrasi, veri tekrarı", b: 14 }), OK("M102 78L180 122", { g: "4" }), OK("M298 78L220 122", { g: "4" }), K(90, 126, 220, 44, "Yeniden tasarım ihtiyacı", { g: "4" })),
        ...[["Hizmet hataları", "azalır", -1], ["Döngü süresi", "azalır", -1], ["Verimlilik", "artar", 1], ["Müşteri memnuniyeti", "artar", 1]].map(([a, b, y], i) => G({ g: "5-7", gec: i * 400 }, K(20, 8 + i * 46, 220, 38, a, { v: "5" }), `<path class="ok" d="M270 ${y > 0 ? 40 + i * 46 : 14 + i * 46}V${y > 0 ? 14 + i * 46 : 40 + i * 46}" marker-end="url(#hzok)"/>`, T(292, 32 + i * 46, b, { c: y > 0 ? "y-dogru" : "y-vurgu", b: 15 }))),
        K(20, 196, 220, 38, "Müşteri şikâyetleri", { g: "7", s: "7:tuzak" }), T(252, 220, "artırılması olamaz", { g: "7", c: "y-yanlis", b: 14 }),
        ...["Değer katmayan adımları kaldırmak", "Kendi kendine hizmete geçmek", "Hizmeti doğrudan müşteriye götürmek", "Hizmetleri bir araya toplamak", "Fiziksel yönleri yeniden tasarlamak"].map((t, i) => K(30, 6 + i * 47, 340, 38, t, { g: "8-", gec: i * 450, v: i === 3 ? "9" : undefined, alt: i === 3 ? "paket + tek fiyat + tanımlı müşteri bölümü" : undefined }))),
      adimlar: [
        { s: "Mutfakta önce ana yemek pişiyor, biraz bekleniyor, sonra sebze başlıyor. Aradaki bekleme <b>ölü zamandır</b>; maliyeti büyük ölçüde bu süreler belirler." },
        { s: "<b>Yeniden yapılanma</b>: her adımı belirle, süresini ölç, hızlandır ya da tamamen kaldır. İlk iş ölü zamanı yok etmek." },
        { s: "Asıl hızlanma şimdi: ana yemek fırındayken sebze de pişiyor. İşler <b>paralel</b> yürüyor." },
        { s: "Finalin 19. sorusunda yanlış ifade buradaydı.", sor: sor("Süreci hızlandırmak için işler nasıl yürütülür?", ["Sıralı olarak", "Paralel olarak"], 1, { 0: "Sıralı yürütmek az önceki yavaş durumdu. Sınavda tek değişen sözcük buydu." }) },
        { s: "Yeniden tasarım neden gerekir? İki ana neden: <b>dış çevredeki</b> değişiklikler ve <b>içsel</b> bozulma. Belirtileri: bürokrasi, veri tekrarı, artan kontroller ve şikâyetler." },
        { s: "Başarı <b>dört ölçütle</b> anlaşılır: hata sayısı ve döngü süresi azalır; verimlilik ve müşteri memnuniyeti artar. İdeali dördüne aynı anda ulaşmaktır." },
        { s: "Ok yönlerine dikkat et.", sor: sor("Hangisi bu ölçütlerden olamaz?", ["Döngü süresinin azaltılması", "Müşteri şikâyetlerinin artırılması", "Verimliliğin artırılması"], 1, { 0: "Listede: başlangıçtan bitişe geçen süre kısalır.", 2: "Listede: aynı kaynakla daha çok iş." }) },
        { s: "Şikâyetin <b>artması</b> hedef olamaz. Bu tür soruda önce “artırılması” ve “azaltılması” sözcüklerini kontrol et." },
        { s: "Yeniden tasarımda <b>beş faaliyet türü</b> var: değer katmayan adımı kaldırmak, self-servis, hizmeti müşteriye götürmek, hizmetleri bir araya toplamak, fiziksel yönleri yenilemek." },
        { s: "<b>Bir araya toplamak</b> ötekilerden ayrışır: birkaç hizmet paket olur, <b>tek fiyatla</b>, iyi tanımlanmış bir müşteri bölümüne sunulur. İnternet, konuşma ve mesaj paketi gibi." },
      ], akil: ["Hızlandırmak için: paralel yürüt, ölü zamanı kaldır.", "Dört ölçüt: hata ve süre azalır, verimlilik ve memnuniyet artar.", "Hizmet paketi: tek fiyat, tanımlı müşteri bölümü."] },
  ].map((f) => Object.assign({ bolum: "b5", tur: "ders", not: NOT }, f));

  // =====================================================================
  // BÖLÜM 6 — FİZİKSEL KANITLAR
  // =====================================================================
  const KOSUL = [["Ortam koşulları", ["müzik", "aydınlatma", "koku", "sıcaklık", "temizlik"]], ["Tasarım koşulları", ["renk", "mekânsal özellik", "zemin"]], ["Sosyal koşullar", ["diğer müşteriler", "hizmet personeli"]]];
  const B6 = [
    { id: "b6-liste", kisa: "Marka listeleri", ad: "Liste avı: markanın dört listesi", alt: "Havalılık, marka kanıtları, iki imaj", sayfa: "s. 127, 131–133",
      sahne: SVG(256, "Hizmet markasının unsurları, havalılık özellikleri, marka kanıtları ve iki imajın bileşenleri",
        G({ g: "0" }, ...[["Unsurlar", "6"], ["Havalılık", "10"], ["Marka kanıtları", "7"], ["İki imaj", "4 + 4"]].map(([t, a], i) => K(20 + (i % 2) * 186, 40 + Math.floor(i / 2) * 88, 174, 70, t, { alt: a, g: "0", gec: i * 400 }))),
        G({ g: "1" }, SERIT(6, 8, 388, "Marka geliştirmede 6 unsur"), ...["sosyal medya", "artırılmış gerçeklik", "havalılık", "duygular", "çalışanlar", "marka kanıtları"].map((t, i) => K(6 + (i % 2) * 198, 48 + Math.floor(i / 2) * 60, 190, 46, t, { g: "1", gec: i * 350, b: 14 }))),
        G({ g: "2" }, SERIT(6, 8, 388, "Havalılık: 10 özellik"), ...["estetiklik", "özgünlük", "heyecan vericilik", "sıradışılık", "statü taşıma", "ikoniklik", "orijinallik", "popülerlik", "asilik", "alt kültürel değer"].map((t, i) => K(6 + (i % 2) * 198, 40 + Math.floor(i / 2) * 42, 190, 35, t, { g: "2", gec: i * 250, v: i > 7 ? "2" : undefined, b: 13 }))),
        G({ g: "3" }, SERIT(6, 8, 388, "Marka kanıtları: 7 boyut"), ...["marka adı", "fiyat / performans", "ana hizmet", "çalışan hizmeti", "hizmet ortamı", "duygular"].map((t, i) => K(6 + (i % 2) * 198, 42 + Math.floor(i / 2) * 50, 190, 40, t, { g: "3", gec: i * 300, b: 14 })), K(6, 194, 388, 40, "müşteri imajı ile marka imajının uyumu", { g: "3", gec: 1900, b: 14 })),
        G({ g: "4-6" }, SERIT(6, 8, 190, "Marka imajı"), SERIT(204, 8, 190, "Şirket imajı"), ...["güncel", "yaratıcı", "sıradışı düşünen", "sıcak, katılımcı"].map((t, i) => K(6, 42 + i * 46, 190, 38, t, { b: 14 })), ...["toplumla bağ", "iyi yönetim", "?", "başarı"].map((t, i) => K(204, 42 + i * 46, 190, 38, t, { b: 14, g: i === 2 ? "5" : "4-6" })), K(204, 134, 190, 38, "şeffaf bilgilendirme", { b: 14, g: "4,6", v: "6" }), T(101, 246, "bir kişi gibi", { c: "orta kucuk-y" }), T(299, 246, "bir kurum gibi", { c: "orta kucuk-y" })),
        G({ g: "7-" }, SERIT(6, 8, 388, "Hizmet markası neden zor?"), ...["soyutluk", "ortak üretim", "performans değişkenliği"].map((t, i) => K([6, 116, 236][i], 40, [102, 112, 158][i], 40, t, { b: 12.5 })), SERIT(6, 112, 388, "Güçlü marka hangi riskleri azaltır?"), ...["parasal", "sosyal", "güvenlik"].map((t, i) => K(6 + i * 133, 144, 122, 40, t, { g: "7,9-" }) + K(6 + i * 133, 144, 122, 40, "?", { g: "8" })), K(110, 202, 180, 40, "çevresel", { g: "9", s: "9:tuzak;9-:ustu" }))),
      adimlar: [
        { s: "Hizmet markası konusu dört listeden oluşur. Hepsi “hangisi değildir” sorusuna çok uygun; sayılarıyla öğren." },
        { s: "Marka geliştirmede <b>altı unsur</b>: sosyal medya, artırılmış gerçeklik, havalılık, duygular, çalışanlar, marka kanıtları." },
        { s: "<b>Havalılık</b> on özellik. En tuhafları <b>asilik</b> ve <b>alt kültürel değer taşıma</b>: şıkta görünce “bu olmaz” deme, kitaptalar." },
        { s: "<b>Marka kanıtları</b> müşterinin markayı değerlendirirken kullandığı çağrışımlar: yedi boyut. Sonuncusu müşterinin imajıyla markanın imajı arasındaki uyum." },
        { s: "İki imaj karışır. <b>Marka imajı</b> bir kişi gibidir: güncel, yaratıcı, sıcak. <b>Şirket imajı</b> bir kurum gibidir: toplumla bağ, yönetim, şeffaflık, başarı." },
        { s: "Kutuyu kapattım.", sor: sor("“Şirkette olanlar hakkında şeffaf bilgilendirme yapmak” hangi imajın bileşeni?", ["Marka imajı", "Şirket imajı"], 1, { 0: "Marka imajı kişilik özellikleridir: güncel, yaratıcı, sıradışı, sıcak." }) },
        { s: "<b>Şirket imajı</b>. Komşu listeden ödünç alma oyunu için biçilmiş kaftan." },
        { s: "İki kısa üçlü daha. Zorlaştıranlar: soyutluk, ortak üretim, performans değişkenliği. Azalan riskler: <b>parasal, sosyal, güvenlik</b>." },
        { s: "Son soru.", sor: sor("Güçlü marka kitaba göre hangi riski azaltmaz?", ["Sosyal risk", "Çevresel risk", "Parasal risk"], 1, { 0: "Sosyal risk listede: “elalem ne der” kaygısı.", 2: "Parasal risk listenin ilk maddesi." }) },
        { s: "<b>Çevresel risk</b> listede yok. Kulağa doğru gelmesi yetmez; listede yazıp yazmadığına bak." },
      ], akil: ["Unsur 6, havalılık 10, marka kanıtı 7.", "Marka imajı kişi gibi, şirket imajı kurum gibi.", "Riskler: parasal, sosyal, güvenlik."] },

    { id: "b6-kanit", kisa: "Dış, iç, diğer", ad: "Fiziksel kanıt: bir otelin dışı, içi ve eline verdiği", alt: "Tanım ve Tablo 1", sayfa: "s. 124–125",
      sahne: SVG(256, "Bir otelin dış ortamı, iç ortamı ve diğer somut unsurları",
        G({ g: "0-1,4-5" }, `<path class="sekil" d="M130 120V34H270V120z"/>`, ...[148, 186, 224].map((x) => `<rect class="cam" x="${x}" y="62" width="28" height="18"/>`), `<path class="sekil" d="M188 120V90H212V120z"/>`, `<path class="cizgi" d="M8 120H392"/>`, K(146, 38, 108, 20, "OTEL", { v: "1,5", b: 13 }), `<rect class="m-c" x="302" y="84" width="34" height="34" rx="5"/>`, T(319, 108, "P", { c: "orta beyaz", b: 20 }), `<path class="a-c" d="M62 66l22 30H40z"/><path class="sekil" d="M58 96h8v24h-8z"/>`),
        ...[["dış tasarım", 200, 24], ["manzara", 62, 54], ["otopark", 319, 74]].map(([t, x, y], i) => T(x, y, t, { g: "1", gec: i * 300, c: "orta y-vurgu", b: 13 })), T(8, 140, "tabela ve çevreleyen ortam da dış ortamdadır", { g: "1", c: "kalin", b: 13 }),
        SERIT(4, 156, 126, "Dış ortam", { g: "1,3-5" }), SERIT(137, 156, 126, "İç ortam", { g: "3-5" }), SERIT(270, 156, 126, "Diğer somut", { g: "3-5" }),
        ...[["dış tasarım, tabela,", "otopark, manzara,", "çevreleyen ortam"], ["iç tasarım, ekipman,", "tabela, düzen, hava,", "ses, koku, ışık"], ["kartvizit, fatura,", "üniforma, broşür,", "internet sayfası"]].map((l, i) => l.map((t, j) => T(67 + i * 133, 198 + j * 17, t, { g: i === 0 ? "1,3-5" : "3-5", b: 12.5, v: undefined })).join("")),
        G({ g: "2" }, `<path class="sekil" d="M20 20H380V180H20z"/>`, K(40, 110, 110, 36, "düzen", { g: "2", b: 13 }), K(40, 34, 110, 30, "iç tasarım", { g: "2", b: 13 }), K(160, 34, 90, 30, "tabela", { g: "2", b: 13 }), K(160, 110, 90, 36, "ekipman", { g: "2", b: 13 }), K(262, 34, 104, 30, "sıcaklık, hava", { g: "2", b: 12 }), K(262, 88, 104, 58, ["ses, müzik,", "koku, ışık"], { g: "2", v: "2", b: 13 }), T(200, 206, "içeri girince algıladıkların", { c: "orta kucuk-y" })),
        K(40, 20, 320, 60, "Görünür ve dokunulabilir yönler", { g: "6-", v: "6", alt: "kalite hakkında fikir verir, satın almayı etkiler", b: 16 }), T(200, 110, "ilk ve en güçlü izlenim", { g: "6-", c: "orta y-vurgu", b: 15 }),
        G({ g: "7-" }, `<path class="m-c" d="M70 190a40 40 0 0 1 80 0z"/><path class="cizgi" d="M110 190v34q0 9 9 9t9 -9"/>`, T(110, 252, "şemsiye: koruma", { c: "orta kalin", b: 13 }), `<path class="gri-c" d="M250 228V170h14v12h12v-12h16v12h12v-12h14v58z"/>`, T(284, 252, "kale: güvenlik", { c: "orta kalin", b: 13 }))),
      adimlar: [
        { s: "Hizmette elle tutacağın bir ürün olmadığı için güven kazanmak <b>daha zordur</b>. Sen de ipucu ararsın. Bir otele yaklaşıyorsun." },
        { s: "<b>Dış ortam</b>: binanın dış tasarımı, tabela, otopark, manzara ve çevreleyen ortam. Henüz kapıdan girmedin." },
        { s: "<b>İç ortam</b>: iç tasarım, ekipman, tabela, düzen, hava kalitesi ve sıcaklık; bir de ses, müzik, koku ve aydınlatma." },
        { s: "<b>Diğer somut unsurlar</b>: eline geçen ya da üstte giyilen şeyler. Kartvizit, fatura, rapor, broşür, üniforma, internet sayfası." },
        { s: "Finalin 9. sorusu.", sor: sor("Dış ortam bileşeni olmayan hangisi?", ["Otopark", "Tabela", "Ses, müzik, koku, aydınlatma"], 2, { 0: "Otoparkı binaya girmeden görürsün.", 1: "Tabela hem dışta hem içte sayılır; dış ortam için de doğrudur." }) },
        { s: "Bunları ancak <b>içeri girince</b> algılarsın. Tabloda iki yerde birden geçen tek öge de <b>tabela</b>." },
        { s: "Tanımı da bil: bir hizmetin <b>görünür ve dokunulabilir</b> yönleri. Müşteriye kalite hakkında fikir verir, satın alma kararını etkiler. Finalin 11. sorusu buydu." },
        { s: "Sigorta gibi somut unsuru <b>az</b> hizmetlerde reklamla sembol yaratılır: şemsiye korumayı, kale güvenliği anlatır.", sor: sor("Ürün olmadığı için müşterinin güvenini kazanmak…", ["daha kolaydır", "daha zordur"], 1, { 0: "Bölüm sonunun 1. sorusundaki yanlış ifade buydu. Elle tutulur bir şey yoksa ikna etmek güçleşir." }) },
        { s: "<b>Daha zordur</b>. Fiziksel kanıt tam da bu yüzden devreye girer: müşteriye tutunacağı somut bir ipucu verir." },
      ], akil: ["Dış: dış tasarım, tabela, otopark, manzara, çevreleyen ortam.", "Ses, müzik, koku, aydınlatma iç ortamdadır. Tabela ikisinde de var.", "Hizmette güven kazanmak daha zordur."] },

    { id: "b6-alti", kisa: "Altı temel unsur", ad: "Altı temel unsur: fiyat var, süreç yok", alt: "Bir de hastane ile sigorta farkı", sayfa: "s. 126–127",
      sahne: SVG(250, "Fiziksel kanıtın altı temel unsuru; hastane ve sigortada kanıt ihtiyacı",
        G({ g: "0-6" }, K(134, 96, 132, 44, "Fiziksel kanıt", { sinif: "koyu", b: 15 }), ...[["Fiziki çevre", "hizmet ortamı", 4, 10, "1"], ["İletişim", "biçimi ve içeriği", 268, 10, "1"], ["Personel", "görünüş, davranış", 4, 96, "2"], ["Eşlik eden", "çikolata, kitap", 268, 96, "2"], ["Hizmetin fiyatı", "kalite ipucu", 4, 182, "3,5"], ["Marka", "güven ve somutluk", 268, 182, "3"]].map(([a, b, x, y, v]) => K(x, y, 128, 46, a, { g: `${v[0]}-6`, v, alt: b, b: 14 }))),
        K(140, 182, 120, 46, "Hizmet süreci", { g: "5", s: "5:tuzak;5-:ustu", b: 14 }), K(140, 10, 120, 46, "Rakipler", { g: "5", s: "5:tuzak;5-:ustu", b: 14 }),
        T(200, 166, "Bitner: ortam koşulları · düzen ve işlev · işaretler", { g: "6", c: "orta kalin", b: 13 }),
        G({ g: "7-" }, `<path class="cizgi" d="M20 200H384"/>`, ...[["hastane, okul, kreş", 110, 150, "m-c", "büyük ölçüde"], ["sigorta, posta", 290, 42, "gri-c", "sınırlı"]].map(([t, x, h, c, n]) => `<rect class="${c} buyu" data-g="8-" x="${x - 50}" y="${200 - h}" width="100" height="${h}" rx="4"/>` + T(x, 220, t, { c: "orta kalin", b: 14 }) + T(x, 190 - h, n, { g: "8-", gec: 500, c: "orta y-vurgu", b: 14 })), T(200, 244, "fiziksel kanıta ihtiyaç", { c: "orta kucuk-y" }))),
      adimlar: [
        { s: "Müşteri dokunamadığı hizmeti elindeki ipuçlarıyla değerlendirir. Kitap fiziksel kanıtın <b>altı temel unsurunu</b> sayar." },
        { s: "<b>Fiziki çevre</b>, yani hizmet ortamı. Ve <b>iletişim</b>: biçimi ve içeriği." },
        { s: "<b>Personelin</b> görünüşü ve davranışları. Ve <b>hizmete eşlik eden</b> somut unsurlar: otelin çikolatası, okulun verdiği kitap." },
        { s: "<b>Hizmetin fiyatı</b>: yüksek fiyat genellikle üstün kaliteyle ilişkilendirilir. Ve <b>marka</b>: hizmete somutluk katar." },
        { s: "Finalin 15. sorusu.", sor: sor("Hangisi fiziksel kanıtın temel unsurlarından değildir?", ["Hizmetin fiyatı", "Hizmet süreci", "Marka"], 1, { 0: "Şaşırtıcı ama listede: fiyat kaliteye dair ipucu verir.", 2: "Listede: hizmete somutluk katan kritik unsurlardan." }) },
        { s: "<b>Süreç</b> ayrı bir pazarlama karması elemanıdır, Bölüm 5'in konusu. Bölüm sonu sorusunda aynı yere “rakipler” konmuştu." },
        { s: "Bitner'in fiziksel çevresi ise <b>üç</b> unsurludur: ortam koşulları; mekânsal düzen ve işlevsellik; işaretler, semboller ve eserler. Altı ile üçü karıştırma." },
        { s: "İhtiyaç hizmete göre değişir.", sor: sor("Hangisinde fiziksel kanıta büyük ölçüde ihtiyaç vardır?", ["Sigorta", "Posta", "Hastane"], 2, { 0: "Sigortada hizmet ortamı bile olmayabilir: poliçe, internet sayfası, fatura yeter.", 1: "Kitap postayı sınırlı kanıt sunanlar arasında sayar." }) },
        { s: "<b>Hastane, okul, kreş</b> çok; sigorta ve posta sınırlı. Finalin 18. sorusundaki yanlış ifade, hastane grubuna “düşük” demişti." },
      ], akil: ["Altı unsur: ortam, iletişim, personel, eşlik eden, fiyat, marka.", "Listede olmayanlar: süreç, rakipler.", "Hastane, okul, kreş çok; sigorta, posta az."] },

    { id: "b6-kosul", kisa: "Üç koşul grubu", ad: "Hizmet ortamı: üç koşul grubu", alt: "Personel hangi grupta?", sayfa: "s. 127–130",
      sahne: SVG(240, "Ortam, tasarım ve sosyal koşullar; yaklaşma ve kaçınma davranışı",
        G({ g: "0" }, P(200, 70, "a-c"), K(20, 60, 116, 50, "Kaçınma", { s: "0:tuzak", alt: "kalmak istememe" }), K(264, 60, 116, 50, "Yaklaşma", { s: "0:kazanan", alt: "kalma, keşfetme" }), OK("M180 86H140", { g: "0" }), OK("M220 86H260", { g: "0" }), T(200, 150, "ortam, müşteriyi iki yönden birine iter", { c: "orta kucuk-y" })),
        ...KOSUL.map(([ad, l], k) => { const x = 4 + k * 133, n = k + 1; return SERIT(x, 4, 126, ad, { g: `${n}-`, b: 13 }) + l.filter((t) => t !== "hizmet personeli").map((t, i) => K(x + 2, 34 + i * 36, 122, 30, t, { g: `${n}-`, gec: i * 250, v: `${n}${t === "renk" ? ",7" : ""}`, b: 13 })).join(""); }),
        K(272, 70, 122, 30, "hizmet personeli", { g: "3-", v: "3,5", b: 13, kay: "4|-133,108" }),
        T(200, 234, "görünüm · yeterlilik · davranış", { g: "5", c: "orta y-vurgu", b: 14 })),
      adimlar: [
        { s: "Hizmet ortamı seni iki yönden birine iter. <b>Yaklaşma</b>: kalmak, keşfetmek, yine gelmek. <b>Kaçınma</b>: bir an önce çıkmak istemek." },
        { s: "Birinci grup <b>ortam koşulları</b>, yani havada olanlar: müzik, aydınlatma, koku, sıcaklık ve temizlik. Beş tane." },
        { s: "İkinci grup <b>tasarım koşulları</b>, yani yapılan ve döşenenler: renk, mekânsal özellikler, zemin." },
        { s: "Üçüncü grup <b>sosyal koşullar</b>, yani insanlar: diğer müşteriler ve hizmet personeli." },
        { s: "Finalin ilk sorusu bu ayrımdan geldi.", sor: sor("Personel hangi gruptadır?", ["Ortam koşulları", "Tasarım koşulları", "Sosyal koşullar"], 2, { 0: "Bu grupta yalnız müzik, aydınlatma, koku, sıcaklık, temizlik var. Soruda “personel” bu yüzden yabancıydı.", 1: "Bu grupta renk, mekân ve zemin var." }) },
        { s: "<b>Sosyal koşullar</b>. Müşteri personeli üç açıdan değerlendirir: görünüm, yeterlilik ve davranış." },
        { s: "Bir de senin dikkatini ölçelim.", sor: sor("“Renk” ortam koşulu mudur?", ["Evet, ortam koşulu", "Hayır, tasarım koşulu"], 1, { 0: "Işıkla karışıyor: aydınlatma ortam koşulu, renk ise tasarım koşulu." }) },
        { s: "Renk <b>tasarım</b>, aydınlatma <b>ortam</b> koşulu. Bölüm sonu sorusunda ortam koşullarının arasına “zaman” konmuştu; o hiçbir grupta yok." },
      ], akil: ["Ortam: müzik, aydınlatma, koku, sıcaklık, temizlik.", "Tasarım: renk, mekânsal özellikler, zemin.", "Sosyal: diğer müşteriler, hizmet personeli."] },

    { id: "b6-etki", kisa: "Hangi koşul ne yapar?", ad: "Detay avı: hangi koşul neyi etkiler?", alt: "Araştırma bulguları; düşük ve yüksek sıcaklık", sayfa: "s. 128–130",
      sahne: SVG(262, "Ortam koşulları ve müşteri üzerindeki etkileri",
        G({ g: "0" }, ...["müzik", "ışık", "koku", "sıcaklık", "renk", "zemin"].map((t, i) => K(20 + (i % 3) * 124, 40 + Math.floor(i / 3) * 54, 112, 38, t)), T(200, 176, "hangisi neyi etkiler?", { c: "orta y-vurgu" })),
        ...[["klasik müzik", "ortalama harcama artar", "1"], ["loş ışık", "daha uzun kalma, daha az sağlıklı seçim", "2"], ["vanilya, tarçın", "prestij ürün tercihi, harcama artar", "3"], ["düşük sıcaklık", "duygusal karar, hazcı seçenek", "5,6"], ["yüksek sıcaklık", "bilişsel karar, fonksiyonel seçenek", "5,6"], ["sıcak renk", "güncellik algısı", "7"], ["soğuk renk", "memnuniyet", "7,9"], ["halı zemin", "ürün daha rahatlatıcı algılanır", "9"]].map(([a, b, v], i) => { const y = 4 + i * 32, g = `${[1, 2, 3, 5, 5, 7, 9, 9][i]}-`, ga = i === 3 || i === 4 ? "4-" : i === 6 ? "7-" : g; return K(4, y, 122, 27, a, { g: ga, v: i === 6 ? "9" : v, b: 13 }) + OK(`M128 ${y + 14}H150`, { g }) + T(156, y + 19, b, { g, gec: 400, c: "", b: 12.5 }) + (i === 3 || i === 4 ? T(160, y + 19, "?", { g: "4", c: "kalin", b: 15 }) : i === 6 ? T(160, y + 19, "?", { g: "7-8", c: "kalin", b: 15 }) : ""); })),
      adimlar: [
        { s: "“Garip” soruların kaynağı burası: kitabın araştırma bulguları. Sekiz eşleştirme, birer cümleyle." },
        { s: "Restoranda <b>klasik müzik</b>, ortalama harcama miktarını artırmış. Müzik ortamla uyumluysa müşteri hoşnut olur, yeniden gelmek ister." },
        { s: "<b>Loş ışık</b>: insanlar daha uzun oturmuş, daha rahat hissetmiş ama daha az sağlıklı yiyecek seçmiş." },
        { s: "Vanilya ve tarçın gibi <b>sıcak kokular</b>, nane gibi soğuk kokulara göre prestij ürün tercihini ve harcamayı artırmış. Koku yine de dikkatle kullanılmalı: alerji olabilir." },
        { s: "En kolay karışan eşleştirme sıcaklık.", sor: sor("Düşük sıcaklık hangi karar eğilimini artırır?", ["Bilişsel karar", "Duygusal karar"], 1, { 0: "Bölüm sonunun 3. sorusundaki yanlış ifade buydu: “düşük sıcaklık bilişsel karar eğilimini artırır”." }) },
        { s: "<b>Düşük sıcaklık duygusal</b> karara ve hazcı seçeneklere, <b>yüksek sıcaklık bilişsel</b> karara ve fonksiyonel seçeneklere yöneltir." },
        { s: "Aklında tutmak için: <b>üşüyünce duygulan</b>, ısınınca hesapla. Kitap, sıcaklık konusunda birbiriyle çelişen çalışmalar olduğunu da söyler." },
        { s: "Renkler: kırmızı gibi <b>sıcak renkler</b> güncellik algısını artırır.", sor: sor("Mavi gibi soğuk renkler neyle ilişkilidir?", ["Memnuniyet", "Kalabalık algısı", "Güncellik"], 0, { 1: "Kalabalık renkle değil, diğer müşterilerle ilgilidir; o sosyal koşuldur.", 2: "Güncellik sıcak renklerin etkisi." }) },
        { s: "Soğuk renkler <b>memnuniyetle</b> ilişkilidir. Şimdi son ikisini tabloda gör." },
        { s: "Halı üzerinde duranlar ürünü <b>daha rahatlatıcı</b> bulmuş. Bir de düzen: sıkışık alan memnuniyeti düşürür; lüks restoranda masalar bu yüzden aralıklıdır." },
      ], akil: ["Düşük sıcaklık duygusal, yüksek sıcaklık bilişsel karar.", "Sıcak renk güncellik, soğuk renk memnuniyet.", "Loş ışık: uzun kalma, rahatlık, daha az sağlıklı seçim."] },

    { id: "b6-marka", kisa: "Hizmet markası", ad: "Hizmet markası: ürün değil, şirketin kendisi", alt: "Güvenli liman ve altı geliştirici unsur", sayfa: "s. 131–133",
      sahne: SVG(246, "Paketli malda ürün, hizmette şirketin kendisi ana markadır",
        G({ g: "0-3" }, `<path class="sekil" d="M50 40h80v80H50z"/><path class="cizgi" d="M50 62h80"/>`, K(58, 74, 64, 28, "MARKA", { v: "0", b: 12 }), T(90, 142, "paketli mal", { c: "orta kalin" }), T(90, 160, "ana marka: ürün", { c: "orta kucuk-y" })),
        G({ g: "0-3" }, `<path class="sekil" d="M250 120V44h110v76z"/>`, ...[262, 294, 326].map((x) => `<rect class="cam" x="${x}" y="82" width="22" height="18"/>`), T(305, 142, "hizmet", { c: "orta kalin" }), K(262, 50, 86, 24, "MARKA", { g: "2-3", v: "2", b: 12 }), T(305, 160, "ana marka: şirketin kendisi", { g: "2-3", c: "orta y-vurgu", b: 12.5 }), T(305, 160, "ana marka: ?", { g: "0-1", c: "orta kucuk-y" })),
        ...["soyutluk", "ortak üretim", "performans değişkenliği"].map((t, i) => K([6, 106, 216][i], 190, [94, 104, 178][i], 34, t, { g: "3", gec: i * 400, v: "3", b: 13 })),
        G({ g: "4" }, `<path class="alan" d="M10 130q24 -12 48 0t48 0t48 0t48 0t48 0t48 0t48 0t44 0V180H10z"/>`, `<path class="sekil" d="M282 132V60l16 -14l16 14v72z"/><circle class="fos" cx="298" cy="66" r="7"/>`, `<path class="m-c" d="M90 122h70l-12 22h-46z"/><path class="sekil" d="M124 120V76l30 40z"/>`, OK("M176 110H270", { g: "4" }), T(200, 206, "“güvenli liman”", { c: "orta kalin", b: 18 }), T(200, 228, "gelecekteki tatminin sözünü verir", { c: "orta kucuk-y" })),
        ...[["Sosyal medya", "marka deneyimini güçlendirir"], ["Artırılmış gerçeklik", "yenilikçilik algısı"], ["Havalılık", "sadakati artırır"], ["Duygular", "duygusal deneyim"], ["Çalışanlar", "marka içeriden oluşur"], ["Marka kanıtları", "tüm çağrışımlar"]].map(([a, b], i) => K(6 + (i % 2) * 198, 8 + Math.floor(i / 2) * 76, 190, 62, a, { g: "5-", gec: i * 350, v: i === 0 ? "7" : i === 4 ? "8" : undefined, alt: b, b: 15 }))),
      adimlar: [
        { s: "Market rafındaki paketli malda marka <b>ürünün</b> üzerindedir. Peki etiket yapıştıramadığın bir hizmette?" },
        { s: "Bir uçuşu ya da konseri paketleyip sergileyemezsin.", sor: sor("Hizmetlerde ana marka nedir?", ["Ürün", "Şirketin kendisi", "Çalışanlar"], 1, { 0: "Bu, paketli mallar için doğru.", 2: "Çalışanlar markayı güçlendirir ama ana marka onlar değildir." }) },
        { s: "<b>Şirketin kendisi</b>. Kitap bunu paketli mallarla karşılaştırarak söyler; sınavda ikisi yer değiştirebilir." },
        { s: "Hizmet markası oluşturmak ürün markasından <b>daha zordur</b>. Üç nedeni: soyutluk, ortak üretim ve performans değişkenliği." },
        { s: "Karşılığı da büyüktür: güçlü marka müşteri için <b>güvenli bir limandır</b>, algıladığı riski azaltır ve gelecekteki tatminin sözünü verir." },
        { s: "Markayı geliştiren <b>altı unsur</b>: sosyal medya, artırılmış gerçeklik, havalılık, duygular, çalışanlar ve marka kanıtları." },
        { s: "“Havalılık” garip gelebilir ama kitapta aynen var: estetiklik, özgünlük, sıradışılık gibi özellikler.", sor: sor("Güçlü markalar için hangisi yanlıştır?", ["Müşteriye güven verir", "Sosyal medya önemli değildir", "Gelecekteki tatminin sözünü verir"], 1, { 0: "Doğru bir ifade: müşterinin duyduğu güveni artırır.", 2: "Doğru bir ifade, kitapta aynen geçer." }) },
        { s: "Bölüm sonunun 4. sorusu buydu. Sosyal medya, hizmetin soyutluğuna rağmen marka deneyimini <b>olumlu</b> etkiler." },
        { s: "Son ayrıntı: güçlü marka <b>önce içeriden</b> oluşur. Marka değeri yüksek işletmelerde çalışanların markaya adanmışlığı da yüksektir." },
      ], akil: ["Paketli malda ürün, hizmette şirketin kendisi ana marka.", "Zorluk: soyutluk, ortak üretim, performans değişkenliği.", "Güçlü marka: güvenli liman. Sosyal medya önemlidir."] },
  ].map((f) => Object.assign({ bolum: "b6", tur: "ders", not: NOT }, f));

  // =====================================================================
  // ŞAŞIRTAN ÇIKMIŞ SORULAR (2025-26 Güz Final) — eleyerek çözüm
  // =====================================================================
  // siklar: kısa metinler; dogru: kâğıttaki doğru şık; ac: her şıkkın sonucunun açıldığı adım; sonuc: "+" kitaba uyuyor, "-" uymuyor; not: yanındaki kısa gerekçe
  function eleme(ipucu, siklar) {
    return SVG(262, "Beş şıkkın tek tek kontrolü", SERIT(4, 4, 392, ipucu, { b: 13 }),
      ...siklar.map(([t, n, ac, arti, cevap], i) => { const y = 36 + i * 45; return G({ s: cevap ? "" : undefined }, K(4, y, 214, 38, [].concat(t), { v: cevap ? `${ac}-` : undefined, b: [].concat(t).length > 1 ? 12 : 13 }), arti ? TIK(236, y + 19, { g: `${ac}-` }) : X(236, y + 19, 7, { g: `${ac}-` }), ...[].concat(n).map((m, j, a) => T(252, y + 23 + (j - (a.length - 1) / 2) * 15, m, { c: "", g: `${ac}-`, gec: 300, b: 12 }))).replace(' data-s=""', ""); }));
  }
  const COZUM = [
    { id: "s-07", bolum: "b1", soruId: "c2025f-07", kisa: "S7 yüksek–düşük temas", ad: "Yüksek ve düşük temas: bir sözcük değişmiş", alt: "2025-26 Final S7", sayfa: "s. 19",
      sahne: eleme("Aranan: YANLIŞ ifade", [["Düşük: elektronik kanal", ["kitapta aynen"], 1, 1], ["Yüksek: hizmet fabrikası", ["tesise girersin"], 2, 1], ["Yüksek: sürekli etkileşim", ["tanımın kendisi"], 2, 1], ["Yüksek: işlem gören insan", ["otel, hastane, uçak"], 3, 1], ["Düşük: çok fiziksel ipucu", ["yüksek olmalıydı"], 5, 0, 1]]),
      adimlar: [
        { s: "Soru <b>yanlış</b> olanı istiyor. Şıklar uzun; hepsini iki kelimeye indir: “yüksek” mi “düşük” mü, ne söylüyor?" },
        { s: "A: düşük temasta iletişim elektronik ya da fiziksel dağıtım kanallarıyla olur. İnternet bankacılığı gibi. Kitaba uyuyor." },
        { s: "B ve C: yüksek temasta müşteri tesise gelir, yani hizmet fabrikasına girer; etkileşim süreklidir. İkisi de uyuyor." },
        { s: "D: yüksek temasta cansız nesne değil, işlem gören <b>insan</b> odaktadır. Otel, hastane, uçak. Bu da uyuyor." },
        { s: "E'ye bak: düşük temasta müşteri birçok fiziksel ipucuna maruz kalırmış.", sor: sor("Bina, mobilya, personelin görünüşü hangi temasta çok görülür?", ["Yüksek temas", "Düşük temas"], 0, { 1: "Düşük temasta işini telefonla ya da internetten görürsün; bina görmezsin." }) },
        { s: "Cevap <b>E</b>. Cümle kitapta aynen var, yalnız “yüksek” sözcüğü “düşük” olmuş. Uzun şıklarda önce bu tek sözcüğü kontrol et." },
      ], akil: ["Yüksek temas: fabrika, sürekli etkileşim, çok fiziksel ipucu.", "Düşük temas: elektronik kanal, çok az fiziksel temas."] },

    { id: "s-16", bolum: "b4", soruId: "c2025f-16", kisa: "S16 varsayımlar", ad: "Tüketici davranışı varsayımları: tersini söyleyen şık", alt: "2025-26 Final S16", sayfa: "s. 88–89",
      sahne: eleme("Aranan: varsayım OLMAYAN", [["Sürekli değişen süreç", ["öncesi, anı, sonrası"], 1, 1], ["Güdülenmiş eylem", ["listenin ilk maddesi"], 2, 1], ["Karmaşık süreç", ["süre ve zorluk değişir"], 2, 1], ["Satın alma anına odaklanır", ["A şıkkıyla çelişiyor"], 4, 0, 1], ["Farklı rollerle ilgilenir", ["beş rol"], 5, 1]]),
      adimlar: [
        { s: "“Değildir” sorusu: dördü listede, biri dışarıda. Listeyi tam hatırlamasan da <b>çelişki arayarak</b> çözebilirsin." },
        { s: "A: sürekli değişen ve gelişen bir süreçtir. Kitap ekliyor: satın almadan <b>önce</b> başlar, <b>sonra</b> da sürer." },
        { s: "B ve C: güdülenmiş eylemdir, karmaşıktır. İkisi de varsayımlar arasında." },
        { s: "Şimdi D ile A'yı yan yana koy.", sor: sor("“Önce başlar, sonra sürer” ile “satın alma anına odaklanır” birlikte doğru olabilir mi?", ["Evet", "Hayır, biri yanlış"], 1, { 0: "Süreç üç aşamalıysa yalnız tek bir ana odaklanamaz." }) },
        { s: "Cevap <b>D</b>. A kitapta açıkça geçtiği için yanlış olan D'dir." },
        { s: "E'yi de doğrula: başlatıcı, etkileyici, karar verici, satın alıcı, kullanıcı; roller listede. <b>Yöntem</b>: “hangisi yanlış” sorusunda birbiriyle çelişen iki şık varsa cevap o ikisinden biridir." },
      ], akil: ["Çelişen iki şık bul; yanlış olan onlardan biridir.", "Süreç: öncesi, anı, sonrası."] },

    { id: "s-10", bolum: "b5", soruId: "c2025f-10", kisa: "S10 süreç sınıfı", ad: "Konser ve kablolu yayın: iki soruyla sınıfını bul", alt: "2025-26 Final S10", sayfa: "s. 108",
      sahne: eleme("sanat · kablolu yayın · eğitim · konser", [["Nesneler, soyut", ["eşya ya da kayıt yok"], 2, 0], ["Nesneler, somut", ["eşya yok"], 2, 0], ["İnsanlar, soyut", ["zihin: cevap bu"], 4, 1, 1], ["İnsanlar, somut", ["bedende işlem yok"], 4, 0], ["Süreç, soyut", ["böyle bir sınıf yok"], 1, 0]]),
      adimlar: [
        { s: "Örnekler: sanat ve eğlence, kablolu yayın, eğitim, yönetim danışmanlığı, konser. İki soru soracağız." },
        { s: "Önce uydurma sınıfı at. E şıkkı “sürecin işlenmesi” diyor; kitapta yalnız <b>insanlar</b> ve <b>nesneler</b> işlenir." },
        { s: "Birinci soru: kime uygulanıyor? Konserde etkilenen <b>sensin</b>; eşyan ya da hesabın değil. Nesne diyen A ve B gider." },
        { s: "İkinci soru: somut mu, soyut mu?", sor: sor("Konser sende neyi etkiler?", ["Bedeni", "Zihni, duyguları"], 1, { 0: "Bedeni etkileyen kişi işlemedir: kuaför, fizik tedavi, otobüs." }) },
        { s: "Cevap <b>C</b>: insanların işlenmesi, soyut. Kitaptaki adı zihinsel uyaran işleme." },
        { s: "Aynı soru başka örneklerle gelebilir: bankacılık, sigorta, muhasebe görürsen nesneler ve soyut; kuru temizleme, tamir görürsen nesneler ve somut." },
      ], akil: ["Kime? İnsan ya da nesne. Nasıl? Somut ya da soyut.", "“Sürecin işlenmesi” diye bir sınıf yok."] },

    { id: "s-12", bolum: "b5", soruId: "c2025f-12", kisa: "S12 ölçütler", ad: "Yeniden tasarım ölçütleri: ok yönünü kontrol et", alt: "2025-26 Final S12", sayfa: "s. 116",
      sahne: eleme("Aranan: ölçüt OLMAYAN", [["Verimlilik artar", ["iyi yönde"], 1, 1], ["Süre azalır", ["iyi yönde"], 2, 1], ["Memnuniyet artar", ["iyi yönde"], 1, 1], ["Hata sayısı azalır", ["iyi yönde"], 2, 1], ["Şikâyetler artar", ["kötü yönde"], 4, 0, 1]]),
      adimlar: [
        { s: "Listeyi hatırlamasan bile bu soru çözülür. Her şıkta iki şeye bak: <b>ne</b> ve <b>hangi yönde</b>?" },
        { s: "Verimlilik artıyor, müşteri memnuniyeti artıyor. Artması istenen şeyler; yönleri doğru." },
        { s: "Süreç süresi azalıyor, hata sayısı azalıyor. Azalması istenen şeyler; yönleri doğru." },
        { s: "Geriye E kaldı.", sor: sor("Bir işletme şikâyetlerin hangi yönde değişmesini ister?", ["Artmasını", "Azalmasını"], 1, { 0: "Şikâyetin artması, sürecin bozulduğunun belirtisidir (s. 115)." }) },
        { s: "Cevap <b>E</b>. Kavram tanıdık, yönü ters. Kitaptaki dört ölçüt ilk dört şıktı." },
        { s: "Bu kalıp yeniden gelebilir: “hizmet hatalarının artırılması” ya da “verimliliğin azaltılması” da aynı tuzağın başka biçimleri olurdu." },
      ], akil: ["Azalacaklar: hata, süre. Artacaklar: verimlilik, memnuniyet."] },

    { id: "s-19", bolum: "b5", soruId: "c2025f-19", kisa: "S19 sıralı–paralel", ad: "Yeniden yapılanma: uzun şıklarda tek sözcük", alt: "2025-26 Final S19", sayfa: "s. 115",
      sahne: eleme("Aranan: YANLIŞ ifade", [["Sıralı yürütmek hızlandırır", ["doğrusu: paralel"], 4, 0, 1], ["Her adımı belirle", ["kitapta aynen"], 1, 1], ["Analiz et, yeniden tasarla", ["tanımın kendisi"], 1, 1], ["Hizmet haritası kullan", ["kitapta var"], 2, 1], ["Ölü zamanı kaldır", ["kitapta aynen"], 2, 1]]),
      adimlar: [
        { s: "Beş uzun cümle var ve hepsi ilk okuyuşta doğru görünüyor. A şıkkını sona bırakıp kolay doğrulananlardan başlayalım." },
        { s: "B: her adım belirlenmeli. C: süreçler analiz edilip yeniden tasarlanır. İkisi de kitaptaki tanımın parçası." },
        { s: "D: hizmet haritalarından yararlanılabilir. E: hızlandırma fırsatları aranmalı, ölü zaman kaldırılmalı. İkisi de var." },
        { s: "A: “işleri <b>sıralı</b> yürütmek süreçleri hızlandırır.” Mutfağı düşün.", sor: sor("Ana yemek fırındayken sebzeyi de pişirmek nasıl bir çalışmadır?", ["Sıralı", "Paralel"], 1, { 0: "Sıralı olsaydı ana yemeğin bitmesini beklerdin." }) },
        { s: "Hızlandıran <b>paralel</b> çalışmadır. Cevap <b>A</b>: cümle kitaptan alınmış, yalnız “paralel” yerine “sıralı” yazılmış." },
        { s: "Ders: cümle tanıdık geliyorsa hemen “doğru” deme. Her cümlenin <b>anlamı değiştiren sözcüğünü</b> bul ve yalnız onu sına." },
      ], akil: ["Hızlandıran: paralel yürütmek, ölü zamanı kaldırmak.", "Tanıdık cümlede anlamı değiştiren sözcüğü ara."] },

    { id: "s-01", bolum: "b6", soruId: "c2025f-01", kisa: "S1 ortam koşulları", ad: "Ortam koşulları: doğru kavram, yanlış grup", alt: "2025-26 Final S1", sayfa: "s. 128, 130",
      sahne: eleme("Aranan: ortam koşulu OLMAYAN", [["Koku", ["ortam koşulu"], 1, 1], ["Aydınlatma", ["ortam koşulu"], 1, 1], ["Müzik", ["ortam koşulu"], 1, 1], ["Personel", ["sosyal koşul"], 3, 0, 1], ["Temizlik", ["ortam koşulu"], 4, 1]]),
      adimlar: [
        { s: "Beş şıkkın beşi de hizmet ortamıyla ilgili. Soru daha dar: “hizmet ortamı <b>koşulları</b>”, yani üç gruptan birincisi." },
        { s: "Koku, aydınlatma, müzik: havada hissettiklerin. Üçü de ortam koşulu." },
        { s: "Geriye personel ve temizlik kaldı.", sor: sor("Hangisi insanla ilgili, yani sosyal koşul?", ["Personel", "Temizlik"], 0, { 1: "Temizlik ortamın durumudur; kitap onu müzik ve kokuyla birlikte sayar." }) },
        { s: "Cevap <b>D</b>: personel, diğer müşterilerle birlikte <b>sosyal koşuldur</b>." },
        { s: "Temizlik beşinci ortam koşulu. Listenin sonunda durduğu için kolay unutulur; “beş tane, sonuncusu temizlik” diye aklında tut." },
      ], akil: ["Ortam koşulları beş tanedir; sonuncusu temizlik.", "Personel ve diğer müşteriler sosyal koşuldur."] },

    { id: "s-18", bolum: "b6", soruId: "c2025f-18", kisa: "S18 hastane–sigorta", ad: "Hastane mi sigorta mı: düşük yazılan yüksek", alt: "2025-26 Final S18", sayfa: "s. 127",
      sahne: eleme("Aranan: YANLIŞ bilgi", [["Sayısı deneyime katkı yapar", ["kitapta var"], 1, 1], [["Hastane, okul, kreşte", "ihtiyaç düşük"], ["doğrusu: büyük"], 4, 0, 1], ["Sigorta, posta: sınırlı", ["kitapta aynen"], 2, 1], ["Hizmete göre değişir", ["kitapta aynen"], 1, 1], ["Hizmeti kolaylaştırır", ["kitapta var"], 2, 1]]),
      adimlar: [
        { s: "Beş şık da kitabın tek bir paragrafından. Yanlış olanı bulmak için her birini gözünde canlandır." },
        { s: "A ve D: kanıtın sayısı deneyime katkı yapar ve hizmete göre değişir. İkisi de doğru." },
        { s: "C: sigorta ve posta sınırlı kanıt sunar; poliçe, internet sayfası. E: kanıt hizmeti kolaylaştırır. İkisi de doğru." },
        { s: "B: hastane, okul ve kreşte ihtiyaç <b>düşükmüş</b>.", sor: sor("Bir hastaneyi düşün: bina, bekleme salonu, muayene odası, üniforma. İhtiyaç nasıl?", ["Düşük", "Büyük"], 1, { 0: "Bu kadar somut unsur olmadan o hizmet verilemezdi." }) },
        { s: "Cevap <b>B</b>. Kitap “büyük ölçüde ihtiyaç vardır” diyor; soruda “düşük” olmuş." },
        { s: "B ile C'nin zıt iki grup anlattığına dikkat et: biri çok, biri az. İkisine de “az” diyen bir soru zaten kendini ele verir." },
      ], akil: ["Büyük ihtiyaç: hastane, okul, kreş. Sınırlı: sigorta, posta."] },
  ].map((f) => Object.assign({ tur: "cozum" }, f));
  window.IZLE = [...B4, ...B5, ...B6, ...COZUM];
})();
