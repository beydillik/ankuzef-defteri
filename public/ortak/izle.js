/* ANKUZEF Defteri — İzleyerek çöz: adım adım canlandırılan, sesli soru çözümü (ortak motor)
   Veri: <kod>/izle.js → window.IZLE = [{id, bolum, ad, kisa (menüde), alt, atolye: "üretici id", soruId | soru:{...}, etiket?, tur?: "ders" (soru yok; son kartta akil: [maddeler]) | "cozum" (sözel soru), sahne, hesap?, satir? (hesap satırı sayısı), adimlar:[{s, ses?, sor?}]}]
   Sahne durumu yalnız adım numarasından hesaplanır (geri/ileri/atlama güvenli). SVG ve hesap satırlarında öznitelikler:
     data-g="2-"        bu adımlarda görünür ("3", "2-5", "4-", "1,6-")
     data-gec="850"     ileri giderken görünme gecikmesi (ms)
     data-v="2,5"       bu adımlarda fosforlu (.isik)
     data-s="2-:silik;11-:kritik"  bu adımlarda sınıf ekle
     data-kay="5-|dx,dy"           bu adımlarda kaydır
   sor: {soru, sik:[...], dogru, neden:{şık no: "neden yanlış"}} — cevap verilene kadar bekler. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const icinde = (ar, i) => ar.split(",").some((p) => { const m = p.trim().match(/^(\d+)(-(\d*))?$/); if (!m) return false; const a = +m[1]; return i >= a && i <= (m[2] ? (m[3] ? +m[3] : 1e9) : a); });
  const oku = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };

  // ---------- ses (tarayıcının kendi Türkçe sesi; ücretsiz) ----------
  const okunus = (h) => h.replace(/<[^>]+>/g, " ")
    .replace(/α/g, " alfa ").replace(/σ²/g, " sigma kare ").replace(/σ/g, " sigma ").replace(/μ/g, " mü ")
    .replace(/\bES\b/g, "e se").replace(/\bEF\b/g, "e fe").replace(/\bLS\b/g, "le se").replace(/\bLF\b/g, "le fe")
    .replace(/(\d|M|Ş\d)\s?[–-]\s?(?=\d|M\b|Ş)/g, "$1, ") // güzergah: 1–2–5, M-1-3-2-M
    .replace(/SERVQUAL/g, "servkual").replace(/Grönroos/g, "Grönros")
    .replace(/√/g, " karekök ").replace(/×/g, " çarpı ").replace(/÷|\s\/\s/g, " bölü ").replace(/−/g, " eksi ").replace(/\+/g, " artı ").replace(/=/g, " eşittir ").replace(/%/g, " yüzde ")
    .replace(/([A-E])-([A-E])-([A-E])/g, "$1, $2, $3").replace(/[()"]/g, " ").replace(/\s+/g, " ").trim();
  const sentez = window.speechSynthesis;
  const turkce = () => (sentez ? sentez.getVoices().filter((v) => /^tr/i.test(v.lang)) : []);
  const sesSec = () => { const t = turkce(); return t.find((v) => /natural|online/i.test(v.name)) || t.find((v) => /google/i.test(v.name)) || t[0]; };
  // Ses listesi boşsa (bazı telefonlar) yine denenir; liste dolu ama Türkçe yoksa sessiz çalışır.
  const sesVar = () => !!sentez && (sentez.getVoices().length === 0 || turkce().length > 0);
  if (sentez) sentez.getVoices();
  const sus = () => { if (sentez) sentez.cancel(); };

  let aktif = null; // aynı anda tek oynatıcı
  function kapat() { if (aktif) { aktif.tur++; clearTimeout(aktif.zaman); aktif = null; document.removeEventListener("keydown", tus); } sus(); }
  function tus(e) {
    if (!aktif || e.target.closest("input, textarea, select") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "ArrowRight") aktif.ileri(); else if (e.key === "ArrowLeft") aktif.geri(); else return;
    e.preventDefault();
  }

  /* api: {soruHTML, cevapHTML, bitince(), atolyeHref, sonraki: {href, ad}|null, listeHref} */
  function calistir(kok, film, api) {
    kapat();
    const N = film.adimlar.length;
    const o = { i: 0, tur: 0, zaman: 0, oynuyor: false, sesli: oku("ankuzef:izle-ses", true), yavas: oku("ankuzef:izle-yavas", false) };
    aktif = o; document.addEventListener("keydown", tus);
    kok.innerHTML = `
      <section class="iz" aria-label="${api.soruHTML ? "Soru çözümü" : "Animasyonlu ders"}">
        ${api.soruHTML ? `<details class="kutu iz-soru" open><summary>Soru</summary>${api.soruHTML}</details>` : ""}
        <div class="iz-sahne">${film.sahne}${film.hesap ? `<div class="iz-hesap" aria-hidden="true"${film.satir ? ` style="min-height:calc(${film.satir} * 1.25em + 12px)"` : ""}>${film.hesap.replace(/(<p[^>]*>)(.*?)<\/p>/g, (_, a, ic) => a + ic.split(" &nbsp; ").map((x) => `<span class="iz-tek">${x}</span>`).join(" ") + "</p>")}</div>` : ""}</div>
        <div class="iz-noktalar" role="group" aria-label="Adımlar">${film.adimlar.map((a, j) => `<button type="button" data-git="${j}" class="${a.sor ? "soru-n" : ""}" aria-label="Adım ${j + 1}${a.sor ? " (senin sıran)" : ""}"></button>`).join("")}</div>
        <div class="iz-anlatim" aria-live="polite"></div>
        <div class="iz-dugmeler">
          <button type="button" class="dugme ikincil" data-geri>← Geri</button>
          <button type="button" class="dugme fosfor-d" data-oynat>▶ Başlat</button>
          <button type="button" class="dugme ikincil" data-ileri>İleri →</button>
          <button type="button" class="dugme ikincil kucuk" data-yeniden>Bu adımı tekrarla</button>
          <button type="button" class="dugme ikincil kucuk" data-ses></button>
          <button type="button" class="dugme ikincil kucuk" data-yavas></button>
        </div>
        <p class="kucuk soluk" data-sesnot hidden>Bu tarayıcıda Türkçe ses bulunamadı; anlatım yazıyla ilerler. Chrome ya da Edge'de sesli çalışır.</p>
        <div data-son></div>
      </section>`;
    const an = $(".iz-anlatim", kok), sahne = $(".iz-sahne", kok), son = $("[data-son]", kok);
    const el = $$("[data-g],[data-v],[data-s],[data-kay]", sahne);

    const uygula = (yumusak) => {
      sahne.classList.toggle("ani", !yumusak);
      el.forEach((e) => {
        const d = e.dataset;
        if (d.g) { const v = icinde(d.g, o.i); e.style.transitionDelay = v && yumusak && !e.classList.contains("var") && d.gec ? d.gec + "ms" : ""; e.classList.toggle("var", v); }
        if (d.v) e.classList.toggle("isik", icinde(d.v, o.i));
        if (d.s) d.s.split(";").forEach((p) => { const [a, s] = p.split(":"); e.classList.toggle(s, icinde(a, o.i)); });
        if (d.kay) { const [a, t] = d.kay.split("|"); const [x, y] = t.split(","); e.style.transform = icinde(a, o.i) ? `translate(${x}px, ${y}px)` : ""; }
      });
      $$("[data-git]", kok).forEach((b, j) => { b.classList.toggle("gecti", j < o.i); if (j === o.i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    };
    const dugmeler = () => {
      const s = film.adimlar[o.i].sor;
      $("[data-oynat]", kok).textContent = o.oynuyor ? "❚❚ Duraklat" : o.i === 0 ? "▶ Başlat" : o.i === N - 1 ? "↺ Baştan izle" : "▶ Oynat";
      $("[data-geri]", kok).disabled = o.i === 0;
      $("[data-ileri]", kok).disabled = o.i === N - 1;
      $("[data-ileri]", kok).textContent = s ? "Cevabı göster →" : "İleri →";
      const sv = sesVar();
      $("[data-ses]", kok).textContent = o.sesli && sv ? "Ses açık" : "Ses kapalı"; $("[data-ses]", kok).setAttribute("aria-pressed", o.sesli && sv); $("[data-ses]", kok).disabled = !sv;
      $("[data-yavas]", kok).textContent = o.yavas ? "Hız: yavaş" : "Hız: normal"; $("[data-yavas]", kok).setAttribute("aria-pressed", o.yavas);
      $("[data-sesnot]", kok).hidden = sv;
    };
    // metni oku (ya da okuma süresi kadar bekle), sonra devam et
    const anlat = (metin, sonra) => {
      const t = ++o.tur; clearTimeout(o.zaman); sus();
      let bitti = false;
      const bit = () => { if (bitti || t !== o.tur) return; bitti = true; clearTimeout(o.zaman); o.zaman = setTimeout(() => t === o.tur && sonra && sonra(), 650); };
      const kelime = metin.split(/\s+/).length, kat = o.yavas ? 1.35 : 1;
      const sessiz = Math.max(2600, 900 + kelime * 340) * kat;
      if (o.sesli && sesVar()) {
        const u = new SpeechSynthesisUtterance(okunus(metin)); u.lang = "tr-TR"; const v = sesSec(); if (v) u.voice = v; u.rate = o.yavas ? 0.8 : 1;
        u.onend = bit; u.onerror = () => { if (t !== o.tur) return; clearTimeout(o.zaman); o.zaman = setTimeout(bit, sessiz); };
        o.ses = u; // bazı tarayıcılar referansı olmayan sesi yarıda keser
        o.zaman = setTimeout(bit, sessiz * 2 + 6000); // onend hiç gelmezse takılma
        sentez.speak(u);
      } else o.zaman = setTimeout(bit, sessiz);
    };
    const durdur = () => { o.oynuyor = false; o.tur++; clearTimeout(o.zaman); sus(); dugmeler(); };
    const soyle = () => {
      const a = film.adimlar[o.i], metin = a.ses || a.s;
      if (a.sor) { if (o.oynuyor) anlat(metin + " " + a.sor.soru, null); return; }
      if (o.oynuyor) anlat(metin, () => { if (o.i < N - 1) git(o.i + 1, true); else durdur(); });
    };
    const bitir = () => {
      son.innerHTML = `<div class="kutu iz-son">${api.cevapHTML}<div class="dugmeler">${api.atolyeHref ? `<a class="dugme fosfor-d" href="${api.atolyeHref}">${api.atolyeAd || "Şimdi sen çöz (sayılar değişir)"}</a>` : ""}${api.sonraki ? `<a class="dugme ikincil" href="${api.sonraki.href}">Sıradaki: ${api.sonraki.ad}</a>` : ""}<a class="dugme ikincil" href="${api.listeHref}">Listeye dön</a></div></div>`;
      api.bitince();
    };
    function git(i, yumusak) {
      i = Math.max(0, Math.min(N - 1, i)); o.tur++; clearTimeout(o.zaman); sus();
      const ileriMi = i === o.i + 1; o.i = i;
      const a = film.adimlar[i];
      const sd = $(".iz-soru", kok);
      if (i > 0 && sd && sd.open) { // soru kapanınca sayfa kısalır; sahne üst çubuğun altında kalsın
        sd.open = false; window.scrollTo({ top: Math.max(0, sd.getBoundingClientRect().top + window.scrollY - 70) });
      }
      uygula(yumusak !== false && ileriMi);
      an.innerHTML = `<p>${a.s}</p>` + (a.sor ? `<p class="iz-sor">${a.sor.soru}</p><div class="iz-sik">${a.sor.sik.map((x, j) => `<button type="button" class="dugme ikincil" data-c="${j}">${x}</button>`).join("")}</div><div class="iz-geri" role="status"></div>` : "");
      if (a.sor) $$("[data-c]", an).forEach((b) => (b.onclick = () => {
        const c = +b.dataset.c, g = $(".iz-geri", an);
        if (c === a.sor.dogru) {
          b.classList.add("iz-dogru"); $$("[data-c]", an).forEach((x) => (x.disabled = true)); g.className = "iz-geri dogru"; g.textContent = "Doğru.";
          o.oynuyor = true; dugmeler(); const t = ++o.tur; sus(); clearTimeout(o.zaman); o.zaman = setTimeout(() => t === o.tur && git(i + 1, true), 1000);
        } else {
          b.classList.add("iz-yanlis"); b.disabled = true; const n = (a.sor.neden || {})[c] || "Bu değil."; g.className = "iz-geri yanlis"; g.innerHTML = `${n} Bir daha dene.`;
          if (o.sesli) anlat(n + " Bir daha dene.", null);
        }
      }));
      if (i === N - 1) bitir(); else son.innerHTML = "";
      dugmeler(); soyle();
    }
    o.ileri = () => { if (o.i < N - 1) git(o.i + 1, true); };
    o.geri = () => { if (o.i > 0) git(o.i - 1, false); };
    $("[data-ileri]", kok).onclick = o.ileri; $("[data-geri]", kok).onclick = o.geri;
    $("[data-oynat]", kok).onclick = () => { if (o.oynuyor) return durdur(); o.oynuyor = true; if (o.i === 0) git(0); else if (o.i === N - 1) git(0); else { dugmeler(); soyle(); } };
    $("[data-yeniden]", kok).onclick = () => { const i = o.i; o.i = i - 1; if (i > 0) uygula(false); o.oynuyor = true; void sahne.offsetWidth; git(i, true); };
    $("[data-ses]", kok).onclick = () => { o.sesli = !o.sesli; yaz("ankuzef:izle-ses", o.sesli); o.tur++; clearTimeout(o.zaman); sus(); dugmeler(); soyle(); };
    $("[data-yavas]", kok).onclick = () => { o.yavas = !o.yavas; yaz("ankuzef:izle-yavas", o.yavas); dugmeler(); if (o.oynuyor) soyle(); };
    $$("[data-git]", kok).forEach((b) => (b.onclick = () => git(+b.dataset.git, true)));
    if (sentez && "onvoiceschanged" in sentez) sentez.onvoiceschanged = () => { if (aktif === o) dugmeler(); };
    git(0, false);
  }
  window.addEventListener("hashchange", kapat); window.addEventListener("pagehide", sus);
  window.IZLE_MOTOR = { calistir, kapat, okunus };
})();
