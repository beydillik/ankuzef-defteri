"""Komisyon tarzı final denemeleri (k1–k3): 2026-27 Güz Vize'nin soru kalıplarıyla, final konularından.
Kalıp: 20 soruda ~13 "değildir / yanlıştır", ~5 "tanım ver, kavramı sor", 2 öncüllü; soruların çoğu kitabın tablo, kutu ve madde listelerinden.
Yabancı şık üç yoldan kurulur: (1) komşu listeden alınır, (2) tek sözcük ya da sayı değişir, (3) iki sütun yer değiştirir.
Dağılım 2025-26 Güz Final: B1 1 / B4 7 / B5 7 / B6 5. Tahmindir; doğru şık ilk yazılır, dengele() anahtarı gerçek sınavlardaki gibi her harfe 4 kez dağıtır."""
import random
from ortak import Q, onc

D, Y, YA = "<u>değildir?</u>", "<u>yanlıştır?</u>", "<u>yer almaz?</u>"


def S(bolum, soru, secenekler, aciklama, sayfa, eleme):
    return Q(soru, secenekler, 0, aciklama, sayfa, bolum=bolum, eleme=eleme)


def O(bolum, onculler, kok, secenekler, dogru, aciklama, sayfa, eleme):
    return Q("", secenekler, dogru, aciklama, sayfa, onculler=onculler, kok=kok, bolum=bolum, eleme=eleme)


