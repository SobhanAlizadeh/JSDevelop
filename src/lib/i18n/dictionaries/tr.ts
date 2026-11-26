// src/lib/i18n/dictionaries/tr.ts
// Türkçe sözlük — fa.ts'nin tam çevirisi
import type { Dictionary } from "../types";

const tr: Dictionary = {
  meta: {
    title: "JSDevelop Dijital Ajans | Web Sitesi Tasarımı, SEO ve n8n Otomasyonu",
    description:
      "JSDevelop, 2009'dan beri Tahran'da bir dijital ajans — profesyonel ve 3D web sitesi tasarımı, Google'ın zirvesine çıkan SEO, Google Ads yönetimi ve n8n iş otomasyonu. Ücretsiz danışmanlık alın.",
    keywords: [
      "web sitesi tasarımı",
      "web sitesi geliştirme",
      "dijital ajans Tahran",
      "SEO hizmetleri",
      "teknik SEO",
      "n8n otomasyonu",
      "iş süreçleri otomasyonu",
      "3D web sitesi",
      "Three.js",
      "Google Ads yönetimi",
      "dijital pazarlama",
      "içerik üretimi",
      "UI/UX tasarımı",
      "okul yönetim sistemi",
      "klinik yapay zeka asistanı",
      "Android oyunları",
      "JSDevelop",
    ],
  },
  schema: {
    alternateName: "JSDevelop Dijital Ajans",
    catalogName: "JSDevelop Dijital Hizmetler",
    catalogServices: [
      "Web sitesi tasarımı",
      "SEO ve web sitesi optimizasyonu",
      "Google Ads yönetimi",
      "n8n otomasyonu",
      "3D web (Three.js)",
      "Sosyal medya yönetimi",
      "Online satış iyileştirme",
      "Yazılım geliştirme",
      "Mobil uygulamalar",
      "UI/UX tasarımı",
      "İçerik üretimi",
      "Görsel kimlik",
    ],
  },
  layout: {
    skipToContent: "İçeriğe geç",
  },
  header: {
    navServices: "Hizmetler",
    navProducts: "Ürünler",
    navGames: "Oyunlar",
    navAbout: "Hakkımızda",
    navContact: "İletişim",
    startProject: "Projeye Başla",
    languageAria: "Dili değiştir",
  },
  footer: {
    blurb:
      "JSDevelop, Tahran'da bir dijital ajanstır; web sitesi tasarımı ve SEO'dan Google Ads ve n8n otomasyonuna kadar — 2009'dan beri işletmelerin yanında.",
    servicesTitle: "Hizmetler",
    web: "Web Sitesi Tasarımı",
    seo: "SEO ve Optimizasyon",
    automation: "n8n Otomasyonu",
    ads: "Google Ads",
    faq: "Sıkça Sorulan Sorular",
    about: "Hakkımızda",
    contact: "Bize Ulaşın",
    productsTitle: "Ürünler",
    ourProducts: "Ürünlerimiz",
    school: "İleri Okul Yönetim Sistemi",
    clinic: "Klinik için AI Karşılama ve Asistan",
    gamesTitle: "Oyunlarımız",
    allGames: "Android Oyunlarını İndir",
    rights: "© 2009–2026 JSDevelop — Tüm hakları saklıdır.",
  },
  hero: {
    badge: "Dijital Ajans — 2009'dan beri",
    h1Start: "Web sitesi tasarımı, ",
    h1Highlight: "SEO",
    h1End: " ve işletmenizi büyütmek için n8n otomasyonu",
    subtitle:
      "Gelişmiş dijital pazarlama stratejileri, Three.js ile yapılmış sürükleyici 3D web siteleri ve akıllı n8n otomasyonu ile işletmenizin büyümesini hızlandırıyoruz.",
    ctaPrimary: "Projeye Başla",
    ctaSecondary: "Çalışmalarımızı Gör",
    trustItems: ["Uzman SEO ekibi", "Zamanında teslimat", "Sürekli destek"],
  },
  stats: {
    items: [
      { value: "15+", label: "yıllık deneyim" },
      { value: "256+", label: "mutlu müşteri" },
      { value: "514+", label: "başarılı proje" },
      { value: "12", label: "uzmanlık hizmeti" },
    ],
  },
  services: {
    kicker: "Hizmetlerimiz",
    title: "Web Sitesi Tasarımı, SEO ve n8n Otomasyonu — Tek Çatı Altında",
    subtitle:
      "Web sitesi tasarımı ve Google optimizasyonundan 3D web'e ve iş otomasyonuna — her şey tek çatı altında",
    items: {
      workflow: {
        title: "n8n Otomasyonu",
        description:
          "CRM, e-posta ve 400+ uygulamayı akıllı iş akışlarıyla sıfır hata ile bağlayın.",
      },
      box: {
        title: "3D Web (Three.js)",
        description:
          "WebGL ve özel shader'larla sürükleyici deneyimler; her cihazda akıcı 60fps.",
      },
      search: {
        title: "SEO ve Web Sitesi Optimizasyonu",
        description:
          "Kapsamlı teknik analiz, profesyonel araçlarla hedefli anahtar kelime araştırması ve Google'ın zirvesi için stratejik bağlantı kurma.",
      },
      "bar-chart-3": {
        title: "Google Ads Yönetimi",
        description:
          "Günlük bütçe ve anahtar kelime optimizasyonu, kreatif A/B testleri ve maksimum ROI için canlı gösterge paneli.",
      },
      "share-2": {
        title: "Sosyal Medya Yönetimi",
        description:
          "Özel strateji, görsel içerik üretimi ve Instagram ile LinkedIn'de etkileşim yönetimi.",
      },
      "trending-up": {
        title: "Online Satış Geliştirme",
        description:
          "Satış hunisi optimizasyonu, güven oluşturan landing sayfaları ve dönüşüm oranını artırmak için e-posta otomasyonu.",
      },
      globe: {
        title: "Web Sitesi Tasarımı",
        description:
          "Özel UI/UX ve SEO en iyi uygulamalarıyla hızlı, güvenli ve duyarlı web siteleri.",
      },
      "code-2": {
        title: "Yazılım Geliştirme",
        description:
          "Modüler mimariyle özel yazılımlar, güvenli API'ler ve sürekli destek ve güncellemeler.",
      },
      smartphone: {
        title: "Mobil Uygulamalar",
        description:
          "Online işletmenizi büyütmek için mobil uygulama tasarımı ve geliştirme — ücretsiz denemeyle.",
      },
      "pen-tool": {
        title: "UI/UX Tasarımı",
        description:
          "Persona araştırması, wireframe ve prototipten erişilebilirlik testli son arayüze kadar.",
      },
      "file-text": {
        title: "İçerik Üretimi",
        description:
          "Makaleler, alıntılar ve profesyonel editoryal düzenlemeyle tutarlı bir içerik takvimi.",
      },
      palette: {
        title: "Görsel Kimlik",
        description:
          "Logo tasarımı, renk paleti ve tutarlı, özgün bir kimlik için eksiksiz marka rehberi belgesi.",
      },
    },
    askConsultation: "Danışmanlık Talep Et",
    viewPortfolio: "Çalışmalarımızı Gör",
    modal: {
      close: "Kapat",
      subtitleWorkflows: "İş akışları",
      subtitleBoth: "Portföy ve iş akışları",
      subtitleProjects: "Bu hizmetle ilgili çalışmalar",
      sampleWorkflows: "Örnek iş akışları",
      executedProjects: "Tamamlanan projeler",
      viewProject: "Projeyi görüntüle",
      viewDetails: "Detayları görüntüle",
      similarAutomation: "Benzer bir otomasyona mı ihtiyacınız var?",
      similarProject: "Aklınızda benzer bir proje mi var?",
      freeConsultation: "Ücretsiz Danışmanlık Talep Et",
    },
  },
  productsSection: {
    kicker: "Ürünlerimiz",
    title: "Hazır Ürünler — Okul Sistemi ve Klinik AI Asistanı",
    subtitle:
      "Özel hizmetlerin yanı sıra JSDevelop'un hazır ve test edilmiş ürünlerini bugün başlatın; sıfırdan geliştirme maliyeti yok.",
    detailsCta: "Detaylar ve Özellikler",
    bottomText:
      "İşletmeniz için özel bir ürün mü arıyorsunuz? Ekibimiz fikrinizi eksiksiz bir sisteme dönüştürüyor.",
    bottomCta: "Ücretsiz Danışmanlık Talep Et",
  },
  gamesSection: {
    kicker: "Oyunlarımız",
    title: "JSDevelop Mobil Oyunları — Cafe Bazaar'dan İndirin",
    subtitle:
      "Oyun stüdyomuz (JS Doulp) Farsça Android oyunları geliştiriyor; sayı bulmacalarından iki kişilik quizlere — hepsi Cafe Bazaar'da.",
    detailsCta: "Oyun Detayları",
    bottomText:
      "Stüdyomuzun tüm oyunlarını tek yerde görün; Cafe Bazaar sayfamızda her zaman en güncel sürümler var.",
    pageCta: "Oyunlar Sayfası",
    bazaarCta: "Cafe Bazaar'da Stüdyo",
  },
  about: {
    kicker: "Hakkımızda",
    title: "Tahran'da Güvendiğiniz Dijital Ajans",
    p1: "Dijital pazarlama ve iş geliştirme alanında on yılı aşkın deneyimimizle, yüzlerce işletmenin hedeflerine ulaşmasına yardımcı olduk.",
    p2: "Uzman ekibimiz, olağanüstü sonuçlar sunmak için yaratıcılığı veri odaklı stratejilerle birleştiriyor — Google'ın zirvesinden sürükleyici 3D deneyimlere ve kusursuz otomasyona kadar.",
    founderName: "Tayeb Alizadeh",
    founderRole: "Kurucu",
    partners: "Güvenilen iş ortakları",
  },
  faq: {
    kicker: "Sıkça Sorulan Sorular",
    title: "Hizmetlerimiz Hakkında Sıkça Sorulan Sorular",
    subtitle:
      "Web sitesi tasarımı, SEO, Google Ads ve n8n otomasyonu hakkındaki en yaygın soruların yanıtları — cevabınızı bulamıyorsanız ücretsiz danışmanlık alın.",
    whatsappCta: "Sorunuzu WhatsApp'ta sorun",
    items: [
      {
        question: "JSDevelop dijital ajansı hangi hizmetleri sunuyor?",
        answer:
          "JSDevelop, 2009'dan beri Tahran'dan tek çatı altında eksiksiz bir hizmet yelpazesi sunuyor: profesyonel web sitesi tasarımı ve e-ticaret, Google'ın zirvesine çıkmak için SEO, Google Ads kampanya yönetimi, n8n ile iş otomasyonu, Three.js ile 3D web siteleri, sosyal medya yönetimi, içerik üretimi, UI/UX tasarımı, özel yazılım geliştirme ve mobil uygulamalar. Bugüne kadar İranlı işletmeler için 500'den fazla başarılı proje tamamladık.",
      },
      {
        question: "JSDevelop'ta web sitesi tasarımı ne kadar tutuyor?",
        answer:
          "Maliyet proje türüne bağlıdır: kurumsal web sitesi, online mağaza veya özel 3D web sitesi her biri farklı kapsam ve özellik setine sahiptir. Bu yüzden önce ücretsiz bir danışma görüşmesiyle ihtiyaçlarınızı değerlendiriyoruz, ardından gizli maliyeti olmayan şeffaf bir teklif sunuyoruz. Kesin tahmin için WhatsApp veya telefonla bize ulaşın.",
      },
      {
        question: "SEO sonuç vermesi ve Google'da birinci sayfaya ulaşmak ne kadar sürer?",
        answer:
          "SEO orta vadeli bir yatırımdır; ilk büyüme işaretleri genellikle 2–3 ayda, kalıcı sonuçlar 4–6 ayda görülür. Kesin süre, hedef anahtar kelimelerin rekabetine, alan adının geçmişine ve sitenizin teknik durumuna bağlıdır. SEO ekibimiz eksiksiz bir teknik denetim, anahtar kelime araştırması ve hız ile Core Web Vitals sorunlarının giderilmesiyle işe başlar, ardından anahtar kelime sıralamaları ve organik trafik hakkında şeffaf aylık rapor sunar.",
      },
      {
        question: "n8n otomasyonu nedir ve işletmem için faydaları nelerdir?",
        answer:
          "n8n, 400'den fazla uygulamayı — CRM ve e-postadan Telegram, WhatsApp ve veritabanlarına kadar — kod yazmadan birbirine bağlayan açık kaynaklı bir iş akışı otomasyon platformudur. n8n otomasyonuyla potansiyel müşteri kaydı, müşteri takibi, fatura gönderimi ve raporlama gibi tekrarlayan görevler otomatik ve insan hatası olmadan yürür. Sonuç: ekip saatlerinden tasarruf, daha düşük maliyetler ve müşterilere daha hızlı yanıt. n8n iş akışlarının tasarımını, kurulumunu ve bakımını profesyonelce yapıyoruz.",
      },
      {
        question: "Three.js ile 3D web sitesi normal sitelerden nasıl farklıdır?",
        answer:
          "Three.js ve WebGL ile 3D web sitesi ziyaretçiler için sürükleyici, etkileşimli bir deneyim yaratır — 360 derece ürün görüntülemesinden benzersiz 3D animasyonlara kadar — bu da markanızı rakiplerden ayırır ve sitede kalma süresini artırır. Önemli olan şu ki bu deneyimler hızdan ödün vermemelidir; jsdevelop.ir sitesini Next.js ve Three.js ile öyle optimize ettik ki mobil PageSpeed puanı yüksek ve Core Web Vitals değerleri yeşil.",
      },
      {
        question: "JSDevelop Google Ads kampanya yönetimi de yapıyor mu?",
        answer:
          "Evet. Ekibimiz Google Ads kampanyalarını baştan sona yürütür: anahtar kelime araştırması, arama ve display kampanyalarının kurulması, reklam metinlerinin yazılması, günlük bütçe ve teklif optimizasyonu, kreatif A/B testleri ve canlı gösterge paneliyle dönüşüm takibi. Amacımız reklam bütçenizden en yüksek ROI'yi elde etmek, yalnızca daha fazla tıklama değil.",
      },
      {
        question: "Proje tesliminden sonra destek ve bakım nasıl yapılıyor?",
        answer:
          "Tüm projelerimiz teslimden sonra ücretsiz bir destek dönemi içerir: hata düzeltmeleri, güvenlik güncellemeleri ve düzenli yedekleme. Sonrasında hız ve erişilebilirlik izleme, içerik güncellemeleri ve sürekli SEO iyileştirmelerini kapsayan net bir SLA ile aylık bakım sözleşmesi sunuyoruz. Destek, iş günlerinde Cumartesi–Perşembe 09:00–18:00 saatlerinde yapılır; ortalama yanıt süresi 2 saatin altındadır.",
      },
      {
        question: "Projeme JSDevelop ile nasıl başlayabilirim?",
        answer:
          "Başlamak basit: WhatsApp, telefon veya e-posta yoluyla bize ulaşın ve hedefinizi birkaç cümleyle anlatın. 2 iş saatinin altında yanıt alırsınız ve ücretsiz 30 dakikalık bir danışma görüşmesi planlanır. İhtiyaçlarınızın analizinden sonra net bir teknik ve mali teklif alırsınız; onayınızla tasarım aşaması başlar. Ofisimiz Tahran, Şeriati Cad., Mirdamad, No: 911'dedir; yüz yüze görüşmeler randevuyla yapılır.",
      },
    ],
  },
  contact: {
    kicker: "Bize Ulaşın",
    title: "İletişimde Kalın",
    subtitle:
      "Ücretsiz danışmanlık ve projenize başlamak için aşağıdaki kanallardan herhangi biriyle bize ulaşın.",
    addressTitle: "Ofis Adresi",
    addressCta: "Haritada Gör",
    phoneTitle: "Telefon",
    phoneCta: "Hemen Ara",
    emailTitle: "E-posta",
    emailCta: "E-posta Gönder",
    whatsappTitle: "WhatsApp",
    whatsappValue: "Hızlı yanıt",
    whatsappCta: "Sohbete Başla",
    hoursTitle: "Çalışma Saatleri",
    hoursText: "Cumartesi–Perşembe, 09:00–18:00",
    responseTitle: "Hızlı Yanıt",
    responseText: "İş günlerinde 2 saatin altında",
    waButton: "WhatsApp'ta Ücretsiz Danışmanlık",
    waNote: "Forma gerek yok — doğrudan bizimle sohbet edin",
    waMessage: "Merhaba, JSDevelop hizmetleri hakkında danışmanlık almak istiyorum.",
  },
  productView: {
    breadcrumbHome: "Ana Sayfa",
    breadcrumbProducts: "Ürünler",
    featuresLabel: "Özellikler",
    audiencesTitle: "Kimler İçin Uygundur?",
    faqPrefix: "Hakkında sıkça sorulan sorular",
    readyTitle: "Başlamaya hazır mısınız?",
    readyText:
      "{title} ürününü bugün başlatın; işletmeniz için tamamen özel bir ürün düşünüyorsanız JSDevelop ekibi yanınızda.",
    consultationCta: "Ücretsiz Danışmanlık Talep Et",
    supportNote:
      "Destek Cumartesi–Perşembe, 09:00–18:00 — 2 iş saatinin altında yanıt",
  },
  gameView: {
    breadcrumbHome: "Ana Sayfa",
    breadcrumbGames: "Oyunlar",
    featuresLabel: "Özellikler",
    audiencesTitle: "Kimler İçin Uygundur?",
    faqPrefix: "Hakkında sıkça sorulan sorular",
    otherGamesTitle: "Stüdyomuzun Diğer Oyunları",
    finalTitle: "Oyunu mu indirmeliyiz, yoksa sizinkini mi yapmalıyız?",
    finalText:
      "{title} oyununu hemen Cafe Bazaar'dan indirin; markanız, işletmeniz veya projeniz için özel bir oyun fikriniz varsa JSDevelop oyun ekibi yanınızda.",
    customCta: "Özel Oyun Sipariş Et",
  },
  products: {
    schoolManagement: {
      title: "İleri Okul Yönetim Sistemi",
      badge: "JSDevelop Ürünü",
      description:
        "Okullar ve kurslar için kapsamlı bir okul yönetim sistemi: öğrenci ve öğretmen yönetimi, not girişi ve otomatik karne oluşturma, yoklama, haftalık program ve velilerle anlık iletişim — hepsi tek bir hızlı ve basit panelde.",
      features: [
        "Öğrenci, sınıf ve akademik yıl yönetimi",
        "Not girişi ve otomatik karne oluşturma",
        "Detaylı raporlarla günlük yoklama",
        "Haftalık program ve öğretmen yönetimi",
        "Veli portalı: anlık mesaj ve notlar",
        "Rol bazlı erişim: yönetici, öğretmen, veliler ve öğrenciler",
      ],
      cta: "Sisteme Giriş Yap",
      seoTitle:
        "İleri Okul Yönetim Sistemi | Okul ve Kurs Yazılımı — JSDevelop",
      seoDescription:
        "JSDevelop okul yönetim sistemi: öğrenci yönetimi, notlar ve karne, yoklama, haftalık program ve veli portalı tek bir hızlı panelde. Okullar ve kurslar için ideal — bugün demo isteyin.",
      h1: "İleri Okul Yönetim Sistemi",
      intro: [
        "Bir okulu yönetmek, aynı anda onlarca öğrenci dosyası, karne, yoklama, öğretmen programı ve velilerle bitmeyen telefon trafiğini yönetmek demektir — kağıt ve tablolarla hem zaman alıcı hem hataya açıktır. JSDevelop İleri Okul Yönetim Sistemi tüm bu süreçleri tek bir birleşik panelde toplar; yönetici, öğretmen ve veliler her şeyi kendi panellerinden görür ve yapar.",
        "Sistem tamamen web tabanlıdır, kurulum gerektirmez; telefonlardan ve tabletlerden okul bilgisayarlarına kadar her yerde bir tarayıcıyla erişilebilir. Öğrenci verileri düzenli yedeklemelerle saklanır ve her rolün (yönetici, öğretmen, veliler, öğrenciler) erişimi tam olarak kendi görevleriyle sınırlıdır.",
        "Bu hazır bir JSDevelop ürünüdür; aylar süren özel geliştirme yerine, okulunuzun markasına ve renklerine uyarlanabilen kanıtlanmış bir sisteme sahip olursunuz ve ekibimiz ilk kurulum ile veri aktarımını gerçekleştirir.",
      ],
      featuresDetailed: [
        {
          title: "Öğrenci ve Sınıf Yönetimi",
          text: "Kayıttan mezuniyete her öğrencinin eksiksiz dosyası; sınıfları ve akademik yılları birkaç tıklamayla düzenleyin.",
        },
        {
          title: "Notlar ve Otomatik Karneler",
          text: "Sürekli ve final notlarını girin, standart karneyi anında yazdırmaya hazır PDF olarak alın.",
        },
        {
          title: "Günlük Yoklama",
          text: "Öğretmenler devamsızlığı, gecikmeleri ve izinleri hızlıca kaydeder; yönetim ve veli bildirimleri için analitik raporları görün.",
        },
        {
          title: "Haftalık Program ve Öğretmen Yönetimi",
          text: "Çakışmasız ders programı, öğretmen yoklaması ve yerine koymalar tek net haftalık görünümde.",
        },
        {
          title: "Veli Portalı",
          text: "Veliler çocuklarının mesajlarını, notlarını ve yoklamasını gerçek zamanlı görür; okul bürosuna tekrar eden aramalar kalmaz.",
        },
        {
          title: "Güvenli, Rol Bazlı Erişim",
          text: "Her rol yalnızca kendi bölümlerine erişir; güvenli giriş, işlem kayıtları ve otomatik veri yedeklemeleri.",
        },
      ],
      audiences: [
        "Özel ve seçkin devlet okulları",
        "Serbest mesleki ve teknik kurslar",
        "Meslek liseleri ve beceri merkezleri",
        "Çok şubeli eğitim grupları",
      ],
      faqs: [
        {
          question: "JSDevelop okul yönetim sistemi hangi özelliklere sahip?",
          answer:
            "Kapsamlı öğrenci ve sınıf yönetimi, not girişi ve otomatik karne oluşturma, günlük yoklama, haftalık program ve öğretmen yönetimi, anlık bildirimlerle veli portalı ve yöneticiler, öğretmenler, veliler ve öğrenciler için güvenli rol bazlı erişim. Tüm modüller web tabanlıdır ve kurulum gerektirmez.",
        },
        {
          question: "Hangi okullar ve kurslar için uygundur?",
          answer:
            "Sistem, özel okullar, serbest kurslar, meslek liseleri ve çok şubeli gruplar için tasarlanmıştır. Sınıf, kurs ve alan yapıları yapılandırılabilir; özel gereksinimleriniz varsa ekibimiz gerekli uyarlamaları yapar.",
        },
        {
          question: "Velilerin erişimi var mı, mesajları görebiliyorlar mı?",
          answer:
            "Evet. Veli portalı tam olarak bunun için yapılmıştır: veliler kendi hesaplarıyla notları, yoklama durumunu ve okul mesajlarını gerçek zamanlı alır. Bu doğrudan iletişim, büroya yapılan bildirim aramalarını ortadan kaldırır ve veli memnuniyetini artırır.",
        },
        {
          question: "Okulum için sistemi nasıl kurabilirim?",
          answer:
            "JSDevelop iletişim sayfasından demo isteyin veya doğrudan school.jsdevelop.ir adresine gidin. Tanıtım görüşmesinden sonra okul verileriniz aktarılır ve yöneticiler ile öğretmenlere kısa bir eğitim verilir; kurulum genellikle birkaç iş günü içinde tamamlanır.",
        },
      ],
      primaryKeyword: "okul yönetim sistemi",
    },
    clinicAiAssistant: {
      title: "Klinik için AI Karşılama ve Asistan (Takrah)",
      badge: "Yapay Zeka",
      description:
        "Özel kliniğinizin karşılama görevlisi gibi çalışan bir yapay zeka asistanı: hasta aramalarını ve mesajlarını 7/24 yanıtlar, randevu alır ve hatırlatma gönderir; hiçbir hasta cevapsız telefon yüzünden kaybolmaz.",
      features: [
        "Hasta arama ve mesajlarının AI ile otomatik yanıtlanması",
        "7/24 online randevu alma, telefon sırası yok",
        "No-show'u azaltan SMS randevu hatırlatmaları",
        "Günlük program ve hasta yönetimi",
        "Daha düşük telefon yükü ve karşılama maliyeti",
        "Her kliniğin boyutuna uygun paketler",
      ],
      cta: "Paketleri ve Fiyatları Gör",
      seoTitle:
        "Klinik için AI Karşılama | Online Klinik Randevu — Takrah ve JSDevelop",
      seoDescription:
        "Özel klinikler için yapay zeka karşılama: hastalara 7/24 yanıt, online randevu, SMS hatırlatmalar ve hasta yönetimi. Paketleri takrah.top'ta görün.",
      h1: "Özel kliniğiniz için bir AI Karşılama ve Asistan",
      intro: [
        "Her gün kliniğinize onlarca arama gelir: “Doktorun müsaitliği var mı?”, “Muayene saatim kaçta?”, “Tahlil sonuçları çıktı mı?”. Karşılama görevlisi meşgulken veya klinik kapalıyken bu aramalar kaybolur — ve kayıp her arama, kayıp bir hastadır. Takrah AI klinik karşılama bu yükü alır: yapay zeka asistanı aramaları ve mesajları 7/24 yanıtlar, randevu kaydeder ve hastalara hatırlatma gönderir.",
        "İnsan karşılama görevlisinin yerini almaz; tekrarlayan ve mesai dışı işleri üstlenir, böylece görevliniz yüz yüze ve özel işlere odaklanır. Sonuç: hiçbir zaman cevapsız kalmayan bir telefon, her zaman güncel bir randevu defteri ve mesai saatlerinden sonra bile hasta kabul eden bir klinik.",
        "Akıllı asistan, Takrah ve JSDevelop dijital ajansın ortak ürünüdür; tek hekimli muayenehanelerden çok hekimli kliniklere kadar paketler sunar. Her paketin detayını ve fiyatını takrah.top/packages sayfasında görün.",
      ],
      featuresDetailed: [
        {
          title: "7/24 AI ile Yanıtlama",
          text: "Hasta aramaları ve mesajları günün her saatinde yanıtlanır; sık sorular (adres, saatler, hizmetler) otomatik yanıtlanır.",
        },
        {
          title: "Online Randevu Alma",
          text: "Hastalar bir bağlantı veya akıllı arama yoluyla takvimin boş saatlerini alır; telefon yoğunluğu ve mükerrer randevu yok.",
        },
        {
          title: "SMS Randevu Hatırlatmaları",
          text: "Hastalar muayeneden önce hatırlatma SMS'i alır; no-show oranı belirgin şekilde düşer.",
        },
        {
          title: "Program ve Hasta Yönetimi",
          text: "Kliniğin günlük takvimi, hasta listesi ve arama geçmişi doktor ve karşılama için tek basit panelde.",
        },
        {
          title: "Daha Düşük Maliyet ve Telefon Yükü",
          text: "Telefonları kapsamak için ikinci bir görevli tutmak yerine akıllı asistan aramaların çoğunu işler.",
        },
        {
          title: "Her Klinik İçin Paketler",
          text: "Tek hekimli muayenehaneler için temel paketten çok hekimli klinik paketlerine; şeffaf fiyatlar Takrah paket sayfasında.",
        },
      ],
      audiences: [
        "Özel hekim muayenehaneleri",
        "Çok uzmanlı klinikler",
        "Diş klinikleri ve görüntüleme merkezleri",
        "Fizyoterapi ve rehabilitasyon merkezleri",
      ],
      faqs: [
        {
          question: "AI klinik karşılama nedir, ne yapar?",
          answer:
            "Yapay zeka tabanlı bir asistandır: hasta aramalarını ve mesajlarını 7/24 yanıtlar, randevu kaydeder, SMS hatırlatma gönderir ve klinik programını düzenli tutar. Karşılama görevlisinin tekrarlayan işini büyük ölçüde otomatikleştirir.",
        },
        {
          question: "İnsan karşılama görevlisinin yerini alır mı?",
          answer:
            "Hayır, görevlinin tamamlayıcısıdır. Yüz yüze, hassas ve özel işler insan görevlisiyle yürür; tekrarlayan aramaların büyük kısmını ve mesai dışı zamanı akıllı asistan kapsar, böylece hiçbir arama cevapsız kalmaz.",
        },
        {
          question: "Online randevu nasıl yapılır?",
          answer:
            "Hasta, kliniğinizin randevu bağlantısı üzerinden veya akıllı asistanla arama/mesajlaşarak takvimin boş saatlerini alır. Randevular klinik paneline kaydedilir ve muayeneden önce SMS hatırlatma gönderilir.",
        },
        {
          question: "Fiyatları ve paketleri nerede görebilirim?",
          answer:
            "Paketlerin eksiksiz detayları ve fiyatları takrah.top/packages sayfasında yayımlanmıştır. Hangi paketin kliniğinize uygun olduğundan emin değilseniz JSDevelop iletişim sayfasından ücretsiz danışmanlık alın.",
        },
      ],
      primaryKeyword: "AI klinik karşılama",
    },
  },
  gamesPage: {
    badge: "JS Doulp Oyun Stüdyosu",
    h1: "JSDevelop Android Oyunlarını Cafe Bazaar'dan İndirin",
    intro: [
      "JSDevelop sadece web sitesi ve SEO değil; JS Doulp adlı oyun stüdyomuz Cafe Bazaar'da yayımlanan Farsça Android oyunları geliştiriyor. Stüdyonun mevcut dört oyunu — Tarkib 2048, Duel, Nova ve Pezhvak — dört farklı türü kapsıyor: sayı bulmacası, iki kişilik quiz, uzay bulmacası ve sonar ile hayatta kalma.",
      "Bu sayfada her oyunu tam oynanış detayları, özellikler ve doğrudan Cafe Bazaar indirme bağlantısıyla tanıtıyoruz. Her oyunun kendi detay sayfası da var; SSS'leri ve tüm özellikleri görmek için “Oyun Detayları”na dokunun. Tüm oyunlar Farsça arayüzlüdür ve Android telefonlar için yapılmıştır.",
      "Boş vakitleriniz için bir oyun arıyorsanız Tarkib 2048 ve Nova mükemmel seçimlerdir; arkadaşlarınızla rekabet etmeyi seviyorsanız Duel'i kurun; farklı, atmosferik bir deneyim istiyorsanız sonar oynanışlı Pezhvak sizi bekliyor.",
    ],
    developerCta: "Stüdyonun Cafe Bazaar sayfasında tüm oyunları görün",
    studioTitle: "JS Doulp (JSDevelop) Oyun Stüdyosu",
    studio: [
      "JS Doulp, JSDevelop dijital ajansın oyun stüdyosudur; yıllardır web sitesi, SEO ve web ürünleri geliştiren aynı ekip, artık Farsça mobil oyunlar da geliştiriyor. Stüdyonun oyunları, kurulumun İranlı kullanıcılar için basit ve güvenli olması için Cafe Bazaar'da yayımlanır.",
      "Oyun yapma yaklaşımımız basittir: başlamak için kolay mekanikler, kalıcı olmak için yeterli derinlik ve tamamen Farsça arayüz. Karmaşık ve reklam dolu oyunlar yerine, birkaç dakikalık oynanışta anlam taşıyan ve her Android telefonda akıcı çalışan oyunlar yapıyoruz.",
      "Stüdyonun oyun listesi zamanla büyüyor; güncel kalmak için en iyi yol stüdyonun Cafe Bazaar sayfası veya her zaman en yeni oyunlarla güncellenen bu sayfadır. Markanız veya işletmeniz için özel bir oyun fikriniz de varsa iletişim sayfasından bize yazın.",
    ],
    ctaTitle: "Oyun fikriniz mi var? Birlikte yapalım",
    ctaText:
      "Okullar için eğitici oyundan markanız için reklam oyununa — JSDevelop oyun ekibi fikrinizi oynanış tasarımından Cafe Bazaar'da yayımlamaya kadar taşır.",
    customCta: "Özel Oyun Sipariş Et",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbGames: "Oyunlar",
  },
  games: {
    tarkib2048: {
      title: "Tarkib 2048",
      shortTitle: "Tarkib 2048",
      badge: "Sayı Bulmaca Oyunu",
      tagline: "Eş sayılı taşları birleştir ve 2048 taşına ulaş! 40 bölüm + günlük meydan okuma",
      description:
        "Bölüm modlu popüler 2048 sayı bulmacası: eş sayılı taşları kaydırıp birleştirin, sayıları ikiye katlayın ve 2048 taşına ulaşana kadar 40 bölüm ve günlük meydan okumada ilerleyin.",
      features: [
        "2048 taşına kadar eş sayılı taşları birleştirme",
        "Yükselen zorlukla 40 elle tasarlanmış bölüm",
        "Her gün pratik için günlük meydan okuma",
        "Mobilde basit ve akıcı dokunma kontrolleri",
        "Yeni görünümle klasik bulmaca ızgarası",
        "Kısa günlük oyunlar ve her yaş için ideal",
      ],
      cta: "Cafe Bazaar'dan İndir",
      seoTitle:
        "Tarkib 2048 Android İndir | 40 Bölümlü Sayı Bulmacası — Cafe Bazaar",
      seoDescription:
        "Android için Tarkib 2048: eş taşları birleştirin ve 2048 taşına ulaşın. 40 bulmaca bölümü ve günlük meydan okuma — Cafe Bazaar'dan doğrudan indirme.",
      h1: "Tarkib 2048 — Mobil Sayı Bulmaca Oyunu",
      intro: [
        "Tarkib 2048, sevilen 2048 mekaniğini bölüm modu ve günlük meydan okumayla birleştiren bir Android sayı bulmaca oyunudur. Bulmaca ızgarasında eş sayılı taşları kaydırıp birleştirerek sayıları ikiye katlarsınız ve sonunda 2048 taşını oluşturursunuz; klasik sürümden farklı olarak oraya giden yol bölüm bölüm, net hedeflerle tasarlanmıştır.",
        "Oyun, basit başlayıp giderek zorlaşan 40 bölüm içerir; ayrıca günlük meydan okuma her gün kısa ve odaklı bir oyun için bir sebep sunar. “Bölüm + günlük meydan okuma” bu bileşimi, Tarkib 2048'i hem kısa boş vakitler hem de uzun odaklı seanslar için ideal yapar.",
        "Tarkib 2048, JS Doulp stüdyosunun (JSDevelop'un oyun markası) oyunudur ve Cafe Bazaar'dan indirilebilir; sayı bulmacaları, mantık oyunları ve hafif mobil oyunları seviyorsanız hemen indirin.",
      ],
      featuresDetailed: [
        {
          title: "Taş Birleştirme Mekaniği",
          text: "Aynı sayılı taşları bir araya getirin ki birleşsinler ve sayı ikiye katsın; 2 ve 4'ten 2048 taşına kadar.",
        },
        {
          title: "40 Elle Tasarlanmış Bölüm",
          text: "Net hedefleri ve kolaydan zora yükselen zorlukları olan bölümler; her bölümün kendi bulmacası vardır, hiçbiri tekrarlamaz.",
        },
        {
          title: "Günlük Meydan Okuma",
          text: "Zihninizi keskin tutmak için her gün taze bir bulmaca; günlük meydan okuma oyuna her gün yeniden anlam katar.",
        },
        {
          title: "Basit Dokunma Kontrolleri",
          text: "Taşları parmağınızı ekranda kaydırarak hareket ettirin; saniyeler içinde öğrenin, günler içinde ustalaşın.",
        },
        {
          title: "Mobilde Hafif ve Akıcı",
          text: "Android telefonlarda akıcı çalışacak şekilde tasarlandı; günün her anında oynamak için ideal.",
        },
        {
          title: "Her Yaşa Uygun",
          text: "Sayı öğrenen çocuklardan mantık bulmacası arayan yetişkinlere; Tarkib 2048 herkes için ilgi çekicidir.",
        },
      ],
      audiences: [
        "Bulmaca ve mantık oyunu severler",
        "Klasik 2048 hayranları",
        "Kısa günlük oyunlar oynayanlar",
        "Sayı öğrenen çocuklar ve gençler",
      ],
      faqs: [
        {
          question: "Tarkib 2048 nedir ve nasıl oynanır?",
          answer:
            "Tarkib 2048, Android için bir sayı bulmaca oyunudur. Eş sayılı taşları ızgarada kaydırır ve birleştirirsiniz, sayılar ikiye katlanır; nihai hedef 2048 taşını oluşturmaktır. Serbest oynanışın yanı sıra oyunda 40 tasarlanmış bölüm ve günlük meydan okuma vardır.",
        },
        {
          question: "Tarkib 2048'in kaç bölümü var?",
          answer:
            "Yükselen zorlukla 40 bölüm; ilk bölümler birleştirme mekaniğini öğretir, sonrakiler daha çok dikkat ve planlama ister. Günlük meydan okuma ayrıca her gün taze bir bulmaca sunar.",
        },
        {
          question: "Tarkib 2048'i nereden indirebilirim?",
          answer:
            "İndirme Cafe Bazaar üzerinden yapılır; bu sayfadaki “Cafe Bazaar'dan İndir” düğmesine dokunun, oyunun sayfası (cafebazaar.ir/app/com.tarkib2048.game) açılır ve kurulumu yapın.",
        },
        {
          question: "Kimler için uygundur?",
          answer:
            "Bulmacaları, sayı oyunlarını ve kısa mantık oyunlarını seven herkes için; sayı öğrenen çocuklardan boş vakitleri için hafif bir zihinsel oyun arayan yetişkinlere kadar.",
        },
      ],
      primaryKeyword: "Tarkib 2048 oyunu",
    },
    duelQuiz: {
      title: "Duel | İki Kişilik Quiz Oyunu",
      shortTitle: "Duel (İki Kişilik Quiz)",
      badge: "Quiz ve Bilgi Oyunu",
      tagline: "Binlerce Farsça soruyla iki kişilik quiz, şans çarkı ve haftalık lig",
      description:
        "Duel, Farsça iki kişilik bir quizzardır: bir rakip meydan okuyun ve bilgi düellosunda karşı karşıya gelin; binlerce Farsça soru, şans çarkı ve haftalık lig rekabetin heyecanını ikiye katlar.",
      features: [
        "Gerçek rakiplerle iki kişilik bilgi düelloları",
        "Çeşitli konularda binlerce Farsça soru",
        "Heyecan ve oyun dönüşleri için şans çarkı",
        "Haftalık lig ve tablonun zirvesi için yarış",
        "Her zevke göre genel ve konu soruları",
        "Basit, hızlı ve neşeli Farsça arayüz",
      ],
      cta: "Cafe Bazaar'dan İndir",
      seoTitle:
        "Duel Android İndir | Haftalık Ligli Farsça İki Kişilik Quiz — Cafe Bazaar",
      seoDescription:
        "Duel: binlerce soru, şans çarkı ve haftalık ligli Farsça iki kişilik quiz. Bilginizi arkadaşlarınızla ve gerçek rakiplerle sınayın — Cafe Bazaar'dan indirin.",
      h1: "Duel — Binlerce Farsça Soruyla İki Kişilik Quiz",
      intro: [
        "Duel, Android için Farsça iki kişilik bir quiz oyunudur ve bilgi yarışını gerçek bir düelloya dönüştürür: siz ve rakibiniz aynı sorular üzerinde yarışırsınız, kim daha hızlı ve doğru yanıt verirse daha çok puan alır. Sorular binlercedir, Farsçadır ve geniş konu yelpazesini kapsar, böylece hiçbir düello öncekine benzemez.",
        "Şans çarkı oyuna şans ve heyecan katmanı ekler; haftalık lig ise rekabeti tek seferlik bir oyundan öteye taşır: düelloları kazanarak lig tablosunda yükselin ve hafta hafta daha iyi bir sıra için mücadele edin.",
        "Duel, JS Doulp stüdyosunun (JSDevelop'un oyun markası) ürünüdür ve Cafe Bazaar'da mevcuttur; bilgi yarışmalarını, arkadaşlarla iki kişilik oyunları ve haftalık rekabeti seviyorsanız Duel'i kurun.",
      ],
      featuresDetailed: [
        {
          title: "Gerçek İki Kişilik Quiz",
          text: "Tek başına oynamak yerine bilginizi rakiple doğrudan düelloda sınayın; ikisi de aynı soru setinde yarışır.",
        },
        {
          title: "Binlerce Farsça Soru",
          text: "Çeşitli konularda geniş Farsça soru bankası; genel bilgiden her zevke göre konulu sorulara kadar.",
        },
        {
          title: "Şans Çarkı",
          text: "Şans çarkı oyunun ortasına ödüller ve dönüşler katar; bittiği görünen düello yeniden kazanılabilir hale gelir.",
        },
        {
          title: "Haftalık Lig",
          text: "Düelloları kazanarak puan toplayın ve haftalık lig tablosunda yükselin; her hafta rekabetin taze bir sezonu başlar.",
        },
        {
          title: "Her Zevke Göre Sorular",
          text: "Tarihten ve spordan bilime ve eğlenceye; çeşitli sorular sayesinde herkes bir konuda güçlüdür.",
        },
        {
          title: "Hızlı Farsça Arayüz",
          text: "Menüler ve oyun tamamen Farsçadır; düellolar kısa ve canlıdır — günün kısa molaları için ideal.",
        },
      ],
      audiences: [
        "Bilgi yarışması ve quiz oyunu severler",
        "Arkadaşlarla iki kişilik oyun isteyenler",
        "Rekabetçi ve lig tutkunu oyuncular",
        "Grup halinde Farsça oyun için aileler",
      ],
      faqs: [
        {
          question: "Duel oyunu nedir?",
          answer:
            "Duel, Android için Farsça iki kişilik bir quiz oyunudur; siz ve rakibiniz binlerce Farsça soru üzerinde yarışırsınız, şans çarkı maça heyecan katar ve düello sonuçları haftalık ligde toplanır.",
        },
        {
          question: "Oyunun soruları hangi konuları kapsıyor?",
          answer:
            "Duel'in soru bankası çeşitli konularda binlerce Farsça soru içerir; sorular hem genel olacak hem de farklı zevklere sahip oyuncular için ilgi çekici olacak şekilde seçilmiştir.",
        },
        {
          question: "Haftalık lig nasıl çalışır?",
          answer:
            "Düelloları kazanarak puan toplar ve haftalık lig tablosunda yükselirsiniz; her hafta rekabetin yeni bir turu başlar ve geçen haftadan daha iyi bir sıraya ulaşabilirsiniz.",
        },
        {
          question: "Duel'i nereden indirebilirim?",
          answer:
            "İndirme Cafe Bazaar üzerinden yapılır; bu sayfadaki “Cafe Bazaar'dan İndir” düğmesi sizi oyunun sayfasına (cafebazaar.ir/app/ir.parsiquiz.game) götürür.",
        },
      ],
      primaryKeyword: "Duel quiz oyunu",
    },
    novaFusion: {
      title: "Nova — Kozmik Füzyon Reaktörü",
      shortTitle: "Nova (Kozmik Füzyon)",
      badge: "Uzay Bulmaca Oyunu",
      tagline: "Düşen gök cisimlerini dizin, füzyon yapın ve kendi galaksinizi aydınlatın!",
      description:
        "Nova bir uzay bulmaca oyunudur: düşen gök cisimlerini yan yana dizin, füzyon reaksiyonlarını zincirleyin ve kendi galaksinizi adım adım aydınlatın.",
      features: [
        "Düşen cisimleri dizme ve füzyon yapma",
        "Daha büyük puanlar için kozmik zincir reaksiyonlar",
        "Kişisel galaksinizi adım adım aydınlatma",
        "Füzyon mantığıyla çeşitli bulmacalar",
        "Sakin, odaklanmaya uygun uzay atmosferi",
        "Kolay başlangıç, artan stratejik derinlik",
      ],
      cta: "Cafe Bazaar'dan İndir",
      seoTitle:
        "Nova Android İndir | Kozmik Füzyon Reaktörü — Cafe Bazaar'da Uzay Bulmacası",
      seoDescription:
        "Nova (Kozmik Füzyon Reaktörü): düşen gök cisimlerini dizin, füzyon yapın ve galaksinizi aydınlatın — bu uzay bulmacasını Cafe Bazaar'dan indirin.",
      h1: "Nova — Kozmik Füzyon Reaktörü Bulmaca Oyunu",
      intro: [
        "Nova, Android için bir uzay bulmaca oyunudur; içinde kozmik bir füzyon reaktörünü yönetirsiniz: gök cisimleri yukarıdan düşer ve siz füzyon reaksiyonu oluşması için onları akıllıca yan yana dizmelisiniz. Her füzyon enerji salar ve bir reaksiyon zincirini başlatabilir.",
        "Ne kadar iyi oynarsanız, kişisel galaksiniz o kadar çok aydınlanır; galaksiyi adım adım aydınlatmak ilerlemeyi somut ve tatmin edici kılar. Nova hem sakin, odaklanmaya uygun bir oyun olabilir hem de daha büyük reaksiyon zincirleri için planlamayla ciddi bir stratejik bulmaca.",
        "Nova, JS Doulp stüdyosunun (JSDevelop'un oyun markası) oyunudur ve Cafe Bazaar'da mevcuttur; uzay temalı, zincir temelli oynanışlı bulmacaları seviyorsanız Nova'yı deneyin.",
      ],
      featuresDetailed: [
        {
          title: "Düşen Cisimleri Dizme",
          text: "Gök cisimleri yukarıdan düşer ve siz reaktördeki yerini seçersiniz; her yerleştirme bir karardır.",
        },
        {
          title: "Füzyon ve Zincir Reaksiyonlar",
          text: "Doğru cisimleri bir araya getirin ki füzyon başlasın; zincirli füzyonlar çok daha fazla puan ve enerji salar.",
        },
        {
          title: "Galaksiyi Aydınlatmak",
          text: "İlerlemeniz, kendi galaksinizin adım adım aydınlanmasına dönüşür; her yanan yıldız oyununuzun izidir.",
        },
        {
          title: "Çeşitli Bulmacalar",
          text: "Füzyon mantığına dayalı çeşitli meydan okumalar; oyun tekrarlamaz ve her bölüm yeni bir dizilim ister.",
        },
        {
          title: "Sakin Kozmik Atmosfer",
          text: "Uzay teması, sakin ritim ve odaklanma; Nova hem zihin dinlenmesi hem de kendinizle rekabet için uygundur.",
        },
        {
          title: "Başlamak Kolay, Ustalaşmak Derin",
          text: "Temel kurallar dakikalar içinde öğrenilir ama büyük füzyon zincirleri kurmak beceri ve planlama ister.",
        },
      ],
      audiences: [
        "Mantık bulmaca oyunu severler",
        "Uzay ve kozmik temaların hayranları",
        "Zincir temelli ve stratejik oyun oyuncuları",
        "Sakin, odaklanmaya uygun oyun isteyenler",
      ],
      faqs: [
        {
          question: "Nova nedir ve nasıl oynanır?",
          answer:
            "Nova, Android için bir uzay bulmaca oyunudur: düşen gök cisimlerini füzyon reaksiyonu oluşacak şekilde yan yana dizersiniz; doğru füzyonlar enerji salar ve galaksiniz adım adım aydınlanır.",
        },
        {
          question: "Nova'da füzyon nedir?",
          answer:
            "Füzyon, doğru cisimleri yan yana dizdiğinizde gerçekleşen reaksiyondur; iyi bir dizilimle füzyonlar zincir halinde devam eder ve çok daha fazla puan ve enerji verir. Zincirleri planlamak Nova'nın temel becerisidir.",
        },
        {
          question: "Galaksiyi aydınlatmak ne demek?",
          answer:
            "Oyundaki ilerlemeniz, kendi galaksinizin adım adım aydınlanması olarak gösterilir; ne kadar iyi oynarsanız galaksiniz o kadar parlak ve tam olur.",
        },
        {
          question: "Nova'yı nereden indirebilirim?",
          answer:
            "İndirme Cafe Bazaar üzerinden yapılır; bu sayfadaki “Cafe Bazaar'dan İndir” düğmesi sizi oyunun sayfasına (cafebazaar.ir/app/ir.galaxygames.nova) götürür.",
        },
      ],
      primaryKeyword: "Nova kozmik füzyon oyunu",
    },
    pezhvak: {
      title: "Pezhvak",
      shortTitle: "Pezhvak",
      badge: "Macera ve Hayatta Kalma Oyunu",
      tagline: "Karanlık okyanusta ekolokasyon sonarı; sinyal gönder, yankıyı yakala ve avcılardan sağ çık!",
      description:
        "Pezhvak, farklı bir ekolokasyon deneyimidir: karanlık okyanusta sonarla sinyal gönderin, dönen yankıdan yolunuzu bulun ve avcılardan sağ çıkın.",
      features: [
        "Tam karanlıkta sonar ve ekolokasyon oynanışı",
        "Dönen yankıdan yolunuzu bulma",
        "Avcılardan kaçma ve okyanusta hayatta kalma",
        "Ses odaklı atmosfer ve özgün bir dünya",
        "Artan zorlukla gergin bölümler",
        "Tipik mobil oyunlardan farklı bir deneyim",
      ],
      cta: "Cafe Bazaar'dan İndir",
      seoTitle:
        "Pezhvak Android İndir | Karanlık Okyanusta Ekolokasyon Sonar Oyunu — Cafe Bazaar",
      seoDescription:
        "Pezhvak: karanlık okyanusta sonarla sinyal gönderin, yankıları yakalayın ve avcılardan sağ çıkın — farklı bir ekolokasyon deneyimi; Cafe Bazaar'dan indirin.",
      h1: "Pezhvak — Karanlık Okyanusta Ekolokasyon Sonar Oyunu",
      intro: [
        "Pezhvak, nadir bir fikir üzerine kurulu Android macera-hayatta kalma oyunudur: sesle görmek. Gözlerin işe yaramadığı kadar karanlık bir okyanusta ekolokasyon sonarıyla sinyal gönderin ve dönen yankıdan yolu, engelleri ve avcıları tespit edin — tıpkı doğada yollarını bulan yunuslar ve balinalar gibi.",
        "Her sonar sinyali bilgi verir ama sizi de ele verebilir; “görmek için sinyal göndermeliyim” ile “çok gönderirsem bulunurum” arasındaki bu gerilim oyunun nabzıdır. Sinyal göndermeli, yankıları yakalamalı ve avcılardan sağ çıkmak için doğru ve zamanında kararlar vermelisiniz.",
        "Pezhvak, JS Doulp stüdyosunun (JSDevelop'un oyun markası) oyunudur ve Cafe Bazaar'da mevcuttur; mobil oyunlar arasında farklı, atmosferik ve gergin bir deneyim arıyorsanız Pezhvak'ı kaçırmayın.",
      ],
      featuresDetailed: [
        {
          title: "Sonar ve Ekolokasyon Oynanışı",
          text: "Okyanusun tam karanlığında sonarla sinyal gönderin; gördüğünüz şey görseller değil, dönen yankıdır.",
        },
        {
          title: "Yankıyla Yol Bulma",
          text: "Yankıların şeklini okuyun: duvar, açık yol mu yoksa avcı mı? Sesin doğru yorumlanması oyunun temel becerisidir.",
        },
        {
          title: "Avcılar ve Hayatta Kalma Gerginliği",
          text: "Okyanusta yalnız değilsiniz; avcılardan kaçmak ve tehlikeyi yönetmek oyunun heyecanını kurar.",
        },
        {
          title: "Atmosfer ve Ses Tasarımı",
          text: "Ses başrolü oynar; tipik hiçbir mobil oyunla kıyaslanamayan atmosferik bir deneyim.",
        },
        {
          title: "Gergin, Yükselen Bölümler",
          text: "Bölümler kademeli baskıyla tasarlanmıştır; her aşama daha iyi sonar kontrolü ve daha hızlı kararlar ister.",
        },
        {
          title: "Özgün Oynanış Fikri",
          text: "Pezhvak, “sesle görmek” adlı nadir mekanik üzerine kuruludur; deneyimli oyuncular için bile taze bir deneyim.",
        },
      ],
      audiences: [
        "Macera ve hayatta kalma oyunu severler",
        "Taze oynanış deneyimi arayan oyuncular",
        "Atmosferik ve gergin oyunların hayranları",
        "Deniz temalı ve ses odaklı oyun severler",
      ],
      faqs: [
        {
          question: "Pezhvak oyunu nedir?",
          answer:
            "Pezhvak, Android için bir macera-hayatta kalma oyunudur; karanlık okyanusta ekolokasyon sonarıyla sinyal gönderir, dönen yankıdan yolu ve tehlikeleri tespit edersiniz ve avcılardan sağ çıkarsınız.",
        },
        {
          question: "Pezhvak'ta sonar mekanikleri nasıl çalışır?",
          answer:
            "Karanlıkta hiçbir şey görmüyorsunuz ve yalnızca sonar sinyallerinden yankı alıyorsunuz; yankıların şekli ve zamanlaması, nerede duvar olduğu, nerede açık yol olduğu ve avcının ne zaman yaklaştığını söyler. Sinyalleri yönetmek hayatta kalmanın anahtarıdır.",
        },
        {
          question: "Pezhvak tipik mobil oyunlardan nasıl farklıdır?",
          answer:
            "Pezhvak, “sesle görmek” fikri üzerine kuruludur; karmaşık grafikler yerine karanlık ve ses oyunu ilerletir. Bu özgün fikir, Pezhvak'ı Android oyunları arasında farklı bir deneyime dönüştürür.",
        },
        {
          question: "Pezhvak'ı nereden indirebilirim?",
          answer:
            "İndirme Cafe Bazaar üzerinden yapılır; bu sayfadaki “Cafe Bazaar'dan İndir” düğmesi sizi oyunun sayfasına (cafebazaar.ir/app/ir.pezhvak.game) götürür.",
        },
      ],
      primaryKeyword: "Pezhvak oyunu",
    },
  },
};

export default tr;
