    /* ==========================================================================
       6. ÇEKMECE (ETKİNLİK LİSTESİ), KÜNYE (ÖĞRETMEN MODU) & AYARLAR MODALI
       ========================================================================== */
    /* Her sahnedeki görselden referans alınan özgün simge-nesne madalyonu */
    function getDrawerRelicMeta(viewId) {
      switch (viewId) {
        case 1:
          return {
            sub: 'Kopuz',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 1: Dede Korkut'un oymalı armut gövdeli kopuzu ve kopan teli -->
                <!-- Kopuz sapı ve başlığı -->
                <path d="M19.8 18.2 L30.8 7.8 L32.8 9.8 L21.8 20.2 Z" fill="#7D491B" stroke="#EBC47A" stroke-width="1" stroke-linejoin="round"/>
                <!-- Burgu başı ve altın burgular -->
                <path d="M30.2 7.5 L33.8 5.2 C35 4.8 36 5.8 35.4 7 L33 10.2 Z" fill="#9E5E24" stroke="#F4D794" stroke-width="1" stroke-linejoin="round"/>
                <circle cx="31.3" cy="5.6" r="1.05" fill="#F4D794"/>
                <circle cx="33.4" cy="4.6" r="1.05" fill="#F4D794"/>
                <circle cx="35.3" cy="8.8" r="1.05" fill="#F4D794"/>
                <!-- Perde çizgileri -->
                <path d="M23.2 15 L25 16.8 M25.6 12.6 L27.4 14.4 M28 10.2 L29.8 12" stroke="#E8C27A" stroke-width="0.7" opacity="0.75"/>
                <!-- Armut biçimli oymalı ahşap tekne -->
                <path d="M10.2 31.2 C6.6 27.6 7.4 20.6 12.6 17 C16 14.7 19.6 15.6 21.8 17.8 C24 20 25 23.8 22.8 27.2 C19.4 32.4 13.6 34.4 10.2 31.2 Z" fill="#C47E30" stroke="#F4D794" stroke-width="1.25"/>
                <!-- Gölge derinliği ve oymalı kenar nakışı -->
                <path d="M11.6 29.8 C8.8 27 9.4 21.6 13.4 18.6 C16 16.7 18.8 17.3 20.5 19 C22.3 20.8 22.9 23.6 21.1 26.4 C18.4 30.4 14 32 11.6 29.8 Z" fill="#D59240" stroke="#7A4414" stroke-width="0.9" stroke-dasharray="2.2 1.2"/>
                <!-- Ses deliği ve alt eşik -->
                <ellipse cx="17.6" cy="22.1" rx="2.1" ry="1.65" transform="rotate(-44 17.6 22.1)" fill="#3D1F08" stroke="#EBC47A" stroke-width="0.7"/>
                <path d="M11.1 26.8 L13.8 29.5" stroke="#4D260A" stroke-width="1.8" stroke-linecap="round"/>
                <!-- Gergin teller -->
                <line x1="12.2" y1="27.9" x2="31.2" y2="8.9" stroke="#FFF2CC" stroke-width="0.75" opacity="0.9"/>
                <line x1="13" y1="28.7" x2="32" y2="9.7" stroke="#FFF2CC" stroke-width="0.75" opacity="0.85"/>
                <!-- Sahne 1B'deki gibi kopup kıvrılan tel -->
                <path d="M11.6 27.3 C9.2 29.6 7.2 29 5.8 31.4 C5 32.8 6.4 34.2 8.2 33.4" stroke="#FFF2CC" stroke-width="0.95" stroke-linecap="round"/>
                <path d="M20.5 28.4 C23.6 29.6 26.2 27.2 29 29.2" stroke="#FFF2CC" stroke-width="0.85" stroke-linecap="round" opacity="0.8"/>
              </svg>
            `
          };
        case 2:
          return {
            sub: 'Zümrüt Tüy',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 2: Yavru Zümrüdüanka'nın parlak zümrüt-yeşil ışık saçan tüyü -->
                <!-- Arkadaki yumuşak zümrüt ışık huzmesi -->
                <ellipse cx="22.5" cy="17.5" rx="10.5" ry="10.5" fill="#3BE6A8" opacity="0.16"/>
                <!-- Dış zümrüt tüy gövdesi (doğal çentikli kenarlı) -->
                <path d="M9.5 31.5 C10.4 23.6 15.2 14.8 23.2 9.4 C26.6 7.2 30.2 6.5 32.5 7.1 C31.4 11.4 29 16.4 24.8 21.4 L22.2 20.6 L23.5 23 C19.8 27.2 14.8 30.2 9.5 31.5 Z" fill="#138A63" stroke="#A8FFE0" stroke-width="1.15" stroke-linejoin="round"/>
                <!-- Üst kenardaki doğal tüy ayrımı -->
                <path d="M16.4 18.2 L18.5 19.2" stroke="#0C4F38" stroke-width="1.1" stroke-linecap="round"/>
                <!-- Orta parlak zümrüt-turkuaz tüy dokusu -->
                <path d="M12.2 28.8 C13.8 22.4 18.4 15.2 25.4 10.6 C27.8 9 29.8 8.4 31 8.6 C29.6 13 26.8 18.2 22 22.8 C18.8 25.8 15.4 27.8 12.2 28.8 Z" fill="#24C891"/>
                <!-- Parlayan iç çekirdek ışıltı -->
                <path d="M16.5 24.6 C18.8 19.8 23.2 14.2 29.4 10.4 C27.5 15.2 23.8 20.2 18.6 24.4 Z" fill="#82FFD5" opacity="0.75"/>
                <!-- Yavru Anka'nın kanadındaki ince kızıl-bakır ve altın benek vurgusu -->
                <path d="M13.6 26.8 C15 24.4 17.4 22.4 19.6 21.4 C18.4 24.2 16 26.4 13.6 26.8 Z" fill="#A64126" opacity="0.72"/>
                <!-- Tüy ekseni (altın-fildişi sap) ve ince tüy damarları -->
                <path d="M7.6 33.4 C13.6 27.6 21.4 18.8 30.6 9.2" stroke="#F7E1A8" stroke-width="1.45" stroke-linecap="round"/>
                <path d="M17 23.5 L15.5 19.4 M21.2 19.2 L19.8 15.2 M25.2 15 L24 11.6 M20.2 20.2 L24.2 20.5 M16.4 24.2 L20.2 24.4" stroke="#B6FFE6" stroke-width="0.75" stroke-linecap="round" opacity="0.7"/>
                <!-- Zümrüt ışık kıvılcımları -->
                <path d="M11.8 11.4 L12.6 9.2 L13.4 11.4 L15.6 12.2 L13.4 13 L12.6 15.2 L11.8 13 L9.6 12.2 Z" fill="#A8FFE0"/>
                <circle cx="29.5" cy="24.5" r="1.15" fill="#F7E1A8"/>
              </svg>
            `
          };
        case 3:
          return {
            sub: 'Kırık Oklar',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 3: Mağara önündeki toprağa saplanıp kırılmış kaz tüylü Oğuz okları -->
                <!-- 1. Ok (sol alttan sağ üste, ortadan kıymıklı kırık) -->
                <!-- Arka yarı: beyaz-gri şeritli kaz tüyü yelek -->
                <path d="M7.2 31.8 L11.6 27.4 L9.2 25.2 L5.8 29.2 Z" fill="#EFE8D6" stroke="#7A6548" stroke-width="0.85" stroke-linejoin="round"/>
                <path d="M8.6 33.2 L13 28.8 L15.2 31 L11.2 34.4 Z" fill="#E3D9C3" stroke="#7A6548" stroke-width="0.85" stroke-linejoin="round"/>
                <path d="M7.6 28.8 L9.8 29.4 M9 27.2 L11 27.8 M10.8 31.8 L12.8 32.2 M12.2 30.2 L14 30.8" stroke="#5A4A36" stroke-width="0.8" stroke-linecap="round"/>
                <line x1="8.2" y1="32.2" x2="18.6" y2="21.8" stroke="#A8743A" stroke-width="2.1" stroke-linecap="round"/>
                <line x1="8.2" y1="32.2" x2="18.6" y2="21.8" stroke="#E2B976" stroke-width="0.7" stroke-linecap="round"/>
                <!-- Ön yarı (kırılıp açısı kaymış) + dövme demir temren -->
                <line x1="22.4" y1="16.8" x2="30.6" y2="9.4" stroke="#9C6932" stroke-width="2.1" stroke-linecap="round"/>
                <path d="M33.6 6.8 L27.6 8.4 L29.8 10.4 L31.6 12.6 Z" fill="#C4CDD2" stroke="#596369" stroke-width="0.95" stroke-linejoin="round"/>
                <path d="M33.6 6.8 L29.8 10.4" stroke="#F4F8FA" stroke-width="0.75"/>
                <!-- 2. Ok (sol üstten sağ alta kırılmış) -->
                <path d="M8.4 9.6 L12.4 13.4 L14.4 11.2 L10.8 7.8 Z" fill="#EFE8D6" stroke="#7A6548" stroke-width="0.85" stroke-linejoin="round"/>
                <path d="M7 11.2 L11 15 L9 17 L5.8 13.4 Z" fill="#DFD5BE" stroke="#7A6548" stroke-width="0.85" stroke-linejoin="round"/>
                <line x1="8.2" y1="10.2" x2="18.2" y2="18.8" stroke="#8F5F2D" stroke-width="1.95" stroke-linecap="round"/>
                <line x1="23.2" y1="22.8" x2="30.8" y2="29.6" stroke="#8F5F2D" stroke-width="1.95" stroke-linecap="round"/>
                <path d="M33.4 31.8 L31.2 26.2 L29.4 28.4 L27.6 30.2 Z" fill="#B5BFC4" stroke="#535D63" stroke-width="0.95" stroke-linejoin="round"/>
                <!-- Ortadaki kıymıklı kırılma noktası -->
                <path d="M18.4 21.8 L20.2 19.8 M20.8 18.4 L22.4 16.8 M19.2 17.6 L21.4 22.2" stroke="#F4D794" stroke-width="1.1" stroke-linecap="round"/>
              </svg>
            `
          };
        case 4:
          return {
            sub: 'Harf Çemberi',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 4: 10 madalyonlu koyu çam-yeşili dikey şeritli harf çemberi ve ortadaki parşömen levha -->
                <circle cx="20" cy="20" r="15.8" fill="#102B2C" stroke="#D9AE5B" stroke-width="1.35"/>
                <!-- Koyu arka plandaki dikey ince altın çizgiler -->
                <path d="M11 8.5 V31.5 M15.5 5.5 V34.5 M20 5 V35 M24.5 5.5 V34.5 M29 8.5 V31.5" stroke="#C99D4A" stroke-width="0.55" opacity="0.45"/>
                <!-- Madalyonları bağlayan altın halka -->
                <circle cx="20" cy="20" r="12.6" stroke="#C99D4A" stroke-width="1.1" opacity="0.85"/>
                <!-- 10 eşit krem-parşömen harf diski -->
                <circle cx="20" cy="7.4" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <circle cx="27.4" cy="9.8" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <circle cx="32" cy="16.1" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <circle cx="32" cy="23.9" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <circle cx="27.4" cy="30.2" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <circle cx="20" cy="32.6" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <circle cx="12.6" cy="30.2" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <circle cx="8" cy="23.9" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <circle cx="8" cy="16.1" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <circle cx="12.6" cy="9.8" r="2.35" fill="#F5E2B2" stroke="#B58438" stroke-width="0.85"/>
                <!-- Ortadaki oymalı köşeli parşömen pano -->
                <path d="M14.4 14.4 H25.6 L27.1 16 V24 L25.6 25.6 H14.4 L12.9 24 V16 Z" fill="#F5E2B2" stroke="#C99D4A" stroke-width="1.15" stroke-linejoin="round"/>
                <!-- Panonun üst kenarındaki minik Kaf Dağı zirve simgesi -->
                <path d="M17.8 16.5 L20 14.3 L22.2 16.5 Z" fill="#1E5242" stroke="#D9AE5B" stroke-width="0.65" stroke-linejoin="round"/>
                <!-- Panonun içindeki ince yazı çizgileri -->
                <line x1="16" y1="19.8" x2="24" y2="19.8" stroke="#7A5A2B" stroke-width="1" stroke-linecap="round"/>
                <line x1="17.2" y1="22.4" x2="22.8" y2="22.4" stroke="#7A5A2B" stroke-width="0.95" stroke-linecap="round" opacity="0.8"/>
              </svg>
            `
          };
        case 5:
          return {
            sub: 'Parşömen',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 5: Sol üst köşesi kıvrık, kırmızı vurgulu ve alt tarafında dağ silueti çizili Dede Korkut parşömeni -->
                <!-- Parşömen kağıdı ana gövdesi -->
                <path d="M11.8 6.8 H29.8 C30.6 6.8 31 7.4 30.8 8.2 L30.4 32.8 C30.4 33.6 29.7 34.2 28.8 34.2 H10.8 C9.8 34.2 9.2 33.6 9.3 32.6 L9.8 9.2 Z" fill="#E6C892" stroke="#B68B49" stroke-width="1.25" stroke-linejoin="round"/>
                <!-- Sol üst köşedeki kıvrık rulo kulağı -->
                <path d="M8.8 8.2 C8.8 6.6 10.6 5.8 12.2 6.8 L11.4 10.2 C10 10.2 8.8 9.4 8.8 8.2 Z" fill="#C9A060" stroke="#7A5220" stroke-width="1"/>
                <path d="M11.6 7.4 L10.8 10" stroke="#6B4419" stroke-width="0.9" stroke-linecap="round"/>
                <!-- İnce kahverengi iç çerçeve ve üst baklava süsü -->
                <rect x="11.8" y="9.2" width="16.4" height="22.8" rx="0.8" stroke="#A67B3E" stroke-width="0.7" opacity="0.75"/>
                <polygon points="20,8.2 21.3,9.2 20,10.2 18.7,9.2" fill="#8C622B"/>
                <!-- Anlatı satırları ve Sahne 5'teki kızıl vurgu satırı -->
                <line x1="15.2" y1="12.2" x2="24.8" y2="12.2" stroke="#4D3316" stroke-width="1.25" stroke-linecap="round"/>
                <line x1="13.8" y1="15.5" x2="26.2" y2="15.5" stroke="#6E4F26" stroke-width="1" stroke-linecap="round"/>
                <line x1="13.8" y1="18.2" x2="19.5" y2="18.2" stroke="#8B2618" stroke-width="1.2" stroke-linecap="round"/>
                <line x1="20.8" y1="18.2" x2="26" y2="18.2" stroke="#6E4F26" stroke-width="1" stroke-linecap="round"/>
                <line x1="13.8" y1="21" x2="24.8" y2="21" stroke="#6E4F26" stroke-width="1" stroke-linecap="round"/>
                <line x1="13.8" y1="23.6" x2="21.8" y2="23.6" stroke="#8B2618" stroke-width="1.15" stroke-linecap="round"/>
                <!-- Parşömenin altındaki karakteristik çizim dağ silueti -->
                <path d="M13 30.4 L16.2 27.6 L18 28.9 L20.4 26 L23 28.8 L24.8 27.4 L27.2 30.4 Z" fill="#A67D46" stroke="#5E3E1A" stroke-width="0.85" stroke-linejoin="round"/>
                <path d="M20.4 26 L21.4 28.8" stroke="#5E3E1A" stroke-width="0.7" stroke-linecap="round"/>
              </svg>
            `
          };
        case 6:
          return {
            sub: 'Ocak Ateşi',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 6: Tepegöz'ün mağarasındaki taş halkalı köz ve kor ateş ocağı -->
                <!-- Ocak üstüne yayılan sıcak turuncu kor ışığı -->
                <ellipse cx="20" cy="21.5" rx="13.5" ry="9.5" fill="#F06818" opacity="0.22"/>
                <!-- Arka ocak taşları -->
                <ellipse cx="12.5" cy="23.6" rx="3.4" ry="2.3" fill="#5A432E" stroke="#332316" stroke-width="0.9"/>
                <ellipse cx="27.5" cy="23.6" rx="3.4" ry="2.3" fill="#5A432E" stroke="#332316" stroke-width="0.9"/>
                <ellipse cx="20" cy="21.8" rx="4.2" ry="2.3" fill="#4D3927" stroke="#332316" stroke-width="0.9"/>
                <!-- Kızgın kor ve köz yatağı -->
                <ellipse cx="20" cy="25.6" rx="10.2" ry="4.8" fill="#A8240A"/>
                <path d="M12.2 25.8 C13 21.8 15.8 21.2 17.6 18.8 C18.8 21 20.6 17.4 22.4 19.6 C24.6 18.4 26.8 21.8 27.8 25.8 C25.6 28.2 14.4 28.2 12.2 25.8 Z" fill="#E85814"/>
                <!-- Parlayan kızgın köz parçaları ve sarı çekirdek -->
                <path d="M14.8 25.6 C16 22.4 18.4 22 20 20.2 C21.8 22.2 24 22.6 25.2 25.6 C23.6 27.4 16.4 27.4 14.8 25.6 Z" fill="#FFAA2B"/>
                <ellipse cx="20" cy="25.2" rx="3.6" ry="1.8" fill="#FFE680"/>
                <circle cx="16.4" cy="25.6" r="1.2" fill="#FFD65A"/>
                <circle cx="23.6" cy="25.5" r="1.1" fill="#FFD65A"/>
                <!-- Ön sıra yuvarlak mağara ocak taşları -->
                <ellipse cx="9.8" cy="27.4" rx="3.4" ry="2.3" fill="#70553B" stroke="#332316" stroke-width="0.95"/>
                <ellipse cx="14.8" cy="29.6" rx="3.5" ry="2.3" fill="#7D5E40" stroke="#332316" stroke-width="0.95"/>
                <ellipse cx="20.4" cy="30.2" rx="3.6" ry="2.3" fill="#6B5036" stroke="#332316" stroke-width="0.95"/>
                <ellipse cx="26" cy="29.4" rx="3.5" ry="2.3" fill="#7D5E40" stroke="#332316" stroke-width="0.95"/>
                <ellipse cx="30.4" cy="27.2" rx="3.2" ry="2.2" fill="#644A32" stroke="#332316" stroke-width="0.95"/>
                <!-- Yükselen altın kıvılcımlar -->
                <circle cx="15.5" cy="14.2" r="1.15" fill="#FFCA4B"/>
                <circle cx="20.2" cy="11.2" r="1.35" fill="#FFE680"/>
                <circle cx="24.6" cy="13.8" r="1.05" fill="#FF9E38"/>
                <circle cx="18.2" cy="16.4" r="0.9" fill="#FFE680"/>
                <circle cx="22.8" cy="16.8" r="0.95" fill="#FFCA4B"/>
              </svg>
            `
          };
        case 7:
          return {
            sub: 'Gece Hilali',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 7: Kesme taş kemerli mağara ağzı, mavi alacakaranlık dağları ve uyku hilali -->
                <!-- Kemer içi alacakaranlık mavi gökyüzü -->
                <path d="M11 31.5 V20 A9 9 0 0 1 29 20 V31.5 Z" fill="#5D7FA6"/>
                <path d="M11 26.5 C15 24 19 24.5 29 22 V31.5 H11 Z" fill="#7C9CBD" opacity="0.65"/>
                <!-- Kemer içinden görünen dağ silueti -->
                <path d="M11.2 31.5 L15.4 20.8 L19.8 26.6 L24.6 24.4 L28.8 27.6 V31.5 Z" fill="#465D78"/>
                <!-- Kesme taş kemer blokları (voussoirs) -->
                <path d="M8.2 31.8 V19.5 A11.8 11.8 0 0 1 31.8 19.5 V31.8" stroke="#A6937A" stroke-width="4.2" stroke-linecap="butt"/>
                <path d="M8.2 31.8 V19.5 A11.8 11.8 0 0 1 31.8 19.5 V31.8" stroke="#4D3D2B" stroke-width="0.95" fill="none"/>
                <path d="M10.3 31.8 V19.5 A9.7 9.7 0 0 1 29.7 19.5 V31.8" stroke="#5A4834" stroke-width="0.9" fill="none"/>
                <!-- Taş kemer derz çizgileri -->
                <path d="M17.2 7.8 L18.1 10.6 M22.8 7.8 L21.9 10.6 M11.4 11 L13.4 13.1 M28.6 11 L26.6 13.1 M8.2 17.5 H10.8 M29.2 17.5 H31.8 M6.8 24.5 H10.8 M29.2 24.5 H33.2" stroke="#4D3D2B" stroke-width="0.95" stroke-linecap="round"/>
                <!-- Alacakaranlık gökyüzünde uyku hilali -->
                <path d="M24.2 17.8 A4.2 4.2 0 0 1 19 12.6 A4.2 4.2 0 1 0 24.2 17.8 Z" fill="#FCE5A6"/>
                <!-- Taş döşeli mağara eşiği -->
                <line x1="6.4" y1="31.8" x2="33.6" y2="31.8" stroke="#D8B16A" stroke-width="1.6" stroke-linecap="round"/>
              </svg>
            `
          };
        case 8:
          return {
            sub: 'Koç Postu',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Kabarık yünlü koyun postu yaka/gövde bulutu -->
                <path d="M10.5 25 C8.2 24.5 7.5 21.8 9.2 19.8 C8 17.5 9.2 14.2 11.8 13.5 C12.5 10.6 15.6 9.2 18.2 10.4 C19.5 8.8 22.6 8.8 23.8 10.5 C26.6 9.6 29.4 11.6 29.2 14.4 C31.6 15.4 32.4 18.4 30.8 20.6 C32.2 22.6 31.2 25.2 29 25.6 C28.6 28.4 26 30.4 23.2 29.8 C21.8 31.6 18.2 31.6 16.8 29.8 C14 30.4 11.2 28.4 10.5 25 Z" fill="#FAF3E3" stroke="#c39858" stroke-width="1.25"/>
                <!-- Yatay yana uzanan klasik koyun kulakları -->
                <path d="M12.2 16.5 C9.2 15.8 6.2 16.8 5.6 18.8 C6.8 20.4 10 20.6 12.6 19.2 Z" fill="#DFC59C" stroke="#9C7847" stroke-width="1.1" stroke-linejoin="round"/>
                <path d="M7.4 18.5 C8.8 18.2 10.4 18.3 11.6 18.6" stroke="#9C7847" stroke-width="0.9" stroke-linecap="round"/>
                <path d="M27.8 16.5 C30.8 15.8 33.8 16.8 34.4 18.8 C33.2 20.4 30 20.6 27.4 19.2 Z" fill="#DFC59C" stroke="#9C7847" stroke-width="1.1" stroke-linejoin="round"/>
                <path d="M32.6 18.5 C31.2 18.2 29.6 18.3 28.4 18.6" stroke="#9C7847" stroke-width="0.9" stroke-linecap="round"/>
                <!-- İnce uzun, aşağı doğru daralan krem-bej koyun yüzü -->
                <path d="M13.4 15.8 C12.8 20.5 14.6 26.8 17.6 29.8 C18.8 31 21.2 31 22.4 29.8 C25.4 26.8 27.2 20.5 26.6 15.8 Z" fill="#EBD7B7" stroke="#A6824C" stroke-width="1.25" stroke-linejoin="round"/>
                <!-- Alnın üstüne düşen kabarık beyaz yün perçemi -->
                <path d="M12.2 15.8 C12 13.4 14 11.8 16.2 12.4 C17.4 10.6 20.2 10.2 21.8 11.8 C23.8 10.8 26.6 11.8 27 14 C28.2 14.8 27.8 16.8 26.2 17 C24.8 17.8 22.8 17.4 21.8 16.5 C20.4 17.8 18.2 17.8 16.8 16.6 C15.2 17.6 13 17.2 12.2 15.8 Z" fill="#FFFBF2" stroke="#C7A366" stroke-width="1.1"/>
                <path d="M16.5 14.4 C17.3 13.7 18.4 13.8 18.8 14.5 M21.4 14.2 C22.2 13.5 23.3 13.7 23.7 14.5" stroke="#D1B27E" stroke-width="0.95" stroke-linecap="round"/>
                <!-- Yanlara ayrık yumuşak koyun gözleri -->
                <ellipse cx="15.8" cy="21" rx="1.25" ry="1.45" fill="#1E291F"/>
                <circle cx="15.4" cy="20.5" r="0.45" fill="#FFFDF8"/>
                <ellipse cx="24.2" cy="21" rx="1.25" ry="1.45" fill="#1E291F"/>
                <circle cx="23.8" cy="20.5" r="0.45" fill="#FFFDF8"/>
                <!-- Klasik Y biçimli koyun burnu ve ağız çizgisi -->
                <path d="M18.1 26.6 L20 28.1 L21.9 26.6 M20 28.1 L20 29.7" stroke="#6E4F2E" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            `
          };
        case 9:
          return {
            sub: 'Divit Kalem',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 9: defter.png'deki açık deri yolculuk defteri, sol alttaki mağara minyatürü ve zümrüt tüy kalem -->
                <!-- Koyu deri cilt kapağı -->
                <path d="M5.8 13.4 H33.6 L32.6 31.2 H6.8 Z" fill="#633D1B" stroke="#C39858" stroke-width="0.9" stroke-linejoin="round"/>
                <!-- Açık sol ve sağ krem sayfalar -->
                <path d="M7.6 12.2 C11.8 11.4 16.4 11.8 19.6 13.4 V29.6 C16.4 28.4 11.8 28.2 7.6 29.2 Z" fill="#F2DEB2" stroke="#B88E4A" stroke-width="1"/>
                <path d="M31.8 12.2 C27.6 11.4 23 11.8 19.8 13.4 V29.6 C23 28.4 27.6 28.2 31.8 29.2 Z" fill="#ECD4A2" stroke="#B88E4A" stroke-width="1"/>
                <!-- Orta cilt sırt gölgesi -->
                <line x1="19.7" y1="13.4" x2="19.7" y2="29.6" stroke="#8C622B" stroke-width="1.15"/>
                <!-- Sol sayfadaki yazı çizgisi ve alttaki mavi ışıklı mağara minyatürü -->
                <line x1="10" y1="15.8" x2="17" y2="15.8" stroke="#9B753D" stroke-width="0.95" stroke-linecap="round"/>
                <line x1="10" y1="18.2" x2="16" y2="18.2" stroke="#9B753D" stroke-width="0.9" stroke-linecap="round" opacity="0.8"/>
                <rect x="9.6" y="21.4" width="7.6" height="5.4" rx="0.8" fill="#173842" stroke="#C99D4A" stroke-width="0.85"/>
                <path d="M11 26.8 V24.5 A2.4 2.4 0 0 1 15.8 24.5 V26.8 Z" fill="#327A8C"/>
                <circle cx="13.8" cy="24.8" r="1" fill="#8BF0FF" opacity="0.85"/>
                <!-- Sağ sayfadaki defter satırları -->
                <line x1="22.2" y1="15.8" x2="29" y2="15.8" stroke="#9B753D" stroke-width="0.95" stroke-linecap="round"/>
                <line x1="22.2" y1="18.4" x2="27.4" y2="18.4" stroke="#9B753D" stroke-width="0.9" stroke-linecap="round" opacity="0.8"/>
                <!-- Defterin sağ altındaki parlayan zümrüt Anka tüyü kalem -->
                <path d="M22.2 29.2 C23.6 22.8 27.6 15.4 34.4 10.6 C33.6 18 29.8 24.8 23.2 29.2 Z" fill="#18A67A" stroke="#A6FFE0" stroke-width="1.05" stroke-linejoin="round"/>
                <path d="M24.2 27.6 C25.8 22.4 29 16.8 33.4 12.6 C32 18.2 28.8 23.4 24.2 27.6 Z" fill="#5BF2C2" opacity="0.72"/>
                <path d="M20.6 31.2 L33 12.6" stroke="#F7E1A8" stroke-width="1.25" stroke-linecap="round"/>
              </svg>
            `
          };
        case 10:
          return {
            sub: 'İlk Tel',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 9-10: defter.png'nin sağındaki kıvrık başlı oymalı kopuz ve takılan parlayan zümrüt ilk tel -->
                <!-- Kopuz sapı -->
                <rect x="20.6" y="10.4" width="3.8" height="10.5" rx="0.8" fill="#8A511D" stroke="#E8C27A" stroke-width="0.9"/>
                <!-- defter.png'deki karakteristik salyangoz-kıvrım burgu başlığı -->
                <path d="M20.2 10.8 C19.4 7.2 21.8 5 24.5 5.4 C26.6 5.8 27.2 8 25.4 9.2 C24.2 10 22.6 9.4 22.8 8.1 C23 7.2 24.1 7 24.6 7.7" fill="#B67229" stroke="#F4D794" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/>
                <!-- Altın burgular -->
                <circle cx="18.5" cy="9.4" r="1.2" fill="#F4D794" stroke="#7A4816" stroke-width="0.6"/>
                <circle cx="18.5" cy="12.2" r="1.2" fill="#F4D794" stroke="#7A4816" stroke-width="0.6"/>
                <circle cx="26.5" cy="11.2" r="1.2" fill="#F4D794" stroke="#7A4816" stroke-width="0.6"/>
                <!-- Oymalı dikey armut gövde -->
                <path d="M20.4 19.6 C16 21.6 14 25.8 14.8 29.8 C15.6 33.4 19 35.2 22.5 35.2 C26 35.2 29.4 33.4 30.2 29.8 C31 25.8 29 21.6 24.6 19.6 Z" fill="#C48032" stroke="#F4D794" stroke-width="1.2"/>
                <path d="M16.8 29.4 C17.4 32 19.8 33.4 22.5 33.4 C25.2 33.4 27.6 32 28.2 29.4" stroke="#7A4414" stroke-width="0.95" stroke-dasharray="1.8 1.2" stroke-linecap="round"/>
                <!-- Köprü/eşik ve mevcut sönük teller -->
                <line x1="19.6" y1="30.2" x2="25.4" y2="30.2" stroke="#4D260A" stroke-width="1.8" stroke-linecap="round"/>
                <line x1="22.5" y1="11.4" x2="22.5" y2="30.2" stroke="#EED091" stroke-width="0.7" opacity="0.65"/>
                <line x1="23.9" y1="11.4" x2="24.2" y2="30.2" stroke="#EED091" stroke-width="0.7" opacity="0.65"/>
                <!-- Burguya bağlanıp zümrüt ışık saçan İLK TEL -->
                <path d="M18.5 12.2 C14.6 18.8 12.2 24.8 11.4 30.8" stroke="#39F2B8" stroke-width="2.2" stroke-linecap="round" opacity="0.32"/>
                <path d="M18.5 12.2 C14.6 18.8 12.2 24.8 11.4 30.8" stroke="#78FFD6" stroke-width="1.25" stroke-linecap="round"/>
                <!-- Telin ucundaki küçük zümrüt tüy ışığı -->
                <path d="M8.6 33.6 C9.2 30.2 11.2 27.4 14.4 25.8 C14 29 12 32 8.6 33.6 Z" fill="#20B888" stroke="#A8FFE0" stroke-width="0.95"/>
                <circle cx="18.5" cy="12.2" r="1.5" fill="#78FFD6" opacity="0.75"/>
              </svg>
            `
          };
        case 11:
          return {
            sub: 'Kaf Zirvesi',
            svg: `
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <!-- Sahne 9-11: Şafak güneşinde yükselen karlı Kaf Dağı zirvesi -->
                <!-- Şafak gökyüzü dairesi -->
                <circle cx="20" cy="20" r="14.2" fill="#324B6B" stroke="#E6BF72" stroke-width="1.25"/>
                <!-- Altın şafak ufkunun sıcak parıltısı -->
                <path d="M6.6 24.5 C10 18.8 16 17.2 22 19.2 C27 20.8 31 22.4 33.4 24.5 A14.2 14.2 0 0 1 6.6 24.5 Z" fill="#E38A35" opacity="0.82"/>
                <!-- Sol omuzdan doğan parlak şafak güneşi -->
                <circle cx="12.4" cy="21.4" r="5" fill="#F9C851" opacity="0.45"/>
                <circle cx="12.4" cy="21.4" r="2.8" fill="#FFF2A8"/>
                <!-- Arka yan sırtlar -->
                <path d="M7.2 26.8 L13.8 19.8 L18.2 24.5 L29 18.8 L33.2 26.2 A14.2 14.2 0 0 1 7.2 26.8 Z" fill="#5D647D"/>
                <!-- Ana görkemli Kaf Dağı zirvesi (gölgeli sağ yüz + güneş alan sol karlı yüz) -->
                <path d="M10.4 29.8 L22.2 10.6 L32.2 28.4 A14.2 14.2 0 0 1 10.4 29.8 Z" fill="#4B5D7A" stroke="#E8D2A4" stroke-width="0.95" stroke-linejoin="round"/>
                <!-- Güneşin aydınlattığı karlı sol yamaç ve sırt çizgileri -->
                <path d="M10.4 29.8 L22.2 10.6 L21.4 18.2 L23.4 21.8 L18.6 25.4 L16.2 29.8 Z" fill="#FFF4DC"/>
                <path d="M22.2 10.6 L26 17.4 L23.4 16.4 L22.4 19 L21.4 15.8 Z" fill="#E6ECF5" opacity="0.88"/>
                <!-- Zirveden yayılan ince altın şafak parıltısı -->
                <path d="M22.2 7.4 L22.8 8.8 L24.2 9.4 L22.8 10 L22.2 11.4 L21.6 10 L20.2 9.4 L21.6 8.8 Z" fill="#FFF3B8"/>
              </svg>
            `
          };
        default:
          return { sub: '', svg: '' };
      }
    }

    function renderDrawerNav() {
      const list = document.getElementById('drawer-nav-list');
      if (!list) return;

      const rightArrow = `
        <span class="drawer-flow-arrow" aria-hidden="true" role="presentation">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" role="presentation" focusable="false">
            <line x1="4" y1="12" x2="19" y2="12"/>
            <polyline points="14 7 19 12 14 17"/>
          </svg>
        </span>
      `;
      const downArrow = `
        <div class="drawer-tier-connector" aria-hidden="true" role="presentation">
          <svg width="18" height="15" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" role="presentation" focusable="false">
            <line x1="12" y1="2" x2="12" y2="16"/>
            <polyline points="7 11 12 16 17 11"/>
          </svg>
        </div>
      `;
      const subDownArrow = `
        <div class="drawer-sub-connector" aria-hidden="true" role="presentation">
          <svg width="16" height="12" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" role="presentation" focusable="false">
            <line x1="12" y1="1" x2="12" y2="14"/>
            <polyline points="7 9 12 14 17 9"/>
          </svg>
        </div>
      `;

      const lockSvg = `
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" role="presentation" focusable="false">
          <rect x="4" y="11" width="16" height="10" rx="2"/>
          <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
        </svg>
      `;

      const renderSceneNode = (id, customLabel) => {
        const viewObj = VIEWS.find(v => v.id === id);
        const label = customLabel || (viewObj ? viewObj.label : '');
        const done = isViewCompleted(id);
        const current = state.currentView === id;
        const accessible = isViewAccessible(id);
        const badgeCls = !accessible ? 'is-locked' : (current ? 'is-now' : (done ? 'done' : ''));
        const badgeTxt = !accessible ? lockSvg : (current ? 'Şimdi' : (done ? '✓' : `${id}`));
        const relic = getDrawerRelicMeta(id);
        return `
          <button type="button" class="drawer-nav-btn drawer-scene-card ${accessible ? '' : 'is-locked'}"
            aria-label="${escapeHtml(label)}${!accessible ? ' — Kilitli, önce önceki bölümü tamamlayınız' : `${current ? ' (Geçerli sayfa)' : ''}${done ? ' — Tamamlandı' : ''}`}"
            ${current ? 'aria-current="page"' : ''}
            ${accessible ? `onclick="closeDrawer(false); goToView(${id}, true);"` : `onclick="triggerWrongShakeFeedback(this); announce('Önce önceki bölümü tamamlayınız.', true);" title="Önce önceki bölümü tamamlayınız"`}>
            <span class="drawer-status-dot ${badgeCls}" aria-hidden="true">${badgeTxt}</span>
            <span class="drawer-relic-medallion" aria-hidden="true" role="presentation">
              ${relic.svg}
            </span>
            <span class="drawer-card-title">${escapeHtml(label)}</span>
          </button>
        `;
      };

      const renderFlowRow = (ids) => `
        <div class="drawer-flow-row${ids.length === 2 ? ' is-two-cols' : ''}">
          ${ids.map((item, idx) => `
            ${renderSceneNode(item.id, item.label)}
            ${idx < ids.length - 1 ? rightArrow : ''}
          `).join('')}
        </div>
      `;

      list.innerHTML = `
        <section class="drawer-tier" aria-label="Başlangıç sahneleri">
          <div class="drawer-tier-badge">1 · Başlangıç</div>
          ${renderFlowRow([
        { id: 1 },
        { id: 2 }
      ])}
        </section>

        ${downArrow}

        <section class="drawer-tier is-level-box" aria-label="Tepegöz: Sözün İnceliği sahneleri">
          <div class="drawer-tier-badge">2 · Tepegöz · Sözün İnceliği</div>
          ${renderFlowRow([{ id: 3 }, { id: 4 }, { id: 5 }])}
          ${subDownArrow}
          ${renderFlowRow([{ id: 6 }, { id: 7 }, { id: 8 }])}
        </section>

        ${downArrow}

        <section class="drawer-tier" aria-label="Yolculuk Defteri ve Kapanış">
          <div class="drawer-tier-badge">3 · Yolculuk Defteri ve Kapanış</div>
          ${renderFlowRow([
        { id: 9 },
        { id: 10, label: 'Defter Sayfası' },
        { id: 11 }
      ])}
        </section>
      `;
    }

    let modalCloseCallback = null;
    let lastFocusedBeforeOverlay = null;

    function setBackgroundInert(isInert) {
      ['eba-header', 'main-stage', 'btn-prev', 'btn-next'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.inert = isInert;
      });
    }

    /* Yanlış hamlede ses kapalıyken bile hissedilen kısa yatay titreme ve kırmızı vurgu */
    function triggerWrongShakeFeedback(selectorOrEl) {
      const targets = typeof selectorOrEl === 'string'
        ? Array.from(document.querySelectorAll(selectorOrEl))
        : (selectorOrEl ? [selectorOrEl] : []);
      targets.forEach((el) => {
        if (!el || !el.classList) return;
        el.classList.remove('is-wrong-shake');
        void el.offsetWidth;
        el.classList.add('is-wrong-shake');
        setTimeout(() => {
          if (el && el.classList) el.classList.remove('is-wrong-shake');
        }, 380);
      });
    }

    /* Sahne 6 (1. Aşama): Doğru eşleşmede dize kartından ocak göstergesine altın kor kıvılcımı uçuşu */
    function launchG6EmberSparkFlight(verseId) {
      if (state.a11y && state.a11y.reducedMotion) return;
      const srcEl = document.querySelector(`#g6-stage-modal-body .ember-verse-card[data-verse-id="${verseId}"]`);
      const dstEl = document.querySelector('#g6-modal-forge-slot .forge-meter-shell, .forge-meter-shell');
      if (!srcEl || !dstEl) return;
      const sRect = srcEl.getBoundingClientRect();
      const dRect = dstEl.getBoundingClientRect();
      if (!sRect.width || !dRect.width) return;

      const startX = sRect.left + sRect.width * 0.5;
      const startY = sRect.top + sRect.height * 0.45;
      const endX = dRect.left + dRect.width * 0.5;
      const endY = dRect.top + dRect.height * 0.5;

      [0, 65, 130].forEach((delay, idx) => {
        const dot = document.createElement('span');
        dot.className = 'g6-ember-flight-dot';
        dot.setAttribute('aria-hidden', 'true');
        const spreadX = (idx - 1) * 18;
        const spreadY = (idx % 2 === 0 ? -10 : 8);
        dot.style.left = `${startX + spreadX}px`;
        dot.style.top = `${startY + spreadY}px`;
        dot.style.setProperty('--dx', `${Math.round(endX - (startX + spreadX))}px`);
        dot.style.setProperty('--dy', `${Math.round(endY - (startY + spreadY))}px`);
        dot.style.animationDelay = `${delay}ms`;
        document.body.appendChild(dot);
        setTimeout(() => {
          if (dot.parentNode) dot.parentNode.removeChild(dot);
        }, 620 + delay);
      });

      setTimeout(() => {
        if (dstEl && dstEl.classList) {
          dstEl.classList.remove('is-ember-hit');
          void dstEl.offsetWidth;
          dstEl.classList.add('is-ember-hit');
          setTimeout(() => dstEl.classList.remove('is-ember-hit'), 420);
        }
      }, 480);
    }

    /* Edebî Altın Mühür sembolü: Zümrüdüanka Tüyü / Divit Kalem SVG */
    function renderGoldSealEmblemSvg(size = 18) {
      return `
        <svg class="gold-seal-quill-svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" aria-hidden="true" role="presentation" focusable="false">
          <path d="M20.3 3.7C15.5 4.0 11.0 6.8 8.0 11.4L6.6 13.7L10.3 14.4L12.6 13.0C16.9 10.2 19.7 7.0 20.3 3.7Z" fill="currentColor" opacity="0.94"/>
          <path d="M20.1 3.9C16.0 8.0 11.0 12.8 4.4 19.6" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/>
          <path d="M10.4 13.4L8.8 11.8M13.5 10.4L12.0 8.9M16.5 7.4L15.3 6.2" stroke="#FFF8CC" stroke-width="1.15" stroke-linecap="round" opacity="0.9"/>
          <path d="M4.0 20.0L7.1 18.8L5.2 16.9L4.0 20.0Z" fill="currentColor"/>
        </svg>
      `;
    }

    /* İlk denemede hatasız tamamlanan görevler için parlak sarı Altın Mühür bildirimi */
    let goldSealToastTimer = null;
    function showGoldSealNotification() {
      const host = document.getElementById('game-stage') || document.body;
      if (!host) return;
      let el = document.getElementById('gold-seal-toast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'gold-seal-toast';
        el.className = 'gold-seal-toast';
        el.setAttribute('aria-hidden', 'true');
        el.innerHTML = `
          <span class="gold-seal-emblem" aria-hidden="true">${renderGoldSealEmblemSvg(19)}</span>
          <span class="gold-seal-toast-label">Altın Mühür</span>
        `;
        host.appendChild(el);
      }
      if (goldSealToastTimer) { clearTimeout(goldSealToastTimer); goldSealToastTimer = null; }
      el.hidden = false;
      el.classList.remove('is-visible');
      void el.offsetWidth;
      requestAnimationFrame(() => {
        if (el) el.classList.add('is-visible');
      });
      if (typeof announce === 'function') announce('Altın Mühür', false);
      goldSealToastTimer = setTimeout(() => {
        el.classList.remove('is-visible');
        setTimeout(() => { if (!el.classList.contains('is-visible')) el.hidden = true; }, 320);
        goldSealToastTimer = null;
      }, 3200);
    }

    /* Video ön yükleme / ara bellek göstergesi (yavaş okul interneti ve mobil ağlar için) */
    function setVideoLoaderVisible(hostEl, visible, labelText = 'Kaf Dağı’na hazırlanıyor…') {
      if (!hostEl) return;
      let el = hostEl.querySelector('.video-loading-indicator');
      if (!visible) {
        if (el) el.hidden = true;
        return;
      }
      if (!el) {
        el = document.createElement('div');
        el.className = 'video-loading-indicator';
        el.setAttribute('role', 'status');
        el.setAttribute('aria-live', 'polite');
        el.innerHTML = `<span class="video-loading-spinner" aria-hidden="true"></span><span class="video-loading-text"></span>`;
        hostEl.appendChild(el);
      }
      const txt = el.querySelector('.video-loading-text');
      if (txt) txt.textContent = labelText;
      el.hidden = false;
    }

    function bindVideoLoadingIndicator(vidEl, hostEl, isSuppressedFn, labelText = 'Kaf Dağı’na hazırlanıyor…') {
      if (!vidEl || !hostEl) return;
      const showIfNeeded = () => {
        if (isSuppressedFn && isSuppressedFn()) return;
        if (vidEl.hidden) return;
        setVideoLoaderVisible(hostEl, true, labelText);
      };
      const hideNow = () => setVideoLoaderVisible(hostEl, false);
      vidEl.addEventListener('waiting', showIfNeeded);
      vidEl.addEventListener('stalled', showIfNeeded);
      vidEl.addEventListener('canplay', hideNow);
      vidEl.addEventListener('playing', hideNow);
      vidEl.addEventListener('ended', hideNow);
      vidEl.addEventListener('error', hideNow);
    }

    function renderModalParchmentBox(innerHtml, extraClass = '') {
      const cls = extraClass ? `g5-modal-text-frame ${extraClass}` : 'g5-modal-text-frame';
      return `
        <div class="${cls}">
          <img class="g5-modal-text-frame-bg" src="${imgSrc('images/yazialanikare.png')}" data-orig-src="images/yazialanikare.png" alt="" aria-hidden="true" role="presentation">
          <div class="g5-modal-text-inner">${innerHtml}</div>
        </div>
      `;
    }

    function renderPlaqueModalBtn(label, onclickAttr, sizeClass = 'is-modal-secondary', idAttr = '', locked = false) {
      const idPart = idAttr ? ` id="${idAttr}"` : '';
      const lockedCls = locked ? ' is-locked' : '';
      return `
        <button type="button"${idPart} class="plaque-action-btn ${sizeClass}${lockedCls}" onclick="${onclickAttr}">
          <img class="plaque-bg is-gri" src="${imgSrc('images/btn_gri.png')}" data-orig-src="images/btn_gri.png" alt="" aria-hidden="true" role="presentation">
          <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
          <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
          <span class="plaque-btn-label">${escapeHtml(label)}</span>
        </button>
      `;
    }

    function openModal(title, bodyHtml, onClose, footerHtml = null, dialogClass = '') {
      lastFocusedBeforeOverlay = document.activeElement;
      modalCloseCallback = onClose || null;
      const dialogEl = document.getElementById('modal-dialog');
      if (dialogEl) {
        dialogEl.className = 'modal-dialog' + (dialogClass ? ' ' + dialogClass : '');
      }
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').innerHTML = bodyHtml;
      const footEl = document.getElementById('modal-footer');
      if (footEl) {
        footEl.innerHTML = footerHtml || renderPlaqueModalBtn('Tamam', 'closeModal()', 'is-modal-ok', 'modal-close-ok');
      }
      const bd = document.getElementById('modal-backdrop');
      bd.classList.add('is-open');
      bd.setAttribute('aria-hidden', 'false');
      bd.inert = false;
      const g6Bd = document.getElementById('g6-stage-modal-backdrop');
      if (g6Bd && g6Bd.classList.contains('is-open')) {
        g6Bd.inert = true;
        g6Bd.setAttribute('aria-hidden', 'true');
      }
      setBackgroundInert(true);
      setTimeout(() => {
        const primary = document.getElementById('modal-close-ok')
          || (footEl && footEl.querySelector('.duo-btn-primary, .is-modal-primary, .is-modal-wide'))
          || (footEl && footEl.querySelector('button'));
        if (primary && typeof primary.focus === 'function') primary.focus();
      }, 40);
    }

    function closeModal() {
      const bd = document.getElementById('modal-backdrop');
      bd.classList.remove('is-open');
      bd.setAttribute('aria-hidden', 'true');
      bd.inert = true;
      const dialogEl = document.getElementById('modal-dialog');
      if (dialogEl) dialogEl.className = 'modal-dialog';
      const g6Bd = document.getElementById('g6-stage-modal-backdrop');
      const g6StillOpen = Boolean(g6Bd && g6Bd.classList.contains('is-open'));
      if (g6StillOpen) {
        g6Bd.inert = false;
        g6Bd.setAttribute('aria-hidden', 'false');
        setBackgroundInert(true);
      } else {
        setBackgroundInert(false);
      }
      const cb = modalCloseCallback;
      modalCloseCallback = null;
      if (cb) {
        cb();
      } else if (
        lastFocusedBeforeOverlay &&
        document.body.contains(lastFocusedBeforeOverlay) &&
        !lastFocusedBeforeOverlay.disabled &&
        lastFocusedBeforeOverlay.getAttribute('aria-hidden') !== 'true' &&
        typeof lastFocusedBeforeOverlay.focus === 'function'
      ) {
        lastFocusedBeforeOverlay.focus();
      }
    }

    function openDrawer() {
      lastFocusedBeforeOverlay = document.activeElement;
      renderDrawerNav();
      document.getElementById('drawer-backdrop').classList.add('is-open');
      const dr = document.getElementById('topic-drawer');
      dr.classList.add('is-open');
      dr.setAttribute('aria-hidden', 'false');
      dr.inert = false;
      setBackgroundInert(true);
      document.getElementById('btn-drawer').setAttribute('aria-expanded', 'true');
      announce('Etkinlik listesi açıldı.');
      setTimeout(() => {
        const cur = dr.querySelector('.drawer-nav-btn[aria-current="page"]');
        (cur || document.getElementById('btn-close-drawer')).focus();
      }, 40);
    }

    function closeDrawer(restoreFocus = false) {
      document.getElementById('drawer-backdrop').classList.remove('is-open');
      const dr = document.getElementById('topic-drawer');
      dr.classList.remove('is-open');
      dr.setAttribute('aria-hidden', 'true');
      dr.inert = true;
      setBackgroundInert(false);
      const btn = document.getElementById('btn-drawer');
      btn.setAttribute('aria-expanded', 'false');
      if (restoreFocus) btn.focus();
    }

    /* ==========================================================================
       7. OLAY DİNLEYİCİLERİ, TAM EKRAN & KLAVYE ERİŞİLEBİLİRLİĞİ
       ========================================================================== */
    document.getElementById('btn-drawer').addEventListener('click', () => {
      const open = document.getElementById('topic-drawer').classList.contains('is-open');
      if (open) closeDrawer(true); else openDrawer();
    });
    document.getElementById('btn-close-drawer').addEventListener('click', () => closeDrawer(true));
    document.getElementById('drawer-backdrop').addEventListener('click', () => closeDrawer(true));
    document.getElementById('modal-close-x').addEventListener('click', closeModal);
    document.getElementById('modal-close-ok').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });
    document.getElementById('g6-stage-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'g6-stage-modal-backdrop') closeG6StageModal(true);
    });

    document.getElementById('skip-link').addEventListener('click', (e) => {
      const m = document.getElementById('main-stage');
      if (m) { e.preventDefault(); m.focus(); }
    });

    document.getElementById('btn-prev').addEventListener('click', () => {
      if (state.currentView > 1) goToView(state.currentView - 1);
    });
    document.getElementById('btn-next').addEventListener('click', () => {
      if (state.currentView < 11 && (state.teacherUnlockAll || isViewCompleted(state.currentView))) {
        unlockNextIfReady();
        goToView(state.currentView + 1);
      }
    });

    /* Tam Ekran (Masaüstü, MacBook, iPad yerli tam ekran + iPhone/iframe Sinema Geniş Ekran modu) */
    const btnFs = document.getElementById('btn-fullscreen');
    const iconFs = document.getElementById('btn-fullscreen-icon');
    const FS_ENTER = '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>';
    const FS_EXIT = '<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>';

    const isIPhoneOrIPod = /iPhone|iPod/i.test(navigator.userAgent || '');
    const hasNativeFullscreen = !isIPhoneOrIPod && Boolean(
      document.fullscreenEnabled ||
      document.webkitFullscreenEnabled ||
      document.mozFullScreenEnabled ||
      document.msFullscreenEnabled
    );
    let cinemaFsTipShown = false;

    function getNativeFullscreenEl() {
      return document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement ||
        null;
    }

    function isCinemaFsActive() {
      return document.documentElement.getAttribute('data-cinema-fs') === '1';
    }

    let cinemaFsTipTimer = null;

    function showCinemaFsTip(message) {
      const host = document.getElementById('game-stage') || document.body;
      if (!host) return;
      let el = document.getElementById('cinema-fs-tip');
      if (!el) {
        el = document.createElement('div');
        el.id = 'cinema-fs-tip';
        el.className = 'cinema-fs-tip';
        el.setAttribute('aria-hidden', 'true');
        host.appendChild(el);
      }
      el.textContent = message;
      el.hidden = false;
      el.classList.remove('is-visible');
      void el.offsetWidth;
      requestAnimationFrame(() => { if (el) el.classList.add('is-visible'); });
      if (typeof announce === 'function') announce(message, false);
      if (cinemaFsTipTimer) { clearTimeout(cinemaFsTipTimer); cinemaFsTipTimer = null; }
      cinemaFsTipTimer = setTimeout(() => {
        el.classList.remove('is-visible');
        setTimeout(() => { if (!el.classList.contains('is-visible')) el.hidden = true; }, 280);
        cinemaFsTipTimer = null;
      }, 4800);
    }

    function hideCinemaFsTip() {
      if (cinemaFsTipTimer) { clearTimeout(cinemaFsTipTimer); cinemaFsTipTimer = null; }
      const el = document.getElementById('cinema-fs-tip');
      if (el) {
        el.classList.remove('is-visible');
        el.hidden = true;
      }
    }

    function setCinemaFs(active, showHint = false) {
      if (active) {
        document.documentElement.setAttribute('data-cinema-fs', '1');
        try { window.scrollTo(0, 1); } catch (e) { }
        if (showHint && !cinemaFsTipShown) {
          cinemaFsTipShown = true;
          showCinemaFsTip(
            isIPhoneOrIPod
              ? 'Geniş Ekran açıldı. iPhone Safari’de üst adres çubuğunu da gizlemek için adres çubuğu simgesinden “Araç Çubuğunu Gizle”yi seçebilirsiniz.'
              : 'Geniş ekran odak modu açıldı. Çıkmak için aynı düğmeye tekrar dokunun.'
          );
        }
      } else {
        document.documentElement.removeAttribute('data-cinema-fs');
        hideCinemaFsTip();
        try { window.scrollTo(0, 0); } catch (e) { }
      }
      syncFullscreenBtn();
      scheduleResponsiveSync();
      setTimeout(scheduleResponsiveSync, 120);
      setTimeout(scheduleResponsiveSync, 320);
    }

    function toggleFullscreen() {
      const nativeEl = getNativeFullscreenEl();
      const cinemaOn = isCinemaFsActive();

      if (nativeEl) {
        const exit = document.exitFullscreen ||
          document.webkitExitFullscreen ||
          document.mozCancelFullScreen ||
          document.msExitFullscreen;
        if (exit) {
          try {
            const p = exit.call(document);
            if (p && typeof p.catch === 'function') p.catch(() => { });
          } catch (e) { }
        }
        return;
      }

      if (cinemaOn) {
        setCinemaFs(false, false);
        return;
      }

      if (hasNativeFullscreen) {
        const target = document.documentElement;
        const req = target && (
          target.requestFullscreen ||
          target.webkitRequestFullscreen ||
          target.mozRequestFullScreen ||
          target.msRequestFullscreen
        );
        if (req) {
          try {
            const p = req.call(target);
            if (p && typeof p.catch === 'function') {
              p.catch(() => setCinemaFs(true, true));
            }
            return;
          } catch (e) {
            setCinemaFs(true, true);
            return;
          }
        }
      }

      // iPhone (iOS WebKit) veya yerli tam ekranın engellendiği iframe ortamları: Sinema Geniş Ekran Modu
      setCinemaFs(true, true);
    }

    const syncFullscreenBtn = () => {
      if (!btnFs || !iconFs) return;
      const isFs = Boolean(getNativeFullscreenEl()) || isCinemaFsActive();
      btnFs.setAttribute('aria-pressed', String(isFs));
      btnFs.setAttribute('aria-label', isFs ? 'Tam ekrandan çık' : 'Tam ekran yap');
      btnFs.setAttribute('title', isFs ? 'Tam ekrandan çık (Alt+F)' : 'Tam ekran yap (Alt+F)');
      iconFs.innerHTML = isFs ? FS_EXIT : FS_ENTER;
    };

    const handleNativeFullscreenChange = () => {
      if (getNativeFullscreenEl() && isCinemaFsActive()) {
        document.documentElement.removeAttribute('data-cinema-fs');
      }
      syncFullscreenBtn();
      scheduleResponsiveSync();
      setTimeout(scheduleResponsiveSync, 90);
      setTimeout(scheduleResponsiveSync, 300);
    };

    if (btnFs) {
      btnFs.hidden = false;
      btnFs.addEventListener('click', toggleFullscreen);
    }
    document.addEventListener('fullscreenchange', handleNativeFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleNativeFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleNativeFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleNativeFullscreenChange);
    document.addEventListener('fullscreenerror', () => {
      if (!getNativeFullscreenEl() && !isCinemaFsActive()) setCinemaFs(true, true);
    });
    document.addEventListener('webkitfullscreenerror', () => {
      if (!getNativeFullscreenEl() && !isCinemaFsActive()) setCinemaFs(true, true);
    });

    function isInputFocused() {
      const t = document.activeElement && document.activeElement.tagName ? document.activeElement.tagName.toLowerCase() : '';
      return t === 'input' || t === 'textarea' || t === 'select';
    }

    function moveFocusInGroup(selector, delta) {
      const items = Array.from(document.querySelectorAll(selector)).filter(el => !el.disabled && el.getAttribute('aria-disabled') !== 'true');
      if (items.length <= 1) return false;
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return false;
      const next = items[(idx + delta + items.length) % items.length];
      next.focus({ preventScroll: false });
      return true;
    }

    document.addEventListener('keydown', (e) => {
      if (isOrientationLocked) return;
      const modalBackdrop = document.getElementById('modal-backdrop');
      const g6ModalBackdrop = document.getElementById('g6-stage-modal-backdrop');
      const drawer = document.getElementById('topic-drawer');
      const modalOpen = modalBackdrop.classList.contains('is-open');
      const g6ModalOpen = Boolean(g6ModalBackdrop && g6ModalBackdrop.classList.contains('is-open'));
      const drawerOpen = drawer.classList.contains('is-open');

      if (e.key === 'Tab' && (modalOpen || g6ModalOpen || drawerOpen)) {
        const container = modalOpen
          ? document.getElementById('modal-dialog')
          : (g6ModalOpen ? document.getElementById('g6-stage-modal-dialog') : drawer);
        const focusables = container.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
        return;
      }

      if (e.key === 'Escape') {
        if (typeof window.cancelActivePointerDrag === 'function' && window.cancelActivePointerDrag()) return;
        if (modalOpen) { closeModal(); return; }
        if (drawerOpen) { closeDrawer(true); return; }
        if (state.g6.selectedTile) {
          state.g6.selectedTile = null;
          if (g6ModalOpen) {
            renderG6StageModalContent(1);
            focusSafe('#g6-stage-modal-body .g6-tile-card:not(.is-used)');
          } else {
            renderView6(document.getElementById('main-stage'));
            focusSafe('.duo-tile:not(.is-used)');
          }
          announce('Kart seçimi iptal edildi.');
          return;
        }
        if (g6ModalOpen) { closeG6StageModal(true); return; }
        if (state.g5.selectedCardId) {
          state.g5.selectedCardId = null;
          renderView5(document.getElementById('main-stage'));
          announce('Kart seçimi iptal edildi.');
          focusSafe('.duo-tile:not(.is-used)');
        } else if (state.g8.selectedCardId) {
          state.g8.selectedCardId = null;
          renderView8(document.getElementById('main-stage'));
          announce('Kart seçimi iptal edildi.');
          focusSafe('.duo-tile:not(.is-used)');
        } else if (state.currentView === 4 && isInputFocused() && document.activeElement) {
          document.activeElement.blur();
        } else if (isCinemaFsActive()) {
          setCinemaFs(false, false);
        }
        return;
      }

      /* Görünüm 4 (Söz Çemberi): K tuşu ile Kolay Mod açma / kapatma */
      if (state.currentView === 4 && !state.g4.done && !modalOpen && !g6ModalOpen && !drawerOpen && !e.ctrlKey && !e.metaKey) {
        if (e.key === 'k' || e.key === 'K' || e.code === 'KeyK') {
          if (!isInputFocused() || e.altKey) {
            e.preventDefault();
            toggleWheelEasyMode();
            return;
          }
        }
      }

      if (e.altKey) {
        const k = (e.key || '').toLowerCase();
        if (k === 'm' || e.code === 'KeyM') { e.preventDefault(); document.getElementById('btn-drawer').click(); }
        else if (k === 'f' || e.code === 'KeyF') { e.preventDefault(); toggleFullscreen(); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); document.getElementById('btn-next').click(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); document.getElementById('btn-prev').click(); }
        return;
      }

      /* Ok tuşlarıyla gruplar içi hızlı klavye gezinimi (G6 aşama modalı içi dâhil) */
      if (!isInputFocused() && !modalOpen && !drawerOpen && (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowUp')) {
        const delta = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1;
        const active = document.activeElement;
        if (active && active.classList && active.classList.contains('drop-bucket') && moveFocusInGroup('.drop-bucket', delta)) { e.preventDefault(); return; }
        if (active && active.classList && active.classList.contains('s5-drop-box') && moveFocusInGroup('.s5-drop-box', delta)) { e.preventDefault(); return; }
        if (active && active.classList && active.classList.contains('s8-gate-zone') && moveFocusInGroup('.s8-gate-zone', delta)) { e.preventDefault(); return; }
        if (active && active.classList && active.classList.contains('drop-slot') && moveFocusInGroup('.drop-slot:not(.is-filled)', delta)) { e.preventDefault(); return; }
        if (active && active.classList && active.classList.contains('duo-tile') && moveFocusInGroup('.duo-tile:not(.is-used)', delta)) { e.preventDefault(); return; }
        if (active && active.classList && active.classList.contains('g6-tile-card') && moveFocusInGroup('#g6-stage-modal-body .g6-tile-card:not(.is-used)', delta)) { e.preventDefault(); return; }
        if (active && active.classList && active.classList.contains('mcq-option') && moveFocusInGroup('.mcq-option:not(:disabled):not(.is-locked)', delta)) { e.preventDefault(); return; }
        if (active && active.classList && active.classList.contains('easy-option-btn') && moveFocusInGroup('.easy-option-btn:not(:disabled):not(.is-locked)', delta)) { e.preventDefault(); return; }
      }

      /* G5 & G8 için hızlı klavye kutu kısayolları (1 ve 2) */
      if (!isInputFocused() && !modalOpen && !drawerOpen) {
        if (state.currentView === 5 && state.g5.selectedCardId) {
          if (e.key === '1') { e.preventDefault(); dropG5Into('acik'); }
          else if (e.key === '2') { e.preventDefault(); dropG5Into('ortuk'); }
        } else if (state.currentView === 8 && state.g8.selectedCardId) {
          if (e.key === '1') { e.preventDefault(); dropG8Into('edebi'); }
          else if (e.key === '2') { e.preventDefault(); dropG8Into('gunluk'); }
        }
      }
    });

    /* ==========================================================================
       8. BAŞLATMA VE EKRAN / YÖNELİM SENKRONİZASYONU
       ========================================================================== */
    window.addEventListener('resize', scheduleResponsiveSync);
    window.addEventListener('orientationchange', () => {
      scheduleResponsiveSync();
      setTimeout(scheduleResponsiveSync, 140);
      setTimeout(scheduleResponsiveSync, 320);
    });
    if (window.screen && window.screen.orientation && typeof window.screen.orientation.addEventListener === 'function') {
      try { window.screen.orientation.addEventListener('change', scheduleResponsiveSync); } catch (e) { }
    }
    if (window.visualViewport && typeof window.visualViewport.addEventListener === 'function') {
      window.visualViewport.addEventListener('resize', scheduleResponsiveSync);
      window.visualViewport.addEventListener('scroll', scheduleResponsiveSync);
    }
    window.addEventListener('DOMContentLoaded', scheduleResponsiveSync);
    window.addEventListener('load', scheduleResponsiveSync);
    if (typeof ResizeObserver !== 'undefined') {
      const stageEl = document.getElementById('main-stage');
      if (stageEl) {
        new ResizeObserver(() => scheduleResponsiveSync()).observe(stageEl);
      }
    }
    document.addEventListener('pointerdown', () => {
      lastInputModality = 'pointer';
    }, true);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ' || (e.key && e.key.indexOf('Arrow') === 0)) {
        lastInputModality = 'keyboard';
      }
    }, true);
    let firstGestureAudioHandled = false;
    const ensureIosAudioUnlockedOnGesture = (ev) => {
      userActivatedAudio = true;
      if (typeof unlockCharacterAudioForIOS === 'function') {
        const ctxRunning = Boolean(typeof voiceAudioCtx !== 'undefined' && voiceAudioCtx && voiceAudioCtx.state === 'running');
        const htmlUnlocked = Boolean(typeof dedeAudioUnlocked !== 'undefined' && dedeAudioUnlocked);
        if (!ctxRunning || !htmlUnlocked) {
          unlockCharacterAudioForIOS();
        }
      }
      if (ev && ev.target && ev.target.closest && ev.target.closest('#btn-audio-toggle')) return;
      if (state.a11y.voiceEnabled && typeof syncStoryFlowBgm === 'function') {
        syncStoryFlowBgm();
      }
      if (speechBlockedByAutoplay && state.a11y.voiceEnabled) {
        speechBlockedByAutoplay = false;
        if (activeDialogueRunner && activeDialogueRunner.seq === speechSequenceId) {
          if (activeSpeechTimer) { clearTimeout(activeSpeechTimer); activeSpeechTimer = null; }
          activeDialogueRunner.restartAloud();
        } else if (lastSingleSpeech && lastSingleSpeech.view === state.currentView) {
          speakAs(lastSingleSpeech.role, lastSingleSpeech.text);
        }
      }
    };
    ['touchstart', 'touchend', 'pointerdown', 'click', 'keydown'].forEach(evt => {
      document.addEventListener(evt, ensureIosAudioUnlockedOnGesture, { capture: true, passive: true });
    });

    /* Mobil arka plan / ekran kilidi dönüşünde ses bağlamını güvenli biçimde yönet */
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        try { if (typeof stopIntroKopuzBgm === 'function') stopIntroKopuzBgm(false); } catch (e) { }
        try { if (typeof stopCaveSheepAmbience === 'function') stopCaveSheepAmbience(); } catch (e) { }
        try { if (typeof stopG4FireAndBreathAmbience === 'function') stopG4FireAndBreathAmbience(); } catch (e) { }
        try { if (typeof stopDawnAmbience === 'function') stopDawnAmbience(); } catch (e) { }
      } else {
        scheduleResponsiveSync();
        if (userActivatedAudio && state.a11y.voiceEnabled) {
          try { if (typeof getSharedAudioContext === 'function') getSharedAudioContext(); } catch (e) { }
          try { if (typeof syncStoryFlowBgm === 'function') syncStoryFlowBgm(); } catch (e) { }
          try {
            if (state.currentView === 3 || state.currentView === 8) startCaveSheepAmbience(state.currentView);
            if ((state.currentView === 4 || state.currentView === 5 || state.currentView === 6) && typeof startG4FireAndBreathAmbience === 'function') startG4FireAndBreathAmbience();
            if (state.currentView === 9 && typeof startDawnAmbience === 'function') startDawnAmbience();
          } catch (e) { }
        }
      }
    });
    window.addEventListener('pageshow', () => {
      scheduleResponsiveSync();
      if (userActivatedAudio && typeof getSharedAudioContext === 'function') {
        try { getSharedAudioContext(); } catch (e) { }
      }
    });

    /* Mobil sanal klavye kapandığında 16:9 sahne ölçeğini temiz biçimde geri oturt */
    document.addEventListener('focusout', (e) => {
      const t = e && e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (t === 'input' || t === 'textarea') {
        setTimeout(scheduleResponsiveSync, 120);
        setTimeout(scheduleResponsiveSync, 360);
      }
    });

    /* Dokunmatik ve kalemli cihazlarda (iPhone, iPad, Apple Pencil, Android, Akıllı Tahta) sürükle-bırak motoru (Sahne 5, 6 ve 8) */
    (function initTouchDragSupport() {
      let dragCtx = null;
      let suppressClickUntil = 0;

      const getTargetsForKind = (kind) => {
        if (kind === 'g5') {
          return Array.from(document.querySelectorAll('#bucket-acik, #bucket-ortuk'))
            .map(el => ({ el, key: el.id === 'bucket-acik' ? 'acik' : 'ortuk' }));
        }
        if (kind === 'g6') {
          return Array.from(document.querySelectorAll('#g6-stage-modal-body .ember-verse-card[data-verse-id]:not(.is-matched)'))
            .map(el => ({ el, key: el.getAttribute('data-verse-id') }))
            .filter(item => Boolean(item.key));
        }
        if (kind === 'g8') {
          return Array.from(document.querySelectorAll('#gate-edebi, #gate-gunluk'))
            .map(el => ({ el, key: el.id === 'gate-edebi' ? 'edebi' : 'gunluk' }));
        }
        return [];
      };

      const clearDragHover = () => {
        document.querySelectorAll('.is-dragover').forEach(el => el.classList.remove('is-dragover'));
      };

      const setTargetsReady = (kind, on) => {
        getTargetsForKind(kind).forEach(({ el }) => {
          el.classList.toggle('is-touch-target-ready', on);
        });
      };

      const restorePrevSelection = (ctx) => {
        if (!ctx) return;
        if (ctx.kind === 'g5') state.g5.selectedCardId = ctx.prevSelection;
        else if (ctx.kind === 'g6') state.g6.selectedTile = ctx.prevSelection;
        else if (ctx.kind === 'g8') state.g8.selectedCardId = ctx.prevSelection;
      };

      const cleanupTouchDrag = (shouldRestoreSelection = false) => {
        clearDragHover();
        document.body.classList.remove('is-touch-dragging-active');
        if (dragCtx) {
          setTargetsReady(dragCtx.kind, false);
          if (dragCtx.sourceEl) {
            dragCtx.sourceEl.classList.remove('is-touch-dragging');
            if (dragCtx.prevDraggable !== undefined) {
              dragCtx.sourceEl.setAttribute('draggable', dragCtx.prevDraggable);
            }
            if (dragCtx.pointerId != null && typeof dragCtx.sourceEl.releasePointerCapture === 'function') {
              try {
                if (dragCtx.sourceEl.hasPointerCapture && dragCtx.sourceEl.hasPointerCapture(dragCtx.pointerId)) {
                  dragCtx.sourceEl.releasePointerCapture(dragCtx.pointerId);
                }
              } catch (err) { }
            }
          }
          if (dragCtx.ghostEl && dragCtx.ghostEl.parentNode) {
            dragCtx.ghostEl.parentNode.removeChild(dragCtx.ghostEl);
          }
          if (shouldRestoreSelection && dragCtx.dragging) {
            restorePrevSelection(dragCtx);
          }
        }
        dragCtx = null;
      };

      const matchElementToTarget = (kind, el) => {
        if (!el || !el.closest) return null;
        if (kind === 'g5') {
          const b = el.closest('#bucket-acik, #bucket-ortuk');
          return b ? { el: b, key: b.id === 'bucket-acik' ? 'acik' : 'ortuk' } : null;
        }
        if (kind === 'g6') {
          const slot = el.closest('.ember-verse-card[data-verse-id]:not(.is-matched), .drop-slot[data-verse-id]:not(.is-filled)');
          if (!slot) return null;
          const vId = slot.getAttribute('data-verse-id');
          return vId ? { el: slot, key: vId } : null;
        }
        if (kind === 'g8') {
          const g = el.closest('#gate-edebi, #gate-gunluk');
          return g ? { el: g, key: g.id === 'gate-edebi' ? 'edebi' : 'gunluk' } : null;
        }
        return null;
      };

      const findDropTarget = (kind, x, y, visualW = 140, visualH = 48) => {
        const direct = matchElementToTarget(kind, document.elementFromPoint(x, y));
        if (direct) return direct;

        const ghostCenterY = y - visualH * 0.14;
        const lifted = matchElementToTarget(kind, document.elementFromPoint(x, ghostCenterY));
        if (lifted) return lifted;

        // Hayalet kart dikdörtgeni ile hedef alanlar arasında en büyük kesişimi bul (küçük mobil ekranlar için toleranslı bırakma)
        const gLeft = x - visualW * 0.5;
        const gRight = x + visualW * 0.5;
        const gTop = y - visualH * 0.58;
        const gBottom = y + visualH * 0.42;
        const gArea = Math.max(1, (gRight - gLeft) * (gBottom - gTop));

        let best = null;
        let bestOverlap = 0;
        const targets = getTargetsForKind(kind);
        for (let i = 0; i < targets.length; i++) {
          const t = targets[i];
          const r = t.el.getBoundingClientRect();
          const ox = Math.max(0, Math.min(gRight, r.right) - Math.max(gLeft, r.left));
          const oy = Math.max(0, Math.min(gBottom, r.bottom) - Math.max(gTop, r.top));
          const overlap = ox * oy;
          if (overlap > bestOverlap && (overlap / gArea) >= 0.16) {
            bestOverlap = overlap;
            best = t;
          }
        }
        return best;
      };

      const resolveDraggableCard = (eventTarget) => {
        const target = eventTarget && eventTarget.closest
          ? eventTarget.closest('.s5-card-item, .g6-tile-card, .s8-card-item')
          : null;
        if (!target || target.disabled || target.classList.contains('is-used')) return null;

        let kind = null;
        let payload = null;
        let prevSelection = null;
        if (target.classList.contains('s5-card-item')) {
          kind = 'g5';
          payload = target.getAttribute('data-card-id');
          prevSelection = state.g5.selectedCardId;
        } else if (target.classList.contains('g6-tile-card')) {
          kind = 'g6';
          payload = parseInt(target.getAttribute('data-tile-idx') || '-1', 10);
          if (isNaN(payload) || payload < 0) return null;
          prevSelection = state.g6.selectedTile;
        } else if (target.classList.contains('s8-card-item')) {
          kind = 'g8';
          payload = target.getAttribute('data-card-id');
          prevSelection = state.g8.selectedCardId;
        }
        if (!kind || payload === null) return null;
        return { kind, payload, prevSelection, sourceEl: target };
      };

      const beginDragVisual = (ctx, clientX, clientY) => {
        ctx.dragging = true;
        userActivatedAudio = true;
        document.body.classList.add('is-touch-dragging-active');
        if (typeof unlockCharacterAudioForIOS === 'function') unlockCharacterAudioForIOS();
        if (typeof playCardSelectTick === 'function') playCardSelectTick();

        if (ctx.kind === 'g5') {
          state.g5.selectedCardId = ctx.payload;
          if (typeof silenceG5Narration === 'function') silenceG5Narration();
          else {
            if (typeof stopSpeech === 'function') stopSpeech();
            if (typeof duckIntroKopuzBgm === 'function') duckIntroKopuzBgm(false);
          }
        } else if (ctx.kind === 'g6' && typeof G6_TILES !== 'undefined') {
          state.g6.selectedTile = G6_TILES[ctx.payload] || null;
        } else if (ctx.kind === 'g8') {
          state.g8.selectedCardId = ctx.payload;
          if (typeof stopSpeech === 'function') stopSpeech();
          if (typeof duckIntroKopuzBgm === 'function') duckIntroKopuzBgm(false);
        }

        const rect = ctx.sourceEl.getBoundingClientRect();
        const origW = ctx.sourceEl.offsetWidth || rect.width || 160;
        const origH = ctx.sourceEl.offsetHeight || rect.height || 52;
        const stageScale = origW > 0 ? (rect.width / origW) : 1;
        ctx.visualW = rect.width || origW;
        ctx.visualH = rect.height || origH;

        const ghost = ctx.sourceEl.cloneNode(true);
        ghost.classList.remove('is-selected', 'is-dragging', 'is-touch-dragging');
        ghost.classList.add('touch-drag-ghost');
        if (ctx.pointerType === 'mouse') ghost.classList.add('is-mouse-drag');
        ghost.removeAttribute('id');
        ghost.setAttribute('aria-hidden', 'true');
        ghost.setAttribute('draggable', 'false');

        const srcCs = getComputedStyle(ctx.sourceEl);
        ghost.style.width = `${Math.round(origW)}px`;
        ghost.style.height = `${Math.round(origH)}px`;
        ghost.style.padding = srcCs.padding;
        ghost.style.borderRadius = srcCs.borderRadius;
        ghost.style.setProperty('--drag-scale', (stageScale * 1.05).toFixed(4));
        ghost.style.left = `${clientX}px`;
        ghost.style.top = `${clientY}px`;

        const srcText = ctx.sourceEl.querySelector('.s5-card-text, .g6-tile-card-text, .s8-card-text');
        const ghostText = ghost.querySelector('.s5-card-text, .g6-tile-card-text, .s8-card-text');
        if (srcText && ghostText) {
          const tCs = getComputedStyle(srcText);
          ghostText.style.fontFamily = tCs.fontFamily;
          ghostText.style.fontSize = tCs.fontSize;
          ghostText.style.fontWeight = tCs.fontWeight;
          ghostText.style.lineHeight = tCs.lineHeight;
          ghostText.style.color = tCs.color;
          ghostText.style.textAlign = tCs.textAlign;
        }

        document.body.appendChild(ghost);
        ctx.ghostEl = ghost;
        ctx.sourceEl.classList.add('is-touch-dragging');
        setTargetsReady(ctx.kind, true);

        if (ctx.pointerId != null && typeof ctx.sourceEl.setPointerCapture === 'function') {
          try { ctx.sourceEl.setPointerCapture(ctx.pointerId); } catch (err) { }
        }
      };

      const finishDrop = (ctx, clientX, clientY) => {
        const hit = findDropTarget(ctx.kind, clientX, clientY, ctx.visualW, ctx.visualH);
        const didDrag = ctx.dragging;
        if (didDrag) suppressClickUntil = Date.now() + 360;
        cleanupTouchDrag(!hit || !hit.key);
        if (!didDrag) return;

        if (hit && hit.key) {
          if (ctx.kind === 'g5' && typeof dropG5Into === 'function') {
            state.g5.selectedCardId = ctx.payload;
            dropG5Into(hit.key);
          } else if (ctx.kind === 'g6' && typeof dropG6Into === 'function' && typeof G6_TILES !== 'undefined') {
            state.g6.selectedTile = G6_TILES[ctx.payload] || null;
            dropG6Into(hit.key);
          } else if (ctx.kind === 'g8' && typeof dropG8Into === 'function') {
            state.g8.selectedCardId = ctx.payload;
            dropG8Into(hit.key, { x: clientX, y: clientY });
          }
        }
      };

      window.cancelActivePointerDrag = () => {
        if (!dragCtx) return false;
        const wasDragging = Boolean(dragCtx.dragging);
        cleanupTouchDrag(true);
        return wasDragging;
      };

      // Sürükleme bitiminde tarayıcının üretebileceği yapay click olayını engelle;
      // yeni bir gerçek dokunma/tıklama başladığında bastırmayı hemen kaldır (hızlı oyuncunun tıklamasını yutma)
      document.addEventListener('pointerdown', () => {
        suppressClickUntil = 0;
      }, true);
      document.addEventListener('click', (e) => {
        if (Date.now() < suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);

      if (window.PointerEvent) {
        // Pointer Events destekli tüm cihazlarda (iPhone, iPad, MacBook Safari/Chrome, Windows, Android)
        // yerli HTML5 drag çakışmasını kapatıp ölçek-uyumlu tek bir sürükle-bırak motoru kullan
        document.addEventListener('dragstart', (e) => {
          if (resolveDraggableCard(e.target)) {
            e.preventDefault();
          }
        }, true);

        document.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          if (e.pointerType !== 'touch' && e.pointerType !== 'pen' && e.pointerType !== 'mouse') return;
          if (!e.isPrimary) return;
          const info = resolveDraggableCard(e.target);
          if (!info) return;

          const prevDraggable = info.sourceEl.getAttribute('draggable');
          if (prevDraggable !== null) info.sourceEl.setAttribute('draggable', 'false');

          dragCtx = {
            ...info,
            pointerType: e.pointerType,
            prevDraggable: prevDraggable !== null ? prevDraggable : 'true',
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            lastX: e.clientX,
            lastY: e.clientY,
            visualW: 140,
            visualH: 48,
            dragging: false,
            ghostEl: null
          };
        }, { passive: true });

        document.addEventListener('pointermove', (e) => {
          if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
          const dx = e.clientX - dragCtx.startX;
          const dy = e.clientY - dragCtx.startY;
          const threshold = dragCtx.pointerType === 'mouse' ? 6 : 8;

          if (!dragCtx.dragging) {
            if (Math.hypot(dx, dy) < threshold) return;
            beginDragVisual(dragCtx, e.clientX, e.clientY);
          }

          if (e.cancelable) e.preventDefault();
          dragCtx.lastX = e.clientX;
          dragCtx.lastY = e.clientY;
          if (dragCtx.ghostEl) {
            dragCtx.ghostEl.style.left = `${e.clientX}px`;
            dragCtx.ghostEl.style.top = `${e.clientY}px`;
          }

          clearDragHover();
          const hit = findDropTarget(dragCtx.kind, e.clientX, e.clientY, dragCtx.visualW, dragCtx.visualH);
          if (hit && hit.el) hit.el.classList.add('is-dragover');
        }, { passive: false });

        window.addEventListener('pointerup', (e) => {
          if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
          const ctx = dragCtx;
          if (ctx.dragging && e.cancelable) e.preventDefault();
          finishDrop(ctx, e.clientX, e.clientY);
        }, { passive: false });

        window.addEventListener('pointercancel', (e) => {
          if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
          cleanupTouchDrag(true);
        }, { passive: true });

        // iOS Safari'de parmak sürüklenirken sayfanın lastik gibi kaymasını kesin olarak engelle
        document.addEventListener('touchmove', (e) => {
          if (dragCtx && e.cancelable) e.preventDefault();
        }, { passive: false });
      } else {
        // Eski WebKit / yalnızca TouchEvent destekleyen cihazlar için yedek yol
        document.addEventListener('touchstart', (e) => {
          if (!e.touches || e.touches.length !== 1) return;
          const info = resolveDraggableCard(e.target);
          if (!info) return;
          const t = e.touches[0];
          dragCtx = {
            ...info,
            pointerId: null,
            startX: t.clientX,
            startY: t.clientY,
            lastX: t.clientX,
            lastY: t.clientY,
            visualW: 140,
            visualH: 48,
            dragging: false,
            ghostEl: null
          };
        }, { passive: true });

        document.addEventListener('touchmove', (e) => {
          if (!dragCtx || !e.touches || e.touches.length !== 1) return;
          const t = e.touches[0];
          if (!dragCtx.dragging) {
            if (Math.hypot(t.clientX - dragCtx.startX, t.clientY - dragCtx.startY) < 8) return;
            beginDragVisual(dragCtx, t.clientX, t.clientY);
          }
          if (e.cancelable) e.preventDefault();
          dragCtx.lastX = t.clientX;
          dragCtx.lastY = t.clientY;
          if (dragCtx.ghostEl) {
            dragCtx.ghostEl.style.left = `${t.clientX}px`;
            dragCtx.ghostEl.style.top = `${t.clientY}px`;
          }
          clearDragHover();
          const hit = findDropTarget(dragCtx.kind, t.clientX, t.clientY, dragCtx.visualW, dragCtx.visualH);
          if (hit && hit.el) hit.el.classList.add('is-dragover');
        }, { passive: false });

        document.addEventListener('touchend', (e) => {
          if (!dragCtx) return;
          const ctx = dragCtx;
          const t = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0] : { clientX: ctx.lastX, clientY: ctx.lastY };
          if (ctx.dragging && e.cancelable) e.preventDefault();
          finishDrop(ctx, t.clientX, t.clientY);
        }, { passive: false });

        document.addEventListener('touchcancel', () => cleanupTouchDrag(true), { passive: true });
      }

      window.addEventListener('blur', () => cleanupTouchDrag(true));
    })();

    const handleFirstUserGestureForAudio = (ev) => {
      if (ev && ev.target && ev.target.closest && (ev.target.closest('#btn-audio-toggle') || ev.target.closest('#intro-video-play-overlay') || ev.target.closest('#scene2-video-play-overlay') || ev.target.closest('#scene7-video-play-overlay'))) {
        return;
      }
      if (firstGestureAudioHandled) return;
      firstGestureAudioHandled = true;
      ['pointerdown', 'keydown', 'touchstart', 'touchend'].forEach(evt => {
        document.removeEventListener(evt, handleFirstUserGestureForAudio, true);
      });
      userActivatedAudio = true;
      if (typeof unlockCharacterAudioForIOS === 'function') unlockCharacterAudioForIOS();
      if (!state.a11y.voiceEnabled) return;
      if (state.currentView === 1) {
        if (introVideoPlaying) {
          const introVid = document.getElementById('intro-video-layer');
          if (introVid) {
            if (state.a11y.voiceEnabled) {
              introVid.removeAttribute('muted');
              introVid.muted = false;
              introVid.volume = 1;
            } else {
              introVid.muted = true;
            }
            try {
              const p = introVid.play();
              if (p && typeof p.catch === 'function') p.catch(() => { });
            } catch (e) { }
          }
          return;
        }
        if (kopuzBgmCtx && kopuzBgmCtx.state === 'suspended') {
          try { kopuzBgmCtx.resume(); } catch (e) { }
        } else if (typeof syncStoryFlowBgm === 'function') {
          syncStoryFlowBgm();
        }
      } else if (typeof syncStoryFlowBgm === 'function') {
        syncStoryFlowBgm();
      }
      const dedeAudioBusy = Boolean(typeof isCharacterVoicePlaying === 'function' ? isCharacterVoicePlaying() : (typeof activeDedeAudio !== 'undefined' && activeDedeAudio && !activeDedeAudio.paused));
      const synthBusy = dedeAudioBusy || (('speechSynthesis' in window && window.speechSynthesis)
        && (window.speechSynthesis.speaking || window.speechSynthesis.pending));
      if (speechBlockedByAutoplay || (state.currentView === 1 && !introSpeechEverStarted && !synthBusy)) {
        speechBlockedByAutoplay = false;
        try {
          if ('speechSynthesis' in window && window.speechSynthesis) {
            window.speechSynthesis.resume();
          }
        } catch (e) { }
        if (activeDialogueRunner && activeDialogueRunner.seq === speechSequenceId) {
          if (activeSpeechTimer) { clearTimeout(activeSpeechTimer); activeSpeechTimer = null; }
          activeDialogueRunner.restartAloud();
        } else if (state.currentView === 1) {
          startIntroDialogueWithBubbles();
        } else if (lastSingleSpeech && lastSingleSpeech.view === state.currentView) {
          speakAs(lastSingleSpeech.role, lastSingleSpeech.text);
        }
      }
    };
    ['pointerdown', 'keydown', 'touchstart', 'touchend'].forEach(evt => {
      document.addEventListener(evt, handleFirstUserGestureForAudio, { capture: true });
    });
    try {
      if ('speechSynthesis' in window && window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = () => {
          try { window.speechSynthesis.getVoices(); } catch (e) { }
        };
        window.speechSynthesis.getVoices();
      }
    } catch (e) { }
    ebaBridge.init();
    /* Sayfa / EBA oturumu kapanırken son durumu kaydedip SCORM LMSFinish / Terminate çağrısını güvenle tamamla */
    const finishScormSessionSafely = () => {
      try { if (!pendingSavedJourney) persistState(); } catch (e) { }
      try { ebaBridge.finish(); } catch (e) { }
    };
    window.addEventListener('pagehide', finishScormSessionSafely);
    window.addEventListener('beforeunload', finishScormSessionSafely);
    window.addEventListener('unload', finishScormSessionSafely);
    /* EBA kullanıcı hesabında ilk kez açılıyorsa yalnızca "Başla" görünür; bir kez açıp kapattıysa sonraki açılışta "Kaldığın Yerden Devam Et" de çıkar */
    pendingSavedJourney = (typeof peekSavedJourneyProgress === 'function') ? peekSavedJourneyProgress() : null;
    state = createInitialState();
    state.currentView = 1;
    state.hasOpenedOnce = true;
    if (!pendingSavedJourney) {
      persistState();
    }
    loadSavedA11y();
    applyA11ySettings();
    hydrateEmbeddedImages(document);
    updateOrientationLock();
    renderCurrentView();
    hydrateEmbeddedImages(document.getElementById('game-stage'));
    updateResponsiveStage();