K1 = [
    S("b1", "Hizmet sektöründeki zorluk ve buna karşılık gelen fırsat eşleştirmelerinden hangisinde yanlışlık bulunmaktadır?",
      ["Sahipliğin olmaması / Uzun vadeli sözleşme yapılması", "Soyutluk / Fiziksel kanıt ve markalama kullanımı", "Dayanıksızlık / Etkili talep yönetimi", "Değişkenlik / Standartlaştırılmış eğitim ve kalite kontrol", "Ayrılmazlık / Müşteri etkileşimine odaklanma"],
      "Tablo 3'te dört zorluk var: soyutluk, dayanıksızlık, değişkenlik, ayrılmazlık. Sahiplikle ilgili bir satır yok.", "s. 13",
      "Dört temel özelliği say; listede olmayan \"zorluk\" yabancıdır. Vizenin 1. sorusu da tabloya uydurma satır ekleyerek kurulmuştu."),
    # B4
    S("b4", "Aşağıdaki sosyal sınıf ve açıklama eşleştirmelerinden hangisi " + Y,
      ["Altın üstü / Beyaz yakalı çalışanlar", "En üst sınıf / Sosyal elit tabaka, soylu aileler", "Üstün altı / Yeni zengin olan kişiler", "Ortanın üstü / Profesyonel meslek sahipleri", "Altın altı / Düşük gelir sahipleri"],
      "Warner'ın altılı şeması: altın üstü mavi yakalı işçilerdir; beyaz yakalılar ortanın altındadır.", "s. 92",
      "Beyaz yaka ile mavi yaka komşu iki satır. Eşleştirmede önce komşu satırların yer değiştirip değiştirmediğine bak."),
    S("b4", "Aşağıdakilerden hangisi grup etkisinin tüketicinin satın alma kararlarındaki etkilerinden biri " + D,
      ["Ürünün hangi fiyattan satılacağını belirlemesi", "Ürün ve markalarla ilgili bilgi düzeyini şekillendirmesi", "Ürün hakkındaki inançlarını ve bilgilerini yönlendirmesi", "Ürünü deneme arzusunu etkilemesi", "Ürünü nasıl kullanacağını belirlemesi"],
      "Dört maddelik liste: bilgi düzeyi, inanç ve bilgiler, deneme arzusu, nasıl kullanacağı. Fiyatı grup değil işletme belirler.", "s. 92",
      "Dört madde tüketicinin zihniyle ya da kullanımıyla ilgili; fiyat işletmenin kararı."),
    S("b4", "“Neşeli ya da heyecanlı olmak gibi, kişiliğimizin doğuştan gelen ve bizi diğer insanlardan ayıran kısmıdır.” Yukarıda açıklanan kavram aşağıdakilerden hangisidir?",
      ["Mizaç", "Karakter", "Süperego", "Tutum", "İlgilenim"],
      "Kişiliğin doğuştan gelen kısmı mizaç, sonradan yaşantıyla oluşan kısmı karakterdir.", "s. 91",
      "\"Doğuştan\" sözcüğü karakteri ve tutumu eler. İd de doğuştandır ama ilkel dürtülerdir; şıklarda yok."),
    S("b4", "Aşağıdakilerden hangisi tüketici davranışını etkileyen demografik faktörlerden " + D,
      ["Sosyal sınıf", "Meslek", "Coğrafik yerleşim", "Eğitim", "Gelir"],
      "Tablo 1'in demografik sütunu: yaş, cinsiyet, eğitim, coğrafik yerleşim, meslek, gelir. Sosyal sınıf sosyo-kültürel sütundadır.", "s. 89",
      "Sosyal sınıf gelir, meslek ve eğitimden oluştuğu için demografik sanılır. Yabancı şık aynı tablonun yan sütunundan alınmış (vizenin 2. ve 16. soruları gibi)."),
    S("b4", "Hizmet baskın mantık (SDL) ile ilgili aşağıdakilerden hangisi " + Y,
      ["Değer işletme tarafından yaratılır ve müşteriye dağıtılır.", "Hizmeti mübadelenin temel unsuru olarak görür.", "Çıktı odaklı değil, süreç odaklı bir yaklaşımı benimser.", "Müşteriyi değer yaratma sürecinin ayrılmaz parçası sayar.", "Malları hizmet sunumunu kolaylaştıran araçlar olarak tanımlar."],
      "Bilgi kutusundaki üçüncü ilke: değer tek taraflı olarak işletmece yaratılıp dağıtılmaz; müşteri ve diğer aktörlerle etkileşimli yaratılır.", "s. 94",
      "\"Ayrılmaz parça\" ile \"işletme yaratır, dağıtır\" birlikte doğru olamaz; çelişen iki şıktan biri cevaptır. Vizenin 17. sorusu aynı fikri sormuştu."),
    O("b4", ["Bilişsel boyut, tüketicinin markayla ilgili düşünce seviyesidir.", "Duygusal boyut, tüketicinin markaya emek ve zaman harcamasıdır.", "Davranışsal boyut, tüketicinin markayla ilgili olumlu duygularıdır."],
      "Müşteri katılımının boyutlarına ilişkin doğru ifadelerin tamamı aşağıdakilerden hangisinde yer almaktadır?",
      onc("Yalnız I", "Yalnız II", "I ve II", "II ve III", "I, II ve III"), 0,
      "II ve III'ün açıklamaları yer değiştirmiş: duygusal boyut olumlu duygular, davranışsal boyut emek ve zamandır.", "s. 94",
      "II yanlışsa III de yanlıştır (açıklamalar karşılıklı değişmiş). II'yi içeren bütün şıklar birden düşer."),
    S("b4", "“Müşterinin bir markaya karşı geliştirdiği olumlu duygusal ve bilişsel bağları; markaya olan güveni, memnuniyeti ve markayı diğer seçeneklere tercih etme eğilimini içerir.” Yukarıda anlatılan kavram aşağıdakilerden hangisidir?",
      ["Tutumsal bağlılık", "Davranışsal bağlılık", "Müşteri katılımı", "Müşteri memnuniyeti", "İçsel pazarlama"],
      "Müşteri bağlılığının iki bileşeni: tutumsal (duygusal ve bilişsel bağ) ve davranışsal (tekrar satın alma, tavsiye).", "s. 96–97",
      "Tanımda eylem (satın alma, tavsiye) yok; davranışsal düşer. \"Memnuniyet\" sözcüğü tanımın içinde geçiyor, adı olamaz."),
    # B5
    S("b5", "Aşağıdakilerden hangisi bir hizmet haritasında yer alan öğelerden " + D,
      ["Rakiplerin fiyat listeleri", "Müşterinin rolü", "Potansiyel hata noktaları", "Müşterilerin bekleme süreleri", "Görünürlük çizgisi"],
      "On öğelik listede müşteri karşılama faaliyetleri ve somut göstergeleri, müşterinin rolü, görünürlük çizgisi, arka plan faaliyetleri, iletişim kanalları, destek süreçleri, hata noktaları, bekleme süreleri, standart ve hedefler var.", "s. 110–111",
      "Harita tek bir hizmetin iç işleyişini gösterir; rakip bilgisi dışarıya aittir."),
    S("b5", "Hizmet süreci türü ve örnek eşleştirmelerinden hangisinde yanlışlık bulunmaktadır?",
      ["Bilgi işleme / Yönetim danışmanlığı", "Kişi işleme / Fizik tedavi", "Zihinsel uyaran işleme / Kablolu yayın", "Sahiplik işleme / Depolama", "Bilgi işleme / Sigorta"],
      "Yönetim danışmanlığı zihinsel uyaran işlemedir (insanların işlenmesi, soyut). Bilgi işlemede yazılım danışmanlığı vardır.", "s. 108",
      "İki danışmanlık iki ayrı sınıfta: yönetim → insan zihni, yazılım → veri."),
    S("b5", "Aşağıdakilerden hangisi hizmet sürecinin yeniden tasarımına yönelik faaliyet türlerinden " + D,
      ["Hizmet fiyatının düşürülmesi", "Değer katmayan adımların ortadan kaldırılması", "Kendi kendine hizmete geçmek", "Hizmeti doğrudan müşteriye giderek sunmak", "Hizmetleri bir araya toplamak"],
      "Beş faaliyet: değer katmayan adımları kaldırmak, self-servis, doğrudan hizmet, hizmetleri bir araya toplamak, fiziksel yönleri yeniden tasarlamak.", "s. 116",
      "Dört şık sürecin adımını değiştiriyor; fiyat süreç değil, fiyat kararıdır."),
    S("b5", "“Hizmetin oluşturulması ve sunulmasına yardımcı olmak ve belirli bir düzeyde kişiselleştirme sağlamak için müşterilerin bilgi, kişisel çaba veya fiziksel eşya gibi girdileri gereklidir.” Yukarıda açıklanan kavram aşağıdakilerden hangisidir?",
      ["Orta katılım düzeyi", "Düşük katılım düzeyi", "Yüksek katılım düzeyi", "Sahiplik işleme", "Kendi kendine hizmet"],
      "Düşük düzeyde yalnız fiziksel varlık, orta düzeyde girdi, yüksek düzeyde birlikte üretim gerekir.", "s. 113",
      "\"Belirli bir düzeyde\" ve \"girdi\" ortayı gösterir; yükseğin anahtarı \"birlikte üretmek\"tir."),
    S("b5", "Hizmetin sunulduğu konumla ilgili aşağıdakilerden hangisi kitapta sayılan seçeneklerden " + D,
      ["Rakip işletmenin bulunduğu yer", "Hizmet sağlayıcının bulunduğu yer", "Müşterinin bulunduğu yer", "Tarafsız bir yer", "Sanal ortam"],
      "Hizmet konumu dört seçenektir: sağlayıcının yeri, müşterinin yeri, tarafsız yer, sanal.", "s. 112",
      "\"Tarafsız yer\" tuhaf durduğu için seçilir ama listede; tuhaf gelen şık çoğu zaman kitabın kendi sözüdür."),
    S("b5", "Hizmet süreçlerinin yeniden tasarlanması gerektiğini gösteren belirtiler açısından aşağıdakilerden hangisi " + Y,
      ["Kontrol faaliyetlerinin değer katan faaliyetlere oranla azalması", "Aşırı bilgi alışverişi", "Veri tekrarı", "İstisna uygulamalarının artması", "Gereksiz prosedürlerle ilgili müşteri şikâyetlerinin artması"],
      "Belirti, kontrol faaliyetleri oranının değer katan faaliyetlere kıyasla yüksek olmasıdır. Şıkta yön ters çevrilmiş.", "s. 115",
      "Belirtilerin hepsi \"fazla, aşırı, artan\" yönünde; tek \"azalan\" şık öne çıkıyor."),
    O("b5", ["Akış şeması, hizmet haritalamanın daha karmaşık bir türüdür.", "Hizmet haritası, arka planda nelerin gerçekleştiğini de gösterir.", "Hizmet haritalama farklı departmanlara ortak bir bakış açısı ve dil sağlar."],
      "Hizmet sürecinin belgelenmesine ilişkin doğru ifadelerin tamamı aşağıdakilerden hangisinde yer almaktadır?",
      onc("Yalnız I", "I ve II", "II ve III", "I ve III", "I, II ve III"), 2,
      "I'de iki kavram yer değiştirmiş: daha karmaşık olan hizmet haritalamadır, akış şeması basittir.", "s. 109–110",
      "I'in yanlış olduğunu bilmen yeter: I'i içeren dört şık düşer."),
    # B6
    S("b6", "Aşağıdakilerden hangisi fiziksel kanıt bileşenlerinden hizmet ortamının iç ortam unsurlarından " + D,
      ["Broşürler", "Ekipman", "Düzen", "Hava kalitesi ve sıcaklığı", "Ses, müzik, koku, aydınlatma"],
      "Tablo 1: broşürler \"diğer somut unsurlar\" sütunundadır (kartvizit, fatura, üniforma, internet sayfası gibi).", "s. 125",
      "Elde taşınabilen şey ortam değildir; kâğıt ve giysi \"diğer somut\"tur."),
    S("b6", "Aşağıdakilerden hangisi bir hizmet markasını havalı yapan özelliklerden " + D,
      ["Ekonomiklik", "Estetiklik", "Asilik", "Statü taşıma", "Alt kültürel değer taşıma"],
      "Onluk liste: estetiklik, özgünlük, heyecan vericilik, sıradışılık, statü taşıma, ikoniklik, orijinallik, popülerlik, asilik, alt kültürel değer taşıma.", "s. 132",
      "\"Asilik\" yadırgatır ama kitaptadır. Ucuzluk havalılıkla değil fiyatla ilgilidir."),
    S("b6", "Hizmet ortamı koşullarının etkileriyle ilgili aşağıdaki eşleştirmelerden hangisi " + Y,
      ["Düşük sıcaklık / Bilişsel karar verme eğilimini artırır", "Sıcak renkler / Güncellik algısını artırır", "Soğuk renkler / Memnuniyetle pozitif ilişkilidir", "Loş ışık / Daha az sağlıklı gıda seçimine yöneltir", "Klasik müzik / Restoranda ortalama harcamayı artırır"],
      "Düşük sıcaklık duygusal karar ve hazcı seçenekleri, yüksek sıcaklık bilişsel karar ve fonksiyonel seçenekleri artırır.", "s. 128–129",
      "Aynı yanlış ifade bölüm sonu sorusunda da kullanılmış. Üşüyünce duygulan, ısınınca hesapla."),
    S("b6", "“Hizmet işletmesinin müşterilerine gelecekte elde edecekleri tatminin sözünü veren; işletmenin söylediklerinin, başkalarının söylediklerinin ve hizmetin nasıl yerine getirildiğinin bileşimi olan unsurdur.” Yukarıda açıklanan kavram aşağıdakilerden hangisidir?",
      ["Güçlü marka", "Hizmet ortamı", "Kurumsal iletişim", "Hizmet haritası", "Sosyal koşullar"],
      "Kitapta güçlü marka böyle tanımlanır (Berry).", "s. 131",
      "\"Söz vermek\" markayı gösterir. İletişim tanımın yalnız bir parçası (işletmenin söyledikleri)."),
    S("b6", "Aşağıdakilerden hangisi kaçınma davranışı değil, yaklaşma davranışıdır?",
      ["Hizmet ortamını keşfetmek istemek", "İşletmede zaman geçirmek istememek", "Gelecekte işletmenin müşterisi olmak istememek", "Ortamdan erken ayrılmak istemek", "İşletmeye bir daha uğramak istememek"],
      "Yaklaşma: kalma, keşfetme, tekrar dönme isteği. Kaçınma: zaman geçirmek istememe ve müşterisi olmak istememe.", "s. 127",
      "Dört şık uzaklaşıyor, biri yaklaşıyor. Kökte iki kavram varsa hangisinin sorulduğunun altını çiz."),
]

