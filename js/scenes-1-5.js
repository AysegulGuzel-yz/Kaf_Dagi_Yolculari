    /* ==========================================================================
       5. SAHNE OLUŞTURUCULAR (GÖRÜNÜM 1 – 11)
       ========================================================================== */
    function renderCurrentView() {
      if (state.currentView !== 3 && state.currentView !== 8) {
        stopCaveSheepAmbience();
      }
      if (state.currentView !== 4 && state.currentView !== 5 && state.currentView !== 6) {
        if (typeof stopG4FireAndBreathAmbience === 'function') stopG4FireAndBreathAmbience();
      }
      if (state.currentView !== 9) {
        if (typeof stopDawnAmbience === 'function') stopDawnAmbience();
      }
      const stage = document.getElementById('main-stage');
      if (stage) stage.setAttribute('data-view', String(state.currentView));
      switch (state.currentView) {
        case 1: renderView1(stage); break;
        case 2: renderView2(stage); break;
        case 3: renderView3(stage); break;
        case 4: renderView4(stage); break;
        case 5: renderView5(stage); break;
        case 6: renderView6(stage); break;
        case 7: renderView7(stage); break;
        case 8: renderView8(stage); break;
        case 9: renderView9(stage); break;
        case 10: renderView10(stage); break;
        case 11: renderView11(stage); break;
        default: renderView1(stage); break;
      }
      updateEbaBadge();
      updateNavControls();
      if (typeof syncStoryFlowBgm === 'function') syncStoryFlowBgm();
    }

    /* ---------- GÖRÜNÜM 1: GİRİŞ (SIRALI 2 GÖRSEL: 5 SN -> TEL KOPMASI + OCAK TİTREMESİ) ---------- */
    const G1_DIALOGUE = [
      { role: 'dede', text: 'Boy boylayıp soy soylayacaktım, dilim tutuldu. Kopuzumun telleri birer birer kopuyor.' },
      { role: 'dede', text: 'Ozanlar türkülerini, analar masallarını unutuyor. Sözler dünyadan çekiliyor, yavrularım.' },
      { role: 'bengu', text: 'Sözler nereye gidiyor, Dede?' },
      { role: 'dede', text: 'Geldikleri yere: dünyanın ucundaki Kaf Dağı’na. Sözün kaynağı oradadır.' },
      { role: 'dede', text: 'Ben o yolu yürüyemem artık. Siz gideceksiniz.' },
      { role: 'ayaz', text: 'Kaf Dağı masallarda bile uzak. Yolu bilen yok ki.' },
      { role: 'dede', text: 'Yolu söz bilir. Her engelde bir söz kazanacaksınız.' },
      { role: 'dede', text: 'Kazandığınız her söz, kopuzuma bir tel olacak.' }
    ];

    function enableIntroStartButton() {
      const btn = document.getElementById('btn-start-journey');
      if (btn) {
        btn.disabled = false;
        btn.removeAttribute('aria-disabled');
        btn.removeAttribute('title');
      }
    }

    function showIntroSpeechBubble(role, text) {
      const bubble = document.getElementById('intro-speech-bubble');
      const stageWrap = document.getElementById('intro-bubble-stage');
      const speakerEl = document.getElementById('intro-bubble-speaker');
      const textEl = document.getElementById('intro-bubble-text');
      if (!bubble || !speakerEl || !textEl) return;
      if (stageWrap) {
        // Seslendirme aktifken (Dede Korkut / Bengü / Ayaz zaten konuşurken) ekran okuyucu balonu tekrar okumasın
        stageWrap.setAttribute('aria-hidden', state.a11y.voiceEnabled ? 'true' : 'false');
      }
      bubble.setAttribute('data-speaker', role || 'dede');
      speakerEl.textContent = roleDisplayName(role || 'dede');
      textEl.textContent = text;
      bubble.hidden = false;
      bubble.style.animation = 'none';
      void bubble.offsetWidth;
      bubble.style.animation = '';
    }

    function hideIntroSpeechBubble() {
      const bubble = document.getElementById('intro-speech-bubble');
      if (bubble) bubble.hidden = true;
    }

    function startIntroDialogueWithBubbles() {
      if (state.currentView !== 1) return;
      if (introDialogueStartTimer) {
        clearTimeout(introDialogueStartTimer);
        introDialogueStartTimer = null;
      }
      playCharacterSequence(
        G1_DIALOGUE,
        () => {
          if (state.currentView === 1) {
            const bubble = document.getElementById('intro-speech-bubble');
            const adv = document.getElementById('intro-bubble-advance');
            if (bubble) bubble.classList.remove('is-clickable');
            if (adv) adv.hidden = true;
            duckIntroKopuzBgm(false, 0.088);
            enableIntroStartButton();
          }
        },
        (lineIdx, item) => {
          if (state.currentView !== 1) return;
          const role = item.role || 'dede';
          showIntroSpeechBubble(role, item.text);
          const bubble = document.getElementById('intro-speech-bubble');
          const adv = document.getElementById('intro-bubble-advance');
          if (bubble) bubble.classList.add('is-clickable');
          if (adv) adv.hidden = false;
          duckIntroKopuzBgm(role === 'dede');
        }
      );
    }

    function beginIntroImagesAndSpeech(alsoSpeak) {
      if (state.currentView !== 1) return;
      const frame1 = document.getElementById('intro-frame-1');
      const titleImg = document.getElementById('intro-title-overlay');
      if (frame1) {
        frame1.classList.remove('is-entering');
        void frame1.offsetWidth;
        frame1.classList.add('is-entering');
      }
      if (titleImg) {
        titleImg.classList.remove('is-revealed');
        void titleImg.offsetWidth;
        titleImg.classList.add('is-revealed');
      }
      /* 1. Görsel ve başlık görünür hâle gelir gelmez kopuz fonu ve Dede Korkut seslendirmesi başlar;
         Dede Korkut konuşurken kopuz fonu kısılır. */
      startIntroKopuzBgm();

      if (alsoSpeak) {
        introSpeechEverStarted = false;
        let dialogueLaunched = false;
        const launchDialogueOnce = () => {
          if (dialogueLaunched || state.currentView !== 1) return;
          dialogueLaunched = true;
          startIntroDialogueWithBubbles();
        };
        /* Görsel sahneye yerleşirken kısa bekleme (1,0 sn) ardından seslendirme başlar */
        const speechDelayMs = state.a11y.reducedMotion ? 500 : 1000;
        introDialogueStartTimer = setTimeout(launchDialogueOnce, speechDelayMs);
      }

      /* 1. Sıra: oba ve ocak başı sahnesi gösterilir;
         ardından 2. sırada kopuz telinin koptuğu ve ocağın ışığının titrediği görsel gelir. */
      introSequenceTimer = setTimeout(() => {
        const frame2 = document.getElementById('intro-frame-2');
        const flk = document.getElementById('hearth-flicker-overlay');
        const sparks = document.getElementById('intro-string-sparks');
        if (frame2) {
          frame2.classList.add('is-visible');
          if (!state.a11y.reducedMotion) frame2.classList.add('is-flickering');
        }
        if (flk && !state.a11y.reducedMotion) {
          flk.classList.add('is-flickering');
        }
        if (sparks && !state.a11y.reducedMotion) {
          sparks.classList.remove('is-snapped');
          void sparks.offsetWidth;
          sparks.classList.add('is-snapped');
        }
        if (userActivatedAudio) playKopuzSnapTone();

        introFlickerTimer = setTimeout(() => {
          if (frame2) frame2.classList.remove('is-flickering');
          if (flk) flk.classList.remove('is-flickering');
          if (sparks) sparks.classList.remove('is-snapped');
        }, 3500);
      }, 7500);
    }

    function startIntroVisualSequence(alsoSpeak) {
      clearIntroTimers();
      hideIntroSpeechBubble();
      const showcase = document.querySelector('#main-stage[data-view="1"] .scene-showcase');
      const hero = document.querySelector('.intro-stage-hero');
      const vid = document.getElementById('intro-video-layer');
      const f1 = document.getElementById('intro-frame-1');
      const f2 = document.getElementById('intro-frame-2');
      const titleImg = document.getElementById('intro-title-overlay');
      const flicker = document.getElementById('hearth-flicker-overlay');
      const snapSparks = document.getElementById('intro-string-sparks');
      if (snapSparks) snapSparks.classList.remove('is-snapped');
      if (f1) {
        f1.classList.remove('is-entering');
        void f1.offsetWidth;
      }
      if (titleImg) {
        titleImg.classList.remove('is-revealed');
        void titleImg.offsetWidth;
      }
      if (f2) {
        f2.classList.remove('is-visible', 'is-flickering');
        void f2.offsetWidth;
      }
      if (flicker) {
        flicker.classList.remove('is-flickering');
        void flicker.offsetWidth;
      }

      if (vid) {
        let videoEndedOnce = false;
        let videoFbStep = 0;
        const origVideoPath = vid.getAttribute('data-orig-src') || 'video/dedekorkutson.mp4';
        const playOverlay = document.getElementById('intro-video-play-overlay');

        const hidePlayOverlay = () => {
          introVideoAwaitingStart = false;
          if (playOverlay) playOverlay.hidden = true;
        };
        const showPlayOverlay = () => {
          if (videoEndedOnce || state.currentView !== 1) return;
          introVideoAwaitingStart = true;
          if (typeof setVideoLoaderVisible === 'function') setVideoLoaderVisible(hero, false);
          try { vid.pause(); } catch (e) { }
          if (vid.currentTime > 0) {
            try { vid.currentTime = 0; } catch (e) { }
          }
          if (playOverlay) playOverlay.hidden = false;
        };

        const finishIntroVideo = () => {
          if (videoEndedOnce) return;
          videoEndedOnce = true;
          introVideoPlaying = false;
          introVideoAwaitingStart = false;
          if (typeof setVideoLoaderVisible === 'function') setVideoLoaderVisible(hero, false);
          if (introVideoWatchdogTimer) { clearTimeout(introVideoWatchdogTimer); introVideoWatchdogTimer = null; }
          if (typeof clearVideoSkipButton === 'function') clearVideoSkipButton('intro-video-skip-btn');
          hidePlayOverlay();
          vid.onended = null;
          vid.onerror = null;
          try { vid.pause(); } catch (e) { }
          vid.classList.add('is-finished');
          vid.hidden = true;
          if (showcase) showcase.classList.remove('is-video-playing');
          if (hero) hero.classList.remove('is-video-playing');
          if (typeof setVideoUnderlyingA11yLocked === 'function') setVideoUnderlyingA11yLocked(1, false);
          scheduleResponsiveSync();
          beginIntroImagesAndSpeech(alsoSpeak);
        };

        const startManualPlayFromOverlay = (ev) => {
          if (ev) ev.stopPropagation();
          if (videoEndedOnce || state.currentView !== 1) return;
          userActivatedAudio = true;
          firstGestureAudioHandled = true;
          if (typeof unlockCharacterAudioForIOS === 'function') unlockCharacterAudioForIOS();
          if (introVideoWatchdogTimer) { clearTimeout(introVideoWatchdogTimer); introVideoWatchdogTimer = null; }
          if (typeof clearVideoSkipButton === 'function') clearVideoSkipButton('intro-video-skip-btn');
          hidePlayOverlay();
          if (vid.readyState < 3 && typeof setVideoLoaderVisible === 'function') {
            setVideoLoaderVisible(hero, true, 'Kaf Dağı’na hazırlanıyor…');
          }
          try {
            if ('speechSynthesis' in window && window.speechSynthesis) {
              window.speechSynthesis.resume();
            }
          } catch (e) { }
          vid.playsInline = true;
          try { vid.setAttribute('playsinline', ''); vid.setAttribute('webkit-playsinline', ''); } catch (e) { }
          if (vid.readyState === 0) { try { vid.load(); } catch (e) { } }
          if (vid.currentTime > 0) {
            try { vid.currentTime = 0; } catch (e) { }
          }
          if (state.a11y.voiceEnabled) {
            vid.removeAttribute('muted');
            vid.defaultMuted = false;
            vid.muted = false;
            vid.volume = 1;
          } else {
            vid.muted = true;
          }
          try {
            const p = vid.play();
            if (p && typeof p.catch === 'function') {
              p.catch(() => {
                vid.defaultMuted = true;
                vid.muted = true;
                vid.setAttribute('muted', '');
                try { vid.play().catch(() => finishIntroVideo()); } catch (e2) { finishIntroVideo(); }
              });
            }
          } catch (e) {
            finishIntroVideo();
          }
        };
        if (playOverlay) {
          if (playOverlay.classList.contains('is-resume-mode')) {
            const btnResume = document.getElementById('btn-cover-resume');
            const btnNew = document.getElementById('btn-cover-new-game');
            if (btnResume) {
              btnResume.onclick = (ev) => {
                if (ev) ev.stopPropagation();
                resumeSavedJourney();
              };
            }
            if (btnNew) {
              btnNew.onclick = (ev) => {
                if (ev) ev.stopPropagation();
                const wasAlreadyCompleted = Boolean((pendingSavedJourney && pendingSavedJourney.isCompleted) || state.hasCompletedOnce || state.ebaCompletedSent || (typeof ebaBridge !== 'undefined' && ebaBridge.completedInLms));
                pendingSavedJourney = null;
                if (typeof ebaBridge !== 'undefined' && typeof ebaBridge.clear === 'function') ebaBridge.clear();
                const savedA11y = { ...state.a11y };
                state = createInitialState();
                state.hasOpenedOnce = true;
                if (wasAlreadyCompleted) {
                  state.hasCompletedOnce = true;
                  state.ebaCompletedSent = true;
                }
                state.a11y = savedA11y;
                state.currentView = 1;
                persistState();
                startManualPlayFromOverlay(ev);
              };
            }
          } else {
            playOverlay.onclick = startManualPlayFromOverlay;
          }
        }
        if (typeof bindVideoLoadingIndicator === 'function') {
          bindVideoLoadingIndicator(vid, hero, () => introVideoAwaitingStart || videoEndedOnce, 'Kaf Dağı’na hazırlanıyor…');
        }

        const attemptUnmutedPlay = (retryOnCanPlay) => {
          if (videoEndedOnce || state.currentView !== 1) return;
          if (state.a11y.voiceEnabled) {
            vid.removeAttribute('muted');
            vid.defaultMuted = false;
            vid.muted = false;
            vid.volume = 1;
          }
          try {
            const playPromise = vid.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch((err) => {
                if (videoEndedOnce || state.currentView !== 1) return;
                const errName = err && err.name ? err.name : '';
                if (errName !== 'NotAllowedError' && retryOnCanPlay) {
                  vid.addEventListener('canplay', () => attemptUnmutedPlay(false), { once: true });
                  return;
                }
                // Tarayıcı sesli otomatik oynatmayı engellediyse videoyu sessiz başlatma;
                // şık Başla kapağını göster ki tek dokunuşla video en baştan tam sesli başlasın
                showPlayOverlay();
              });
            }
          } catch (e) {
            showPlayOverlay();
          }
        };

        /* 3 katmanlı çapraz cihaz video kurtarma: blob: -> data: -> video/... */
        const handleVideoError = () => {
          if (videoEndedOnce || state.currentView !== 1) return;
          if (videoFbStep === 0 && EMBEDDED_VIDEOS[origVideoPath]) {
            videoFbStep = 1;
            vid.src = EMBEDDED_VIDEOS[origVideoPath];
            try { vid.load(); } catch (e) { }
            vid.addEventListener('loadeddata', () => attemptUnmutedPlay(false), { once: true });
            return;
          }
          if (videoFbStep <= 1) {
            videoFbStep = 2;
            vid.src = origVideoPath;
            try { vid.load(); } catch (e) { }
            vid.addEventListener('loadeddata', () => attemptUnmutedPlay(false), { once: true });
            return;
          }
          finishIntroVideo();
        };

        introVideoPlaying = true;
        if (typeof setVideoUnderlyingA11yLocked === 'function') setVideoUnderlyingA11yLocked(1, true);
        if (typeof stopIntroKopuzBgm === 'function') stopIntroKopuzBgm(true);
        vid.hidden = false;
        vid.classList.remove('is-finished');
        hidePlayOverlay();
        if (showcase) showcase.classList.add('is-video-playing');
        if (hero) hero.classList.add('is-video-playing');
        if (vid.currentTime > 0) {
          try { vid.currentTime = 0; } catch (e) { }
        }
        vid.volume = 1;
        if (state.a11y.voiceEnabled) {
          vid.removeAttribute('muted');
          vid.defaultMuted = false;
          vid.muted = false;
        } else {
          vid.defaultMuted = true;
          vid.muted = true;
        }
        vid.onended = finishIntroVideo;
        vid.onerror = handleVideoError;
        vid.addEventListener('playing', () => {
          hidePlayOverlay();
          if (introVideoWatchdogTimer) { clearTimeout(introVideoWatchdogTimer); introVideoWatchdogTimer = null; }
          if (typeof scheduleVideoSkipButton === 'function') scheduleVideoSkipButton('intro-video-skip-btn', finishIntroVideo, 3000);
        }, { once: true });

        if (pendingSavedJourney) {
          showPlayOverlay();
          return;
        }

        if (vid.readyState >= 2) {
          attemptUnmutedPlay(false);
        } else {
          if (typeof setVideoLoaderVisible === 'function') setVideoLoaderVisible(hero, true, 'Kaf Dağı’na hazırlanıyor…');
          vid.addEventListener('loadeddata', () => {
            if (!videoEndedOnce && vid.paused && !introVideoAwaitingStart) attemptUnmutedPlay(false);
          }, { once: true });
          attemptUnmutedPlay(true);
        }

        // iOS QuickLook / Düşük Güç Modu sessizce duraklatırsa videoyu atlamadan oynat düğmesini göster
        introVideoWatchdogTimer = setTimeout(() => {
          if (!videoEndedOnce && state.currentView === 1 && introVideoPlaying && vid.paused && vid.currentTime < 0.05) {
            showPlayOverlay();
          }
        }, 1800);
        return;
      }

      if (showcase) showcase.classList.remove('is-video-playing');
      if (hero) hero.classList.remove('is-video-playing');
      if (typeof setVideoUnderlyingA11yLocked === 'function') setVideoUnderlyingA11yLocked(1, false);
      beginIntroImagesAndSpeech(alsoSpeak);
    }

    function renderView1(stage) {
      currentSceneDialogue = G1_DIALOGUE;
      stage.innerHTML = `
        <h1 id="scene-heading" class="sr-only" tabindex="-1">Kaf Dağı Yolcuları</h1>

        <section class="scene-showcase is-video-playing" aria-label="Giriş sahnesi">
          <figure class="scene-hero intro-stage-hero is-video-playing" role="presentation">
            <img id="intro-frame-1" class="intro-frame intro-frame-1" src="${imgSrc('images/sahne01_oba_giris.jpg')}" data-orig-src="images/sahne01_oba_giris.jpg" alt="" aria-hidden="true" role="presentation">
            <img id="intro-frame-2" class="intro-frame intro-frame-2" src="${imgSrc('images/sahne01_kopuz_tel_kopar.jpg')}" data-orig-src="images/sahne01_kopuz_tel_kopar.jpg" alt="" aria-hidden="true" role="presentation">
            <img id="intro-title-overlay" class="intro-title-overlay" src="${imgSrc('images/sahne01_baslik.png')}" data-orig-src="images/sahne01_baslik.png" alt="" aria-hidden="true" role="presentation">
            <div id="hearth-flicker-overlay" class="hearth-flicker-overlay" aria-hidden="true" role="presentation"></div>
            <div id="intro-string-sparks" class="intro-string-sparks" aria-hidden="true" role="presentation">
              <span class="intro-string-spark" style="--sx:-38px; --sy:-54px; --sd:0ms; --ss:1.05;"></span>
              <span class="intro-string-spark" style="--sx:28px; --sy:-68px; --sd:55ms; --ss:0.95;"></span>
              <span class="intro-string-spark" style="--sx:-62px; --sy:-28px; --sd:95ms; --ss:0.85;"></span>
              <span class="intro-string-spark" style="--sx:56px; --sy:-44px; --sd:130ms; --ss:1.10;"></span>
              <span class="intro-string-spark" style="--sx:-16px; --sy:-82px; --sd:165ms; --ss:0.80;"></span>
              <span class="intro-string-spark" style="--sx:74px; --sy:-18px; --sd:205ms; --ss:0.75;"></span>
              <span class="intro-string-spark" style="--sx:-48px; --sy:-72px; --sd:245ms; --ss:0.70;"></span>
              <span class="intro-string-spark" style="--sx:14px; --sy:-92px; --sd:290ms; --ss:0.90;"></span>
            </div>
            <video id="intro-video-layer" class="intro-video-layer" src="${videoSrc('video/dedekorkutson.mp4')}" data-orig-src="video/dedekorkutson.mp4" playsinline webkit-playsinline x5-playsinline x5-video-player-type="h5" preload="auto" aria-hidden="true" tabindex="-1"></video>
            ${pendingSavedJourney ? `
            <div id="intro-video-play-overlay" class="intro-video-play-overlay is-resume-mode" role="region" aria-label="Kaf Dağı Yolcuları — Başlangıç Seçimi" hidden>
              <img class="intro-cover-bg" src="${imgSrc('images/sahne01_oba_giris.jpg')}" data-orig-src="images/sahne01_oba_giris.jpg" alt="" aria-hidden="true" role="presentation">
              <div class="intro-cover-content">
                <img class="intro-cover-title" src="${imgSrc('images/sahne01_baslik.png')}" data-orig-src="images/sahne01_baslik.png" alt="" aria-hidden="true" role="presentation">
                <div class="intro-cover-divider" aria-hidden="true">
                  <svg width="14" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" focusable="false"><polygon points="9 1 13 5 9 9 5 5 9 1" stroke="currentColor" stroke-width="1.3" fill="rgba(247,225,168,0.35)"/></svg>
                </div>
                <p class="intro-cover-hook">Sözler dünyadan siliniyor.<br>Tepegöz’ün mağarasını sözün inceliğiyle aşabilir misin?</p>
                ${(pendingSavedJourney.isCompleted || (typeof ebaBridge !== 'undefined' && ebaBridge.completedInLms)) ? `
                <div class="intro-cover-completed-badge" role="status" aria-label="Bu bölüm daha önce tamamlandı">
                  <span class="intro-cover-completed-check" aria-hidden="true">✓</span>
                  <span>Tamamlandı</span>
                </div>
                ` : ''}
                <div class="intro-cover-actions">
                  <button type="button" id="btn-cover-resume" class="intro-cover-start-btn is-resume-btn" aria-label="Kaldığın yerden devam et">
                    <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                    <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                    <span class="intro-cover-btn-text">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                      <span>Kaldığın Yerden Devam Et</span>
                    </span>
                  </button>
                  <button type="button" id="btn-cover-new-game" class="intro-cover-start-btn is-resume-btn" aria-label="Önceki kaydı sıfırla ve yeni yolculuk başlat">
                    <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                    <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                    <span class="intro-cover-btn-text">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
                      <span>Yeni Yolculuk Başlat</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
            ` : `
            <button type="button" id="intro-video-play-overlay" class="intro-video-play-overlay" aria-label="Kaf Dağı Yolcuları — Başla" hidden>
              <img class="intro-cover-bg" src="${imgSrc('images/sahne01_oba_giris.jpg')}" data-orig-src="images/sahne01_oba_giris.jpg" alt="" aria-hidden="true" role="presentation">
              <div class="intro-cover-content" aria-hidden="true">
                <img class="intro-cover-title" src="${imgSrc('images/sahne01_baslik.png')}" data-orig-src="images/sahne01_baslik.png" alt="" aria-hidden="true" role="presentation">
                <div class="intro-cover-divider">
                  <svg width="14" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" focusable="false"><polygon points="9 1 13 5 9 9 5 5 9 1" stroke="currentColor" stroke-width="1.3" fill="rgba(247,225,168,0.35)"/></svg>
                </div>
                <p class="intro-cover-hook">Sözler dünyadan siliniyor.<br>Tepegöz’ün mağarasını sözün inceliğiyle aşabilir misin?</p>
                ${(typeof ebaBridge !== 'undefined' && ebaBridge.completedInLms) ? `
                <div class="intro-cover-completed-badge" aria-hidden="true">
                  <span class="intro-cover-completed-check">✓</span>
                  <span>Tamamlandı</span>
                </div>
                ` : ''}
                <span class="intro-cover-start-btn">
                  <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                  <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                  <span class="intro-cover-btn-text">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                    <span>Başla</span>
                  </span>
                </span>
              </div>
            </button>
            `}
            <button type="button" id="intro-video-skip-btn" class="video-skip-btn" aria-label="Açılış videosunu geç" hidden>Geç ›</button>
            <div id="intro-bubble-stage" class="intro-bubble-stage" aria-hidden="${state.a11y.voiceEnabled ? 'true' : 'false'}">
              <div id="intro-speech-bubble" class="intro-speech-bubble" data-speaker="dede" tabindex="-1"
                title="Sonraki repliğe geçmek için tıklayın"
                onclick="event.stopPropagation(); advanceActiveDialogueLine();" hidden>
                <img class="intro-bubble-bg is-dede" src="${imgSrc('images/dedekorkut.png')}" data-orig-src="images/dedekorkut.png" alt="" aria-hidden="true" role="presentation">
                <img class="intro-bubble-bg is-tail-right" src="${imgSrc('images/konusma1.png')}" data-orig-src="images/konusma1.png" alt="" aria-hidden="true" role="presentation">
                <img class="intro-bubble-bg is-tail-left" src="${imgSrc('images/konusma2.png')}" data-orig-src="images/konusma2.png" alt="" aria-hidden="true" role="presentation">
                <div class="intro-bubble-head">
                  <span id="intro-bubble-speaker" class="intro-bubble-speaker">Dede Korkut</span>
                </div>
                <p id="intro-bubble-text" class="intro-bubble-text"></p>
                <span id="intro-bubble-advance" class="intro-bubble-advance" aria-hidden="true">Devam ›</span>
              </div>
            </div>
            ${renderSceneReplayBtnHtml(1)}
            <button type="button" class="intro-plaque-trigger" id="btn-start-journey"
              aria-label="Yola hazırlan — Yol Arkadaşı sahnesine geç"
              onclick="event.stopPropagation(); userActivatedAudio=true; completeView1();">
              <span class="intro-plaque-label">Yola hazırlan</span>
            </button>
          </figure>
        </section>
      `;

      setDockFeedback('Giriş', 'Sahneyi dinleyip “Yola hazırlan” düğmesiyle yolculuğa başlayınız.', 'neutral');
      const shouldAutoSpeak = lastAutoSpokenView !== 1;
      lastAutoSpokenView = 1;
      startIntroVisualSequence(shouldAutoSpeak);
    }

    function resumeSavedJourney() {
      clearIntroTimers();
      pendingSavedJourney = null;
      userActivatedAudio = true;
      firstGestureAudioHandled = true;
      if (typeof unlockCharacterAudioForIOS === 'function') unlockCharacterAudioForIOS();
      if (typeof setVideoUnderlyingA11yLocked === 'function') setVideoUnderlyingA11yLocked(1, false);
      const loaded = loadSavedState();
      if (loaded) {
        updateEbaBadge();
        goToView(state.currentView, true);
        announce('Kayıtlı yolculuğunuz kaldığı yerden açıldı.', false);
      } else {
        completeView1();
      }
    }

    function completeView1() {
      clearIntroTimers();
      state.viewedIntro = true;
      unlockNextIfReady();
      goToView(2);
    }

    /* ---------- GÖRÜNÜM 2: YOL ARKADAŞI (ÖNCE ANKAKUSU.MP4 VİDEOSU -> NORMAL SAHNE 2 AKIŞI) ---------- */
    let scene2VideoPlaying = false;
    let scene2VideoAwaitingStart = false;
    let scene2VideoHideTimer = null;
    let scene2VideoWatchdogTimer = null;

    function startScene2VisualSequence(alsoSpeak) {
      if (scene2SequenceTimer) { clearTimeout(scene2SequenceTimer); scene2SequenceTimer = null; }
      if (scene2SequenceTimer2) { clearTimeout(scene2SequenceTimer2); scene2SequenceTimer2 = null; }
      if (scene2VideoHideTimer) { clearTimeout(scene2VideoHideTimer); scene2VideoHideTimer = null; }
      if (scene2VideoWatchdogTimer) { clearTimeout(scene2VideoWatchdogTimer); scene2VideoWatchdogTimer = null; }
      if (charChooseTimer) { clearTimeout(charChooseTimer); charChooseTimer = null; }

      const vid = document.getElementById('scene2-video-layer');
      const playOverlay = document.getElementById('scene2-video-play-overlay');
      const showcase = document.querySelector('#main-stage[data-view="2"] .scene-showcase');
      const hero = document.querySelector('#main-stage[data-view="2"] .scene2-stage-hero');

      const beginScene2NormalFlow = () => {
        scene2VideoPlaying = false;
        scene2VideoAwaitingStart = false;
        if (typeof setVideoUnderlyingA11yLocked === 'function') setVideoUnderlyingA11yLocked(2, false);
        if (playOverlay) playOverlay.hidden = true;
        if (showcase) showcase.classList.remove('is-video-playing');
        if (hero) {
          hero.classList.remove('is-video-playing');
          if (!state.a11y.reducedMotion) {
            hero.classList.remove('is-scene2-revealing');
            void hero.offsetWidth;
            hero.classList.add('is-scene2-revealing');
          }
        }
        scheduleResponsiveSync();
        setTimeout(scheduleResponsiveSync, 80);
        if (typeof syncStoryFlowBgm === 'function') syncStoryFlowBgm();

        if (alsoSpeak && state.currentView === 2) {
          scene2SequenceTimer = setTimeout(() => {
            scene2SequenceTimer = null;
            if (state.currentView !== 2 || scene2VideoPlaying) return;
            playCharacterSequence(currentSceneDialogue);
          }, state.a11y.reducedMotion ? 150 : 650);
        }
      };

      if (vid && !state.a11y.reducedMotion) {
        let videoEndedOnce = false;
        let videoFbStep = 0;
        const origVideoPath = vid.getAttribute('data-orig-src') || 'video/ankakusu.mp4';

        const hidePlayOverlay = () => {
          scene2VideoAwaitingStart = false;
          if (playOverlay) playOverlay.hidden = true;
        };

        const showPlayOverlay = () => {
          if (videoEndedOnce || state.currentView !== 2 || !scene2VideoPlaying) return;
          if (typeof setVideoLoaderVisible === 'function') setVideoLoaderVisible(hero, false);
          try { vid.pause(); } catch (e) { }
          try { if (vid.currentTime > 0) vid.currentTime = 0; } catch (e) { }
          scene2VideoAwaitingStart = true;
          if (playOverlay) playOverlay.hidden = false;
        };

        const finishScene2Video = () => {
          if (videoEndedOnce || state.currentView !== 2) return;
          videoEndedOnce = true;
          if (typeof setVideoLoaderVisible === 'function') setVideoLoaderVisible(hero, false);
          if (scene2VideoWatchdogTimer) { clearTimeout(scene2VideoWatchdogTimer); scene2VideoWatchdogTimer = null; }
          if (typeof clearVideoSkipButton === 'function') clearVideoSkipButton('scene2-video-skip-btn');
          hidePlayOverlay();
          vid.onended = null;
          vid.onerror = null;
          vid.classList.add('is-finished');
          scene2VideoHideTimer = setTimeout(() => {
            vid.hidden = true;
            scene2VideoHideTimer = null;
          }, 560);
          beginScene2NormalFlow();
        };
        if (typeof bindVideoLoadingIndicator === 'function') {
          bindVideoLoadingIndicator(vid, hero, () => scene2VideoAwaitingStart || videoEndedOnce, 'Sahne hazırlanıyor…');
        }

        const startManualPlay = (ev) => {
          if (ev) {
            ev.stopPropagation();
            ev.preventDefault();
          }
          userActivatedAudio = true;
          if (typeof unlockCharacterAudioForIOS === 'function') unlockCharacterAudioForIOS();
          hidePlayOverlay();
          vid.playsInline = true;
          try { vid.setAttribute('playsinline', ''); vid.setAttribute('webkit-playsinline', ''); } catch (e) { }
          if (vid.readyState === 0) { try { vid.load(); } catch (e) { } }
          try { vid.currentTime = 0; } catch (e) { }
          if (state.a11y.voiceEnabled) {
            vid.removeAttribute('muted');
            vid.defaultMuted = false;
            vid.muted = false;
            vid.volume = 1;
          } else {
            vid.muted = true;
          }
          try {
            const p = vid.play();
            if (p && typeof p.catch === 'function') {
              p.catch(() => {
                vid.muted = true;
                vid.setAttribute('muted', '');
                try { vid.play().catch(() => finishScene2Video()); } catch (e2) { finishScene2Video(); }
              });
            }
          } catch (e) {
            finishScene2Video();
          }
        };

        if (playOverlay) {
          playOverlay.onclick = startManualPlay;
        }

        const attemptPlay = (retryOnCanPlay) => {
          if (videoEndedOnce || state.currentView !== 2) return;
          if (state.a11y.voiceEnabled) {
            vid.removeAttribute('muted');
            vid.defaultMuted = false;
            vid.muted = false;
            vid.volume = 1;
          } else {
            vid.defaultMuted = true;
            vid.muted = true;
          }
          try {
            const playPromise = vid.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch((err) => {
                if (videoEndedOnce || state.currentView !== 2) return;
                const errName = err && err.name ? err.name : '';
                if (errName !== 'NotAllowedError' && retryOnCanPlay) {
                  vid.addEventListener('canplay', () => attemptPlay(false), { once: true });
                  return;
                }
                showPlayOverlay();
              });
            }
          } catch (e) {
            showPlayOverlay();
          }
        };

        const handleVideoError = () => {
          if (videoEndedOnce || state.currentView !== 2) return;
          if (videoFbStep === 0 && EMBEDDED_VIDEOS[origVideoPath]) {
            videoFbStep = 1;
            vid.src = EMBEDDED_VIDEOS[origVideoPath];
            try { vid.load(); } catch (e) { }
            vid.addEventListener('loadeddata', () => attemptPlay(false), { once: true });
            return;
          }
          if (videoFbStep <= 1) {
            videoFbStep = 2;
            vid.src = origVideoPath;
            try { vid.load(); } catch (e) { }
            vid.addEventListener('loadeddata', () => attemptPlay(false), { once: true });
            return;
          }
          finishScene2Video();
        };

        scene2VideoPlaying = true;
        if (typeof setVideoUnderlyingA11yLocked === 'function') setVideoUnderlyingA11yLocked(2, true);
        if (typeof stopIntroKopuzBgm === 'function') stopIntroKopuzBgm(true);
        vid.hidden = false;
        vid.classList.remove('is-finished');
        hidePlayOverlay();
        if (showcase) showcase.classList.add('is-video-playing');
        if (hero) hero.classList.add('is-video-playing');
        scheduleResponsiveSync();
        if (vid.currentTime > 0) {
          try { vid.currentTime = 0; } catch (e) { }
        }
        vid.volume = 1;
        vid.onended = finishScene2Video;
        vid.onerror = handleVideoError;
        vid.addEventListener('playing', () => {
          hidePlayOverlay();
          if (scene2VideoWatchdogTimer) { clearTimeout(scene2VideoWatchdogTimer); scene2VideoWatchdogTimer = null; }
          if (typeof scheduleVideoSkipButton === 'function') scheduleVideoSkipButton('scene2-video-skip-btn', finishScene2Video, 3000);
        }, { once: true });

        if (vid.readyState >= 2) {
          attemptPlay(false);
        } else {
          vid.addEventListener('loadeddata', () => {
            if (!videoEndedOnce && vid.paused) attemptPlay(false);
          }, { once: true });
          attemptPlay(true);
        }

        scene2VideoWatchdogTimer = setTimeout(() => {
          if (!videoEndedOnce && state.currentView === 2 && scene2VideoPlaying && vid.paused && vid.currentTime < 0.05) {
            showPlayOverlay();
          }
        }, 1800);
        return;
      }

      if (vid) vid.hidden = true;
      beginScene2NormalFlow();
    }

    function renderView2(stage) {
      const g2Speech = [
        { role: 'dede', text: 'Bu sıradan bir kuş değil. Zümrüdüanka’nın yavrusudur, Kaf Dağı’ndan gelmiş. Yuvasına dadanan ejderhadan kaçarken yaralanmış olmalı. Onu besleyin, yarasını sarın. Büyürse sizi yuvasına, Kaf’a götürür.' }
      ];
      currentSceneDialogue = g2Speech;

      stage.innerHTML = `
        <section class="scene-showcase is-video-playing" aria-label="Yol Arkadaşı ve karakter seçimi sahnesi">
          <figure class="scene-hero scene2-stage-hero is-video-playing" role="presentation" style="border-bottom:none;">
            <img class="scene-hero-img" src="${imgSrc('images/sahne02_zumruduanka.jpg')}" data-orig-src="images/sahne02_zumruduanka.jpg" alt="" aria-hidden="true" role="presentation">
            <video id="scene2-video-layer" class="intro-video-layer" src="${videoSrc('video/ankakusu.mp4')}" data-orig-src="video/ankakusu.mp4" playsinline webkit-playsinline x5-playsinline x5-video-player-type="h5" preload="auto" aria-hidden="true" tabindex="-1"></video>
            <button type="button" id="scene2-video-play-overlay" class="intro-video-play-overlay" aria-label="Zümrüdüanka videosunu başlat" hidden>
              <img class="intro-cover-bg" src="${imgSrc('images/sahne02_zumruduanka.jpg')}" data-orig-src="images/sahne02_zumruduanka.jpg" alt="" aria-hidden="true" role="presentation">
              <div class="intro-cover-content" aria-hidden="true">
                <span class="intro-cover-start-btn">
                  <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                  <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                  <span class="intro-cover-btn-text">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                    <span>İzle</span>
                  </span>
                </span>
              </div>
            </button>
            <button type="button" id="scene2-video-skip-btn" class="video-skip-btn" aria-label="Zümrüdüanka videosunu geç" hidden>Geç ›</button>

            <h1 id="scene-heading" class="scene2-question-plaque" tabindex="-1">Yolculuğa kimin gözünden başlamak istersin?</h1>

            <div id="char-card-bengu" class="scene2-char-info is-bengu ${state.characterChosen && state.character === 'bengu' ? 'is-selected' : ''}" aria-hidden="true">
              <h2 class="scene2-char-name">Bengü</h2>
              <div class="scene2-char-role">Söz ustası</div>
              <div class="scene2-char-divider" aria-hidden="true">
                <svg viewBox="0 0 18 12" fill="none" aria-hidden="true" focusable="false"><polygon points="9 1 15 6 9 11 3 6 9 1" stroke="currentColor" stroke-width="1.5" fill="rgba(195,152,88,0.35)"/><circle cx="9" cy="6" r="1.6" fill="#2A1B0C"/></svg>
              </div>
              <p class="scene2-char-desc">Sözcüklerin peşine düşer, imgeleri sever.</p>
            </div>

            <div id="char-card-ayaz" class="scene2-char-info is-ayaz ${state.characterChosen && state.character === 'ayaz' ? 'is-selected' : ''}" aria-hidden="true">
              <h2 class="scene2-char-name">Ayaz</h2>
              <div class="scene2-char-role">İz sürücü</div>
              <div class="scene2-char-divider" aria-hidden="true">
                <svg viewBox="0 0 18 12" fill="none" aria-hidden="true" focusable="false"><polygon points="9 1 15 6 9 11 3 6 9 1" stroke="currentColor" stroke-width="1.5" fill="rgba(195,152,88,0.35)"/><circle cx="9" cy="6" r="1.6" fill="#2A1B0C"/></svg>
              </div>
              <p class="scene2-char-desc">Ayrıntıyı yakalar, ipucunu sonuna kadar izler.</p>
            </div>

            <button type="button" id="char-btn-bengu" class="scene2-char-trigger is-bengu"
              aria-label="Bengü ile başla — Söz ustası: Sözcüklerin peşine düşer, imgeleri sever."
              onclick="chooseCharacter('bengu')">
              <span>Bengü ile başla</span>
            </button>

            <button type="button" id="char-btn-ayaz" class="scene2-char-trigger is-ayaz"
              aria-label="Ayaz ile başla — İz sürücü: Ayrıntıyı yakalar, ipucunu sonuna kadar izler."
              onclick="chooseCharacter('ayaz')">
              <span>Ayaz ile başla</span>
            </button>

            ${renderSceneReplayBtnHtml(2)}
          </figure>
        </section>
      `;

      setDockFeedback('Yol Arkadaşı', 'Yolculuğa Bengü ya da Ayaz’ın gözünden başlamak için ilgili düğmeyi seçiniz.', 'neutral');
      const shouldAutoSpeak = lastAutoSpokenView !== 2;
      lastAutoSpokenView = 2;
      startScene2VisualSequence(shouldAutoSpeak);
    }

    function playCharacterSelectChime() {
      if (!state.a11y.voiceEnabled) return;
      try {
        const ctx = (typeof getSharedAudioContext === 'function') ? getSharedAudioContext() : null;
        if (!ctx) return;
        const now = ctx.currentTime + 0.01;
        [392.0, 523.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.11);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now + i * 0.11);
          g.gain.linearRampToValueAtTime(0.06, now + i * 0.11 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0002, now + i * 0.11 + 0.65);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now + i * 0.11);
          osc.stop(now + i * 0.11 + 0.68);
        });
      } catch (e) { }
    }

    function chooseCharacter(charId) {
      if (charChooseTimer) return;
      userActivatedAudio = true;
      primeJourneyAudioContext();
      stopSpeech();
      state.character = charId;
      state.characterChosen = true;
      unlockNextIfReady();

      const otherId = charId === 'bengu' ? 'ayaz' : 'bengu';
      const chosenCard = document.getElementById(`char-card-${charId}`);
      const otherCard = document.getElementById(`char-card-${otherId}`);
      const chosenBadge = document.getElementById(`char-badge-${charId}`);
      const otherBadge = document.getElementById(`char-badge-${otherId}`);
      const chosenBtn = document.getElementById(`char-btn-${charId}`);
      const otherBtn = document.getElementById(`char-btn-${otherId}`);

      if (chosenCard) {
        chosenCard.classList.remove('is-dimmed');
        chosenCard.classList.add('is-selected', 'is-spotlight');
      }
      if (otherCard) {
        otherCard.classList.remove('is-selected', 'is-spotlight');
        otherCard.classList.add('is-dimmed');
      }
      if (chosenBadge) chosenBadge.hidden = false;
      if (otherBadge) otherBadge.hidden = true;
      if (chosenBtn) {
        const chosenName = charId === 'bengu' ? 'Bengü' : 'Ayaz';
        chosenBtn.classList.add('is-chosen-locked');
        chosenBtn.setAttribute('aria-label', `${chosenName} seçildi`);
        chosenBtn.innerHTML = `<span>${chosenName} seçildi ✓</span>`;
      }
      if (otherBtn) {
        otherBtn.classList.add('is-chosen-locked');
        otherBtn.setAttribute('aria-hidden', 'true');
        otherBtn.tabIndex = -1;
      }

      playCharacterSelectChime();
      announce(`${charId === 'bengu' ? 'Bengü' : 'Ayaz'} seçildi. Yolculuk başlıyor.`);

      const delayMs = state.a11y.reducedMotion ? 220 : 1450;
      charChooseTimer = setTimeout(() => {
        charChooseTimer = null;
        if (state.currentView === 2) goToView(3);
      }, delayMs);
    }

    let view3MorphTimer = null;
    let view3NarrationDone = false;

    function enableView3StartButton() {
      const btn = document.getElementById('btn-view3-start');
      if (!btn) return;
      btn.disabled = false;
      btn.removeAttribute('aria-disabled');
      btn.classList.add('is-ready');
      announce('Seslendirme tamamlandı. Söz Çemberi’ne başla düğmesi etkinleşti.', false);
    }

    let s3ChapterBannerTimer = null;

    function triggerView3ChapterBanner() {
      const banner = document.getElementById('s3-chapter-banner');
      if (!banner) return;
      if (s3ChapterBannerTimer) { clearTimeout(s3ChapterBannerTimer); s3ChapterBannerTimer = null; }
      banner.classList.remove('is-showing');
      void banner.offsetWidth;
      banner.classList.add('is-showing');
      if (typeof playChapterTitleBoom === 'function') playChapterTitleBoom();
      s3ChapterBannerTimer = setTimeout(() => {
        banner.classList.remove('is-showing');
        s3ChapterBannerTimer = null;
      }, 4800);
    }

    /* ---------- GÖRÜNÜM 3: LEVEL 1 TEPEGÖZ — MAĞARANIN ÖNÜ ---------- */
    function triggerView3HearthReveal() {
      const f2 = document.getElementById('scene3-frame-2');
      const showcase = document.querySelector('#main-stage[data-view="3"] .scene-showcase');
      if (showcase) {
        showcase.classList.add('is-frame2-active');
        requestAnimationFrame(() => positionSideNavButtons());
        setTimeout(() => positionSideNavButtons(), 450);
      }
      if (f2 && !f2.classList.contains('is-visible')) {
        f2.classList.add('is-visible');
      }
      triggerView3ChapterBanner();
      if (view3ForgeTimer) { clearTimeout(view3ForgeTimer); view3ForgeTimer = null; }
      if (view3MorphTimer) { clearTimeout(view3MorphTimer); view3MorphTimer = null; }
      document.querySelectorAll('.ember-orb-flyer').forEach(el => el.remove());

      view3ForgeTimer = setTimeout(() => {
        if (state.currentView !== 3) return;
        const meter = document.getElementById('view3-forge-meter');
        if (!meter) return;

        // Hareket azaltma açıksa veya görsel ölçülemiyorsa güç göstergesini doğrudan aç
        const heroEl = document.getElementById('scene3-frame-2');
        if (state.a11y.reducedMotion || !heroEl) {
          meter.hidden = false;
          meter.style.visibility = '';
          meter.classList.remove('is-revealing');
          void meter.offsetWidth;
          meter.classList.add('is-revealing');
          return;
        }

        // Hedef panel içindeki ocak alevi konumunu görünmez hâlde ölç
        meter.style.visibility = 'hidden';
        meter.hidden = false;
        const targetFlame = meter.querySelector('.forge-hearth-glow') || meter;
        const destRect = targetFlame.getBoundingClientRect();
        const heroRect = heroEl.getBoundingClientRect();

        if (!destRect.width || !heroRect.width) {
          meter.style.visibility = '';
          meter.classList.add('is-revealing');
          return;
        }

        // Büyük görselde taş ocağın köz noktası
        const orbSize = Math.max(24, Math.round(heroRect.width * 0.045));
        const origLeft = heroRect.left + heroRect.width * 0.44 - orbSize / 2;
        const origTop = heroRect.top + heroRect.height * 0.74 - orbSize / 2;

        const flyer = document.createElement('div');
        flyer.className = 'ember-orb-flyer';
        flyer.setAttribute('aria-hidden', 'true');
        flyer.style.left = `${origLeft.toFixed(1)}px`;
        flyer.style.top = `${origTop.toFixed(1)}px`;
        flyer.style.width = `${orbSize}px`;
        flyer.style.height = `${orbSize}px`;
        document.body.appendChild(flyer);

        // 1. Aşama: Ocaktaki kor parlayıp yükselir
        requestAnimationFrame(() => {
          flyer.classList.add('is-lifting');
        });

        // 2. Aşama: Sağ üstteki "Ocak Ateşi" güç göstergesine süzülür
        view3MorphTimer = setTimeout(() => {
          if (state.currentView !== 3) { flyer.remove(); return; }
          const origCx = origLeft + orbSize / 2;
          const origCy = origTop + orbSize / 2;
          const destCx = destRect.left + destRect.width / 2;
          const destCy = destRect.top + destRect.height / 2;
          const dx = destCx - origCx;
          const dy = destCy - origCy;

          flyer.classList.remove('is-lifting');
          flyer.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(0.72)`;

          // 3. Aşama: Gösterge sıcak kor parlaklığıyla belirir
          view3MorphTimer = setTimeout(() => {
            if (state.currentView !== 3) { flyer.remove(); return; }
            meter.style.visibility = '';
            meter.classList.remove('is-revealing');
            void meter.offsetWidth;
            meter.classList.add('is-revealing');
            flyer.classList.add('is-fading');
            setTimeout(() => { try { flyer.remove(); } catch (e) { } }, 260);
          }, 820);
        }, 260);
      }, 1600);
    }

    let s3DedeMemoryTimer = null;

    function triggerView3DedeMemoryFlash() {
      const memEl = document.getElementById('s3-dede-memory-flash');
      if (!memEl) return;
      if (s3DedeMemoryTimer) { clearTimeout(s3DedeMemoryTimer); s3DedeMemoryTimer = null; }
      memEl.classList.remove('is-flashing');
      void memEl.offsetWidth;
      memEl.classList.add('is-flashing');
      s3DedeMemoryTimer = setTimeout(() => {
        memEl.classList.remove('is-flashing');
        s3DedeMemoryTimer = null;
      }, 2250);
    }

    function renderView3(stage) {
      const isBengu = state.character === 'bengu';
      const dialogue = [
        { role: 'dede', text: 'Bu mağara Tepegöz’ündür. Bir zamanlar Oğuz’u kırıp geçiren Tepegöz’ü Basat yiğit alt etmişti. Şimdi onun soyundan bir başkası yolu tutmuş. Ama Basat’ın yolu kılıç yoluydu; sizinki söz yolu.' },
        isBengu
          ? {
            role: 'bengu',
            text: 'Ozan, “Sözü tartmadan kılıca davranma” derdi. Önce sözü tartalım.',
            preEffect: 'dedeMemoryFlash',
            preDelayMs: 1440,
            onPreEffect: triggerView3DedeMemoryFlash
          }
          : { role: 'ayaz', text: 'Mağaranın ağzındaki oklar kırılmış. Biri bizden önce denemiş.' },
        { role: 'dede', text: 'Tepegöz uyuyor ama uykusu hafif. Basat onun sırrını biliyordu; siz de bileceksiniz. Önce söz ateşini yakın: Söz Çemberi’ni tamamlayın.' }
      ];
      currentSceneDialogue = dialogue;

      const willStartNarration = lastAutoSpokenView !== 3;
      if (willStartNarration) {
        view3NarrationDone = false;
      }

      stage.innerHTML = `
        <h1 id="scene-heading" class="sr-only" tabindex="-1">İlk Engel: Tepegöz’ün Mağarası</h1>
        ${renderForgeMeterHtml('id="view3-forge-meter" hidden')}

        <section class="scene-showcase is-featured">
          <figure class="scene-hero" role="presentation" style="border-bottom:none;">
            <img id="scene3-frame-1" class="intro-frame intro-frame-1" src="${imgSrc('images/sahne03_magara_onu.jpg')}" data-orig-src="images/sahne03_magara_onu.jpg" alt="" aria-hidden="true" role="presentation">
            <img id="scene3-frame-2" class="intro-frame intro-frame-2" src="${imgSrc('images/tepegozuyku.jpg')}" data-orig-src="images/tepegozuyku.jpg" alt="" aria-hidden="true" role="presentation">
            <div id="s3-dede-memory-flash" class="s3-dede-memory-flash" aria-hidden="true" role="presentation">
              <div class="s3-memory-vignette"></div>
              <div class="s3-memory-orb">
                <img src="${imgSrc('images/dedekorkut_hatira.jpg')}" data-orig-src="images/dedekorkut_hatira.jpg" alt="" aria-hidden="true" role="presentation">
              </div>
            </div>
            <div id="s3-chapter-banner" class="s3-chapter-banner" aria-hidden="true" role="presentation">
              <div class="s3-chapter-embers" aria-hidden="true">
                <span class="s3-ch-ember is-1"></span>
                <span class="s3-ch-ember is-2"></span>
                <span class="s3-ch-ember is-3"></span>
                <span class="s3-ch-ember is-4"></span>
              </div>
              <div class="s3-chapter-eyebrow">
                <span class="s3-ch-rule is-left"></span>
                <span class="s3-ch-diamond"></span>
                <span class="s3-chapter-kicker">1. DURAK</span>
                <span class="s3-ch-diamond"></span>
                <span class="s3-ch-rule is-right"></span>
              </div>
              <div class="s3-chapter-title">TEPEGÖZ’ÜN MAĞARASI</div>
              <div class="s3-chapter-sub">Burada güç değil · Sözün inceliği yol açar</div>
            </div>
            <div class="scene-hero-scrim" aria-hidden="true" role="presentation" style="z-index:4;"></div>
            ${renderSceneReplayBtnHtml(3)}
            <div class="scene-hero-overlay" style="z-index:5; justify-content:flex-end;">
              <button type="button" id="btn-view3-start" class="plaque-action-btn is-ready" onclick="completeView3()">
                <img class="plaque-bg is-gri" src="${imgSrc('images/btn_gri.png')}" data-orig-src="images/btn_gri.png" alt="" aria-hidden="true" role="presentation">
                <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                <span class="plaque-btn-label">Söz Çemberi’ne başla</span>
              </button>
            </div>
          </figure>
        </section>
      `;

      setDockFeedback('Mağaranın Önü', 'Söz ateşini yakmak için “Söz Çemberi’ne başla” düğmesini seçiniz.', 'neutral');
      startCaveSheepAmbience(3);
      if (willStartNarration) {
        lastAutoSpokenView = 3;
        playCharacterSequence(dialogue, () => {
          view3NarrationDone = true;
          enableView3StartButton();
        }, (lineIdx) => {
          if (lineIdx === 2) {
            triggerView3HearthReveal();
          }
        });
      }
    }

    function completeView3() {
      state.viewedCaveFront = true;
      unlockNextIfReady();
      goToView(4);
    }

    /* ---------- GÖRÜNÜM 4: SÖZ ÇEMBERİ (PASSAPAROLA UYARLAMASI) ---------- */
    function getActiveWheelItem() {
      const items = getWheelData();
      if (state.g4.done || state.g4.queue.length === 0) return null;
      return items[state.g4.queue[0]];
    }

    let lastResolvedWheelId = null;
    let lastWheelFromIdx = -1;
    let g4PassedReturnAnim = false;

    /* Sahne 4 (gorsel/Sahne4) çemberindeki 10 parşömen dairesinin birebir merkez koordinatları (%) */
    const S4_NODE_COORDS = [
      { x: 50.10, y: 12.80 },
      { x: 63.48, y: 21.10 },
      { x: 68.78, y: 37.15 },
      { x: 67.32, y: 52.35 },
      { x: 60.15, y: 63.35 },
      { x: 50.10, y: 67.95 },
      { x: 40.05, y: 63.35 },
      { x: 33.05, y: 52.35 },
      { x: 31.55, y: 37.15 },
      { x: 36.75, y: 21.10 }
    ];

    function renderView4(stage) {
      const items = getWheelData();
      const activeItem = getActiveWheelItem();
      const total = items.length;
      const resolvedCount = items.filter(it => ['first', 'second', 'missed'].includes(state.g4.statuses[it.id])).length;

      const isActivePassed = Boolean(activeItem && state.g4.statuses[activeItem.id] === 'passed');
      const showPassedReturnFx = Boolean(isActivePassed && g4PassedReturnAnim && !state.a11y.reducedMotion);

      const nodesHtml = items.map((it, idx) => {
        const pos = S4_NODE_COORDS[idx] || { x: 50, y: 40 };
        const st = state.g4.statuses[it.id];
        const isAct = activeItem && activeItem.id === it.id;
        let cls = '';
        if (st === 'first') cls = 'is-first';
        else if (st === 'second') cls = 'is-second';
        else if (st === 'missed') cls = 'is-missed';
        else if (st === 'passed') cls = 'is-passed';
        if (isAct) cls += ' is-active';
        if (isAct && showPassedReturnFx) cls += ' is-passed-return';
        if (lastResolvedWheelId && lastResolvedWheelId === it.id && !state.a11y.reducedMotion) cls += ' is-just-resolved';
        return `
          <div class="s4-wheel-node ${cls}" style="left:${pos.x}%; top:${pos.y}%;" aria-hidden="true" role="presentation">
            <span>${it.letter}</span>
          </div>
        `;
      }).join('');

      // Çözülen harfler arasında örülen altın söz halkası bağlantıları + yeni çözülen harften aktif harfe altın akış
      const activeIdx = activeItem ? items.findIndex(it => it.id === activeItem.id) : -1;
      const lastResolvedIdx = lastResolvedWheelId ? items.findIndex(it => it.id === lastResolvedWheelId) : -1;
      const ringSegmentsHtml = items.map((it, idx) => {
        const nextIdx = (idx + 1) % items.length;
        const p1 = S4_NODE_COORDS[idx];
        const p2 = S4_NODE_COORDS[nextIdx];
        if (!p1 || !p2) return '';
        const st1 = state.g4.statuses[it.id];
        const isSolved1 = st1 === 'first' || st1 === 'second';
        const isJustSpark = !state.a11y.reducedMotion && lastResolvedIdx === idx && (st1 === 'first' || st1 === 'second');
        return `
          <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}"
            class="s4-ring-seg ${isSolved1 ? 'is-lit' : ''} ${isJustSpark ? 'is-sparking' : ''} ${state.g4.done ? 'is-complete-glow' : ''}" />
        `;
      }).join('');
      const directSparkHtml = (!state.a11y.reducedMotion && !showPassedReturnFx && lastResolvedIdx >= 0 && activeIdx >= 0 && lastResolvedIdx !== activeIdx && S4_NODE_COORDS[lastResolvedIdx] && S4_NODE_COORDS[activeIdx]) ? `
        <line x1="${S4_NODE_COORDS[lastResolvedIdx].x}" y1="${S4_NODE_COORDS[lastResolvedIdx].y}"
              x2="${S4_NODE_COORDS[activeIdx].x}" y2="${S4_NODE_COORDS[activeIdx].y}"
              class="s4-ring-direct-spark" />
      ` : '';
      const fromCoord = (lastWheelFromIdx >= 0 && S4_NODE_COORDS[lastWheelFromIdx]) ? S4_NODE_COORDS[lastWheelFromIdx] : null;
      const toCoord = (activeIdx >= 0 && S4_NODE_COORDS[activeIdx]) ? S4_NODE_COORDS[activeIdx] : null;
      const passedReturnArcHtml = (showPassedReturnFx && fromCoord && toCoord && lastWheelFromIdx !== activeIdx) ? `
        <path d="M ${fromCoord.x} ${fromCoord.y} Q 50 40 ${toCoord.x} ${toCoord.y}"
          pathLength="100" class="s4-return-arc-glow" />
        <path d="M ${fromCoord.x} ${fromCoord.y} Q 50 40 ${toCoord.x} ${toCoord.y}"
          pathLength="100" class="s4-return-arc-core" />
        <circle cx="${toCoord.x}" cy="${toCoord.y}" r="3.4" class="s4-return-target-flash" />
      ` : '';

      const centerPlaqueHtml = activeItem ? `
                <span class="s4-center-badge ${isActivePassed ? 'is-passed-return' : ''}">${isActivePassed ? `Pas Geçilen · Harf: ${activeItem.letter}` : `Harf: ${activeItem.letter}`} · ${resolvedCount} / ${total}</span>
                <p class="s4-center-def" id="wheel-def-text">${escapeHtml(activeItem.def)}</p>
              ` : `
                <div class="s4-done-sparks" aria-hidden="true" role="presentation">
                  <span class="s4-done-spark is-1"></span>
                  <span class="s4-done-spark is-2"></span>
                  <span class="s4-done-spark is-3"></span>
                  <span class="s4-done-spark is-4"></span>
                  <span class="s4-done-spark is-5"></span>
                </div>
                <span class="s4-center-badge is-done-badge">Çember Mühürlendi · ${total} / ${total}</span>
                <p class="s4-done-headline">Sözün Gücü Uyandı!</p>
                <p class="s4-center-done-note">Ocakta ilk kıvılcım tutuştu;<br><span class="s4-done-accent">Tepegöz’ün sırrına bir adım kaldı!</span></p>
              `;

      const feedbackPillHtml = (state.g4.lastFeedback && state.g4.lastFeedback.type !== 'success') ? `
              <div class="s4-feedback-pill ${state.g4.lastFeedback.type === 'reveal' ? 'is-reveal' : 'is-hint'}">
                <span class="s4-feedback-text">
                  ${state.g4.lastFeedback.title ? `<strong>${escapeHtml(state.g4.lastFeedback.title)}</strong>` : ''}${state.g4.lastFeedback.text ? ` ${escapeHtml(state.g4.lastFeedback.text)}` : ''}
                </span>
              </div>
            ` : '';

      const existingInput = document.getElementById('wheel-answer-input');
      const canPatchInPlace = Boolean(
        existingInput &&
        !state.g4.done &&
        !state.g4.easyMode &&
        activeItem &&
        document.getElementById('s4-nodes-host') &&
        document.getElementById('s4-center-plaque')
      );

      if (canPatchInPlace) {
        const headingEl = document.getElementById('scene-heading');
        if (headingEl) headingEl.textContent = `Söz Çemberi: Tanıma uygun kavramı bulunuz (${resolvedCount} / ${total})`;
        const forgeHost = document.getElementById('s4-forge-host');
        if (forgeHost) forgeHost.innerHTML = renderForgeMeterHtml();
        const srSum = document.getElementById('s4-sr-summary');
        if (srSum) srSum.textContent = `Söz Çemberi: ${total} harften ${resolvedCount} tanesi tamamlandı. Sıradaki harf: ${activeItem.letter}.`;
        const ringSvg = document.getElementById('s4-ring-svg');
        if (ringSvg) ringSvg.innerHTML = `${ringSegmentsHtml}${directSparkHtml}${passedReturnArcHtml}`;
        const nodesHost = document.getElementById('s4-nodes-host');
        if (nodesHost) nodesHost.innerHTML = nodesHtml;
        const plaqueEl = document.getElementById('s4-center-plaque');
        if (plaqueEl) {
          plaqueEl.className = `s4-center-plaque ${showPassedReturnFx ? 'is-passed-return' : ''}`;
          plaqueEl.innerHTML = centerPlaqueHtml;
        }
        const fbHost = document.getElementById('s4-feedback-host');
        if (fbHost) fbHost.innerHTML = feedbackPillHtml;
        const lblEl = document.getElementById('wheel-answer-label');
        if (lblEl) lblEl.textContent = `${activeItem.letter} harfiyle başlayan kavramı yazınız`;
        const pasBtn = document.getElementById('btn-wheel-pas');
        if (pasBtn) pasBtn.hidden = state.g4.queue.length <= 1;

        existingInput.value = '';
        existingInput.readOnly = false;
        existingInput.disabled = false;
        existingInput.placeholder = `${activeItem.letter} harfiyle başlayan kavram...`;
        existingInput.setAttribute('aria-label', `${activeItem.letter} harfiyle başlayan kavramı yazınız. ${activeItem.def}`);

        lastResolvedWheelId = null;
        lastWheelFromIdx = -1;
        g4PassedReturnAnim = false;
        startG4FireAndBreathAmbience();
        const isTouchPrimary = Boolean(
          (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
          /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '')
        );
        if (!isNavigatingView && (!isTouchPrimary || lastInputModality === 'keyboard')) {
          try { existingInput.focus({ preventScroll: true }); } catch (e) { try { existingInput.focus(); } catch (e2) { } }
        }
        return;
      }

      stage.innerHTML = `
        <h1 id="scene-heading" class="sr-only" tabindex="-1">Söz Çemberi: Tanıma uygun kavramı bulunuz (${resolvedCount} / ${total})</h1>
        <div id="s4-forge-host">${renderForgeMeterHtml()}</div>

        <section class="scene-showcase" aria-label="Söz Çemberi sahnesi">
          <figure class="scene-hero s4-board-hero" role="presentation" style="border-bottom:none;">
            <img class="s4-board-img" src="${imgSrc('images/sahne04_soz_cemberi.jpg')}" data-orig-src="images/sahne04_soz_cemberi.jpg" alt="" aria-hidden="true" role="presentation">
            <p id="s4-sr-summary" class="sr-only">Söz Çemberi: ${total} harften ${resolvedCount} tanesi tamamlandı.${activeItem ? ` Sıradaki harf: ${activeItem.letter}.` : ' Tüm harfler tamamlandı.'}</p>

            <svg id="s4-ring-svg" class="s4-ring-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" role="presentation" focusable="false">
              ${ringSegmentsHtml}
              ${directSparkHtml}
              ${passedReturnArcHtml}
            </svg>

            <div id="s4-nodes-host" style="position:absolute; inset:0; pointer-events:none; z-index:6;" aria-hidden="true">${nodesHtml}</div>

            <div id="s4-center-plaque" class="s4-center-plaque ${showPassedReturnFx ? 'is-passed-return' : ''} ${!activeItem ? 'is-done-celebrate' : ''}">
              ${centerPlaqueHtml}
            </div>

            <div id="s4-feedback-host">${feedbackPillHtml}</div>

            <div class="s4-control-bar">
              ${activeItem ? `
                ${state.g4.easyMode ? `
                  <div class="s4-easy-row" role="group" aria-label="${activeItem.letter} harfi için seçeneklerle dene şıkları">
                    <div class="s4-easy-options">
                      ${getWheelEasyOptions(activeItem).map(opt => {
          const wrongOpts = (state.g4.wrongOptions && state.g4.wrongOptions[activeItem.id]) || [];
          const isWrongOpt = wrongOpts.includes(opt);
          return `
                        <button type="button" class="s4-easy-btn easy-option-btn ${isWrongOpt ? 'is-wrong is-locked' : ''}" data-opt="${escapeHtml(opt)}"
                          aria-label="${escapeHtml(opt)}${isWrongOpt ? ' — Daha önce denendi, yanlış seçenek' : ' — Seçmek için tıklayın veya Enter tuşuna basın'}"
                          onclick="submitWheelOption(this.getAttribute('data-opt'))">
                          ${isWrongOpt ? '<span class="s4-easy-x" aria-hidden="true">✕ </span>' : ''}${escapeHtml(opt)}
                        </button>
                      `;
        }).join('')}
                    </div>
                    <button type="button" class="plaque-action-btn is-s4-pas" onclick="passWheelLetter()" ${state.g4.queue.length <= 1 ? 'hidden' : ''}>
                      <img class="plaque-bg is-gri" src="${imgSrc('images/btn_gri.png')}" data-orig-src="images/btn_gri.png" alt="" aria-hidden="true" role="presentation">
                      <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                      <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                      <span class="plaque-btn-label">Pas</span>
                    </button>
                  </div>
                ` : `
                  <form class="s4-input-row" onsubmit="return handleWheelFormSubmit(event)" aria-label="Kavram cevabı girişi">
                    <label id="wheel-answer-label" for="wheel-answer-input" class="sr-only">${activeItem.letter} harfiyle başlayan kavramı yazınız</label>
                    <input type="text" id="wheel-answer-input" class="s4-answer-input" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="send"
                      aria-label="${activeItem.letter} harfiyle başlayan kavramı yazınız. ${escapeHtml(activeItem.def)}"
                      aria-describedby="wheel-def-text"
                      placeholder="${activeItem.letter} harfiyle başlayan kavram..."
                      onkeydown="handleWheelInputKeydown(event)">
                    <button type="submit" id="btn-wheel-submit" class="plaque-action-btn is-s4-sm">
                      <img class="plaque-bg is-gri" src="${imgSrc('images/btn_gri.png')}" data-orig-src="images/btn_gri.png" alt="" aria-hidden="true" role="presentation">
                      <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                      <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                      <span class="plaque-btn-label">Cevapla</span>
                    </button>
                    <button type="button" id="btn-wheel-pas" class="plaque-action-btn is-s4-pas" onclick="passWheelLetter()" ${state.g4.queue.length <= 1 ? 'hidden' : ''}>
                      <img class="plaque-bg is-gri" src="${imgSrc('images/btn_gri.png')}" data-orig-src="images/btn_gri.png" alt="" aria-hidden="true" role="presentation">
                      <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                      <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                      <span class="plaque-btn-label">Pas</span>
                    </button>
                  </form>
                `}
              ` : `
                <button type="button" class="plaque-action-btn is-s4-next" onclick="goToView(5)">
                  <img class="plaque-bg is-gri" src="${imgSrc('images/btn_gri.png')}" data-orig-src="images/btn_gri.png" alt="" aria-hidden="true" role="presentation">
                  <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                  <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                  <span class="plaque-btn-label">Zayıf Yer görevine geç</span>
                </button>
              `}
            </div>

            ${renderSceneReplayBtnHtml(4)}
          </figure>
        </section>
      `;
      lastResolvedWheelId = null;
      lastWheelFromIdx = -1;
      g4PassedReturnAnim = false;

      if (state.g4.done) {
        hideGameToast();
        startG4FireAndBreathAmbience();
      } else {
        startG4FireAndBreathAmbience();
        if (!state.g4.lastFeedback || state.g4.lastFeedback.type !== 'hint') {
          setDockFeedback(
            'Söz Çemberi',
            state.g4.easyMode
              ? `İşaretli harf (${activeItem.letter}) için seçeneklerden doğru kavramı seçiniz ya da pas geçiniz.`
              : `İşaretli harf (${activeItem.letter}) için tanıma uygun kavramı yazınız ya da pas geçiniz.`,
            'neutral'
          );
        }
        const isTouchPrimary = Boolean(
          (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
          /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '')
        );
        if (!isNavigatingView && (!isTouchPrimary || lastInputModality === 'keyboard')) {
          const targetSel = state.g4.easyMode ? '.easy-option-btn:not(.is-locked)' : '#wheel-answer-input';
          const targetEl = document.querySelector(targetSel);
          if (targetEl && typeof targetEl.focus === 'function') {
            try { targetEl.focus({ preventScroll: true }); } catch (e) { try { targetEl.focus(); } catch (e2) { } }
          } else {
            focusSafe(targetSel);
          }
        }
      }
      if (lastAutoSpokenView !== 4) {
        lastAutoSpokenView = 4;
      }
    }

    function getWheelEasyOptions(item) {
      const list = Array.isArray(item && item.options) ? item.options.slice() : [];
      if (list.length <= 1) return list;
      let hash = 0;
      const key = String(item.id || item.concept || '');
      for (let i = 0; i < key.length; i++) {
        hash = ((hash * 31) + key.charCodeAt(i)) % 997;
      }
      const shift = hash % list.length;
      return list.slice(shift).concat(list.slice(0, shift));
    }

    function syncWheelEasyModeForActive() {
      const nextItem = getActiveWheelItem();
      state.g4.easyMode = Boolean(nextItem && (state.g4.attempts[nextItem.id] || 0) >= 2);
    }

    function toggleWheelEasyMode() {
      state.g4.easyMode = !state.g4.easyMode;
      try { persistState(); } catch (e) { }
      renderView4(document.getElementById('main-stage'));
      try {
        announce(
          state.g4.easyMode
            ? 'Seçeneklerle dene açıldı. Seçeneklerden doğru kavramı seçebilirsiniz.'
            : 'Metin kutusu açıldı. Kavramı yazarak cevaplayabilirsiniz.',
          false
        );
      } catch (e) { }
      focusSafe(state.g4.easyMode ? '.easy-option-btn:not(.is-locked)' : '#wheel-answer-input');
    }

    function submitWheelOption(opt) {
      if (!opt) return;
      const item = getActiveWheelItem();
      if (!item) return;
      if (!state.g4.wrongOptions) state.g4.wrongOptions = {};
      const tried = state.g4.wrongOptions[item.id] || [];
      if (tried.includes(opt)) {
        announce('Bu seçenek daha önce denendi; diğer seçeneklerden birini seçiniz.', true);
        focusSafe('.easy-option-btn:not(.is-locked)');
        return;
      }
      submitWheelAnswer(opt, true);
    }

    function handleWheelInputKeydown(e) {
      if (!e) return;
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter' || e.keyCode === 13 || e.which === 13) {
        e.preventDefault();
        e.stopPropagation();
        submitWheelInput();
      }
    }

    function submitWheelInput() {
      const input = document.getElementById('wheel-answer-input');
      if (!input) return;
      const val = String(input.value || '').trim();
      if (!val) {
        setDockFeedback('Cevap Boş', 'Lütfen bir kavram yazınız veya “Pas geç” düğmesini kullanınız.', 'warning');
        announce('Lütfen bir kavram yazınız veya pas geçiniz.', true);
        input.style.borderColor = 'var(--ember)';
        setTimeout(() => { if (input) input.style.borderColor = ''; }, 900);
        input.focus();
        return;
      }
      submitWheelAnswer(val);
    }

    function handleWheelFormSubmit(e) {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();
      submitWheelInput();
      return false;
    }

    function submitWheelAnswer(rawVal, fromOptions = false) {
      userActivatedAudio = true;
      const item = getActiveWheelItem();
      if (!item) return;
      const isCorrect = isWheelAnswerMatch(rawVal, item.answers);
      const prevAttempts = state.g4.attempts[item.id] || 0;
      const usedOptions = Boolean(fromOptions || state.g4.easyMode);

      if (isCorrect) {
        const wrongOptCount = (state.g4.wrongOptions && Array.isArray(state.g4.wrongOptions[item.id]))
          ? state.g4.wrongOptions[item.id].length
          : 0;
        const status = (prevAttempts === 0 && wrongOptCount === 0) ? 'first' : 'second';
        const prevIdx = state.g4.queue[0];
        state.g4.statuses[item.id] = status;
        lastResolvedWheelId = item.id;
        lastWheelFromIdx = typeof prevIdx === 'number' ? prevIdx : -1;
        state.g4.queue.shift();
        const nextAfterCorrect = getActiveWheelItem();
        const returnedToPassed = Boolean(nextAfterCorrect && state.g4.statuses[nextAfterCorrect.id] === 'passed');
        g4PassedReturnAnim = returnedToPassed;
        state.g4.lastFeedback = null;
        syncWheelEasyModeForActive();
        let shouldShowG4GoldSeal = false;
        if (state.g4.queue.length === 0) {
          state.g4.done = true;
          if (typeof playWheelCompleteFanfare === 'function') playWheelCompleteFanfare();
          try { unlockNextIfReady(); } catch (e) { }
          const wheelAll = getWheelData();
          shouldShowG4GoldSeal = wheelAll.every(d => state.g4.statuses[d.id] === 'first');
        } else {
          if (returnedToPassed && typeof playWheelPassReturnChime === 'function') {
            playWheelPassReturnChime();
          } else if (typeof playWheelStepClick === 'function') {
            playWheelStepClick();
          }
          try { persistState(); } catch (e) { }
        }
        renderView4(document.getElementById('main-stage'));
        if (shouldShowG4GoldSeal && typeof showGoldSealNotification === 'function') {
          showGoldSealNotification();
        }
        try {
          let okMsg = `Doğru: ${item.concept}.`;
          if (nextAfterCorrect) {
            if (returnedToPassed) {
              okMsg += ` Pas geçilen ${nextAfterCorrect.letter} harfine dönüldü.`;
            } else if (usedOptions && !state.g4.easyMode) {
              okMsg += ` Sıradaki ${nextAfterCorrect.letter} harfi için metin kutusu açıldı.`;
            }
          }
          announce(okMsg, false);
        } catch (e) { }
      } else if (!usedOptions) {
        if (typeof playWoodBounceSound === 'function') playWoodBounceSound();
        const nextAttempts = prevAttempts + 1;
        state.g4.attempts[item.id] = nextAttempts;
        if (nextAttempts === 1) {
          state.g4.lastFeedback = {
            type: 'hint',
            title: 'İpucu:',
            text: item.hint
          };
          try { persistState(); } catch (e) { }
          renderView4(document.getElementById('main-stage'));
          setDockFeedback('İpucu', item.hint, 'warning');
          try { announce(`Yanlış cevap. 1 deneme hakkınız daha var. İpucu: ${item.hint}`, true); } catch (e) { }
        } else {
          /* 2. yanlış cevapta otomatik olarak "Seçeneklerle dene" açılır */
          state.g4.easyMode = true;
          state.g4.lastFeedback = {
            type: 'hint',
            title: 'Seçeneklerle Dene',
            text: ''
          };
          try { persistState(); } catch (e) { }
          renderView4(document.getElementById('main-stage'));
          setDockFeedback('Seçeneklerle Dene', 'Doğru kavramı aşağıdaki seçeneklerden seçebilirsiniz.', 'warning');
          try { announce(`İki denemede bulunamadı. Seçeneklerle dene açıldı; ${item.letter} harfi için doğru kavramı seçeneklerden seçiniz.`, true); } catch (e) { }
        }
      } else {
        /* Seçeneklerle dene modunda yanlış seçim */
        if (typeof playWoodBounceSound === 'function') playWoodBounceSound();
        if (!state.g4.wrongOptions) state.g4.wrongOptions = {};
        const wrongList = Array.isArray(state.g4.wrongOptions[item.id]) ? state.g4.wrongOptions[item.id] : [];
        if (!wrongList.includes(rawVal)) wrongList.push(rawVal);
        state.g4.wrongOptions[item.id] = wrongList;

        if (wrongList.length < 2) {
          state.g4.lastFeedback = {
            type: 'hint',
            title: 'İpucu:',
            text: item.hint
          };
          try { persistState(); } catch (e) { }
          renderView4(document.getElementById('main-stage'));
          setDockFeedback('İpucu', item.hint, 'warning');
          try { announce(`Yanlış seçenek. İpucu: ${item.hint} Kalan seçeneklerden tekrar deneyiniz.`, true); } catch (e) { }
        } else {
          const prevIdx = state.g4.queue[0];
          state.g4.statuses[item.id] = 'missed';
          lastResolvedWheelId = item.id;
          lastWheelFromIdx = typeof prevIdx === 'number' ? prevIdx : -1;
          state.g4.queue.shift();
          const nextAfterMiss = getActiveWheelItem();
          const returnedToPassed = Boolean(nextAfterMiss && state.g4.statuses[nextAfterMiss.id] === 'passed');
          g4PassedReturnAnim = returnedToPassed;
          state.g4.lastFeedback = {
            type: 'reveal',
            title: `Doğru cevap: ${item.concept}`,
            text: ''
          };
          syncWheelEasyModeForActive();
          if (state.g4.queue.length === 0) {
            state.g4.done = true;
            if (typeof playWheelCompleteFanfare === 'function') playWheelCompleteFanfare();
            try { unlockNextIfReady(); } catch (e) { }
          } else {
            if (returnedToPassed && typeof playWheelPassReturnChime === 'function') {
              playWheelPassReturnChime();
            }
            try { persistState(); } catch (e) { }
          }
          renderView4(document.getElementById('main-stage'));
          setDockFeedback('Doğru Cevap', item.concept, 'neutral');
          try {
            announce(
              returnedToPassed
                ? `Doğru cevap ${item.concept}. Pas geçilen ${nextAfterMiss.letter} harfine dönüldü.`
                : (nextAfterMiss && !state.g4.easyMode
                  ? `Doğru cevap ${item.concept}. Sıradaki ${nextAfterMiss.letter} harfi için metin kutusu açıldı.`
                  : `Doğru cevap ${item.concept}.`),
              true
            );
          } catch (e) { }
        }
      }
    }

    function passWheelLetter() {
      if (state.g4.queue.length <= 1) return;
      userActivatedAudio = true;
      const idx = state.g4.queue.shift();
      const item = getWheelData()[idx];
      state.g4.statuses[item.id] = 'passed';
      state.g4.queue.push(idx);
      const nextItem = getActiveWheelItem();
      const returnedToPassed = Boolean(nextItem && state.g4.statuses[nextItem.id] === 'passed');
      lastWheelFromIdx = idx;
      g4PassedReturnAnim = returnedToPassed;
      if (returnedToPassed && typeof playWheelPassReturnChime === 'function') {
        playWheelPassReturnChime();
      } else if (typeof playWheelPassWhoosh === 'function') {
        playWheelPassWhoosh();
      }
      state.g4.lastFeedback = null;
      syncWheelEasyModeForActive();
      persistState();
      announce(
        returnedToPassed
          ? `${item.letter} harfi pas geçildi. Pas geçilen ${nextItem.letter} harfine dönüldü.`
          : `${item.letter} harfi pas geçildi, sıradaki harfe geçildi.`
      );
      renderView4(document.getElementById('main-stage'));
    }

    function formatG5StorySentence(text) {
      let html = escapeHtml(text);
      const highlights = ['ok, Tepegöz’ün göğsüne', 'ocağın başına', 'sustu ve ertesi akşamı bekledi.'];
      highlights.forEach(phrase => {
        const escaped = escapeHtml(phrase);
        html = html.replace(escaped, `<span class="s5-story-accent">${escaped}</span>`);
      });
      return html;
    }

    function renderG5StoryParagraphs(data) {
      const sents = data.sentences || [];
      const dividerHtml = `
        <div class="s5-story-divider" aria-hidden="true" role="presentation">
          <svg viewBox="0 0 18 10" fill="none" aria-hidden="true" focusable="false"><polygon points="9 1 13 5 9 9 5 5 9 1" stroke="currentColor" stroke-width="1.3" fill="rgba(166,118,52,0.28)"/><circle cx="2" cy="5" r="1.1" fill="currentColor"/><circle cx="16" cy="5" r="1.1" fill="currentColor"/></svg>
        </div>
      `;
      const spanFor = (idx) => `<span id="g5-sent-${idx}" class="story-sentence">${formatG5StorySentence(sents[idx])}</span>`;
      if (sents.length >= 8) {
        return `
          <p class="s5-story-p">${[0, 1, 2, 3].map(spanFor).join(' ')}</p>
          <p class="s5-story-p">${[4, 5, 6].map(spanFor).join(' ')}</p>
          ${dividerHtml}
          <p class="s5-story-p">${spanFor(7)}</p>
        `;
      }
      return `<p class="s5-story-p">${sents.map((_, idx) => spanFor(idx)).join(' ')}</p>`;
    }

    /* ---------- GÖRÜNÜM 5: ZAYIF YER (AÇIK & ÖRTÜK İLETİ SINIFLANDIRMA — ENTEGRE PANO) ---------- */
    let g5SuppressCompleteBox = false;

    function renderView5(stage) {
      const data = getG5Data();
      const remainingCards = data.cards.filter(c => !state.g5.placed[c.id]);
      const acikPlaced = data.cards.filter(c => state.g5.placed[c.id] === 'acik');
      const ortukPlaced = data.cards.filter(c => state.g5.placed[c.id] === 'ortuk');
      const allDone = remainingCards.length === 0;

      stage.innerHTML = `
        <h1 id="scene-heading" class="sr-only" tabindex="-1">Cümle kartlarını “Açık ileti” ve “Örtük ileti” kutularına yerleştirin.</h1>
        ${renderForgeMeterHtml()}

        <section class="scene-showcase s5-board-showcase" aria-label="Zayıf Yer — Açık ve Örtük İleti etkinliği">
          <div class="s5-board-canvas">
            <img class="s5-board-img" src="${imgSrc('images/sahne05_etkinlik.jpg')}" data-orig-src="images/sahne05_etkinlik.jpg" alt="" aria-hidden="true" role="presentation">

            <div class="s5-top-banner" aria-hidden="true">Cümle kartlarını doğru kutulara yerleştirin.</div>

            <article class="s5-story-scroll" aria-label="Hikâye metni">
              <div class="s5-story-head-row">
                <h2 class="s5-story-heading">Dede Korkut<br>Anlatıyor</h2>
                <button type="button" id="btn-s5-listen" class="s5-listen-btn" onclick="readG5Story()" aria-label="Hikâyeyi dinle" title="Hikâyeyi dinle">
                  <svg id="btn-s5-listen-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true" role="presentation" focusable="false"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                  <span class="s5-listen-cue-tag" aria-hidden="true">Dinle</span>
                </button>
              </div>
              <div class="s5-story-body">
                ${renderG5StoryParagraphs(data)}
              </div>
            </article>

            <div class="s5-center-cards-zone ${allDone ? 'is-done' : ''}" role="group" aria-label="Sınıflandırılacak cümle kartları (${remainingCards.length} kalan)">
              ${allDone ? (g5SuppressCompleteBox ? '' : `
                <div class="s5-complete-box">
                  <div class="s5-complete-title">Tüm cümle kartları doğru kutulara yerleştirildi.</div>
                  <div class="s5-complete-actions">
                    ${renderPlaqueModalBtn('Ateşi Harla görevine geç', 'goToView(6)', 'is-modal-primary', 'btn-g5-next')}
                  </div>
                </div>
              `) : `
                <div class="s5-cards-stack">
                  ${remainingCards.map(c => {
        const sel = state.g5.selectedCardId === c.id;
        return `
                      <button type="button" class="duo-tile s5-card-item ${sel ? 'is-selected' : ''}"
                        data-card-id="${c.id}"
                        draggable="true"
                        aria-pressed="${sel}"
                        aria-label="${escapeHtml(c.text)}${sel ? ' — Seçili. Şimdi Açık ileti veya Örtük ileti kutusunu seçin.' : ' — Seçmek için tıklayın veya Enter tuşuna basın.'}"
                        ondragstart="this.classList.add('is-dragging'); silenceG5Narration(); event.dataTransfer.setData('text/plain','${c.id}'); state.g5.selectedCardId='${c.id}';"
                        ondragend="this.classList.remove('is-dragging');"
                        onclick="selectG5Card('${c.id}')">
                        <img class="s5-card-bg" src="${imgSrc('images/suruklebirakkarti.png')}" data-orig-src="images/suruklebirakkarti.png" alt="" aria-hidden="true" role="presentation">
                        <span class="oguz-card-text">${escapeHtml(c.text)}</span>
                      </button>
                    `;
      }).join('')}
                </div>
                <button type="button" id="btn-s5-hint" class="s5-hint-btn" onclick="openG5HintModal()" aria-label="İpucu — Açık ve örtük ileti ipucunu aç">
                  <img class="s5-hint-btn-img" src="${imgSrc('images/ipucu.png')}" data-orig-src="images/ipucu.png" alt="" aria-hidden="true" role="presentation">
                </button>
              `}
            </div>

            <div class="s5-drop-box is-acik ${state.g5.selectedCardId ? 'is-ready' : ''}" id="bucket-acik" tabindex="0" role="button"
              aria-keyshortcuts="1"
              aria-label="Açık ileti kutusu — Doğrudan söylenenler. ${acikPlaced.length > 0 ? acikPlaced.length + ' kart yerleştirildi. ' : ''}${state.g5.selectedCardId ? 'Seçili kartı buraya yerleştirmek için tıklayın veya Enter tuşuna basın.' : 'Önce bir cümle kartı seçiniz.'}"
              onclick="dropG5Into('acik')"
              onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();dropG5Into('acik');}"
              ondragover="event.preventDefault(); this.classList.add('is-dragover');"
              ondragleave="this.classList.remove('is-dragover');"
              ondrop="handleG5Drop(event, 'acik')">
              <div class="s5-box-tab" aria-hidden="true">Açık İleti</div>
              <div class="s5-box-body">
                ${acikPlaced.length === 0
          ? '<span class="s5-box-empty-hint" aria-hidden="true">Kartı buraya sürükleyin veya seçip tıklayın.</span>'
          : acikPlaced.map(c => `
                    <span class="s5-placed-card">
                      <img class="s5-card-bg" src="${imgSrc('images/suruklebirakkarti.png')}" data-orig-src="images/suruklebirakkarti.png" alt="" aria-hidden="true" role="presentation">
                      <span class="s5-placed-text">${escapeHtml(c.text)}</span>
                    </span>
                  `).join('')}
              </div>
            </div>

            <div class="s5-drop-box is-ortuk ${state.g5.selectedCardId ? 'is-ready' : ''}" id="bucket-ortuk" tabindex="0" role="button"
              aria-keyshortcuts="2"
              aria-label="Örtük ileti kutusu — Sezdirilenler ve çıkarım. ${ortukPlaced.length > 0 ? ortukPlaced.length + ' kart yerleştirildi. ' : ''}${state.g5.selectedCardId ? 'Seçili kartı buraya yerleştirmek için tıklayın veya Enter tuşuna basın.' : 'Önce bir cümle kartı seçiniz.'}"
              onclick="dropG5Into('ortuk')"
              onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();dropG5Into('ortuk');}"
              ondragover="event.preventDefault(); this.classList.add('is-dragover');"
              ondragleave="this.classList.remove('is-dragover');"
              ondrop="handleG5Drop(event, 'ortuk')">
              <div class="s5-box-tab" aria-hidden="true">Örtük İleti</div>
              <div class="s5-box-body">
                ${ortukPlaced.length === 0
          ? '<span class="s5-box-empty-hint" aria-hidden="true">Kartı buraya sürükleyin veya seçip tıklayın.</span>'
          : ortukPlaced.map(c => `
                    <span class="s5-placed-card">
                      <img class="s5-card-bg" src="${imgSrc('images/suruklebirakkarti.png')}" data-orig-src="images/suruklebirakkarti.png" alt="" aria-hidden="true" role="presentation">
                      <span class="s5-placed-text">${escapeHtml(c.text)}</span>
                    </span>
                  `).join('')}
              </div>
            </div>

            ${renderSceneReplayBtnHtml(5)}
          </div>
        </section>
      `;

      hideGameToast();
      syncG5StoryUiState();
      if (typeof startG4FireAndBreathAmbience === 'function') startG4FireAndBreathAmbience();
      if (lastAutoSpokenView !== 5) {
        lastAutoSpokenView = 5;
        startG5ListenButtonCue();
        speakAs('dede', 'Basat’ın Tepegöz’le ilk karşılaşmasını dinleyin. Bazı şeyler açıkça söylenir, bazıları sezdirilir. Tepegöz’ün sırrı, söylenmeyende saklıdır.', () => {
          scheduleG5ListenCueStop(3200);
        });
      }
    }

    let g5StoryReadingSeq = null;
    let g5StoryMuted = false;
    let g5StoryCurrentIdx = -1;
    let g5ListenCueActive = false;
    let g5ListenCueStartTimer = null;
    let g5ListenCueStopTimer = null;

    function stopG5ListenButtonCue() {
      g5ListenCueActive = false;
      if (g5ListenCueStartTimer) { clearTimeout(g5ListenCueStartTimer); g5ListenCueStartTimer = null; }
      if (g5ListenCueStopTimer) { clearTimeout(g5ListenCueStopTimer); g5ListenCueStopTimer = null; }
      const btn = document.getElementById('btn-s5-listen');
      if (btn) btn.classList.remove('is-listen-cue');
    }

    function scheduleG5ListenCueStop(delayMs = 3200) {
      if (g5ListenCueStopTimer) clearTimeout(g5ListenCueStopTimer);
      g5ListenCueStopTimer = setTimeout(() => {
        g5ListenCueStopTimer = null;
        stopG5ListenButtonCue();
      }, delayMs);
    }

    function startG5ListenButtonCue() {
      stopG5ListenButtonCue();
      // Dede Korkut "Basat'ın Tepegöz'le ilk karşılaşmasını dinleyin..." dediğinde hoparlörü yeşil nabızla öne çıkar
      g5ListenCueStartTimer = setTimeout(() => {
        g5ListenCueStartTimer = null;
        if (state.currentView !== 5) return;
        if (g5StoryReadingSeq !== null && g5StoryReadingSeq === speechSequenceId) return;
        g5ListenCueActive = true;
        const btn = document.getElementById('btn-s5-listen');
        if (btn) btn.classList.add('is-listen-cue');
      }, 420);
      // Ses kapalıysa veya callback gecikirse güvenlik zaman aşımı
      scheduleG5ListenCueStop(11000);
    }

    function resetG5StoryState() {
      g5StoryReadingSeq = null;
      g5StoryMuted = false;
      g5StoryCurrentIdx = -1;
      stopG5ListenButtonCue();
      syncG5StoryUiState();
    }

    function syncG5StoryUiState() {
      const active = g5StoryReadingSeq !== null && g5StoryReadingSeq === speechSequenceId;
      const btn = document.getElementById('btn-s5-listen');
      const icon = document.getElementById('btn-s5-listen-icon');
      if (btn) {
        btn.classList.toggle('is-playing', active && !g5StoryMuted);
        btn.classList.toggle('is-muted', active && g5StoryMuted);
        btn.classList.toggle('is-listen-cue', Boolean(g5ListenCueActive && !active));
        btn.setAttribute('aria-pressed', String(active && g5StoryMuted));
        const lbl = !active
          ? 'Hikâyeyi dinle'
          : (g5StoryMuted ? 'Hikâye sesini aç (kaldığı yerden devam)' : 'Hikâye sesini kapat (akış sürer)');
        btn.setAttribute('aria-label', lbl);
        btn.title = lbl;
      }
      if (icon) {
        icon.innerHTML = (active && g5StoryMuted)
          ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>'
          : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>';
      }
      if (active && g5StoryCurrentIdx >= 0) {
        const el = document.getElementById('g5-sent-' + g5StoryCurrentIdx);
        if (el) el.classList.add('is-reading');
      }
    }

    function readG5Story() {
      userActivatedAudio = true;
      stopG5ListenButtonCue();
      if (typeof unlockCharacterAudioForIOS === 'function') unlockCharacterAudioForIOS();
      // Hikâye zaten okunuyorsa başa almadan yalnızca sesini kapat / kaldığı yerden aç
      if (g5StoryReadingSeq !== null && g5StoryReadingSeq === speechSequenceId) {
        g5StoryMuted = !g5StoryMuted;
        if (activeDedeAudio || (typeof activeWebAudioSource !== 'undefined' && activeWebAudioSource)) {
          syncActiveCharacterAudioMute();
        } else if (g5StoryMuted) {
          try {
            if ('speechSynthesis' in window && window.speechSynthesis) {
              window.speechSynthesis.cancel();
            }
          } catch (e) { }
        }
        syncG5StoryUiState();
        announce(g5StoryMuted ? 'Hikâye sesi kapatıldı, akış sessiz devam ediyor.' : 'Hikâye sesi kaldığı yerden açıldı.', false);
        return;
      }

      const sents = getG5Data().sentences;
      stopSpeech();
      const mySeq = ++speechSequenceId;
      g5StoryReadingSeq = mySeq;
      g5StoryMuted = false;
      g5StoryCurrentIdx = -1;
      syncG5StoryUiState();

      let i = 0;
      function next() {
        document.querySelectorAll('.story-sentence.is-reading').forEach(el => el.classList.remove('is-reading'));
        if (mySeq !== speechSequenceId || i >= sents.length) {
          if (g5StoryReadingSeq === mySeq) resetG5StoryState();
          updateSpeakerBadge('');
          return;
        }
        g5StoryCurrentIdx = i;
        const el = document.getElementById('g5-sent-' + i);
        if (el) el.classList.add('is-reading');
        const txt = sents[i++];
        speakAs('dede', txt, () => { activeSpeechTimer = setTimeout(next, 240); }, mySeq);
      }
      next();
    }

    function silenceG5Narration() {
      stopSpeech();
      resetG5StoryState();
      document.querySelectorAll('.story-sentence.is-reading').forEach(el => el.classList.remove('is-reading'));
      if (typeof duckIntroKopuzBgm === 'function') duckIntroKopuzBgm(false);
    }

    function selectG5Card(cardId) {
      if (state.g5.placed[cardId]) return;
      userActivatedAudio = true;
      silenceG5Narration();
      if (typeof playCardSelectTick === 'function') playCardSelectTick();
      state.g5.selectedCardId = state.g5.selectedCardId === cardId ? null : cardId;
      renderView5(document.getElementById('main-stage'));
      if (state.g5.selectedCardId) {
        const card = getG5Data().cards.find(c => c.id === cardId);
        announce(`“${card.text}” seçildi. Şimdi Açık ileti (1) veya Örtük ileti (2) kutusunu seçiniz.`, false);
        const firstBucket = document.getElementById('bucket-acik');
        if (firstBucket && typeof firstBucket.focus === 'function') {
          try { firstBucket.focus({ preventScroll: true }); } catch (e) { firstBucket.focus(); }
        }
      } else {
        announce('Kart seçimi iptal edildi.', false);
        const backCard = document.querySelector(`.s5-card-item[data-card-id="${cardId}"], .duo-tile[data-card-id="${cardId}"]:not(.is-used)`);
        if (backCard && typeof backCard.focus === 'function') {
          try { backCard.focus({ preventScroll: true }); } catch (e) { backCard.focus(); }
        }
      }
    }

    function handleG5Drop(e, bucket) {
      e.preventDefault();
      e.currentTarget.classList.remove('is-dragover');
      const id = e.dataTransfer.getData('text/plain') || state.g5.selectedCardId;
      if (id) {
        state.g5.selectedCardId = id;
        dropG5Into(bucket);
      }
    }

    function openG5HintModal() {
      userActivatedAudio = true;
      silenceG5Narration();
      openModal(
        'İpucu',
        renderModalParchmentBox(`
          <p class="s5-hint-modal-p">Hikâyede doğrudan yazan bilgiler açık ileti, yazmayıp sizin çıkardığınız bilgiler örtük iletidir.</p>
          <p class="s5-hint-modal-p">Her kart için “Bu bilgi hikâyede yazıyor mu, yoksa ben mi çıkarıyorum?” diye sorun ve kartı uygun kutuya sürükleyin.</p>
        `, 'is-short-result is-hint-text'),
        () => focusSafe('#btn-s5-hint', '.duo-tile:not(.is-used)'),
        null,
        'is-modal-compact'
      );
    }

    function goFromG5ModalToView6() {
      g5SuppressCompleteBox = false;
      if (typeof modalCloseCallback !== 'undefined') modalCloseCallback = null;
      closeModal();
      goToView(6);
    }

    function openG5CompleteModal(autoPlacedBoxName = '') {
      g5SuppressCompleteBox = true;
      const boxEl = document.querySelector('.s5-complete-box');
      if (boxEl) boxEl.hidden = true;
      const data = getG5Data();
      const leadHtml = autoPlacedBoxName
        ? `<p class="g5-modal-lead">Son kart doğru kutu olan <strong>${escapeHtml(autoPlacedBoxName)}</strong> sandığına yerleştirildi.</p>`
        : '';
      const shortSummary = 'Tüm cümle kartları doğru kutulara yerleştirildi; Tepegöz’ün zayıf anı çözüldü.';

      openModal(
        'Zayıf Yer Bulundu · Açık ve Örtük İleti',
        `
          <div class="g5-modal-text-frame is-short-result">
            <img class="g5-modal-text-frame-bg" src="${imgSrc('images/yazialanikare.png')}" data-orig-src="images/yazialanikare.png" alt="" aria-hidden="true" role="presentation">
            <div class="g5-modal-text-inner">
              ${leadHtml}
              <p class="g5-modal-lead" style="font-weight:700;">${escapeHtml(shortSummary)}</p>
            </div>
          </div>
        `,
        () => {
          g5SuppressCompleteBox = false;
          if (state.currentView === 5) renderView5(document.getElementById('main-stage'));
          focusSafe('#btn-g5-next', '#btn-next');
        },
        `
          <button type="button" class="plaque-action-btn is-modal-secondary" onclick="closeModal()">
            <img class="plaque-bg is-gri" src="${imgSrc('images/btn_gri.png')}" data-orig-src="images/btn_gri.png" alt="" aria-hidden="true" role="presentation">
            <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
            <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
            <span class="plaque-btn-label">Sahneyi İncele</span>
          </button>
          <button type="button" id="modal-g5-next-btn" class="plaque-action-btn is-modal-primary" onclick="goFromG5ModalToView6()">
            <img class="plaque-bg is-gri" src="${imgSrc('images/btn_gri.png')}" data-orig-src="images/btn_gri.png" alt="" aria-hidden="true" role="presentation">
            <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
            <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
            <span class="plaque-btn-label">Ateşi Harla görevine geç</span>
          </button>
        `,
        'is-g5-complete is-modal-compact'
      );
    }

    function dropG5Into(bucket) {
      silenceG5Narration();
      const cardId = state.g5.selectedCardId;
      if (!cardId) {
        announce('Önce bir cümle kartı seçiniz.', true);
        focusSafe('.duo-tile:not(.is-used):not([disabled])');
        return;
      }
      const data = getG5Data();
      const card = data.cards.find(c => c.id === cardId);
      if (!card || state.g5.placed[cardId]) return;

      const prevAttempts = state.g5.attempts[cardId] || 0;
      if (card.category === bucket) {
        userActivatedAudio = true;
        state.g5.placed[cardId] = bucket;
        if (state.g5.firstTryOk[cardId] === undefined) state.g5.firstTryOk[cardId] = (prevAttempts === 0);
        state.g5.selectedCardId = null;
        if (typeof playForgeHeatUpSound === 'function') {
          const fNow = getForgeState();
          playForgeHeatUpSound(fNow.key, fNow.correctSteps, true);
          suppressNextForgeSound = true;
        }
        if (typeof playChestLatchSealSound === 'function') {
          setTimeout(playChestLatchSealSound, 90);
        }
        const rem = data.cards.filter(c => !state.g5.placed[c.id]).length;
        if (rem === 0) g5SuppressCompleteBox = true;
        unlockNextIfReady();
        renderView5(document.getElementById('main-stage'));
        hideGameToast();
        const bName = bucket === 'acik' ? 'Açık ileti' : 'Örtük ileti';
        announce(`“${card.text}” ögesi ${bName} kutusuna yerleştirildi. ${rem > 0 ? `Kalan ${rem} kart var.` : 'Tüm kartlar tamamlandı. Ateşi Harla görevine geçebilirsiniz.'}`, false);
        if (rem === 0) {
          openG5CompleteModal();
          if (data.cards.every(c => state.g5.firstTryOk[c.id] === true) && typeof showGoldSealNotification === 'function') {
            showGoldSealNotification();
          }
        } else {
          focusSafe('.duo-tile:not(.is-used):not([disabled])', '#btn-next');
        }
      } else {
        userActivatedAudio = true;
        if (typeof playWoodBounceSound === 'function') playWoodBounceSound();
        const nextAttempts = prevAttempts + 1;
        state.g5.attempts[cardId] = nextAttempts;
        state.g5.firstTryOk[cardId] = false;
        if (nextAttempts === 1) {
          state.g5.selectedCardId = null;
          persistState();
          renderView5(document.getElementById('main-stage'));
          if (typeof triggerWrongShakeFeedback === 'function') {
            triggerWrongShakeFeedback(`.s5-card-item[data-card-id="${cardId}"]`);
            triggerWrongShakeFeedback(`#bucket-${bucket}`);
          }
          setDockFeedback('İpucu', card.hint, 'warning');
          announce(`Yanlış kutu. İpucu: ${card.hint}`, true);
          focusSafe(`.duo-tile[data-card-id="${cardId}"]:not(.is-used)`);
        } else {
          state.g5.placed[cardId] = card.category;
          state.g5.selectedCardId = null;
          state.g5.explanationShown = true;
          const rem = data.cards.filter(c => !state.g5.placed[c.id]).length;
          if (rem === 0) g5SuppressCompleteBox = true;
          unlockNextIfReady();
          renderView5(document.getElementById('main-stage'));
          const trueName = card.category === 'acik' ? 'Açık ileti' : 'Örtük ileti';
          if (rem === 0) {
            openG5CompleteModal(trueName);
          } else {
            openModal(
              'Açık ve Örtük İleti',
              renderModalParchmentBox(`
                <p class="g5-modal-lead">Kart doğru kutu olan <strong>${trueName}</strong> bölümüne yerleştirildi.</p>
              `, 'is-short-result'),
              () => focusSafe('.duo-tile:not(.is-used):not([disabled])', '#btn-next'),
              null,
              'is-modal-compact'
            );
          }
          announce(`“${card.text}” ögesi ${trueName} kutusuna yerleştirildi. ${rem > 0 ? `Kalan ${rem} kart var.` : 'Tüm kartlar tamamlandı.'}`, true);
        }
      }
    }

