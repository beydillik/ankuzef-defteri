"""İzleyerek çöz testi: python3 -m http.server 8765 (public/ içinde) çalışırken
python3 araclar/test/izle.py [çıktı_klasörü] [ders] [bölüm, ör. b4]
Her çözümü baştan sona gezer: her soruda yanlış şıklar neden gösterir, doğru şık ilerletir; son kart, izlendi kaydı,
geri/ileri, sahnedeki yazıların taşması ve üst üste binmesi, yatay taşma, konsol hatası. Masaüstü, telefon ve koyu temalar."""
import sys, os
from playwright.sync_api import sync_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/izle"; DERS = sys.argv[2] if len(sys.argv) > 2 else "isan"; BOLUM = sys.argv[3] if len(sys.argv) > 3 else ""
os.makedirs(OUT, exist_ok=True); hata = []
SAHTE = """(() => { window.__soylenen = []; const s = { getVoices: () => [{name:'Test', lang:'tr-TR'}], speak: (u) => { window.__soylenen.push(u.text); s.t = setTimeout(() => u.onend && u.onend(), 30); }, cancel: () => clearTimeout(s.t) };
Object.defineProperty(window, 'speechSynthesis', { value: s, configurable: true }); window.SpeechSynthesisUtterance = function (t) { this.text = t; }; })()"""
# görünen svg yazılarının kesişmesi ve viewBox dışına taşması
CAKISMA = """() => { const sv = document.querySelector('.iz-sahne svg'), R = sv.getBoundingClientRect(); const gor = (e) => { for (let x = e; x && x !== sv; x = x.parentElement) if (+getComputedStyle(x).opacity < .15) return false; return !e.closest('.ucan'); };
const t = [...sv.querySelectorAll('text')].filter(gor).map((e) => [e.textContent, e.getBoundingClientRect()]); const s = [];
t.forEach(([a, r], i) => { if (r.left < R.left - 3 || r.right > R.right + 3 || r.top < R.top - 3 || r.bottom > R.bottom + 3) s.push('taşma: ' + a);
 t.slice(i + 1).forEach(([b, q]) => { const x = Math.min(r.right, q.right) - Math.max(r.left, q.left), y = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top); if (x > 1.5 && y > 5) s.push(`çakışma: ${a} / ${b}`); }); }); return s; }"""
with sync_playwright() as p:
    b = p.chromium.launch()
    for ad, vp, tema in [("masa", {"width": 1280, "height": 900}, "defter"), ("tel", {"width": 390, "height": 844}, "defter"), ("gece", {"width": 390, "height": 844}, "gece")]:
        ctx = b.new_context(viewport=vp, device_scale_factor=1.5); pg = ctx.new_page(); konsol = []
        pg.on("console", lambda m: m.type == "error" and not any(x in m.text for x in ("fonts.g", "ERR_")) and konsol.append(m.text)); pg.on("pageerror", lambda e: konsol.append(str(e)))
        pg.route("**/fonts.g*/**", lambda r: r.abort()); pg.add_init_script(SAHTE)
        pg.add_init_script(f"localStorage.setItem('ankuzef:profil','\"Şengül\"');localStorage.setItem('ankuzef:Şengül:{DERS}:kapsam','\"final\"');localStorage.setItem('ankuzef:tema','\"{tema}\"')")
        pg.goto(f"http://localhost:8765/{DERS}/"); pg.wait_for_selector(".yol")
        for f in pg.evaluate("b => IZLE.filter(f => !b || f.bolum === b).map(f => ({id: f.id, bolum: f.bolum, atolye: f.atolye, soruId: f.soruId, a: f.adimlar.map(a => a.sor ? {n: a.sor.sik.length, d: a.sor.dogru, neden: Object.keys(a.sor.neden || {}).length} : null)}))", BOLUM):
            pg.evaluate("h => location.hash = h", f"#izle/{f['id']}"); pg.wait_for_selector(".iz-sahne svg")
            if f["atolye"] and not pg.evaluate("i => ATOLYE.some(g => g.id === i)", f["atolye"]): hata.append(f"{f['id']}: atölye yok")
            for i, a in enumerate(f["a"]):
                pg.wait_for_timeout(1500 if ad == "tel" else 400)
                if a:
                    if a["neden"] != a["n"] - 1: hata.append(f"{f['id']} adım {i}: her yanlış şıkkın nedeni yok")
                for s in (pg.evaluate(CAKISMA) if ad == "tel" else []): hata.append(f"{ad} {f['id']} adım {i}: {s}")
                sw = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
                if sw > 2: hata.append(f"{ad} {f['id']} adım {i}: yatay taşma {sw}")
                if ad == "tel": pg.locator(".iz-sahne").screenshot(path=f"{OUT}/{ad}-{f['id']}-{i:02d}.png")
                if i in (0, 6) or i == len(f["a"]) - 1: pg.screenshot(path=f"{OUT}/{ad}-{f['id']}-sayfa{i:02d}.png", full_page=ad != "masa")
                if i == len(f["a"]) - 1: break
                if a:
                    for c in range(a["n"]):
                        if c != a["d"]:
                            pg.click(f"[data-c='{c}']")
                            if "Bir daha dene" not in pg.locator(".iz-geri").inner_text(): hata.append(f"{f['id']} adım {i} şık {c}")
                    pg.click(f"[data-c='{a['d']}']"); pg.wait_for_timeout(1060)
                    pg.click("[data-oynat]")  # duraklat
                    simdi = pg.evaluate("[...document.querySelectorAll('[data-git]')].findIndex(x => x.hasAttribute('aria-current'))")
                    if simdi != i + 1: hata.append(f"{f['id']} adım {i}: doğru cevap sonrası adım {simdi}")
                else: pg.click("[data-ileri]")
            if not pg.is_visible(".iz-son h3"): hata.append(f"{f['id']}: son kart yok")
            if not pg.evaluate("([d, i]) => !!JSON.parse(localStorage.getItem('ankuzef:Şengül:' + d + ':izle'))[i]", [DERS, f["id"]]): hata.append(f"{f['id']}: izlendi kaydı yok")
            if ad == "masa":  # kendi kendine oynatma: soruya kadar gider ve orada bekler
                pg.click("[data-git='0']"); pg.click("[data-oynat]"); ilk = next(i for i, a in enumerate(f["a"]) if a); pg.wait_for_timeout(800 * ilk + 1500)
                simdi = pg.evaluate("[...document.querySelectorAll('[data-git]')].findIndex(x => x.hasAttribute('aria-current'))")
                if simdi != ilk: hata.append(f"{f['id']}: oynatma {simdi}. adımda, beklenen {ilk}")
        pg.evaluate("location.hash = '#b/' + IZLE[0].bolum + (IZLE[0].tur ? '/izle' : '/hesap')"); pg.wait_for_timeout(300); pg.screenshot(path=f"{OUT}/{ad}-liste.png", full_page=True)
        if ad == "masa": open(f"{OUT}/okunus.txt", "w").write("\n".join(dict.fromkeys(pg.evaluate("IZLE.flatMap(f => f.adimlar.map(a => IZLE_MOTOR.okunus(a.s + (a.sor ? ' ' + a.sor.soru : ''))))"))))
        if konsol: hata.append(f"{ad} konsol: {konsol[:3]}")
        ctx.close()
    b.close()
print("\n".join(dict.fromkeys(hata)) or "İzle: hepsi geçti"); sys.exit(1 if hata else 0)