K2 = [
    S("b1", "Hizmetlerin temel özellikleri ve açıklamalarına ilişkin aşağıdaki eşleştirmelerden hangisi " + Y,
      ["Heterojenlik / Gelecekte kullanılmak üzere depolanamaz", "Soyutluk / Görülemez ve dokunulamaz", "Ayrılmazlık / Üretim ve tüketim aynı anda gerçekleşir", "Dayanıksızlık / Satılmayan kapasite kayıp gelirdir", "Değişkenlik / Kalite kimin, ne zaman, nerede sunduğuna göre değişir"],
      "Depolanamamak dayanıksızlıktır (stoklanamama). Heterojenlik değişkenliğin diğer adıdır.", "s. 11–12",
      "Aynı özelliğin iki adı şıklarda yan yana: heterojenlik = değişkenlik. İkisinin açıklaması farklıysa biri yanlıştır."),
    # B4
    S("b4", "Aşağıdakilerden hangisi tüketicilerin tüketim sürecinde üstlendiği rollerden " + D,
      ["Denetleyici", "Başlatıcı", "Etkileyici", "Satın alıcı", "Kullanıcı"],
      "Beş rol: başlatıcı, etkileyici, karar verici, satın alıcı, kullanıcı.", "s. 88",
      "Olayı sırayla canlandır: biri başlatır, biri etkiler, biri karar verir, biri alır, biri kullanır. Denetleyene sıra gelmiyor."),
    S("b4", "SERVQUAL modelinin boyutlarıyla ilgili aşağıdaki eşleştirmelerden hangisi " + Y,
      ["Güvence / Hizmetin sürekli tutarlı ve doğru sunulması", "Empati / Kişisel ihtiyaçları anlamak ve özel ilgi göstermek", "Somut unsurlar / Çalışanların giyim tarzı ve genel görünümü", "Tepki verme / Talep ve şikâyetlere zamanında yanıt vermek", "Güvenilirlik / Hizmetin tutarlılığı ve doğruluğu"],
      "Tutarlı ve doğru sunum güvenilirliktir; güvence, bilgi ve nezakete dayanarak güven vermektir.", "s. 86–87",
      "İki şıkta aynı açıklama var (tutarlı, doğru); yanlış olan o ikisinden biridir. Yarı yarıya bile tahmin edebilirsin."),
    S("b4", "Aşağıdakilerden hangisi kitapta algılamayı etkileyen faktörler arasında " + YA,
      ["Fiyat", "Renk", "Tat", "Koku", "Ses"],
      "Kitapta ihtiyaçlar dışında algılamayı etkileyen faktörler olarak renk, tat, dokunma, koku ve ses sayılır.", "s. 90",
      "Listenin hepsi duyu organıyla ilgili; fiyat duyulmaz."),
    S("b4", "“Kişiye özgü bir ilgi, uyarılma ve motivasyon halidir.” Yukarıda açıklanan kavram aşağıdakilerden hangisidir?",
      ["İlgilenim", "Güdü", "Tutum", "Algılama", "Öğrenme"],
      "İlgilenimin kitaptaki tanımı. Aynı ürün için her bireyin ilgilenim düzeyi farklı olabilir.", "s. 90",
      "\"Motivasyon\" sözcüğü güdüye çeker; güdü harekete geçiren etkendir, \"hal\" değildir. \"İlgi\" ile \"ilgilenim\" aynı kökten."),
    S("b4", "Kültür ve ilgili kavramlar açısından aşağıdakilerden hangisi " + Y,
      ["Gelenekler, yaptırım gücü olan kurallar topluluğudur.", "Değerler, hangi davranışların iyi hangilerinin kötü olduğunu belirtir.", "Kültürel değerler, normlar aracılığıyla tüketici davranışını etkiler.", "Kültür, toplumların ortak sahip olduğu davranışlardır.", "Gelenekler, bir toplumda sözel olmayan davranışlardır."],
      "Yaptırım gücü olan kurallar normlardır. Gelenekler sözel olmayan davranışlardır.", "s. 91",
      "Gelenek iki şıkta, iki ayrı tanımla geçiyor; biri yanlış olmak zorunda."),
    O("b4", ["Müşteri memnuniyeti, müşteri sadakatinin öncülüdür.", "Sadık müşteriler hizmet sürecinden her zaman memnundur.", "Sadık müşteriler hizmeti başkalarına tavsiye etme eğilimindedir."],
      "Müşteri sadakatine ilişkin doğru ifadelerin tamamı aşağıdakilerden hangisinde yer almaktadır?",
      onc("Yalnız I", "I ve II", "I ve III", "II ve III", "I, II ve III"), 2,
      "II yanlış: sadık müşteriler her zaman memnuniyet duymayabilir; memnun müşteriler ise genellikle sadık olma eğilimindedir.", "s. 95–96",
      "\"Her zaman\" gibi kesin sözlü öncülü önce sına. II düşünce geriye Yalnız I ile I ve III kalır."),
    S("b4", "Müşteri bağlılığını artırmada insan unsuruyla ilgili aşağıdakilerden hangisi " + Y,
      ["İçsel pazarlama stratejileri yalnızca dış müşterilere yöneliktir.", "Etkili iletişim, empati ve müşteri ihtiyaçlarına duyarlılık bağlılığı güçlendirir.", "Çalışanların motivasyon ve tatmini hizmet kalitesini olumlu etkiler.", "Çalışanların bilgi, tutum ve profesyonelliği bağlılığı pekiştirir.", "İçsel pazarlama, hizmet işletmesinin marka imajını ve değerini artırır."],
      "İçsel pazarlama çalışanlara yöneliktir: onların motivasyonunu ve tatminini artırır.", "s. 97",
      "\"İçsel\" ile \"dış müşteri\" aynı cümlede; \"yalnızca\" da kesinlik işareti."),
    # B5
    S("b5", "Yöneticilerin bir hizmet sürecini doğru anlaması için değerlendirmesi önemli olan sorular arasında aşağıdakilerden hangisi " + YA,
      ["Rakipler bunu ne kadara yapıyor?", "Ne yapılması gerekiyor?", "Nasıl yapılması gerekiyor?", "Kim tarafından yapılması gerekiyor?", "Müşteri buna nasıl tepki veriyor?"],
      "Üç maddelik liste: ne yapılması gerekiyor; nasıl ve kim tarafından; müşteri nasıl tepki veriyor.", "s. 107",
      "Ne, nasıl, kim ve müşteri tamam; maliyet ve rakip listede yok."),
    S("b5", "Aşağıdakilerden hangisi kendi kendine hizmetin (self-servis) müşteriye muhtemel katkılarından biri " + D,
      ["Yüz yüze etkileşimi artırması", "Hizmetin hızını artırması", "Kontrol algısını artırması", "Para tasarrufu sağlaması", "Erişimi kolaylaştırması"],
      "Self-servisin müşteriye katkısı hız, kontrol algısı, para tasarrufu ve erişimdir. Yüz yüze etkileşimi sınırlaması zorluklar sütunundadır.", "s. 116",
      "Makineyle hizmet alınca yüz yüze temas azalır; mantıkla bulunur. Yabancı şık \"zorluklar\" sütunundan ters çevrilip alınmış."),
    S("b5", "“Firmaların hizmetlerinin bir kısmını bir paket hâline getirerek bu hizmet grubuna tek bir fiyat belirlemesi anlamına gelir.” Yukarıda açıklanan kavram aşağıdakilerden hangisidir?",
      ["Hizmetlerin bir araya toplanması", "Doğrudan hizmet", "Değer katmayan adımların kaldırılması", "Hizmet haritalama", "Dinamik fiyatlama"],
      "Hizmetlerin bir araya toplanması (paket): önceden tanımlanmış bir müşteri bölümüne tek fiyatla sunulur.", "s. 117",
      "\"Fiyat\" sözcüğü dinamik fiyatlamaya çeker; anahtar sözcük \"paket\"."),
    S("b5", "Hizmet süreci tasarımında dikkate alınan unsurlarla ilgili aşağıdakilerden hangisi " + Y,
      ["Farklılaşma arttıkça sürecin karmaşıklığı azalır.", "Katılım düzeyi aynı hizmette kanaldan kanala değişebilir.", "Hizmetler süreç tabanlı veya teknoloji tabanlı olabilir.", "Süreç tabanlı hizmetlerde insan ve etkileşim sayısı fazladır.", "İnternet bankacılığı teknoloji tabanlı hizmete örnektir."],
      "Farklılaşma arttıkça faaliyet sayısı, dolayısıyla karmaşıklık artar.", "s. 112–113",
      "Yön bildiren sözcüğe (artar, azalır) bak: her müşteriye göre uyarlamak işi basitleştirmez."),
    S("b5", "Aşağıdakilerden hangisi nesnelerin işlendiği somut hizmetlerden (sahiplik işleme) " + D,
      ["Yolcu taşımacılığı", "Yük taşımacılığı", "Peyzaj", "Kuru temizleme", "Tamir ve bakım"],
      "Yolcu taşımacılığı kişi işlemedir; yük taşımacılığı sahiplik işlemedir.", "s. 108",
      "Taşımacılık iki sınıfta da var: yük eşya, yolcu insan. Benzer iki şıktan biri cevaptır."),
    S("b5", "Aşağıdakilerden hangisi Grönroos'un hizmet süreci modelinde sistemin etkileşimli bölümündeki kaynaklardan biri " + D,
      ["Arka ofis destek personeli", "İrtibat kişileri", "Müşteriler", "Sistemler ve operasyonel kaynaklar", "Fiziksel kaynaklar ve ekipmanlar"],
      "Etkileşimli bölüm dört parçadır: irtibat kişileri, müşteriler, sistemler ve operasyonel kaynaklar, fiziksel kaynaklar ve ekipman. Arka ofis görünürlük çizgisinin gerisindedir.", "s. 111",
      "\"Arka\" görünmeyen taraftır. Bölüm sonu sorusu da bunu sormuş; final için güçlü aday."),
    O("b5", ["Sahiplik işlemede üretim ve tüketim genellikle eşanlı gerçekleşir.", "Zihinsel uyaran işlemede güçlü etik standartlar veya dikkatli gözetim gereklidir.", "Bilgi işlemede ağırlıklı olarak teknolojiden yararlanılır."],
      "Hizmet süreci türlerine ilişkin doğru ifadelerin tamamı aşağıdakilerden hangisinde yer almaktadır?",
      onc("Yalnız II", "I ve II", "I ve III", "II ve III", "I, II ve III"), 3,
      "I yanlış: sahiplik işlemede üretim ve tüketim genellikle eşanlı gerçekleşmez (arabanı bırakıp gidersin).", "s. 109",
      "Öncülü örnekle sına: kuru temizlemede müşteri orada değil. I düşünce Yalnız II ile II ve III kalır."),
    # B6
    S("b6", "Aşağıdakilerden hangisi Bitner'in fiziksel çevre için belirttiği unsurlardan " + D,
      ["Hizmetin fiyatı", "Ortam koşulları", "Mekânsal düzen ve işlevsellik", "İşaretler ve semboller", "Eserler"],
      "Bitner üç unsur sayar: ortam koşulları; mekânsal düzen ve işlevsellik; işaretler, semboller ve eserler. Fiyat, fiziksel kanıtın altı temel unsurundandır.", "s. 126",
      "Aynı sayfada iki liste var: Bitner'in üçlüsü çevreyle, altılı liste bütün kanıtla ilgili."),
    S("b6", "Hizmet markası ve paketli mal markası açısından aşağıdakilerden hangisi " + Y,
      ["Hizmetlerde ürünün kendisi, paketli mallarda şirket ana markadır.", "Hizmetler paketleme ve etiketleme gibi somutluktan yoksundur.", "Hizmet markası oluşturmak ürün markası oluşturmaktan daha zordur.", "Soyutluk ve ortak üretim hizmet markası oluşturmayı zorlaştırır.", "Hizmet sunumunda performans değişkenliği vardır."],
      "Tam tersi: paketli mallarda ürün, hizmetlerde şirketin kendisi ana markadır.", "s. 131",
      "İki sütunlu karşılaştırmada önce yer değiştirme ara; vizenin 12. sorusu (mallar standart, hizmetler değişken) aynı oyundu."),
    S("b6", "Aşağıdakilerden hangisi şirket imajının bileşenlerinden " + D,
      ["Markanın sıradışı düşünmesi", "Toplumla bağ kurmak", "İyi yönetilmek", "Olanlar hakkında şeffaf bilgilendirme yapmak", "Başarılı olmak"],
      "Sıradışı düşünmek marka imajının bileşenidir (güncel, yaratıcı, sıradışı, sıcak ve katılımcı). Şirket imajı: toplumla bağ, iyi yönetim, şeffaflık, başarı.", "s. 131",
      "Marka imajı kişilik gibidir (yaratıcı, sıcak); şirket imajı kurum gibidir (yönetim, şeffaflık)."),
    S("b6", "“Müşterilerin bir hizmet markasını değerlendirirken kullandıkları tüm marka çağrışımlarını kapsar.” Yukarıda açıklanan kavram aşağıdakilerden hangisidir?",
      ["Marka kanıtları", "Marka imajı", "Havalılık", "Kurumsal imaj", "Hizmet ortamı"],
      "Marka kanıtlarının tanımı; marka adı, fiyat/performans, ana hizmet, çalışan hizmeti, hizmet ortamı, duygular ve imaj uyumundan oluşur.", "s. 133",
      "\"Tüm çağrışımlar\" en geniş kavramı ister; imaj ve ortam bunun parçalarıdır."),
    S("b6", "Fiziksel kanıtların temel unsurlarından hizmetin fiyatı ve marka ile ilgili aşağıdakilerden hangisi " + Y,
      ["Düşük fiyat genellikle üstün hizmet kalitesiyle ilişkilendirilir.", "Fiyat, hizmetin kalitesine dair müşteriye ipucu sunar.", "Marka hizmete somutluk katar.", "Güçlü marka parasal, sosyal ve güvenlik risklerini azaltır.", "Güçlü marka müşterinin işletmeye güvenini artırır."],
      "Yüksek fiyat üstün kaliteyle; düşük fiyat ortalama veya düşük kaliteyle ilişkilendirilir.", "s. 127",
      "Tek sözcük değişmiş (yüksek → düşük); cümlenin geri kalanı kitaptan. Sıfatları tek tek oku."),
]

