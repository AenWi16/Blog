import { SiteData } from '../types';

export const DEFAULT_SITE_DATA: SiteData = {
  profile: {
    name: 'Deniz Aras',
    kicker: 'Kişisel Blog · İstanbul',
    heroTitle: 'Siyah ve beyazın arasındaki sessiz düşünce.',
    heroLead:
      'Merhaba, ben Deniz. Tasarım, yazılım, sokak fotoğrafçılığı ve gündelik hayat üzerine sade notlar biriktirdiğim kişisel alanıma hoş geldin. Burada gürültüden uzak, yalnızca düşünceye ve forma odaklanan yazılar paylaşıyorum.',
    portraitUrl: '/src/assets/images/portrait_editorial_bw_1796885800250.jpg',
    portraitCaption: 'Portre · Doğal Pencere Işığı, 35mm Monokrom',
    aboutHeading: 'Az olanın netliğine inanan bir tasarımcı ve yazar.',
    aboutParagraphs: [
      'Dijital ürünler tasarlarken ve kod yazarken beni en çok heyecanlandıran şey, fazlalıkları attıktan sonra geriye kalan o yalın yapı oluyor. Renklerin ve karmaşık süslemelerin dikkat dağıtmadığı monokrom bir estetik, hem düşüncelerimi hem de ürettiğim işleri daha dürüst kılıyor.',
      'Günümün büyük bölümü arayüz mimarisi kurmakla, uzun yürüyüşlerde siyah beyaz kareler yakalamakla ve akşamları defterime kısa denemeler düşmekle geçiyor. Bu sayfa; hem düşüncelerimin arşivi hem de benimle doğrudan iletişim kurabileceğin açık bir vitrin.',
    ],
    disciplines: [
      {
        index: '01',
        title: 'Arayüz & Ürün Tasarımı',
        detail: 'Tipografi odaklı, erişilebilir ve zamansız dijital deneyimler kurguluyorum.',
      },
      {
        index: '02',
        title: 'Monokrom Fotoğrafçılık',
        detail: 'Işık, gölge ve şehir geometrisini yüksek kontrastlı 35mm karelerde belgeliyorum.',
      },
      {
        index: '03',
        title: 'Denemeler & Notlar',
        detail: 'Üretkenlik kültürü, sade yaşam ve teknoloji etiği üzerine uzun soluklu yazılar yazıyorum.',
      },
    ],
    facts: [
      { value: '18+', label: 'Yayınlanan Yazı' },
      { value: '04 Yıl', label: 'Kesintisiz Günlük' },
      { value: 'İstanbul', label: 'Yaşam & Üretim' },
      { value: 'Siyah & Beyaz', label: 'Görsel Dil' },
    ],
    metaDetails: [
      { term: 'Odak Alanı', detail: 'Tasarım Sistemleri, Front-End Mühendisliği, Editoryal Yazarlık' },
      { term: 'Kullandığım Araçlar', detail: 'TypeScript, React, Figma, Leica Monochrom, Dolma Kalem' },
      { term: 'Şu Sıra Okuduklarım', detail: 'Şeylerin Tasarımı · Görme Biçimleri · Wabi-Sabi Notları' },
      { term: 'İş Birliği & İletişim', detail: 'Seçili ürün danışmanlığı ve editoryal projelere açığım' },
    ],
  },
  posts: [
    {
      id: 'gurultusuz-arayuzler',
      title: 'Gürültüsüz Arayüzler ve Monokrom Düşünme',
      category: 'Tasarım',
      date: '04 Aralık 2026',
      readTime: '6 dk okuma',
      featured: true,
      coverImage: '/src/assets/images/blog_architecture_shadow_1796885799521.jpg',
      imageCaption: 'Şek. 1 — Brütalist beton yüzeyde keskin güneş ve gölge dengesi.',
      excerpt:
        'Bir ekrandaki her rengi çıkardığınızda geriye sadece tipografi, boşluk ve hiyerarşi kalır. İyi tasarım kendini renklerle değil, kurduğu sessiz düzenle belli eder.',
      pullQuote:
        'Renkleri susturduğunuz an, harflerin ağırlığı ve boşluğun nefesi gerçek anlamını kazanır.',
      content: [
        'Modern dijital ürünlerin büyük bölümü kullanıcının dikkatini çekmek için sürekli bağırıyor. Parlak bildirimler, hareketli rozetler ve üst üste binen renkli katmanlar arasında asıl içerik çoğu zaman kayboluyor. Oysa bir arayüzü siyah ve beyazın kesin sınırlarına hapsettiğinizde, tasarımın bütün zayıflıkları hemen ortaya çıkar.',
        'Monokrom çalışmak bir kısıtlama değil, bir netlik testidir. Eğer bir başlık rengi olmadan da hiyerarşi kurabiliyorsanız, eğer ince bir çizgi ve cömert bir boşluk bir kartın görevini tek başına üstlenebiliyorsa, kurduğunuz yapı gerçekten sağlamdır.',
        'Mimari fotoğrafta ışık ve gölgenin yaptığı şeyi, ekranda beyaz alan ve tipografi yapar. Kontrast yalnızca estetik bir tercih değildir; okuma hızını, zihinsel yorgunluğu ve kullanıcının sayfada geçirdiği zamanın kalitesini doğrudan belirler.',
        'Kendi projelerimde artık önce her şeyi siyah beyaz tasarlıyorum. Anlam ve akış bu sade çerçevede kusursuz çalıştığında, dışarıdan tek bir vurgu rengine bile çoğu zaman ihtiyaç kalmadığını fark ediyorum.',
      ],
    },
    {
      id: 'sabah-masasi-ritueli',
      title: 'Sabah Masası: Dikkat Dağılmadan Yazmanın Ritüeli',
      category: 'Deneme',
      date: '21 Kasım 2026',
      readTime: '4 dk okuma',
      coverImage: '/src/assets/images/blog_desk_minimal_1796885799693.jpg',
      imageCaption: 'Şek. 2 — Sabahın ilk ışığında keten kaplı defter ve sade çalışma masası.',
      excerpt:
        'Günün ilk kırk beş dakikasını bildirimlere değil, kağıt ve kaleme ayırmak zihinsel berraklığı nasıl değiştiriyor?',
      pullQuote:
        'Yazmak, ne düşündüğünüzü kağıda aktarmak değil; ne düşündüğünüzü yazarken keşfetmektir.',
      content: [
        'Bilgisayar ekranını açmadan önce masada sadece üç nesne bırakmaya çalışıyorum: çizgisiz bir defter, iyi mürekkepli bir kalem ve sade bir kahve. Bu küçük sınır, günün geri kalanındaki hız hissini yavaşlatıyor.',
        'Klavyede yazdığımızda silme tuşu düşünceden daha hızlı çalışır. Daha cümleyi bitirmeden onu yargılar, düzeltir ve törpüleriz. Kağıtta ise mürekkep kalıcıdır; bu yüzden cümleler daha sabırlı ve daha dürüst akar.',
        'Blogumda yayınladığım neredeyse her yazının ilk taslağı bu sabah defterinde doğuyor. Dijital ortama geçtiğimde yalnızca cümleleri ayıklıyor, özünü korumaya özen gösteriyorum.',
      ],
    },
    {
      id: 'yagmur-sonrasi-35mm',
      title: 'Yağmurdan Sonra İstanbul Sokaklarında 35mm',
      category: 'Fotoğraf',
      date: '09 Kasım 2026',
      readTime: '5 dk okuma',
      coverImage: '/src/assets/images/blog_street_rain_1796885799824.jpg',
      imageCaption: 'Şek. 3 — Islak taş zeminde akşam ışığı yansımaları ve yalnız silüet.',
      excerpt:
        'Akşamüstü yağan hafif yağmurun ardından boşalan ara sokaklar, siyah beyaz fotoğrafçılık için en cömert sahneyi kurar.',
      pullQuote:
        'Yağmur, şehrin karmaşasını tek bir ayna yüzeyine dönüştürür.',
      content: [
        'Şehir gündüzleri fazla kalabalık ve fazla hızlıdır. Ama akşam saatlerinde ince bir yağmur geçip gittiğinde, kaldırım taşları sokak lambalarının ışığını tutmaya başlar ve her köşe doğal bir karanlık odaya dönüşür.',
        'Yanımda yalnızca tek bir 35mm lens taşırım. Zoom yapmak yerine adım atmayı, kadrajı beklemek yerine sahnenin içine yürümeyi severim. Siyah beyaz çektiğinizde kıyafetlerin renkleri kaybolur; geriye sadece yürüyüşün ritmi, duruş ve ışık kalır.',
        'Bu serideki karelerin tamamını tek bir akşam yürüyüşünde, acele etmeden bekleyerek yakaladım. Bazen en iyi fotoğraf, deklanşöre basmadığınız ama ışığı izlediğiniz o birkaç dakikanın sonunda gelir.',
      ],
    },
    {
      id: 'analog-gozlem-sanati',
      title: 'Dijital Hız Çağında Analog Gözlem Sanatı',
      category: 'Fotoğraf',
      date: '26 Ekim 2026',
      readTime: '7 dk okuma',
      coverImage: '/src/assets/images/blog_analog_camera_1796885800473.jpg',
      imageCaption: 'Şek. 4 — Metal gövdeli telemetre ve gözlem üzerine bir kitap.',
      excerpt:
        'Otuz altı pozluk bir sınırla dünyaya bakmak, her saniye sınırsız kare çekebilmekten neden daha öğretici?',
      pullQuote:
        'Sınırsızlık bazen görmeyi tembelleştirir; sınırlar ise dikkati keskinleştirir.',
      content: [
        'Telefonlarımızda binlerce fotoğraf taşıyoruz ama kaç tanesine gerçekten ikinci kez dönüp bakıyoruz? Çekmenin maliyeti sıfıra indiğinde, bakmanın ve seçmenin değeri de sessizce aşınıyor.',
        'Analog ya da manuel odaklamalı sade bir gövde elinize aldığınızda tempo değişir. Önce ışığı ölçersiniz, sonra mesafeyi kestirirsiniz ve en sonunda anın olgunlaşmasını beklersiniz. Bir kareye emek verdiğinizde, o an hafızanıza filmden bile daha kalıcı kazınır.',
        'Bu yaklaşım sadece fotoğrafçılıkta değil, web tasarımından kitap okumaya kadar her alanda geçerli: daha az tüketip daha dikkatli gözlemlemek.',
      ],
    },
    {
      id: 'minimal-kodlama-uzun-omur',
      title: 'Minimal Kodlama: Daha Az Bağımlılık, Daha Uzun Ömür',
      category: 'Teknoloji',
      date: '12 Ekim 2026',
      readTime: '5 dk okuma',
      excerpt:
        'Kişisel web sitelerimizi karmaşık sistemlere boğmadan, yıllar boyunca hızlı ve bakımı kolay tutmanın pratik yolları.',
      content: [
        'Bir kişisel blogun amacı okunmaktır. Ziyaretçi sayfanıza girdiğinde megabaytlarca gereksiz betik indirmek yerine, doğrudan düşüncelerinizle ve net bir tipografiyle karşılaşmalıdır.',
        'Temiz HTML semantiği, özenli bir CSS sistemi ve yalnızca gerçekten ihtiyaç duyulan bileşenler; hem geliştirici olarak size huzur verir hem de okuyucuya saygı gösterir.',
      ],
    },
    {
      id: 'bes-kitap-tek-cumle',
      title: 'Okuduğum Beş Kitaptan Kalan Tek Cümlelik Notlar',
      category: 'Deneme',
      date: '29 Eylül 2026',
      readTime: '3 dk okuma',
      excerpt:
        'Son aylarda kenarlarına kurşun kalemle çizdiğim satırlardan süzülen kısa fikirler ve okumaya dair notlar.',
      content: [
        'Bir kitabı bitirdikten haftalar sonra aklımda kalan genellikle koca bölümler değil, sayfa kenarına küçük bir yıldız koyduğum tek bir cümledir.',
        'İyi metinler bize yeni kelimeler öğretmekten çok, zaten hissettiğimiz ama adını koyamadığımız şeylere berrak bir şekil verir. Not tutmanın en sevdiğim yanı da bu: yıllar sonra kendi geçmişinizle konuşabilmek.',
      ],
    },
  ],
  accounts: [
    {
      id: 'instagram',
      platform: 'Instagram',
      handle: '@denizaras.bw',
      url: 'https://instagram.com',
      description: 'Günlük siyah beyaz sokak kareleri ve kısa görsel notlar.',
      copyValue: '@denizaras.bw',
      enabled: true,
    },
    {
      id: 'x',
      platform: 'X (Twitter)',
      handle: '@denizaras',
      url: 'https://x.com',
      description: 'Tasarım, yazılım ve okuma notları üzerine anlık düşünceler.',
      copyValue: '@denizaras',
      enabled: true,
    },
    {
      id: 'github',
      platform: 'GitHub',
      handle: 'github.com/denizaras',
      url: 'https://github.com',
      description: 'Açık kaynak arayüz denemeleri ve minimal web araçları.',
      copyValue: 'https://github.com/denizaras',
      enabled: true,
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      handle: 'in/denizaras',
      url: 'https://linkedin.com',
      description: 'Profesyonel geçmiş, ürün danışmanlığı ve iş birlikleri.',
      copyValue: 'https://linkedin.com/in/denizaras',
      enabled: true,
    },
    {
      id: 'youtube',
      platform: 'YouTube',
      handle: '@denizaras.studio',
      url: 'https://youtube.com',
      description: 'Sessiz çalışma seansları ve fotoğraf yürüyüşü kayıtları.',
      copyValue: '@denizaras.studio',
      enabled: true,
    },
    {
      id: 'email',
      platform: 'E-posta',
      handle: 'merhaba@denizaras.com',
      url: 'mailto:merhaba@denizaras.com',
      description: 'Doğrudan mesajlar, proje fikirleri ve sohbet için.',
      copyValue: 'merhaba@denizaras.com',
      enabled: true,
    },
  ],
};
