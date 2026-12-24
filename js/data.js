    /* ==========================================================================
       0. TELEFON VE ÇEVRİMDIŞI TAM UYUMLU GÖMÜLÜ GÖRSEL HARİTASI
          Tek dosya (index.html) olarak telefondan açıldığında da tüm görseller eksiksiz yüklenir.
       ========================================================================== */
    const EMBEDDED_IMAGES = /*__EMBEDDED_IMAGES_START__*/{}/*__EMBEDDED_IMAGES_END__*/;
    const EMBEDDED_VIDEOS = /*__EMBEDDED_VIDEOS_START__*/{}/*__EMBEDDED_VIDEOS_END__*/;
    const EMBEDDED_AUDIO = /*__EMBEDDED_AUDIO_START__*/{}/*__EMBEDDED_AUDIO_END__*/;
    const BLOB_IMAGE_CACHE = {};
    const BLOB_VIDEO_CACHE = {};
    const BLOB_AUDIO_CACHE = {};
    const WEB_AUDIO_BUFFER_CACHE = {};

    function dataUriToArrayBuffer(dataUri) {
      try {
        if (!dataUri) return null;
        const comma = dataUri.indexOf(',');
        if (comma < 0) return null;
        const b64 = dataUri.slice(comma + 1);
        const bin = atob(b64);
        const len = bin.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
        return bytes.buffer;
      } catch (e) {
        return null;
      }
    }

    function dataUriToBlobUrl(dataUri) {
      try {
        if (!dataUri || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') return null;
        const comma = dataUri.indexOf(',');
        if (comma < 0) return null;
        const header = dataUri.slice(0, comma);
        const mimeMatch = header.match(/data:([^;]+)/);
        const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
        const b64 = dataUri.slice(comma + 1);
        const bin = atob(b64);
        const len = bin.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type: mime }));
      } catch (e) {
        return null;
      }
    }

    function videoSrc(path) {
      const dataUri = EMBEDDED_VIDEOS[path];
      if (!dataUri) return path;
      if (!BLOB_VIDEO_CACHE[path]) {
        BLOB_VIDEO_CACHE[path] = dataUriToBlobUrl(dataUri) || dataUri;
      }
      return BLOB_VIDEO_CACHE[path];
    }

    function audioSrc(path) {
      const dataUri = EMBEDDED_AUDIO[path];
      if (!dataUri) return path;
      if (!BLOB_AUDIO_CACHE[path]) {
        BLOB_AUDIO_CACHE[path] = dataUriToBlobUrl(dataUri) || dataUri;
      }
      return BLOB_AUDIO_CACHE[path];
    }

    function normalizeDedeAudioKey(text) {
      return String(text || '')
        .toLocaleLowerCase('tr-TR')
        .replace(/[\u2018\u2019\u201C\u201D'".,;:!?\u2026\u2013\u2014\-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    const DEDE_AUDIO_MAP = {
      'boy boylayıp soy soylayacaktım dilim tutuldu kopuzumun telleri birer birer kopuyor': 'audio/dede_s1_1.mp3',
      'ozanlar türkülerini analar masallarını unutuyor sözler dünyadan çekiliyor yavrularım': 'audio/dede_s1_2.mp3',
      'geldikleri yere dünyanın ucundaki kaf dağı na sözün kaynağı oradadır': 'audio/dede_s1_3.mp3',
      'ben o yolu yürüyemem artık siz gideceksiniz': 'audio/dede_s1_4.mp3',
      'yolu söz bilir her engelde bir söz kazanacaksınız': 'audio/dede_s1_5.mp3',
      'kazandığınız her söz kopuzuma bir tel olacak': 'audio/dede_s1_6.mp3',
      'bu sıradan bir kuş değil zümrüdüanka nın yavrusudur kaf dağı ndan gelmiş yuvasına dadanan ejderhadan kaçarken yaralanmış olmalı onu besleyin yarasını sarın büyürse sizi yuvasına kaf a götürür': 'audio/dede_s2_1.mp3',
      'bu mağara tepegöz ündür bir zamanlar oğuz u kırıp geçiren tepegöz ü basat yiğit alt etmişti şimdi onun soyundan bir başkası yolu tutmuş ama basat ın yolu kılıç yoluydu sizinki söz yolu': 'audio/dede_s3_1.mp3',
      'tepegöz uyuyor ama uykusu hafif basat onun sırrını biliyordu siz de bileceksiniz önce söz ateşini yakın söz çemberi ni tamamlayın': 'audio/dede_s3_2.mp3',
      'basat ın tepegöz le ilk karşılaşmasını dinleyin bazı şeyler açıkça söylenir bazıları sezdirilir tepegöz ün sırrı söylenmeyende saklıdır': 'audio/dede_s5_giris.mp3',
      'basat tepegöz ün karşısına çıktı': 'audio/dede_s5_1.mp3',
      'bir ok attı ok tepegöz ün göğsüne değip ikiye kırıldı': 'audio/dede_s5_2.mp3',
      'bir ok daha attı o da kırıldı': 'audio/dede_s5_3.mp3',
      'tepegöz güldü bir sinek konar gibi oldu dedi': 'audio/dede_s5_4.mp3',
      'gün boyu ne ok işledi ne kılıç': 'audio/dede_s5_5.mp3',
      'akşam olunca tepegöz ocağın başına çöktü': 'audio/dede_s5_6.mp3',
      'ateşin sıcağında başı göğsüne düştü horultusu mağarayı doldurdu yanında kılıç çalınsa duymazdı': 'audio/dede_s5_7.mp3',
      'basat bunu gördü sustu ve ertesi akşamı bekledi': 'audio/dede_s5_8.mp3',
      'ateşi odun değil söz harlar faruk nafiz in san at şiirini hatırlayın her dizenin okurun zihninde uyandırdığı anlamı bulun her doğru söz ateşe bir kor katar': 'audio/dede_s6_giris.mp3',
      'tepegöz uyudu ama kapıyı bırakmadı uykusunda bile geçeni eliyle yoklar onu uyandırmadan geçmeniz gerek': 'audio/dede_s7_1.mp3',
      'bir koçun postuna büründü sürünün arasına karıştı tepegöz kapıda her koyunu eliyle yokladı basat ı fark etmedi': 'audio/dede_s7_2.mp3',
      'tepegöz ün eli sözden anlar edebî söz ağır ve süslüdür gündelik söz yalın her sözü doğru kapıdan geçirin ki sürü ürkmesin sürü sessizce geçerse siz de geçersiniz': 'audio/dede_s8_1.mp3',
      'kopuzuma ilk tel bağlandı yavrularım bir söz kazandınız şimdi o sözü deftere yazın ki yol unutmasın': 'audio/dede_s9_1.mp3',
      'tepegöz ün kapısından söz geçirdi yolun ötesinde canını bir şişede saklayan bir dev var ama önce dinlenin': 'audio/dede_s10_1.mp3'
    };

    const AYAZ_AUDIO_MAP = {
      'kaf dağı masallarda bile uzak yolu bilen yok ki': 'audio/ayaz_s1_1.mp3',
      'mağaranın ağzındaki oklar kırılmış biri bizden önce denemiş': 'audio/ayaz_s3_1.mp3',
      'uyuyunca dünyayı duymuyor geçmek için tek şansımız bu': 'audio/ayaz_s5_1.mp3',
      'basat nasıl çıkmıştı dede': 'audio/ayaz_s7_1.mp3'
    };

    const BENGU_AUDIO_MAP = {
      'sözler nereye gidiyor dede': 'audio/bengu_s1_1.mp3',
      'ozan sözü tartmadan kılıca davranma derdi önce sözü tartalım': 'audio/bengu_s3_1.mp3',
      'hikâye söylemiyor ama sezdiriyor tepegöz ün zayıf anı uykusu ateşi harlama zamanı': 'audio/bengu_s5_1.mp3',
      'basat nasıl çıkmıştı dede': 'audio/bengu_s7_1.mp3'
    };

    function getDedeAudioPath(text) {
      return DEDE_AUDIO_MAP[normalizeDedeAudioKey(text)] || null;
    }

    function getCharacterAudioPath(role, text) {
      const key = normalizeDedeAudioKey(text);
      if (role === 'dede') return DEDE_AUDIO_MAP[key] || null;
      if (role === 'ayaz') return AYAZ_AUDIO_MAP[key] || null;
      if (role === 'bengu') return BENGU_AUDIO_MAP[key] || null;
      return null;
    }

    function imgSrc(path) {
      const dataUri = EMBEDDED_IMAGES[path];
      if (!dataUri) return path;
      if (!BLOB_IMAGE_CACHE[path]) {
        BLOB_IMAGE_CACHE[path] = dataUriToBlobUrl(dataUri) || dataUri;
      }
      return BLOB_IMAGE_CACHE[path];
    }

    /* Otomatik 3 katmanlı mobil kurtarma: blob: -> data: -> images/... */
    document.addEventListener('error', (e) => {
      const el = e && e.target;
      if (!el || el.tagName !== 'IMG') return;
      const origPath = el.getAttribute('data-orig-src');
      if (!origPath) return;
      const step = parseInt(el.getAttribute('data-fb-step') || '0', 10);
      if (step === 0 && EMBEDDED_IMAGES[origPath]) {
        el.setAttribute('data-fb-step', '1');
        el.src = EMBEDDED_IMAGES[origPath];
      } else if (step === 1) {
        el.setAttribute('data-fb-step', '2');
        el.src = origPath;
      }
    }, true);

    function hydrateEmbeddedImages(root) {
      const scope = root || document;
      const imgs = scope.querySelectorAll ? scope.querySelectorAll('img[data-orig-src], img[src]') : [];
      for (let i = 0; i < imgs.length; i++) {
        const img = imgs[i];
        const raw = img.getAttribute('data-orig-src') || img.getAttribute('src');
        if (raw) {
          if (EMBEDDED_IMAGES[raw]) {
            img.setAttribute('data-orig-src', raw);
          }
          const resolved = imgSrc(raw);
          if (img.getAttribute('src') !== resolved) {
            img.src = resolved;
          }
        }
        img.removeAttribute('loading');
      }
    }

    /* ==========================================================================
       1. SENARYO VERİLERİ — 9.01_Kaf Dağı Yolcuları (Giriş ve Tepegöz)
          Senaryo Kodu: YEGITEK26TDE0901__
       ========================================================================== */
    const VIEWS = [
      { id: 1, group: 'root', label: 'Giriş', ey01: 'Kaf Dağı Yolcuları / Giriş', trackable: true },
      { id: 2, group: 'root', label: 'Yol Arkadaşı', ey01: 'Kaf Dağı Yolcuları / Yol Arkadaşı', trackable: true },
      { id: 3, group: 'level1', label: 'Mağaranın Önü', ey01: 'Tepegöz / Mağaranın Önü', trackable: true },
      { id: 4, group: 'level1', label: 'Söz Çemberi', ey01: 'Tepegöz / Söz Çemberi', trackable: true },
      { id: 5, group: 'level1', label: 'Zayıf Yer', ey01: 'Tepegöz / Zayıf Yer', trackable: true },
      { id: 6, group: 'level1', label: 'Ateşi Harla', ey01: 'Tepegöz / Ateşi Harla', trackable: true },
      { id: 7, group: 'level1', label: 'Derin Uyku', ey01: 'Tepegöz / Derin Uyku', trackable: true },
      { id: 8, group: 'level1', label: 'Postla Çık', ey01: 'Tepegöz / Postla Çık', trackable: true },
      { id: 9, group: 'root', label: 'Yolculuk Defteri', ey01: 'Yolculuk Defteri', trackable: true },
      { id: 10, group: 'root', label: 'Defter Sayfası', ey01: 'Yolculuk Defteri / Tepegöz', trackable: false },
      { id: 11, group: 'root', label: 'Oyun Özeti', ey01: 'Oyun Özeti', trackable: false }
    ];

    const JOURNEY_LEVELS = [
      { code: 'Durak 1', title: 'Tepegöz', theme: 'Sözün İnceliği', status: 'active' },
      { code: 'Durak 2', title: 'Dev ve Şişedeki Can', theme: 'Anlam Arayışı', status: 'upcoming' },
      { code: 'Durak 3', title: 'Yedi Başlı Ejderha', theme: 'Anlamın Yapı Taşları', status: 'upcoming' },
      { code: 'Durak 4', title: 'Ergenekon’dan Çıkış', theme: 'Dilin Zenginliği', status: 'upcoming' },
      { code: 'Final', title: 'Kaf Dağı', theme: 'Dört Tema · Anlatı', status: 'upcoming' }
    ];

    /* GÖRÜNÜM 4 — SÖZ ÇEMBERİ: SET 1 (Senaryodaki 10 madde birebir) */
    const WHEEL_SET_1 = [
      {
        id: 'w1_a', letter: 'A', concept: 'açık ileti',
        def: 'Sanatçının duygu, düşünce ve hayallerini doğrudan ve net biçimde okura aktaran ileti.',
        hint: 'Okurun yorum yapmasına gerek bırakmaz; söylenmek isteneni olduğu gibi verir.',
        answers: ['açık ileti', 'açık'],
        options: ['açık ileti', 'örtük ileti', 'edebî dil']
      },
      {
        id: 'w1_c', letter: 'Ç', concept: 'çağrışım',
        def: 'Bir sözün okurun zihninde uyandırdığı başka duygu, düşünce ve hayaller.',
        hint: 'Aynı dizeyi okuyan iki kişinin zihninde farklı olabilir.',
        answers: ['çağrışım'],
        options: ['çağrışım', 'kurmaca', 'sembol']
      },
      {
        id: 'w1_e', letter: 'E', concept: 'edebî dil',
        def: 'Sanatçıların sözcükleri kendilerine özgü biçimde, çok anlamlı bir yapıda kullandığı dil.',
        hint: 'Şiirlerde ve hikâyelerde karşınıza çıkar; günlük dilin karşıtı olarak anılır.',
        answers: ['edebî dil', 'edebi dil'],
        options: ['edebî dil', 'günlük dil', 'açık ileti']
      },
      {
        id: 'w1_g', letter: 'G', concept: 'günlük dil',
        def: 'İnsanların gündelik iletişimde kullandığı, anlamı çoğunlukla doğrudan olan dil.',
        hint: 'Çarşıda, evde, okulda konuşurken kullandığımız dil.',
        answers: ['günlük dil', 'gündelik dil'],
        options: ['günlük dil', 'edebî dil', 'hayal gücü']
      },
      {
        id: 'w1_h', letter: 'H', concept: 'hayal gücü',
        def: 'Sanatçının gerçekte olmayanı zihninde canlandırıp kurgulama yeteneği.',
        hint: 'Bulutlarda ejderha görmenizi sağlayan yetenek.',
        answers: ['hayal gücü'],
        options: ['hayal gücü', 'yaratıcılık', 'çağrışım']
      },
      {
        id: 'w1_i', letter: 'İ', concept: 'imge',
        def: 'Sanatçının sözcüklere yeni anlamlar yüklemesiyle ortaya çıkan, zihinde canlanan görüntü.',
        hint: 'Şiirde “binbir bahar” sözü buna örnektir.',
        answers: ['imge'],
        options: ['imge', 'sembol', 'kurmaca']
      },
      {
        id: 'w1_k', letter: 'K', concept: 'kurmaca',
        def: 'Dış dünyadaki gerçekliğin sanatçının süzgecinden geçirilerek yeniden oluşturulması; edebî metinlerin temel özelliği.',
        hint: 'Edebî metinler bu yüzden “… metinler” olarak anılır.',
        answers: ['kurmaca', 'kurmaca metin'],
        options: ['kurmaca', 'çağrışım', 'yaratıcılık']
      },
      {
        id: 'w1_o', letter: 'Ö', concept: 'örtük ileti',
        def: 'Sanatçının doğrudan söylemeyip okura sezdirdiği, okurun çıkarımda bulunmasını gerektiren ileti.',
        hint: 'Okurdan satır aralarını okumasını ister.',
        answers: ['örtük ileti', 'örtük'],
        options: ['örtük ileti', 'açık ileti', 'imge']
      },
      {
        id: 'w1_s', letter: 'S', concept: 'sembol',
        def: 'Soyut bir kavramı, duyguyu ya da anlayışı temsil eden somut nesne veya işarettir.',
        hint: 'Güvercinin barışı karşılaması gibi.',
        answers: ['sembol', 'simge'],
        options: ['sembol', 'imge', 'çağrışım']
      },
      {
        id: 'w1_y', letter: 'Y', concept: 'yaratıcılık',
        def: 'Var olandan yeni ve özgün bir şey ortaya koyabilme gücü.',
        hint: 'Sanatçının taklit etmek yerine yeni bir şey yaratması.',
        answers: ['yaratıcılık'],
        options: ['yaratıcılık', 'hayal gücü', 'kurmaca']
      }
    ];

    /* GÖRÜNÜM 5 — ZAYIF YER (Açık / Örtük İleti — Tepegöz'ün derin uykusu) */
    const G5_DATA = {
      1: {
        title: 'Basat’ın Tepegöz’le İlk Karşılaşması',
        sentences: [
          'Basat, Tepegöz’ün karşısına çıktı.',
          'Bir ok attı; ok, Tepegöz’ün göğsüne değip ikiye kırıldı.',
          'Bir ok daha attı, o da kırıldı.',
          'Tepegöz güldü: “Bir sinek konar gibi oldu.” dedi.',
          'Gün boyu ne ok işledi ne kılıç.',
          'Akşam olunca Tepegöz ocağın başına çöktü.',
          'Ateşin sıcağında başı göğsüne düştü, horultusu mağarayı doldurdu; yanında kılıç çalınsa duymazdı.',
          'Basat bunu gördü, sustu ve ertesi akşamı bekledi.'
        ],
        explanation: 'Okların kırılması ve Tepegöz’ün akşam ocağın başına çökmesi hikâyede açıkça söylenmiştir. Tepegöz’ün tek zayıf anının derin uykusu olduğu ve Basat’ın bir sonraki adımını buna göre planladığı ise söylenmez, sezdirilir. Bunlar hikâyenin örtük iletileridir; okurun çıkarım yapmasını gerektirir.',
        cards: [
          {
            id: 'c1', text: 'Basat’ın okları Tepegöz’e değince kırıldı.', category: 'acik', concept: 'açık ileti',
            hint: 'Bu bilgi hikâyede doğrudan söyleniyor mu, yoksa siz mi çıkarıyorsunuz?'
          },
          {
            id: 'c2', text: 'Tepegöz’ün tek zayıf anı, ocak başındaki derin uykusudur.', category: 'ortuk', concept: 'örtük ileti',
            hint: 'Hikâye bunu söylüyor mu, yoksa horultudan ve “yanında kılıç çalınsa duymazdı” sözünden siz mi çıkarıyorsunuz?'
          },
          {
            id: 'c3', text: 'Tepegöz akşam ocağın başına çöktü.', category: 'acik', concept: 'açık ileti',
            hint: 'Hikâyede bu cümle geçiyor mu? Sözcüklere bakınız.'
          },
          {
            id: 'c4', text: 'Basat, bir sonraki adımını Tepegöz’ün uykusuna göre planladı.', category: 'ortuk', concept: 'örtük ileti',
            hint: 'Basat planını söylüyor mu? “Sustu ve ertesi akşamı bekledi.” cümlesi size ne sezdiriyor?'
          }
        ]
      }
    };

    /* GÖRÜNÜM 6 — ATEŞİ HARLA (San'at Şiiri İmge Eşleştirme + Sembol Sorusu) */
    const G6_VERSES = [
      { id: 'v1', verse: '“Bizim diyarımız da binbir bahârı saklar!”', answer: 'Anadolu, sayısız güzelliği barındıran bir yerdir.' },
      { id: 'v2', verse: '“İncinir düz caddede dağda gezen ayaklar.”', answer: 'Kendi toprağının ruhuyla yetişen insan, yabancı bir sanat anlayışında rahat edemez.' },
      { id: 'v3', verse: '“Görünce bir köylünün kıvrılmayan belini...”', answer: 'Anadolu insanının yılmayan, onurlu duruşu şaire sanat zevki verir.' },
      { id: 'v4', verse: '“Yazılmamış bir destan gibi Anadolu’muz.”', answer: 'Anadolu, sanatçının işlemesini bekleyen zengin bir kaynaktır.' }
    ];

    const G6_TILES = [
      'Anadolu, sanatçının işlemesini bekleyen zengin bir kaynaktır.',
      'Şair, şehirdeki geniş caddeleri över.',
      'Anadolu, sayısız güzelliği barındıran bir yerdir.',
      'Kendi toprağının ruhuyla yetişen insan, yabancı bir sanat anlayışında rahat edemez.',
      'Şair, Anadolu’dan uzak bir şehre taşınmak ister.',
      'Anadolu insanının yılmayan, onurlu duruşu şaire sanat zevki verir.'
    ];

    const G6_MATCH_HINT = 'Dizedeki sözcüğe sözlük anlamıyla değil, şairin ona yüklediği yeni anlamla bakınız. “Bahar”, “cadde”, “destan” burada neyi anlatıyor?';
    const G6_MATCH_EXPLAIN = 'Şair, “binbir bahar”, “düz cadde”, “dağda gezen ayaklar” ve “yazılmamış destan” gibi sözlere yeni anlamlar yükler. Böylece imgeler ortaya çıkar: Bahar güzelliği, düz cadde yabancı sanat anlayışını, dağda gezen ayaklar Anadolu’nun ruhuyla yetişen insanı, yazılmamış destan da Anadolu’nun işlenmeyi bekleyen zenginliğini anlatır.';

    const G6_MCQ = {
      question: 'Şiirde “sen” ve “biz” arasında kurulan karşıtlık neyi sembolize eder?',
      hint: '“Sen” kubbede mozaik arar, orkestra sesinden ürperir, yabancı bir şehirde heykel seyreder. “Biz” ise sülüs yazıdan, çiniden, zeybekten heyecan duyar. İki tarafı ayıran şey nedir?',
      explain: '“Sen”, sanatı yabancı kaynaklarda arayan anlayışı; “biz” ise Anadolu’nun insanından, toprağından ve geleneğinden beslenen anlayışı sembolize eder. Şiirin son dizesindeki “Ayrılıyor yolumuz!” ifadesi, bu iki anlayışın birbirinden ayrıldığını açıkça söyler.',
      options: [
        { key: 'A', text: 'Şehirde yaşayanlarla köyde yaşayanlar arasındaki geçim farkını', correct: false },
        { key: 'B', text: 'Batı’nın sanat anlayışıyla Anadolu’ya dayanan sanat anlayışı arasındaki ayrılığı', correct: true },
        { key: 'C', text: 'İki arkadaş arasındaki kişisel bir küslüğü', correct: false },
        { key: 'D', text: 'Yaşlı ve genç kuşak arasındaki çatışmayı', correct: false },
        { key: 'E', text: 'Müzik ile resim sanatları arasındaki farkı', correct: false }
      ]
    };

    /* GÖRÜNÜM 8 — POSTLA ÇIK (Edebî Dil & Günlük Dil) */
    const G8_CARDS = [
      { id: 'g8_2', text: 'Bizim diyarımız da binbir bahârı saklar!', category: 'edebi', concept: 'edebî dil' },
      { id: 'g8_6', text: 'Yazılmamış bir destan gibi Anadolu’muz.', category: 'edebi', concept: 'edebî dil' },
      { id: 'g8_3', text: 'Zeybek oyuncusu dizini yere vurarak oynadı.', category: 'gunluk', concept: 'günlük dil' },
      { id: 'g8_1', text: 'Anadolu’da görülecek pek çok güzel yer vardır.', category: 'gunluk', concept: 'günlük dil' },
      { id: 'g8_4', text: 'Toprağa diz vuruşu dağ gibi bir zeybeğin.', category: 'edebi', concept: 'edebî dil' },
      { id: 'g8_5', text: 'Anadolu’nun tarihi ve kültürü çok zengindir.', category: 'gunluk', concept: 'günlük dil' }
    ];
    const G8_HINT = 'Cümledeki sözcükler sözlük anlamlarıyla mı kullanılmış, yoksa onlara yeni anlamlar mı yüklenmiş? Bir benzetme ya da imge var mı?';
    const G8_EXPLAIN = 'Günlük dildeki üç cümle, edebî dildeki dizelerin yalın karşılığıdır. Günlük dilde sözcükler çoğunlukla sözlük anlamlarıyla, bilgi vermek için kullanılır. Edebî dilde ise “binbir bahar”, “dağ gibi zeybek”, “yazılmamış destan” gibi imge ve benzetmelerle anlam zenginleşir; söz okurda duygu ve çağrışım uyandırır.';

    /* Kavram Sözlüğü (Görünüm 10'da yalnızca ilk denemede yanlış yapılan kavramları açıklamak için) */
    const CONCEPT_GLOSSARY = {
      'açık ileti': 'Sanatçının duygu, düşünce ve hayallerini doğrudan ve net biçimde okura aktardığı iletidir.',
      'örtük ileti': 'Doğrudan söylenmeyip okura sezdirilen, okurun çıkarım yapmasını gerektiren iletidir.',
      'çağrışım': 'Bir sözün okurun zihninde uyandırdığı başka duygu, düşünce ve hayallerdir.',
      'edebî dil': 'Sözcüklerin çok anlamlı, imgeli ve estetik bir etki oluşturacak biçimde kullanıldığı dildir.',
      'günlük dil': 'Gündelik iletişimde kullanılan, sözcüklerin çoğunlukla doğrudan anlamlarıyla yer aldığı dildir.',
      'hayal gücü': 'Sanatçının gerçekte olmayanı zihninde canlandırıp kurgulama yeteneğidir.',
      'imge': 'Sanatçının sözcüklere yeni anlamlar yüklemesiyle zihinde canlanan özgün görüntüdür.',
      'kurmaca': 'Dış dünyadaki gerçekliğin sanatçının süzgecinden geçirilerek yeniden oluşturulmasıdır.',
      'sembol': 'Soyut bir kavramı, duyguyu ya da anlayışı temsil eden somut nesne veya işarettir.',
      'yaratıcılık': 'Var olandan hareketle yeni ve özgün bir eser ortaya koyabilme gücüdür.',
      'gerçeklik': 'Dış dünyada var olan ve edebî metnin dönüştürerek yola çıktığı yaşamdır.',
      'söz varlığı': 'Bir dildeki ya da eserdeki sözcük, deyim ve anlatım kalıplarının bütünüdür.',
      'sürükleyicilik': 'Metnin okurun merakını canlı tutarak okuma isteği uyandırma özelliğidir.'
    };

    /* ==========================================================================
       2. UYGULAMA DURUMU & EBA / SCORM KALICILIK KÖPRÜSÜ
       ========================================================================== */
    const STORAGE_KEY = 'eba_kaf_dagi_yolculari_l1_v2';
    const A11Y_KEY = 'eba_kaf_dagi_yolculari_a11y_v1';

    function createInitialState() {
      return {
        currentView: 1,
        maxUnlockedView: 1,
        hasOpenedOnce: false,
        character: 'bengu', // 'bengu' | 'ayaz'
        characterChosen: false,
        hasCompletedOnce: false,
        teacherUnlockAll: false,
        ebaCompletedSent: false,
        completedViews: {},
        viewedIntro: false,
        viewedCaveFront: false,
        viewedCinematic: false,

        g4: {
          currentIdx: 0,
          queue: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
          statuses: {},      // id -> 'first' | 'second' | 'missed' | 'passed'
          attempts: {},      // id -> metin kutusu yanlış deneme sayısı
          wrongOptions: {},  // id -> seçenekler modunda denenen yanlış şıklar
          easyMode: false,
          lastFeedback: null,
          done: false
        },
        g5: {
          placed: {},        // cardId -> 'acik' | 'ortuk'
          attempts: {},      // cardId -> count
          firstTryOk: {},    // cardId -> bool
          selectedCardId: null,
          explanationShown: false
        },
        g6: {
          matched: {},       // verseId -> tileText
          attempts: {},      // verseId -> count
          firstTryOk: {},    // verseId -> bool
          selectedTile: null,
          mcqAttempts: 0,
          mcqDone: false,
          mcqFirstTryOk: null,
          mcqWrongKeys: []
        },
        g8: {
          placed: {},        // cardId -> 'edebi' | 'gunluk'
          attempts: {},
          firstTryOk: {},
          selectedCardId: null,
          explanationShown: false,
          cardOrder: null,
          wrongStreak: 0,
          awakenedOnce: false
        },
        g9: {
          text: '',
          checklist: [false, false, false],
          checklistOpened: false,
          sampleOpened: false
        },
        a11y: {
          contrast: 'normal',
          fontScale: 1,
          readingFont: 'default',
          reducedMotion: false,
          voiceEnabled: true
        }
      };
    }

    let state = createInitialState();
    let activeSpeechTimer = null;
    let introSequenceTimer = null;
    let introFlickerTimer = null;
    let introDialogueStartTimer = null;
    let introSilentBubbleTimer = null;
    let kopuzBgmTimer = null;
    let kopuzBgmCtx = null;
    let kopuzBgmMaster = null;
    let kopuzBgmSessionId = 0;
    let scene2SequenceTimer = null;
    let scene2SequenceTimer2 = null;
    let charChooseTimer = null;
    let view3SequenceTimer = null;
    let view3ForgeTimer = null;
    let view7SequenceTimer = null;
    let view7SpeechTimer = null;
    let journeyTransitionTimer1 = null;
    let journeyTransitionTimer2 = null;
    let journeyTransitionCallback = null;
    let caveSheepTimer = null;
    let caveSheepFollowTimer = null;
    let caveAudioCtx = null;
    let caveMasterGain = null;
    let caveSheepSessionId = 0;
    let activeSheepView = null;
    let currentSceneDialogue = [];
    let lastAutoSpokenView = null;
    let lastRenderedForgeKey = null;
    let lastRenderedForgeSteps = 0;
    let suppressNextForgeSound = false;
    let speechSequenceId = 0;
    let userActivatedAudio = false;
    let lastInputModality = 'pointer';

    /* SCORM 1.2 / 2004 + Kullanıcıya Özgü localStorage Köprüsü (EBA hesap izolasyonu ve oturum yaşam döngüsü) */
    const ebaBridge = {
      api: null,
      version: null,
      studentId: '',
      startedAt: 0,
      finished: false,
      _findApiInChain(startWin) {
        let win = startWin;
        for (let i = 0; i < 8 && win; i++) {
          try {
            if (win.API_1484_11) return { api: win.API_1484_11, version: '2004' };
            if (win.API) return { api: win.API, version: '1.2' };
            if (!win.parent || win.parent === win) break;
            win = win.parent;
          } catch (e) {
            break;
          }
        }
        return null;
      },
      _formatSessionTime(ms) {
        const totalSec = Math.max(0, Math.floor((ms || 0) / 1000));
        const h = Math.floor(totalSec / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        if (this.version === '2004') {
          return `PT${h}H${m}M${s}S`;
        }
        const pad = (n) => String(n).padStart(2, '0');
        return `${pad(Math.min(9999, h))}:${pad(m)}:${pad(s)}`;
      },
      init() {
        this.startedAt = Date.now();
        this.finished = false;
        this.completedInLms = false;
        try {
          let found = this._findApiInChain(window);
          if (!found && window.opener) {
            found = this._findApiInChain(window.opener);
          }
          if (found) {
            this.api = found.api;
            this.version = found.version;
          }
          if (this.api) {
            if (this.version === '2004') {
              this.api.Initialize('');
              this.studentId = String(this.api.GetValue('cmi.learner_id') || '').trim();
              const curStatus = String(this.api.GetValue('cmi.completion_status') || '').trim().toLowerCase();
              if (curStatus === 'completed' || curStatus === 'passed') {
                this.completedInLms = true;
              } else if (!curStatus || curStatus === 'unknown' || curStatus === 'not attempted') {
                this.api.SetValue('cmi.completion_status', 'incomplete');
                this.api.Commit('');
              }
            } else {
              this.api.LMSInitialize('');
              this.studentId = String(this.api.LMSGetValue('cmi.core.student_id') || '').trim();
              const curStatus = String(this.api.LMSGetValue('cmi.core.lesson_status') || '').trim().toLowerCase();
              if (curStatus === 'completed' || curStatus === 'passed') {
                this.completedInLms = true;
              } else if (!curStatus || curStatus === 'not attempted') {
                this.api.LMSSetValue('cmi.core.lesson_status', 'incomplete');
                this.api.LMSCommit('');
              }
            }
          }
        } catch (e) { }
      },
      getLocalKey() {
        if (this.api) {
          return this.studentId ? `${STORAGE_KEY}__eba_${this.studentId}` : null;
        }
        return STORAGE_KEY;
      },
      save(dataStr) {
        const localKey = this.getLocalKey();
        if (localKey) {
          try { localStorage.setItem(localKey, dataStr); } catch (e) { }
        }
        try {
          if (this.api && !this.finished && dataStr.length < 3900) {
            if (this.version === '2004') {
              this.api.SetValue('cmi.suspend_data', dataStr);
              this.api.Commit('');
            } else {
              this.api.LMSSetValue('cmi.suspend_data', dataStr);
              this.api.LMSCommit('');
            }
          }
        } catch (e) { }
      },
      clear() {
        const localKey = this.getLocalKey();
        if (localKey) {
          try { localStorage.removeItem(localKey); } catch (e) { }
        }
        try {
          if (this.api && !this.finished) {
            if (this.version === '2004') {
              this.api.SetValue('cmi.suspend_data', '');
              this.api.Commit('');
            } else {
              this.api.LMSSetValue('cmi.suspend_data', '');
              this.api.LMSCommit('');
            }
          }
        } catch (e) { }
      },
      load() {
        try {
          if (this.api) {
            const raw = this.version === '2004'
              ? this.api.GetValue('cmi.suspend_data')
              : this.api.LMSGetValue('cmi.suspend_data');
            if (raw && raw.startsWith('{')) return raw;
            const userKey = this.getLocalKey();
            if (userKey) {
              try { return localStorage.getItem(userKey); } catch (e2) { return null; }
            }
            return null;
          }
        } catch (e) { }
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
      },
      markCompleted() {
        this.completedInLms = true;
        try {
          if (this.api && !this.finished) {
            if (this.version === '2004') {
              this.api.SetValue('cmi.score.min', '0');
              this.api.SetValue('cmi.score.max', '100');
              this.api.SetValue('cmi.score.raw', '100');
              this.api.SetValue('cmi.score.scaled', '1');
              this.api.SetValue('cmi.completion_status', 'completed');
              this.api.SetValue('cmi.success_status', 'passed');
              this.api.Commit('');
            } else {
              this.api.LMSSetValue('cmi.core.score.min', '0');
              this.api.LMSSetValue('cmi.core.score.max', '100');
              this.api.LMSSetValue('cmi.core.score.raw', '100');
              this.api.LMSSetValue('cmi.core.lesson_status', 'completed');
              this.api.LMSCommit('');
            }
          }
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'EBA_CONTENT_COMPLETED', code: 'YEGITEK26TDE0901__', level: 1 }, '*');
          }
        } catch (e) { }
      },
      finish() {
        if (!this.api || this.finished) return;
        this.finished = true;
        try {
          const elapsed = this.startedAt ? (Date.now() - this.startedAt) : 0;
          const timeStr = this._formatSessionTime(elapsed);
          if (this.version === '2004') {
            this.api.SetValue('cmi.session_time', timeStr);
            this.api.SetValue('cmi.exit', 'suspend');
            this.api.Commit('');
            this.api.Terminate('');
          } else {
            this.api.LMSSetValue('cmi.core.session_time', timeStr);
            this.api.LMSSetValue('cmi.core.exit', 'suspend');
            this.api.LMSCommit('');
            this.api.LMSFinish('');
          }
        } catch (e) { }
      }
    };

    let pendingSavedJourney = null;

    function peekSavedJourneyProgress() {
      const raw = ebaBridge.load();
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed.currentView !== 'number') return null;
        const hasPreviousSession = Boolean(parsed.hasOpenedOnce)
          || (parsed.currentView > 1 && parsed.currentView <= 11)
          || Boolean(parsed.characterChosen)
          || Object.keys((parsed.g4 && parsed.g4.statuses) || {}).length > 0
          || Object.keys((parsed.g5 && parsed.g5.placed) || {}).length > 0
          || Object.keys((parsed.g6 && parsed.g6.matched) || {}).length > 0
          || Object.keys((parsed.g8 && parsed.g8.placed) || {}).length > 0
          || Boolean(parsed.g9 && typeof parsed.g9.text === 'string' && parsed.g9.text.trim().length > 0);
        if (!hasPreviousSession) return null;
        const viewId = (parsed.currentView >= 1 && parsed.currentView <= 11) ? parsed.currentView : 1;
        const meta = VIEWS.find(v => v.id === viewId);
        const isCompleted = Boolean(ebaBridge.completedInLms)
          || Boolean(parsed.hasCompletedOnce)
          || Boolean(parsed.ebaCompletedSent);
        return {
          viewId,
          viewLabel: meta ? meta.label : 'Yolculuk',
          isCompleted
        };
      } catch (e) {
        return null;
      }
    }

    function persistState() {
      const toSave = { ...state };
      delete toSave.a11y;
      ebaBridge.save(JSON.stringify(toSave));
    }

    function loadSavedState() {
      const raw = ebaBridge.load();
      if (!raw) return false;
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.currentView === 'number') {
          const fresh = createInitialState();
          state = {
            ...fresh,
            ...parsed,
            currentView: (parsed.currentView >= 1 && parsed.currentView <= 11) ? parsed.currentView : 1,
            g4: { ...fresh.g4, ...(parsed.g4 || {}) },
            g5: { ...fresh.g5, ...(parsed.g5 || {}) },
            g6: { ...fresh.g6, ...(parsed.g6 || {}) },
            g8: { ...fresh.g8, ...(parsed.g8 || {}) },
            g9: { ...fresh.g9, ...(parsed.g9 || {}) },
            a11y: state.a11y
          };
          state.teacherUnlockAll = false;
          if (typeof isViewCompleted === 'function') {
            let seqUnlocked = 1;
            for (let v = 1; v <= 9; v++) {
              if (isViewCompleted(v)) seqUnlocked = v + 1;
              else break;
            }
            if (seqUnlocked === 10 && state.currentView >= 11 && isViewCompleted(9)) {
              seqUnlocked = 11;
            }
            state.maxUnlockedView = Math.max(seqUnlocked, state.currentView || 1);
          } else {
            state.maxUnlockedView = Math.max(1, Math.min(11, state.currentView || 1));
          }
          return true;
        }
      } catch (e) { }
      return false;
    }

    function loadSavedA11y() {
      try {
        const raw = localStorage.getItem(A11Y_KEY);
        if (raw) state.a11y = { ...state.a11y, ...JSON.parse(raw) };
      } catch (e) { }
      state.a11y.voiceEnabled = true;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        state.a11y.reducedMotion = true;
      }
    }

    function saveA11y() {
      try { localStorage.setItem(A11Y_KEY, JSON.stringify(state.a11y)); } catch (e) { }
      applyA11ySettings();
    }

    function applyA11ySettings() {
      const a = state.a11y;
      document.documentElement.setAttribute('data-contrast', a.contrast);
      document.documentElement.setAttribute('data-reading', a.readingFont);
      document.documentElement.setAttribute('data-motion', a.reducedMotion ? 'reduced' : 'normal');
      document.documentElement.style.setProperty('--font-scale', String(a.fontScale));
    }

