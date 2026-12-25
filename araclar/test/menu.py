"""Menü ağacı testi (sunucu 8765): İzleyerek çöz ve Hesap'tan açılan atölye sorularında sol menü açık ve yerinde kalır."""
import sys
from playwright.sync_api import sync_playwright
hata = []
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900}); pg.on("pageerror", lambda e: hata.append(str(e)))
    pg.route("**/fonts.g*/**", lambda r: r.abort())
    pg.add_init_script("""if(!localStorage.getItem('ankuzef:profil')){localStorage.setItem('ankuzef:profil','"Şengül"');localStorage.setItem('ankuzef:Şengül:isan:kapsam','"final"')}""")
    def k(kosul, m): print("  ✓" if kosul else "  ✗", m); kosul or hata.append(m)
    def agac(): return pg.locator("#menu a[href='#b/b5/hesap']").count() == 1 and pg.locator("#menu .mi[aria-current=page]").inner_text().endswith("Konu çalış") and pg.locator("#menu [data-kapsam=final]").get_attribute("aria-pressed") == "true"
    secili = lambda: pg.locator("#menu .alt-menu [aria-current=page]").all_inner_texts()
    pg.goto("http://localhost:8765/isan/#b/b5/hesap"); pg.wait_for_selector("#sekme .satir")
    k(agac() and secili() == ["5. Hesap"], "Hesap adımı")
    pg.click("#sekme a[href='#izle/b5-gec']"); pg.wait_for_selector(".iz")
    k(agac() and len(secili()) == 1 and "En geç" in secili()[0], f"çözüm açılınca ağaç kalır, çözüm seçili {secili()}")
    ust = pg.evaluate("document.querySelector('#menu').scrollTop = 120"); pg.click("[data-oynat]"); pg.wait_for_timeout(300); pg.click("[data-ileri]"); pg.wait_for_timeout(300)
    k(agac() and pg.evaluate("document.querySelector('#menu').scrollTop") == 120, "oynatırken ağaç ve menü kaydırması kalır")
    pg.screenshot(path=(sys.argv[1] if len(sys.argv) > 1 else "/tmp") + "/menu.png")
    pg.click("[data-git='12']"); k("✓" in secili()[0], "izlenince menüde ✓")
    pg.click(".iz-son a[href^='#atolye/']"); pg.wait_for_selector(".secenek"); k(agac() and secili() == ["5. Hesap"], "'Şimdi sen çöz' sonrası ağaç kalır")
    pg.click(".dugmeler a:has-text('Listeye dön')"); k(pg.evaluate("location.hash") == "#b/b5/hesap", "Listeye dön → Bölüm 5 Hesap")
    pg.click("#menu a[href='#atolye']"); pg.wait_for_timeout(100); pg.click("#icerik a[href='#atolye/pert-mu']"); pg.wait_for_selector(".secenek")
    k(pg.locator("#menu .mi[aria-current=page]").inner_text().endswith("Hesap Atölyesi") and pg.locator(".geri-link").get_attribute("href") == "#atolye", "Araçlar'dan gelince Hesap Atölyesi seçili")
    pg.evaluate("location.hash='#izle/b5-pert'"); pg.wait_for_selector(".iz"); pg.reload(); pg.wait_for_selector(".iz"); k(agac(), "çözümde sayfa yenilenince ağaç açık")
    pg.click("#menu [data-kapsam=vize]"); pg.wait_for_timeout(200); k(pg.evaluate("location.hash") == "#konu", "çözümdeyken Vize seçilince Konu çalış'a gider")
    b.close()
print("Menü: hepsi geçti" if not hata else hata); sys.exit(1 if hata else 0)
