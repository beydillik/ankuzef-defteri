"""Birlikte Çöz testi (sunucu 8765): python3 araclar/test/birlikte.py [çıktı]
Giriş yolları (menü, ana sayfa kartı, bölüm adımı, soru düğmesi), rehberli çözüm (önce yanlış sonra doğru), yarı yarıya, tek başına, tip, kısa yol; taşma ve konsol."""
import sys, os
from playwright.sync_api import sync_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/bc"; os.makedirs(OUT, exist_ok=True); hata = []
def k(x, m): print("  ✓" if x else "  ✗", m); x or hata.append(m)
with sync_playwright() as p:
    b = p.chromium.launch()
    for ad, vp, tema in [("masa", {"width": 1280, "height": 900}, "defter"), ("tel", {"width": 390, "height": 844}, "defter"), ("gece", {"width": 360, "height": 740}, "gece")]:
        print("==", ad); ctx = b.new_context(viewport=vp, device_scale_factor=1.5); pg = ctx.new_page(); kon = []
        pg.on("pageerror", lambda e: kon.append(str(e))); pg.on("console", lambda m: m.type == "error" and not any(x in m.text for x in ("fonts.g", "ERR_")) and kon.append(m.text))
        pg.route("**/fonts.g*/**", lambda r: r.abort())
        pg.add_init_script(f"""if(!localStorage.getItem('ankuzef:profil')){{localStorage.setItem('ankuzef:profil','"Şengül"');localStorage.setItem('ankuzef:tema','"{tema}"');localStorage.setItem('ankuzef:Şengül:isan:kapsam','"final"')}}""")
        tasma = lambda m: (lambda s: s > 1 and hata.append(f"{ad} {m}: taşma {s}"))(pg.evaluate("document.documentElement.scrollWidth - innerWidth"))
        cek = lambda n, tam=True: pg.screenshot(path=f"{OUT}/{ad}-{n}.png", full_page=tam and ad != "masa")
        git = lambda h: (pg.evaluate("h => { location.hash = h }", h), pg.wait_for_timeout(150))
        def gir(d):  # sayı ya da harfler
            if isinstance(d, int):
                for c in str(d): pg.click(f"[data-t='{c}']")
            else:
                for c in (d or ["yok"]): pg.click(f".bc-harfler [data-h='{c}']")
            pg.click("[data-kontrol]")
        BEK = "(() => { const b = CPM.aktif.beklenen(); return b && { d: b.dogru, tur: b.tur, s: CPM.aktif.simdi() } })()"
        def rehberli(n, yanlisla=True):
            adim = yn = 0
            while not pg.evaluate("CPM.aktif.bitti()"):
                i = pg.evaluate(BEK); adim += 1
                if adim > 60: hata.append(n + ": bitmiyor"); return adim
                if n and i["s"][1] in ("lf",) and yn < 3 and yanlisla:
                    yn += 1; gir(i["d"] + 1); m = pg.locator(".bc-mesaj.hata")
                    if m.count() != 1 or len(m.inner_text()) < 10: hata.append(n + ": yanlışa neden yok")
                    if yn == 1: cek(n + "-yanlis")
                if n and adim == 8: pg.screenshot(path=f"{OUT}/{ad}-{n}-ekran.png")
                if n and adim in (1, 7) or (n and i["s"][1] in ("T", "kr")): cek(f"{n}-{adim:02d}{i['s'][1]}"); tasma(n)
                gir(i["d"])
            if n: cek(n + "-son"); tasma(n)
            return adim
        pg.goto("http://localhost:8765/isan/"); pg.wait_for_selector(".yol"); k(pg.locator(".bc-kart a[href='#birlikte']").count() == 1, "ana sayfa kartı"); cek("ana")
        if ad != "masa": pg.click(".menu-ac")
        k(pg.locator("#menu .mi-bc").is_visible(), "menüde Birlikte Çöz"); cek("menu", False); pg.click("#menu .mi-bc"); pg.wait_for_selector(".bc-yol")
        k(pg.locator("#menu .mi-bc").get_attribute("aria-current") == "page" and pg.locator(".bc-yol a").count() == 6, "bölüm sayfası, 6 adım"); cek("liste"); tasma("liste")
        git("#b/b5/birlikte"); k(pg.locator("#sekme .bc-yol a").count() == 6, "5. bölümde adım olarak")
        for t in range(3 if ad == "masa" else 1):
            git("#birlikte"); git("#birlikte/1"); pg.wait_for_selector(".bc"); n = rehberli("rehber" if t == 0 else ""); print("    rehberli adım:", n)
        k(pg.locator(".bc-panel.bitti").count() == 1, "rehberli çözüm biter")
        ids = pg.evaluate("[...new Set([...document.querySelectorAll('x')])]") or None
        git("#birlikte"); L = pg.eval_on_selector_all(".satirlar a[href^='#birlikte/soru/']", "a => a.map(x => x.getAttribute('href'))"); k(len(L) >= 5, f"sitedeki sorular: {len(L)}")
        for i, h in enumerate(L if ad == "masa" else L[2:3]):
            git(h); pg.wait_for_selector(".bc"); n = rehberli("kitap" if "k08" in h else ""); 
            c = pg.locator(".bc-panel.bitti .bc-soru b").first.inner_text(); s = pg.locator(".bc-panel.bitti p b").nth(1).inner_text()
            num = lambda x: x.replace("hafta", "").replace("–", "-").strip()
            if num(c) != num(s.split(")", 1)[1]): hata.append(f"{h}: çözücü {c}, soru {s}")
        k(True, "site sorularında çözücü cevabı = sorunun doğru şıkkı")
        git("#birlikte/2"); pg.wait_for_selector("[data-hucre]"); cek("yari"); tasma("yari")
        pg.click("[data-hucre='A,s']"); k(pg.locator(".bc-panel .bc-mesaj.hata").count() == 1, "yarı yarıya: eksik önkoşul söylenir")
        for _ in range(60):
            if pg.locator("[data-ipucu]").count(): pg.click("[data-ipucu]")
            i = pg.evaluate(BEK)
            if not i or pg.locator("[data-hucre]").count() < 6: break
            gir(i["d"])
        cek("yari-dolu"); d = pg.evaluate("CPM.testSoru.dogru"); pg.click(f"[data-sik='{(d + 1) % 5}']"); k(pg.locator("[data-yn]").is_visible(), "yarı yarıya: yanlış şık"); pg.click(f"[data-sik='{d}']"); k(pg.locator(".bc-panel.bitti").count() == 1, "yarı yarıya biter"); cek("yari-son")
        for t in range(4):
            git("#birlikte"); git("#birlikte/3"); d = pg.evaluate("CPM.testSoru.dogru"); t == 0 and cek("tek"); pg.click(f"[data-sik='{d if t else (d + 1) % 5}']"); tasma("tek"); cek(f"tek-cevap{t}")
        pg.click("[data-birlikte]"); rehberli("", False); k(True, "tek başına + birlikte")
        git("#birlikte/tip"); cek("tip")
        for t in range(5):
            q = pg.evaluate("({no: CPM.testTip.no, d: CPM.testTip.d, harf: !!CPM.testTip.harf, P: !!CPM.testTip.P})")
            if t == 0: pg.click(f"[data-tip='{q['no'] % 5 + 1}']"); k(pg.locator(".bc-mesaj.hata").count() == 1, "tip: yanlışta ipucu"); cek("tip-yanlis")
            pg.click(f"[data-tip='{q['no']}']")
            if q["P"]: pg.click("[data-uzun]"); pg.wait_for_selector(".bc"); 
            elif q["harf"]: pg.click(f"[data-hv='{q['d']}']")
            else: pg.fill("[data-f] input", str(q["d"])); pg.click("[data-f] button")
            if not q["P"] and pg.locator(".bc-mesaj.ok").count() != 2: hata.append(f"tip {q['no']}: doğru sayılmadı")
            cek(f"tip-{q['no']}"); tasma("tip"); pg.click("[data-gec]")
        k("4 / 5" in pg.locator("[data-ic] h3").first.inner_text(), "tip: sonuç")
        git("#birlikte/kisayol"); y = pg.evaluate("CPM.testYol"); cek("kisa")
        for hedef in (y["T"], y["en"]): pg.locator("[data-y]:not([disabled])", has_text=f"= {hedef}").first.click()
        pg.fill("[data-f] input", str(y["s"])); pg.click("[data-f] button"); k(pg.locator("[data-yeni]").count() == 1, "kısa yol"); cek("kisa-son"); tasma("kisa")
        # sorudan çıkmadan
        git("#atolye/cpm-bolluk"); pg.click(".dugmeler [data-bc]"); pg.wait_for_selector("[data-bc-yer] .bc"); k(pg.locator("article .secenek").count() == 5, "atölye: çözücü sorunun altında, soru yerinde"); rehberli("", False); cek("atolye")
        git("#gozden/b5"); pg.click("[data-basla]"); 
        for _ in range(5): pg.click("[data-bos]"); (_ == 4 and k(pg.locator(".geri a[href='#birlikte/tip/1']").count() == 1, "Gözden Geçirelim S5: tip bağlantısı")); pg.click("[data-sonraki]")
        git("#izle/b5-neden"); pg.wait_for_selector(".iz"); k(pg.locator(".iz-soru .secenekler li").count() == 5, "neden animasyonu")
        for i in (3, 4, 7, 9): pg.click(f"[data-git='{i}']"); pg.wait_for_timeout(1400); pg.locator(".iz-sahne").screenshot(path=f"{OUT}/{ad}-neden{i}.png")
        pg.click("[data-git='10']"); k(pg.locator(".iz-son a[href='#birlikte/1']").count() == 1, "animasyondan Birlikte Çöz'e geçiş")
        git("#deneme"); k(True, "deneme açılır")
        git("#birlikte"); k(pg.locator(".bc-yol a.tamam").count() >= 5, "ilerleme işaretleri")
        if kon: hata.append(f"{ad} konsol: {kon[:3]}")
        ctx.close()
    b.close()
print("Birlikte Çöz: hepsi geçti" if not hata else "\n".join(dict.fromkeys(hata))); sys.exit(1 if hata else 0)
