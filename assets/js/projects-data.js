/**
 * Selim YILMAZ — Repository & Project Dataset
 * Icon-driven architecture (No heavy screenshot banners, pure high-tech symbols)
 */

const PROJECTS_DATA = [
  {
    id: 'seecore',
    access: {
      title: 'SeeCORE’u denemek ister misiniz?',
      text: 'SeeCORE’a erişim talep üzerine veriliyor. bilgi@selimyilmaz.com adresine kendinizden, kullanacağınız platformlardan ve kullanım amacınızdan kısaca söz edin; size e-postayla dönüş yapayım.',
      form: {
        endpoint: 'https://selimyilmaz.com/api/seecore-talep.php',
        text: 'SeeCORE’a erişim talep üzerine veriliyor. Formu doldurun, size e-postayla dönüş yapayım.',
        platforms: ['Windows', 'macOS', 'Android', 'iOS'],
        email: 'bilgi@selimyilmaz.com',
        mailto: 'mailto:bilgi@selimyilmaz.com?subject=SeeCORE%20deneme%20talebi&body=Merhaba%2C%0A%0ASeeCORE%27u%20denemek%20istiyorum.%0A%0AAd%20soyad%20%2F%20kurum%3A%0AKullanaca%C4%9F%C4%B1m%20platformlar%20(Windows%2C%20macOS%2C%20Android%2C%20iOS)%3A%0AKullan%C4%B1m%20amac%C4%B1m%3A%0A'
      }
    },
    title: 'SeeCORE (Monorepo)',
    category: 'system',
    categoryLabel: 'Sistem & Uzak Masaüstü',
    platforms: ['Windows', 'macOS', 'Android', 'iOS'],
    version: 'v1.0.35',
    status: 'Kurumsal Dağıtım',
    tagline: 'Açık Onaylı, Uçtan Uca Şifreli Uzaktan Destek ve Kontrol Monoreposu',
    description: 'SeeCORE, kendi barındırdığınız TURN/Sinyal sunucusu üzerinde çalışan kurumsal bir uzaktan destek altyapısıdır. Güvenlik duvarları arkasından bile doğrudan WebRTC oturumu kurarak ekran paylaşımı, çift yönlü klavye/fare kontrolü, pano eşitleme ve dosya transferi sağlar.',
    stack: ['C# / .NET 8', 'Swift', 'Flutter / Dart', 'WebRTC', 'Self-Hosted TURN'],
    accent: '#3B82F6',
    iconType: 'image',
    iconSrc: 'assets/img/projects/seecore-icon-1024.png',
    iconBg: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(6, 182, 212, 0.1))',
    highlights: [
      '9 haneli dinamik eşleşme kodu veya doğrudan şifre ile açık onaylı oturum akışı',
      'Windows (.NET 8 tek dosya binary), macOS (Native Swift) ve mobil istemciler',
      'Gecikmesiz WebRTC video akışı ve TLS üzerinden güvenli kontrol kanalı',
      'Tüm platformların tek sunucu ve protokolle haberleştiği monorepo yapısı'
    ]
  },
  {
    id: 'medsee',
    access: {
      title: 'MedSEE’yi yakından görmek ister misiniz?',
      text: 'MedSEE herkese açık değildir. Üniversite hastaneleri erişim talep edebilir; her talep ayrıca değerlendirilir ve olumlu sonuçlanmayabilir. bilgi@selimyilmaz.com adresine kendinizden, kullanacağınız platformlardan ve kullanım amacınızdan kısaca söz edin; size e-postayla dönüş yapayım.',
      form: {
        endpoint: 'https://selimyilmaz.com/api/seecore-talep.php',
        product: 'MedSEE',
        text: 'MedSEE herkese açık değildir. Üniversite hastaneleri erişim talep edebilir; her talep ayrıca değerlendirilir ve olumlu sonuçlanmayabilir. Formu doldurun, size e-postayla dönüş yapayım.',
        platforms: ['Web', 'Android', 'iOS'],
        email: 'bilgi@selimyilmaz.com',
        mailto: 'mailto:bilgi@selimyilmaz.com?subject=MedSEE%20eri%C5%9Fim%20talebi&body=Merhaba%2C%0D%0A%0D%0AMedSEE%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.%0D%0A%0D%0AAd%20soyad%20%2F%20kurum%3A%0D%0AKullanaca%C4%9F%C4%B1m%20platformlar%20(Web%2C%20Android%2C%20iOS)%3A%0D%0AKullan%C4%B1m%20amac%C4%B1m%3A%0D%0A'
      }
    },
    title: 'MedSEE',
    category: 'mobile',
    categoryLabel: 'Sağlık & Karar Destek',
    platforms: ['Web', 'Android', 'iOS'],
    version: 'Web v19.3.3 / Mobil v1.10.1',
    status: 'Talep Üzerine',
    tagline: 'Ek Ödemede Analizden Karara Tüm Süreç Tek Platformda',
    description: 'Üniversite hastaneleri için ek ödeme (döner sermaye teşvik) analizi, kişi borcu tebliği, komisyon gündemi/karar takibi ve performans raporlama platformu. Mobil uygulaması hekim, birim yöneticisi ve komisyon üyeleri içindir.',
    stack: ['PHP 8.2+', 'MySQL / MariaDB', 'Flutter', 'Riverpod', 'Chart.js'],
    accent: '#7C3AED',
    iconType: 'image',
    iconSrc: 'assets/img/projects/medsee-logo.png',
    iconBg: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(6, 182, 212, 0.1))',
    highlights: [
      'Ek ödemenin tüm süreci tek yerde: dönem verileri, hakediş, dağıtım, analiz, komisyon kararı ve tebliğ',
      'Anında hakediş hesabı: ünvan, dönem ve çalışılan güne göre brüt ve net ek ödeme',
      'Simülasyonla geleceği planlayın: hedef bütçeyi girin, yeni katsayıyı ve tüm hakedişleri dağıtımdan önce anlık görün',
      'Kendi raporunu tasarla: 30’dan fazla sütundan serbest seçim, hazır şablonlar, biçimlendirilmiş Excel ve PDF',
      'Akademik performans haritası: klinik ve bilimsel puanlarla birim verimliliği',
      'Gelir–gider dengesi tek ekranda: dönem geliri ile dağıtılan ek ödeme aylık, yıllık veya 5 yıllık; trendi yazıyla yorumlayan özetle',
      'Dönem, kişi ve grup bazlı karşılaştırma: birden fazla kişiyi, birimi veya kadro grubunu aynı grafikte yan yana inceleyin',
      'Dijital komisyon masası: sürükle-bırak gündem, karara dönüştürme, belge çıktısı ve aranabilir karar arşivi',
      'Uçtan uca kişi borcu süreci: fark hesabı, tebliğ, faiz başlangıcı, tahsilat ve yazdırmaya hazır tebliğ tutanağı',
      'Veri aktarımı ve dosya eşleştirme, rol bazlı yetki; mobilde biyometrik kilit ve gizlilik modu'
    ]
  },
  {
    id: 'seedio-prime',
    access: {
      title: 'Teste katılın',
      text: 'SeeDIO Prime şu anda Google Play’de kapalı testte. Katılmak için üç adımı sırayla, aynı Google hesabıyla tamamlayın. İndirme sayfası ilk iki adımdan sonra açılır.',
      steps: [
        { label: 'Google grubuna katılın', url: 'https://groups.google.com/g/seedio-prime-testers' },
        { label: 'Test davetini kabul edin', url: 'https://play.google.com/apps/testing/com.see.seedioprime' },
        { label: 'Google Play’den indirin', url: 'https://play.google.com/store/apps/details?id=com.see.seedioprime' }
      ]
    },
    title: 'SeeDIO PRIME',
    category: 'mobile',
    categoryLabel: 'Mobil & Streaming',
    platforms: ['Android', 'Android TV', 'Android Auto'],
    version: 'v1.42.2',
    status: 'Canlı Yayında',
    tagline: 'Native Kotlin Ses Görselleştiricili Radyo Streaming Platformu',
    description: 'SeeDIO PRIME, dijital radyo ve ses yayıncılığında sıfır kesinti ve donanım ivmelendirmesi sunan yeni nesil bir streaming ekosistemidir. Kotlin platform kanalıyla Flutter arayüzüne bağlanan gerçek zamanlı ses spektrum analizörüne sahiptir.',
    stack: ['Flutter', 'Dart', 'Kotlin Native', 'just_audio', 'audio_service'],
    accent: '#8B5CF6',
    iconType: 'image',
    iconSrc: 'assets/img/projects/seedio-A-çubuk-play-ikon-dark-1024.png',
    iconBg: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(99, 102, 241, 0.1))',
    highlights: [
      'Donanım seviyesinde çalışan gerçek zamanlı Kotlin ses spektrum görselleştiricisi',
      'Android Auto için sürüş güvenliğine uygun sade arayüz kontrolleri',
      'Android TV için uzaktan kumanda D-Pad navigasyon optimizasyonu',
      '17 dilde tam yerelleştirme (i18n) ve 35+ sürümlük kesintisiz geliştirme'
    ]
  },
  {
    id: 'seeiban',
    access: {
      title: 'Teste katılın',
      text: 'SeeIBAN şu anda Google Play’de kapalı testte. Katılmak için üç adımı sırayla, aynı Google hesabıyla tamamlayın. İndirme sayfası ilk iki adımdan sonra açılır.',
      steps: [
        { label: 'Google grubuna katılın', url: 'https://groups.google.com/g/seeiban-testers' },
        { label: 'Test davetini kabul edin', url: 'https://play.google.com/apps/testing/com.see.seeiban' },
        { label: 'Google Play’den indirin', url: 'https://play.google.com/store/apps/details?id=com.see.seeiban' }
      ]
    },
    title: 'SeeIBAN',
    category: 'mobile',
    categoryLabel: 'Fintech & OCR',
    platforms: ['Android'],
    version: 'v1.1.8',
    status: 'Üretimde',
    tagline: 'Kamera OCR Okumalı, MOD-97 Doğrulamalı Akıllı IBAN Cüzdanı',
    description: 'SeeIBAN, IBAN kopyalama ve aktarım hatalarını sıfırlamak için geliştirilmiş offline-first bir cüzdandır. Kamerayı dekonta veya ekrana doğrultmanızla birlikte OCR metni okur, MOD-97 sağlama algoritmasıyla kontrol eder ve banka logosunu otomatik eşler.',
    stack: ['Flutter', 'Google ML Kit', 'SQLite', 'MOD-97 Algorithm'],
    accent: '#F97316',
    iconType: 'image',
    iconSrc: 'assets/img/projects/seeiban-logo.png',
    iconBg: 'linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(234, 88, 12, 0.1))',
    highlights: [
      'Google ML Kit metin tanıma motoruyla kamera ve galeriden anında IBAN yakalama',
      'MOD-97 algoritması ile yanlış numara girişlerini anında tespit etme',
      'Türkiye’deki 25+ bankanın IBAN şablonu ve logolarını otomatik tanıma',
      'Biyometrik kilit korumalı şifreli yerel SQLite veritabanı ve QR cüzdan'
    ]
  },
  {
    id: 'seemap',
    title: 'SeeMAP',
    category: 'mobile',
    categoryLabel: 'Navigasyon & Araç Ekranı',
    platforms: ['Android', 'Android Auto'],
    version: 'v3.1.5',
    status: 'Üretimde',
    tagline: 'Android Auto Entegrasyonlu, Offline-First Akıllı Konum Defteri',
    description: 'Müşteri adresleri, tarla sınırları ve özel koordinatları kategorize ederek saklayan akıllı harita ekosistemidir. Verileri cihazda Hive veritabanında tutarak internetsiz çalışır, Firebase ile yedekler ve Android Auto ile doğrudan araç ekranında navigasyon başlatır.',
    stack: ['Flutter', 'Hive Database', 'Firebase', 'Android Auto Car App Library'],
    accent: '#10B981',
    iconType: 'image',
    iconSrc: 'assets/img/projects/seemap-logo.png',
    iconBg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.1))',
    highlights: [
      'Android Auto konsolu üzerinden kayıtlı konumlara tek tıkla rota başlatma',
      'Offline-First mimari: Hive veritabanı sayesinde internetsiz tam erişim',
      'Firebase Firestore bulut eşitlemesi ile çoklu cihaz desteği',
      'Gelişmiş POI gruplama, özel notlar ve koordinat dışa aktarma'
    ]
  },
  {
    id: 'seesky',
    access: {
      title: 'Teste katılın',
      text: 'SeeSKY şu anda Google Play’de kapalı testte. Katılmak için üç adımı sırayla, aynı Google hesabıyla tamamlayın. İndirme sayfası ilk iki adımdan sonra açılır.',
      steps: [
        { label: 'Google grubuna katılın', url: 'https://groups.google.com/g/seesky' },
        { label: 'Test davetini kabul edin', url: 'https://play.google.com/apps/testing/com.see.seesky' },
        { label: 'Google Play’den indirin', url: 'https://play.google.com/store/apps/details?id=com.see.seesky' }
      ]
    },
    title: 'SeeSKY',
    category: 'mobile',
    categoryLabel: 'Hava Durumu & Mobil',
    platforms: ['Android'],
    version: 'v1.23.3',
    status: 'Üretimde',
    tagline: 'Canlı Gökyüzü Animasyonlu, Akıllı Hava Durumu Platformu',
    description: 'SeeSKY, hava durumu sayı yığınlarını yaşayan bir gökyüzü deneyimine çevirir. Anlık sensör verilerini analiz motoruyla işleyerek kullanıcıya günlük konuşma dilinde özet hazırlar ("şemsiyeni yanına al, öğleden sonra sağanak var").',
    stack: ['Flutter', 'Dart', 'Pirate Weather API', 'Firebase', 'Custom Canvas'],
    accent: '#06B6D4',
    iconType: 'image',
    iconSrc: 'assets/img/projects/seesky-logo.png',
    iconBg: 'linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(8, 145, 178, 0.1))',
    highlights: [
      'Bağlamsal ve doğal dilde kişiselleştirilmiş hava durumu özetleri',
      'Güneş, yağmur, kar, fırtına ve gece durumuna göre canlı akan prosedürel animasyonlar',
      '<50ms yanıt süreli hiper yerel hava sensör verisi',
      '10 farklı dilde dinamik arayüz ve yerelleştirme'
    ]
  }
];