K3 = [
    S("b1", "Hizmet tüketiminin aşamalarına ilişkin aşağıdakilerden hangisi " + Y,
      ["Hizmet performansının değerlendirilmesi satın alma öncesi aşamadadır.", "İhtiyaç farkındalığı satın alma öncesi aşamadadır.", "Müşteri hizmeti karşılaşma aşamasında deneyimler ve tüketir.", "Satın alma kararı verme satın alma öncesi aşamadadır.", "Arkadaşlara tavsiye etme niyeti karşılaşma sonrasında belirlenir."],
      "Performansın değerlendirilmesi karşılaşma sonrası aşamadadır. Satın alma öncesinin dört adımı: ihtiyaç, bilgi arama, alternatifler, karar.", "s. 14",
      "Henüz almadığın hizmetin performansını değerlendiremezsin. \"Alternatiflerin değerlendirilmesi\" ile karıştırma."),
    # B4
    S("b4", "Tüketici davranışlarının incelenmesiyle ilgili aşağıdakilerden hangisi " + Y,
      ["Tüketicinin ruh hali dışsal bir faktördür.", "Tüketicinin konumu ve duyguları içsel faktörlerdendir.", "Çevresel ve toplumsal etkiler dışsal faktörlerdendir.", "Sosyoloji, psikoloji, antropoloji ve ekonomiden faydalanılır.", "Tüketici davranışı dinamik bir bilim dalıdır."],
      "İçsel faktörler tüketicinin ruh hali, konumu ve duygularıdır; dışsal faktörler çevresel ve toplumsal etkilerdir.", "s. 88",
      "Ruh hali kişinin içindedir; \"dışsal\" ile yan yana duramaz. \"Konum\"un içsel sayılması tuhaf gelir ama kitabın sözüdür."),
    S("b4", "Geniş anlamda insan faktörünün hizmet teklifi üzerindeki etkisiyle ilgili aşağıdakilerden hangisi " + Y,
      ["Personel yalnızca hizmetin tesliminde ön saflarda yer alır.", "Müşteriler hizmet sürecinde ortak üretici rolü üstlenebilir.", "Hizmeti aynı anda tüketen diğer insanlar hizmetin imajına katkıda bulunur.", "Diğer müşteriler hizmetin nihai kalitesini etkileyebilir.", "Bire bir hizmetlerde personel, hizmet teklifinin en önemli unsuru olabilir."],
      "Personel yalnız ön safta değil, müşteriden uzak üretim aşamalarında da önemli katkı verir.", "s. 85–86",
      "\"Yalnızca\" sözcüğü kitabın \"yalnızca … değil, aynı zamanda\" cümlesinden koparılmış."),
    S("b4", "Aşağıdakilerden hangisi hizmet işletmelerinde yalnızca personel kararı sayılmayıp pazarlama karması kararları arasında yer alan uygulamalardan " + D,
      ["Personelin emekliliğinin planlanması", "Personelin işe alınması", "Personelin eğitimi", "Personelin motive edilmesi", "Personelin ödüllendirilmesi"],
      "Kitapta dört uygulama sayılır: işe alma, eğitim, motive etme, ödüllendirme.", "s. 85",
      "Dördü çalışanın müşteriye davranışını etkiler; emeklilik hizmeti etkilemez."),
    S("b4", "“Bireylerin kişiliklerinin ahlaki boyutunu ifade eder; toplumun ahlaki değerlerini dikkate alarak kişinin davranışlarına sınır koyar.” Yukarıda açıklanan kavram aşağıdakilerden hangisidir?",
      ["Süperego", "Ego", "İd", "Karakter", "Norm"],
      "Freud'da süperego ahlaki boyut, id ilkel dürtüler, ego ikisini uzlaştıran hakemdir.", "s. 91",
      "\"Kişiliklerinin\" sözcüğü normu eler (toplumun kuralı); \"ahlak\" id ve egoyu eler."),
    S("b4", "Öğrenme ve güdülenmeyle ilgili aşağıdakilerden hangisi " + Y,
      ["Refleksler ve içgüdüsel davranışlar öğrenilmiş davranış kabul edilir.", "Öğrenme yaşantı sonucu oluşan kalıcı davranış değişikliğidir.", "Karşılanmamış ihtiyaçlar bireyde gerilim yaratır.", "Güdüler açık ve örtük olarak ikiye ayrılır.", "Doyum sağlanmışsa gerilim azalır."],
      "Refleks ve içgüdüler yaşantı sonucu oluşmadığı için öğrenilmiş davranış sayılmaz.", "s. 89–90",
      "Öğrenme \"yaşantı sonucu\" ise doğuştan gelen şey öğrenme olamaz; iki şık çelişiyor."),
    S("b4", "Aşağıdakilerden hangisi tüketici davranışını etkileyen sosyo-kültürel faktörlerden " + D,
      ["Kişilik", "Aile", "Grup etkisi", "Sosyal sınıf", "Kültür"],
      "Tablo 1: kişilik psikolojik faktördür (öğrenme, güdülenme, algılama, tutum, kişilik).", "s. 89",
      "Dördü başkalarıyla var olur; kişilik tek kişinin içindedir."),
    O("b4", ["Müşteri katılımı kavramı ilk kez Nordic okulu tarafından geliştirilmiştir.", "Müşteri katılımı bilişsel, duygusal ve davranışsal boyutlarla ele alınır.", "Müşteri bağlılığı bilişsel, duygusal ve davranışsal olmak üzere üç bileşenden oluşur."],
      "Müşteri katılımı ve bağlılığına ilişkin doğru ifadelerin tamamı aşağıdakilerden hangisinde yer almaktadır?",
      onc("Yalnız I", "Yalnız II", "I ve II", "II ve III", "I, II ve III"), 2,
      "III'te iki liste karışmış: bağlılık iki bileşenlidir (tutumsal, davranışsal); üç boyut katılıma aittir.", "s. 93–94, 96",
      "II ile III aynı üçlüyü iki ayrı kavrama veriyor; biri yanlış. Vizenin 10. sorusunda da oyun sayıdaydı (iki → üç)."),
    # B5
    S("b5", "Tipik bir restoran hizmetinin süreciyle ilgili sıralamada aşağıdakilerden hangisi müşteri siparişini verdikten sonra gerçekleşen adımlardan " + D,
      ["Müşterinin masasına yönlendirilmesi", "Mutfak ekibinin siparişi hazırlaması", "Garsonların yemeği servis etmesi", "Müşterinin hesabı ödemesi", "Müşterinin restorandan ayrılması"],
      "Kitaptaki sıra: rezervasyon, karşılama ve masaya yönlendirme, menü ve sipariş, hazırlama, servis, hesap ve ayrılış.", "s. 112",
      "Sıra sorusunda olayı kendin yaşa: önce oturursun, sonra sipariş verirsin."),
    S("b5", "Hizmet süreci ve hizmetin sonucu açısından aşağıdakilerden hangisi süreç değil, sonuçtur?",
      ["Üniversite diploması", "Uçak yolculuğu", "Saç kesimi", "Üniversiteye devam etme", "Yatırım danışmanına danışma"],
      "\"Hizmetler süreçtir\" kutusu: diploma, varış, portföy stratejisi ve tamir edilen araba sonuçtur; diğerleri süreçtir.", "s. 108",
      "Süreç yapılan iştir (fiil), sonuç elde kalandır (isim)."),
    S("b5", "Aşağıdakilerden hangisi sürecin izlenmesi ve iyileştirilmesine yönelik araştırılacak alanlardan " + D,
      ["Rakiplerin pazar payı", "Süreç faaliyetleri", "Süreci gerçekleştirmek için gerekli bilgiler", "Süreç tarafından oluşturulan ürünler", "Süreci gerçekleştirmek için gerekli personel ve ekipman"],
      "Beş maddelik liste: faaliyetler, gerekli bilgiler, oluşturulan ürünler, gerekli personel ve ekipman, nasıl yapılacağını belirleyen belgeler.", "s. 114",
      "Dört şıkta \"süreç\" sözcüğü var, birinde yok."),
    S("b5", "Hizmet sürecinin yeniden tasarımındaki temel performans ölçütleriyle ilgili aşağıdakilerden hangisi " + Y,
      ["Döngü süresinin artırılması hedeflenir.", "Hizmet hatalarının sayısının azaltılması hedeflenir.", "Verimliliğin artırılması hedeflenir.", "Müşteri memnuniyetinin artırılması hedeflenir.", "İdeal olan, ölçütlere aynı anda ulaşılmasıdır."],
      "Döngü süresi (başlangıçtan tamamlanmaya geçen süre) azaltılır. İdeal olan dört ölçüte aynı anda ulaşmaktır.", "s. 116",
      "Geçen yılki finalde aynı liste soruldu (S12). Her ölçütün okuna bak: hata ve süre aşağı, verim ve memnuniyet yukarı."),
    S("b5", "“Müşterilerin gördüğü karşılama faaliyetleri ile arka plan faaliyetleri arasındaki ayrımı gösterir.” Yukarıda açıklanan kavram aşağıdakilerden hangisidir?",
      ["Görünürlük çizgisi", "Hata noktası", "Hizmet standardı", "Somut gösterge", "Destek süreci"],
      "Görünürlük çizgisi hizmet haritasının öğesidir; çizginin gerisini müşteri nadiren görür.", "s. 110–111",
      "\"Ayrım\" bir çizgi ister; diğer şıklar çizginin bir tarafında duran öğelerdir."),
    S("b5", "Hizmet üretim sürecine katılım düzeyi ve örnek eşleştirmelerinden hangisinde yanlışlık bulunmaktadır?",
      ["Düşük / Evlilik danışmanlığı", "Düşük / Otobüse binmek", "Orta / Kuaförde saç kestirmek", "Yüksek / Yoga sınıfı", "Yüksek / Sağlık hizmetleri"],
      "Evlilik danışmanlığı yüksek katılımdır: müşteri hizmeti birlikte üretir.", "s. 113",
      "Müşteri konuşmazsa hizmet olur mu? Olmuyorsa katılım yüksektir."),
    O("b5", ["Hizmetlerde verimliliği artırmak genellikle adımların hızlandırılmasını gerektirir.", "Süreçlerin yeniden tasarlanması, baştan kötü tasarlandıkları anlamına gelir.", "Yeniden tasarım ihtiyacı dış çevreden ya da içsel nedenlerden doğabilir."],
      "Hizmet süreçlerinin yeniden tasarımına ilişkin doğru ifadelerin tamamı aşağıdakilerden hangisinde yer almaktadır?",
      onc("Yalnız I", "I ve II", "I ve III", "II ve III", "I, II ve III"), 2,
      "II yanlış: kitap açıkça bunun sürecin baştan kötü tasarlandığı anlamına gelmediğini söyler; koşullar değişmiştir.", "s. 115",
      "II'nin yerine \"zamanla güncelliğini yitirmek\" gelmeliydi. II'yi eleyince üç şık düşer."),
    # B6
    S("b6", "Aşağıdakilerden hangisi fiziksel kanıt bileşenlerinden \"diğer somut unsurlar\" arasında " + YA,
      ["Otopark", "Kartvizitler", "Üniformalar", "Faturalar", "İnternet sayfaları"],
      "Otopark dış ortamdadır (dış tasarım, tabela, otopark, manzara, çevreleyen ortam).", "s. 125",
      "Yer kaplayan, taşınamayan şey ortamdır."),
    S("b6", "Hizmet personelinin değerlendirilmesiyle ilgili aşağıdakilerden hangisi " + Y,
      ["Personelin yeterliliği, kişilik özelliklerinin sonucudur.", "Görünüm, müşterinin gözünde ilk etkiyi oluşturur.", "Yeterlilik, alınan eğitim ve edinilen tecrübeyle oluşur.", "Davranışlar, kişilik ve sosyal etkileşimin sonucudur.", "Personel görünüm, yeterlilik ve davranış bağlamında değerlendirilir."],
      "Yeterlilik eğitim ve tecrübeden; davranış kişilik ve sosyal etkileşimden gelir.", "s. 130",
      "\"Yeterlilik\" iki şıkta iki ayrı kaynağa bağlanmış; cevap ikisinden biri."),
    S("b6", "Aşağıdakilerden hangisi hizmet markasının geliştirilmesinde önem taşıyan unsurlardan " + D,
      ["Mağaza sayısı", "Sosyal medya", "Artırılmış gerçeklik", "Duygular", "Çalışanlar"],
      "Altı unsur: sosyal medya, artırılmış gerçeklik, havalılık, duygular, çalışanlar, marka kanıtları.", "s. 132–133",
      "Başlıkları parmakla say: altı tane. Büyüklük ya da sayı bildiren bir unsur yok."),
    S("b6", "Fiziksel kanıtların farklı hizmetlerdeki yeriyle ilgili aşağıdakilerden hangisi " + Y,
      ["Posta hizmetinde fiziksel kanıtlara büyük ölçüde ihtiyaç vardır.", "Hastane, okul ve kreşte fiziksel kanıtlara büyük ölçüde ihtiyaç vardır.", "Sigorta hizmetinde hizmet ortamı mevcut olmayabilir.", "Poliçe, sigorta acentesi için diğer somut kanıtlardandır.", "Üniformalar ve raporlar hastane için diğer somut kanıtlardandır."],
      "Sigorta ve posta sınırlı fiziksel kanıt sunar; hastane, okul ve kreş büyük ölçüde ihtiyaç duyar.", "s. 127",
      "Aynı kutudan geçen yılki finalde de soru çıktı (S18). Gittiğin yer önemliyse kanıt çoktur."),
    S("b6", "“Ana markanın ürün değil şirketin kendisi olduğu, hizmetlerin soyut doğası nedeniyle müşteriler için ‘güvenli bir liman’ olma özelliği sunan unsurdur.” Yukarıda anlatılan kavram aşağıdakilerden hangisidir?",
      ["Hizmet markası", "Fiziki çevre", "Hizmet fabrikası", "Sanal hizmet ortamı", "Marka kanıtları"],
      "Kitapta güçlü hizmet markası müşteri için güvenli bir limandır; hizmetlerde ana marka şirkettir.", "s. 131",
      "\"Güvenli liman\" kitapta yalnız marka için kullanılır. Marka kanıtları çağrışımlardır, markanın kendisi değil."),
]


# ---- cevap anahtarını gerçek sınavlardaki gibi dengele: her harf 4 kez (öncüllülerin şık sırası korunur) ----
def dengele(sorular, tohum):
    r = random.Random(tohum)
    kalan = {i: 4 for i in range(5)}
    for q in sorular:
        if q.get("onculler"):
            kalan[q["dogru"]] -= 1
    yerler = [i for i, n in kalan.items() for _ in range(n)]
    r.shuffle(yerler)
    for q in sorular:
        q["sabitSik"] = True
        if q.get("onculler"):
            continue
        dogru, digerleri = q["secenekler"][0], q["secenekler"][1:]
        r.shuffle(digerleri)
        y = yerler.pop()
        q["secenekler"] = digerleri[:y] + [dogru] + digerleri[y:]
        q["dogru"] = y


for _i, _q in enumerate((K1, K2, K3)):
    dengele(_q, 2027 + _i)

DENEMELER_KOMISYON = [
    ("k1", "Komisyon tarzı final 1", K1),
    ("k2", "Komisyon tarzı final 2", K2),
    ("k3", "Komisyon tarzı final 3", K3),
]
