    /* ==========================================================================
       3. YARDIMCI FONKSİYONLAR: SESLENDİRME, EKRAN OKUYUCU, NORMALİZASYON, SVG
       ========================================================================== */
    /* Tüm cihazlar (özellikle iPhone / iPad Safari'nin 4-6 AudioContext sınırı) için tek ortak Web Audio bağlamı */
    let sharedMasterAudioCtx = null;

    function getSharedAudioContext() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!sharedMasterAudioCtx || sharedMasterAudioCtx.state === 'closed') {
          sharedMasterAudioCtx = new AudioCtx();
        }
        if (sharedMasterAudioCtx.state === 'suspended' || sharedMasterAudioCtx.state === 'interrupted') {
          try {
            const rp = sharedMasterAudioCtx.resume();
            if (rp && typeof rp.catch === 'function') rp.catch(() => { });
          } catch (e) { }
        }
        return sharedMasterAudioCtx;
      } catch (e) {
        return null;
      }
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function normalizeTr(str) {
      let s = String(str || '');
      if (typeof s.normalize === 'function') {
        try { s = s.normalize('NFC'); } catch (e) { }
      }
      return s
        .replace(/\u00A0/g, ' ')
        .replace(/İ/g, 'i')
        .replace(/I/g, 'ı')
        .replace(/Ğ/g, 'ğ')
        .replace(/Ü/g, 'ü')
        .replace(/Ş/g, 'ş')
        .replace(/Ö/g, 'ö')
        .replace(/Ç/g, 'ç')
        .replace(/Î/g, 'i')
        .replace(/Â/g, 'a')
        .replace(/Û/g, 'u')
        .toLowerCase()
        .replace(/\u0307/g, '')
        .replace(/[î]/g, 'i')
        .replace(/[â]/g, 'a')
        .replace(/[û]/g, 'u')
        .replace(/[.,;:!?"'“”‘’()\-–—]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function foldTrAscii(str) {
      return String(str || '')
        .replace(/ç/g, 'c')
        .replace(/ğ/g, 'g')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ş/g, 's')
        .replace(/ü/g, 'u');
    }

    function isWheelAnswerMatch(rawVal, acceptedAnswers) {
      const norm = normalizeTr(rawVal);
      if (!norm) return false;
      const folded = foldTrAscii(norm);
      return (acceptedAnswers || []).some(a => {
        const target = normalizeTr(a);
        return target === norm || foldTrAscii(target) === folded;
      });
    }

    function countWords(str) {
      const cleaned = String(str || '').trim();
      if (!cleaned) return 0;
      return cleaned.split(/\s+/).filter(Boolean).length;
    }

    function announce(msg, assertive = false) {
      const el = document.getElementById(assertive ? 'sr-assertive' : 'sr-polite');
      if (!el) return;
      el.textContent = '';
      setTimeout(() => { el.textContent = msg; }, 30);
    }

    function stopCaveSheepAmbience() {
      caveSheepSessionId++;
      activeSheepView = null;
      if (caveSheepTimer) { clearTimeout(caveSheepTimer); caveSheepTimer = null; }
      if (caveSheepFollowTimer) { clearTimeout(caveSheepFollowTimer); caveSheepFollowTimer = null; }
      if (caveMasterGain) {
        try {
          if (caveAudioCtx && caveAudioCtx.state !== 'closed') {
            caveMasterGain.gain.cancelScheduledValues(0);
            caveMasterGain.gain.setValueAtTime(0, caveAudioCtx.currentTime);
          }
          caveMasterGain.disconnect();
        } catch (e) { }
        caveMasterGain = null;
      }
      if (caveAudioCtx) {
        caveAudioCtx = null;
      }
    }

    /* Mağara içinden gelen çok kısık, yankılı koyun sesi sentezi (yalnızca Görünüm 3 ve Görünüm 8) */
    function playDistantSheepBleat(baseFreq, duration, volume, expectedView, mySession) {
      if (mySession !== caveSheepSessionId) return;
      if (state.currentView !== expectedView) { stopCaveSheepAmbience(); return; }
      if (state.currentView !== 3 && state.currentView !== 8) { stopCaveSheepAmbience(); return; }
      if (!state.a11y.voiceEnabled || document.hidden) return;
      try {
        const sharedCtx = getSharedAudioContext();
        if (!sharedCtx) return;
        if (!caveAudioCtx || caveAudioCtx !== sharedCtx || !caveMasterGain) {
          caveAudioCtx = sharedCtx;
          caveMasterGain = caveAudioCtx.createGain();
          caveMasterGain.gain.setValueAtTime(1, caveAudioCtx.currentTime);
          caveMasterGain.connect(caveAudioCtx.destination);
        }
        if (caveAudioCtx.state !== 'running') {
          try { caveAudioCtx.resume().catch(() => { }); } catch (e) { }
          return; // Askıda iken ses kuyruğa birikmesin; bir sonraki aralıkta temiz çalsın
        }
        const ctx = caveAudioCtx;
        const out = caveMasterGain || ctx.destination;
        const now = ctx.currentTime + 0.02;

        // Glottal kaynak + koyun melemesine özgü hızlı titreşim (vibrato)
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(baseFreq * 0.96, now);
        osc.frequency.linearRampToValueAtTime(baseFreq * 1.03, now + duration * 0.25);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.89, now + duration);

        const vib = ctx.createOscillator();
        const vibGain = ctx.createGain();
        vib.type = 'sine';
        vib.frequency.setValueAtTime(12.5 + Math.random() * 2.8, now);
        vibGain.gain.setValueAtTime(13, now);
        vib.connect(vibGain);
        vibGain.connect(osc.frequency);

        // Paralel vokal formant filtreleri ("meee" tınısı)
        const f1 = ctx.createBiquadFilter();
        f1.type = 'bandpass';
        f1.frequency.setValueAtTime(690 + Math.random() * 75, now);
        f1.Q.setValueAtTime(4.0, now);

        const f2 = ctx.createBiquadFilter();
        f2.type = 'bandpass';
        f2.frequency.setValueAtTime(1720 + Math.random() * 160, now);
        f2.Q.setValueAtTime(5.2, now);

        // Mağara içi boğukluk (alçak geçiren filtre)
        const caveMuffle = ctx.createBiquadFilter();
        caveMuffle.type = 'lowpass';
        caveMuffle.frequency.setValueAtTime(1180, now);

        // Titrek zarf (tremolo) + çok kısık ses düzeyi
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(volume, now + 0.11);
        env.gain.setValueAtTime(volume * 0.92, now + duration * 0.62);
        env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        const trem = ctx.createOscillator();
        const tremDepth = ctx.createGain();
        trem.type = 'sine';
        trem.frequency.setValueAtTime(12.5 + Math.random() * 2.5, now);
        tremDepth.gain.setValueAtTime(volume * 0.32, now);
        trem.connect(tremDepth);
        tremDepth.connect(env.gain);

        // Hafif mağara duvarı yankısı
        const delay = ctx.createDelay(0.4);
        delay.delayTime.setValueAtTime(0.16, now);
        const fb = ctx.createGain();
        fb.gain.setValueAtTime(0.24, now);
        const echoFilter = ctx.createBiquadFilter();
        echoFilter.type = 'lowpass';
        echoFilter.frequency.setValueAtTime(860, now);

        osc.connect(f1);
        osc.connect(f2);
        f1.connect(caveMuffle);
        f2.connect(caveMuffle);
        caveMuffle.connect(env);

        env.connect(out);
        env.connect(delay);
        delay.connect(echoFilter);
        echoFilter.connect(fb);
        fb.connect(delay);
        echoFilter.connect(out);

        osc.start(now);
        vib.start(now);
        trem.start(now);
        osc.stop(now + duration + 0.06);
        vib.stop(now + duration + 0.06);
        trem.stop(now + duration + 0.06);
      } catch (e) { }
    }

    function startCaveSheepAmbience(targetView) {
      if (targetView !== 3 && targetView !== 8) {
        stopCaveSheepAmbience();
        return;
      }
      if (state.currentView !== targetView) {
        stopCaveSheepAmbience();
        return;
      }
      if (!state.a11y.voiceEnabled) {
        stopCaveSheepAmbience();
        return;
      }
      // Aynı sahne içi yeniden çizimlerde (ör. Görünüm 8'de kart seçerken) üst üste başlatma
      if (activeSheepView === targetView && caveSheepTimer !== null) return;

      stopCaveSheepAmbience();
      activeSheepView = targetView;
      const mySession = caveSheepSessionId;

      const scheduleNext = (delayMs) => {
        caveSheepTimer = setTimeout(() => {
          if (mySession !== caveSheepSessionId || state.currentView !== targetView) {
            stopCaveSheepAmbience();
            return;
          }
          // İlk uzak koyun melemesi (çok kısık)
          const pitch1 = 225 + Math.random() * 60;
          const dur1 = 0.72 + Math.random() * 0.35;
          playDistantSheepBleat(pitch1, dur1, 0.048, targetView, mySession);

          // Bazen sürüden ikinci, daha da kısık bir karşılık gelir
          if (Math.random() < 0.45) {
            caveSheepFollowTimer = setTimeout(() => {
              if (mySession !== caveSheepSessionId || state.currentView !== targetView) return;
              const pitch2 = 305 + Math.random() * 55;
              const dur2 = 0.58 + Math.random() * 0.28;
              playDistantSheepBleat(pitch2, dur2, 0.032, targetView, mySession);
            }, 1150 + Math.random() * 650);
          }

          scheduleNext(4800 + Math.random() * 3200);
        }, delayMs);
      };

      scheduleNext(1700);
    }

    /* Oyun Boyu Hikâye Akış Müziği (Hareketli, Merak ve Macera Hissiyatlı Anadolu Kopuz + Hafif Bendir + Santur Işıltısı)
       Videolar (Sahne 1, 2, 7) ve yolculuk geçişi dışında tüm akışta canlı ve merak uyandıran biçimde çalar;
       karakterler konuşurken otomatik kısılır, videolar açılınca durur. */
    let kopuzBgmActive = false;
    let kopuzBgmEntryUntil = 0;
    let kopuzBgmEntryDur = 2.4;
    let kopuzBgmLastView = null;

    function isAnySceneVideoPlaying() {
      return Boolean(
        introVideoPlaying ||
        (typeof scene2VideoPlaying !== 'undefined' && scene2VideoPlaying) ||
        (typeof scene7VideoPlaying !== 'undefined' && scene7VideoPlaying)
      );
    }

    function isJourneyTransitionShowing() {
      const ov = document.getElementById('journey-transition-overlay');
      return Boolean(ov && !ov.hidden && !ov.classList.contains('is-leaving'));
    }

    function getStoryFlowMoodForView(viewId) {
      if (viewId <= 2) return 'oba';
      if (viewId === 8) return 'escape';
      if (viewId >= 9) return 'dawn';
      return 'cave';
    }

    function getStoryFlowTargetGain(forceSpeaking) {
      const speaking = typeof forceSpeaking === 'boolean'
        ? forceSpeaking
        : (
          (typeof isCharacterVoicePlaying === 'function' && isCharacterVoicePlaying()) ||
          Boolean('speechSynthesis' in window && window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending))
        );
      if (speaking) return 0.036;
      if (state.currentView <= 2) return 0.092;
      if (state.currentView === 8) return 0.096;
      if (state.currentView >= 9) return 0.090;
      return 0.088;
    }

    function stopIntroKopuzBgm(softFade = false) {
      kopuzBgmSessionId++;
      kopuzBgmActive = false;
      if (kopuzBgmTimer) { clearTimeout(kopuzBgmTimer); kopuzBgmTimer = null; }
      const mg = kopuzBgmMaster;
      const ctx = kopuzBgmCtx;
      kopuzBgmMaster = null;
      kopuzBgmCtx = null;
      if (mg && ctx && ctx.state !== 'closed') {
        try {
          const now = ctx.currentTime;
          mg.gain.cancelScheduledValues(now);
          mg.gain.setValueAtTime(Math.max(0.0001, mg.gain.value || 0.0001), now);
          if (softFade) {
            mg.gain.linearRampToValueAtTime(0.0001, now + 0.22);
            setTimeout(() => {
              try { mg.disconnect(); } catch (e) { }
            }, 260);
            return;
          }
          mg.gain.setValueAtTime(0, now);
          mg.disconnect();
        } catch (e) { }
      }
    }

    function duckIntroKopuzBgm(isDedeSpeaking, levelOverride) {
      if (!kopuzBgmCtx || !kopuzBgmMaster || kopuzBgmCtx.state === 'closed') return;
      try {
        const now = kopuzBgmCtx.currentTime;
        let targetGain = typeof levelOverride === 'number'
          ? Math.min(0.105, levelOverride)
          : getStoryFlowTargetGain(typeof isDedeSpeaking === 'boolean' ? isDedeSpeaking : undefined);
        // Sahne ilk açıldığında veya video bitiminde ilk ~2 sn yumuşak ve düşük dozda başlasın
        if (kopuzBgmEntryUntil > now && kopuzBgmEntryDur > 0) {
          const progress = Math.max(0, Math.min(1, 1 - ((kopuzBgmEntryUntil - now) / kopuzBgmEntryDur)));
          const entryScale = 0.36 + progress * 0.64;
          targetGain = targetGain * entryScale;
        }
        kopuzBgmMaster.gain.cancelScheduledValues(now);
        kopuzBgmMaster.gain.setValueAtTime(Math.max(0.0001, kopuzBgmMaster.gain.value || 0.0001), now);
        kopuzBgmMaster.gain.linearRampToValueAtTime(targetGain, now + 0.38);
      } catch (e) { }
    }

    function playSoftNeyWhisper(freq, duration) {
      if (!kopuzBgmCtx || !kopuzBgmMaster || kopuzBgmCtx.state !== 'running') return;
      try {
        const ctx = kopuzBgmCtx;
        const now = ctx.currentTime + 0.02;

        // Nefesli ve gizemli uzak ney / kemençe akışı
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        const vib = ctx.createOscillator();
        const vibG = ctx.createGain();
        vib.type = 'sine';
        vib.frequency.setValueAtTime(5.1, now);
        vibG.gain.setValueAtTime(2.1, now);
        vib.connect(vibG);
        vibG.connect(osc.frequency);

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1120, now);

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.15, now + duration * 0.28);
        env.gain.linearRampToValueAtTime(0.10, now + duration * 0.68);
        env.gain.exponentialRampToValueAtTime(0.0002, now + duration);

        osc.connect(lp);
        lp.connect(env);
        env.connect(kopuzBgmMaster);

        osc.start(now);
        vib.start(now);
        osc.stop(now + duration + 0.06);
        vib.stop(now + duration + 0.06);
      } catch (e) { }
    }

    /* Hafif Anadolu bendir / çerçeve davul nabzı (Düm / Tek — macera ve merak ritmi) */
    function playSoftBendirPulse(type, strength = 1) {
      if (!kopuzBgmCtx || !kopuzBgmMaster || kopuzBgmCtx.state !== 'running') return;
      try {
        const ctx = kopuzBgmCtx;
        const now = ctx.currentTime + 0.012;
        if (type === 'dum') {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(98, now);
          osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);

          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(210, now);

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.42 * strength, now + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0006, now + 0.22);

          osc.connect(lp);
          lp.connect(g);
          g.connect(kopuzBgmMaster);
          osc.start(now);
          osc.stop(now + 0.24);
        } else {
          // 'tek' veya hafif parmak dokunuşu (kısa ahşap/deri tıkı)
          const len = Math.max(1, Math.floor(ctx.sampleRate * 0.055));
          const buf = ctx.createBuffer(1, len, ctx.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < len; i++) {
            ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
          }
          const src = ctx.createBufferSource();
          src.buffer = buf;

          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(type === 'ka' ? 1480 : 940, now);
          bp.Q.setValueAtTime(2.6, now);

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime((type === 'ka' ? 0.17 : 0.24) * strength, now + 0.003);
          g.gain.exponentialRampToValueAtTime(0.0005, now + 0.052);

          src.connect(bp);
          bp.connect(g);
          g.connect(kopuzBgmMaster);
          src.start(now);
          src.stop(now + 0.058);
        }
      } catch (e) { }
    }

    /* Merak ve gizem duygusu veren parlak santur / zümrüt tınısı */
    function playCuriosityBellSparkle(freq, duration = 0.72) {
      if (!kopuzBgmCtx || !kopuzBgmMaster || kopuzBgmCtx.state !== 'running') return;
      try {
        const ctx = kopuzBgmCtx;
        const now = ctx.currentTime + 0.016;

        const o1 = ctx.createOscillator();
        o1.type = 'sine';
        o1.frequency.setValueAtTime(freq, now);

        const o2 = ctx.createOscillator();
        o2.type = 'triangle';
        o2.frequency.setValueAtTime(freq * 2.0, now);
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.22, now);

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.20, now + 0.007);
        env.gain.exponentialRampToValueAtTime(0.0004, now + duration);

        o1.connect(env);
        o2.connect(g2);
        g2.connect(env);
        env.connect(kopuzBgmMaster);

        o1.start(now);
        o2.start(now);
        o1.stop(now + duration + 0.04);
        o2.stop(now + duration + 0.04);
      } catch (e) { }
    }

    function pluckKopuzBgmNote(freq, droneFreq, duration, accent, mood, gainScale = 1) {
      if (!kopuzBgmCtx || !kopuzBgmMaster || kopuzBgmCtx.state !== 'running') return;
      try {
        const ctx = kopuzBgmCtx;
        const now = ctx.currentTime + 0.012;

        // Canlı, belirgin tezene/parmak vuruşlu kopuz tınısı
        const body = ctx.createBiquadFilter();
        body.type = 'lowpass';
        const topCut = mood === 'dawn' ? 1850 : (mood === 'escape' ? 1680 : (mood === 'cave' ? 1420 : 1620));
        body.frequency.setValueAtTime((accent ? topCut : topCut * 0.78) * (0.72 + 0.28 * gainScale), now);
        body.frequency.exponentialRampToValueAtTime(280, now + duration);
        body.Q.setValueAtTime(1.85, now);

        const env = ctx.createGain();
        const peak = (accent ? 0.66 : 0.44) * gainScale;
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(peak, now + 0.008);
        env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

        // Melodi teli (parlak kopuz/saz: üçgen + 2. ve 3. armonik)
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        const harm2 = ctx.createOscillator();
        harm2.type = 'sine';
        harm2.frequency.setValueAtTime(freq * 2, now);
        const h2Gain = ctx.createGain();
        h2Gain.gain.setValueAtTime(accent ? 0.28 : 0.18, now);

        const harm3 = ctx.createOscillator();
        harm3.type = 'sine';
        harm3.frequency.setValueAtTime(freq * 3, now);
        const h3Gain = ctx.createGain();
        h3Gain.gain.setValueAtTime(accent ? 0.09 : 0.04, now);

        osc.connect(body);
        harm2.connect(h2Gain);
        h2Gain.connect(body);
        harm3.connect(h3Gain);
        h3Gain.connect(body);

        // Hafif tezene tıkırtısı (enstrümana canlılık ve hareket katar)
        const pickLen = Math.max(1, Math.floor(ctx.sampleRate * 0.014));
        const pickBuf = ctx.createBuffer(1, pickLen, ctx.sampleRate);
        const pickCh = pickBuf.getChannelData(0);
        for (let i = 0; i < pickLen; i++) {
          pickCh[i] = (Math.random() * 2 - 1) * (1 - i / pickLen);
        }
        const pickSrc = ctx.createBufferSource();
        pickSrc.buffer = pickBuf;
        const pickG = ctx.createGain();
        pickG.gain.setValueAtTime(accent ? 0.14 : 0.07, now);
        pickSrc.connect(pickG);
        pickG.connect(body);
        pickSrc.start(now);

        // Dem teli (Re3 / La2 açık beşli)
        if (droneFreq) {
          const drone = ctx.createOscillator();
          drone.type = 'triangle';
          drone.frequency.setValueAtTime(droneFreq, now);
          const dGain = ctx.createGain();
          dGain.gain.setValueAtTime(0.24, now);
          drone.connect(dGain);
          dGain.connect(body);
          drone.start(now);
          drone.stop(now + duration + 0.08);
        }

        body.connect(env);
        env.connect(kopuzBgmMaster);

        osc.start(now);
        harm2.start(now);
        harm3.start(now);
        osc.stop(now + duration + 0.06);
        harm2.stop(now + duration + 0.06);
        harm3.stop(now + duration + 0.06);
      } catch (e) { }
    }

    function syncStoryFlowBgm() {
      if (!state.a11y.voiceEnabled || isAnySceneVideoPlaying() || isJourneyTransitionShowing()) {
        if (kopuzBgmActive) stopIntroKopuzBgm(true);
        return;
      }
      if (kopuzBgmActive && kopuzBgmCtx && kopuzBgmCtx.state !== 'closed') {
        if (kopuzBgmCtx.state === 'suspended' || kopuzBgmCtx.state === 'interrupted') {
          try { kopuzBgmCtx.resume().catch(() => { }); } catch (e) { }
        }
        if (kopuzBgmLastView !== state.currentView) {
          kopuzBgmLastView = state.currentView;
          kopuzBgmEntryDur = 1.9;
          kopuzBgmEntryUntil = kopuzBgmCtx.currentTime + kopuzBgmEntryDur;
        }
        duckIntroKopuzBgm();
        return;
      }
      startIntroKopuzBgm();
    }

    function startIntroKopuzBgm() {
      if (!state.a11y.voiceEnabled || isAnySceneVideoPlaying() || isJourneyTransitionShowing()) {
        stopIntroKopuzBgm(true);
        return;
      }
      if (kopuzBgmActive && kopuzBgmCtx && kopuzBgmCtx.state !== 'closed') {
        if (kopuzBgmCtx.state === 'suspended' || kopuzBgmCtx.state === 'interrupted') {
          try { kopuzBgmCtx.resume().catch(() => { }); } catch (e) { }
        }
        if (kopuzBgmLastView !== state.currentView) {
          kopuzBgmLastView = state.currentView;
          kopuzBgmEntryDur = 1.9;
          kopuzBgmEntryUntil = kopuzBgmCtx.currentTime + kopuzBgmEntryDur;
        }
        duckIntroKopuzBgm();
        return;
      }

      stopIntroKopuzBgm(false);
      try {
        const sharedCtx = getSharedAudioContext();
        if (!sharedCtx) return;
        kopuzBgmCtx = sharedCtx;
        kopuzBgmMaster = kopuzBgmCtx.createGain();
        kopuzBgmLastView = state.currentView;
        kopuzBgmEntryDur = 2.5;
        kopuzBgmEntryUntil = kopuzBgmCtx.currentTime + kopuzBgmEntryDur;
        const initTarget = getStoryFlowTargetGain();
        kopuzBgmMaster.gain.setValueAtTime(0.0001, kopuzBgmCtx.currentTime);
        kopuzBgmMaster.gain.linearRampToValueAtTime(initTarget * 0.38, kopuzBgmCtx.currentTime + 0.65);
        kopuzBgmMaster.connect(kopuzBgmCtx.destination);
        if (kopuzBgmCtx.state === 'suspended' || kopuzBgmCtx.state === 'interrupted') {
          kopuzBgmCtx.resume().catch(() => { });
        }

        kopuzBgmActive = true;
        const mySession = kopuzBgmSessionId;

        // 4 hikâye evresine göre hareketli, merak ve macera uyandıran Anadolu kopuz + bendir + santur akışları
        const motifs = {
          // Sahne 1-2: Yola çıkış ve macera çağrısı (canlı aksak Hüseyni akış)
          oba: [
            { f: 293.66, d: 146.83, dur: 0.62, wait: 360, acc: true,  drum: 'dum', bell: 587.33 },
            { f: 349.23, d: 0,      dur: 0.42, wait: 280, acc: false, drum: 'ka' },
            { f: 392.00, d: 0,      dur: 0.48, wait: 320, acc: true,  drum: 'tek' },
            { f: 440.00, d: 146.83, dur: 0.68, wait: 460, acc: true,  drum: 'dum', bell: 880.00, ney: 587.33 },
            { f: 392.00, d: 0,      dur: 0.40, wait: 280, acc: false, drum: 'tek' },
            { f: 349.23, d: 0,      dur: 0.46, wait: 320, acc: false, drum: 'ka' },
            { f: 329.63, d: 110.00, dur: 0.64, wait: 420, acc: true,  drum: 'dum', bell: 659.25 },
            { f: 293.66, d: 0,      dur: 0.42, wait: 280, acc: false, drum: 'tek' },
            { f: 261.63, d: 0,      dur: 0.46, wait: 300, acc: false, drum: 'ka' },
            { f: 329.63, d: 146.83, dur: 0.56, wait: 360, acc: true,  drum: 'dum' },
            { f: 349.23, d: 0,      dur: 0.44, wait: 280, acc: false, drum: 'tek', bell: 698.46 },
            { f: 293.66, d: 146.83, dur: 0.85, wait: 560, acc: true,  drum: 'dum', ney: 440.00 }
          ],
          // Sahne 3-6: Mağara keşfi, bilmece ve gizem (Kürdi/Sibemol merak ve hareketli ritim)
          cave: [
            { f: 293.66, d: 146.83, dur: 0.58, wait: 350, acc: true,  drum: 'dum', bell: 587.33 },
            { f: 329.63, d: 0,      dur: 0.38, wait: 270, acc: false, drum: 'ka' },
            { f: 349.23, d: 0,      dur: 0.48, wait: 330, acc: true,  drum: 'tek' },
            { f: 440.00, d: 146.83, dur: 0.54, wait: 380, acc: true,  drum: 'dum', bell: 880.00 },
            { f: 466.16, d: 0,      dur: 0.56, wait: 390, acc: true,  drum: 'tek', ney: 698.46 },
            { f: 440.00, d: 0,      dur: 0.40, wait: 270, acc: false, drum: 'ka' },
            { f: 392.00, d: 146.83, dur: 0.52, wait: 360, acc: true,  drum: 'dum' },
            { f: 349.23, d: 0,      dur: 0.42, wait: 280, acc: false, drum: 'tek', bell: 698.46 },
            { f: 329.63, d: 110.00, dur: 0.56, wait: 380, acc: true,  drum: 'dum' },
            { f: 293.66, d: 0,      dur: 0.40, wait: 270, acc: false, drum: 'ka' },
            { f: 261.63, d: 0,      dur: 0.46, wait: 310, acc: false, drum: 'tek' },
            { f: 349.23, d: 146.83, dur: 0.50, wait: 340, acc: true,  drum: 'dum', bell: 587.33 },
            { f: 329.63, d: 0,      dur: 0.42, wait: 280, acc: false, drum: 'tek' },
            { f: 293.66, d: 146.83, dur: 0.78, wait: 520, acc: true,  drum: 'dum', ney: 440.00 }
          ],
          // Sahne 8 (Postla Çık): Sürünün arasında parmak ucunda kaçış — yüksek merak ve hızlı nabız
          escape: [
            { f: 293.66, d: 146.83, dur: 0.44, wait: 270, acc: true,  drum: 'dum', bell: 587.33 },
            { f: 349.23, d: 0,      dur: 0.34, wait: 240, acc: false, drum: 'ka' },
            { f: 440.00, d: 0,      dur: 0.42, wait: 270, acc: true,  drum: 'tek' },
            { f: 466.16, d: 146.83, dur: 0.46, wait: 310, acc: true,  drum: 'dum', bell: 932.33 },
            { f: 440.00, d: 0,      dur: 0.34, wait: 240, acc: false, drum: 'ka' },
            { f: 392.00, d: 0,      dur: 0.38, wait: 260, acc: false, drum: 'tek' },
            { f: 349.23, d: 146.83, dur: 0.46, wait: 300, acc: true,  drum: 'dum', bell: 698.46 },
            { f: 329.63, d: 0,      dur: 0.34, wait: 240, acc: false, drum: 'ka' },
            { f: 293.66, d: 110.00, dur: 0.44, wait: 280, acc: true,  drum: 'tek' },
            { f: 329.63, d: 0,      dur: 0.34, wait: 240, acc: false, drum: 'ka' },
            { f: 349.23, d: 146.83, dur: 0.44, wait: 290, acc: true,  drum: 'dum', bell: 659.25 },
            { f: 293.66, d: 146.83, dur: 0.62, wait: 420, acc: true,  drum: 'dum', ney: 587.33 }
          ],
          // Sahne 9-11: Şafak, zafer ve yeni maceraya umutlu yükseliş (aydınlık canlı Re)
          dawn: [
            { f: 293.66, d: 146.83, dur: 0.64, wait: 380, acc: true,  drum: 'dum', bell: 587.33 },
            { f: 329.63, d: 0,      dur: 0.46, wait: 300, acc: false, drum: 'ka' },
            { f: 369.99, d: 0,      dur: 0.54, wait: 340, acc: true,  drum: 'tek', bell: 739.99 },
            { f: 440.00, d: 146.83, dur: 0.72, wait: 460, acc: true,  drum: 'dum', bell: 880.00, ney: 587.33 },
            { f: 493.88, d: 0,      dur: 0.54, wait: 350, acc: true,  drum: 'tek' },
            { f: 440.00, d: 0,      dur: 0.44, wait: 290, acc: false, drum: 'ka' },
            { f: 369.99, d: 146.83, dur: 0.58, wait: 380, acc: true,  drum: 'dum', bell: 739.99 },
            { f: 329.63, d: 0,      dur: 0.46, wait: 300, acc: false, drum: 'tek' },
            { f: 293.66, d: 146.83, dur: 0.82, wait: 520, acc: true,  drum: 'dum', bell: 587.33, ney: 659.25 },
            { f: 220.00, d: 110.00, dur: 0.54, wait: 340, acc: false, drum: 'ka' },
            { f: 293.66, d: 146.83, dur: 0.78, wait: 500, acc: true,  drum: 'dum' }
          ]
        };

        let step = 0;

        const playStep = () => {
          if (mySession !== kopuzBgmSessionId || !kopuzBgmActive || !state.a11y.voiceEnabled || isAnySceneVideoPlaying() || isJourneyTransitionShowing()) {
            stopIntroKopuzBgm(true);
            return;
          }
          if (kopuzBgmCtx && (kopuzBgmCtx.state === 'suspended' || kopuzBgmCtx.state === 'interrupted')) {
            kopuzBgmCtx.resume().catch(() => { });
          }
          duckIntroKopuzBgm();
          const mood = getStoryFlowMoodForView(state.currentView);
          const list = motifs[mood] || motifs.cave;
          const curStep = step;
          const n = list[curStep % list.length];
          step++;
          if (!document.hidden) {
            // İlk 4 notada yumuşak giriş (video bitimi / sahne açılışında ani yüksek vuruşu önler)
            const entryMult = curStep === 0 ? 0.50 : (curStep === 1 ? 0.66 : (curStep === 2 ? 0.80 : (curStep === 3 ? 0.92 : 1)));
            pluckKopuzBgmNote(n.f, n.d, n.dur, curStep === 0 ? false : n.acc, mood, entryMult);
            if (n.drum) {
              const drumStr = (mood === 'escape' ? 0.96 : (mood === 'dawn' ? 0.72 : 0.84)) * (curStep < 2 ? 0.45 : entryMult);
              playSoftBendirPulse(n.drum, drumStr);
            }
            if (n.bell && curStep >= 1) {
              playCuriosityBellSparkle(n.bell, mood === 'escape' ? 0.55 : 0.78);
            }
            if (n.ney && curStep >= 1) {
              playSoftNeyWhisper(n.ney, Math.min(2.2, (n.wait / 1000) * 3.4));
            }
          }
          kopuzBgmTimer = setTimeout(playStep, n.wait);
        };

        kopuzBgmTimer = setTimeout(playStep, 260);
      } catch (e) {
        kopuzBgmActive = false;
      }
    }

    let introVideoPlaying = false;
    let introVideoAwaitingStart = false;
    let introVideoHideTimer = null;
    let introVideoWatchdogTimer = null;
    let activeVideoSkipTimer = null;

    function clearVideoSkipButton(btnId) {
      if (activeVideoSkipTimer) { clearTimeout(activeVideoSkipTimer); activeVideoSkipTimer = null; }
      if (btnId) {
        const btn = document.getElementById(btnId);
        if (btn) {
          btn.hidden = true;
          btn.classList.remove('is-visible');
          btn.onclick = null;
        }
      } else {
        document.querySelectorAll('.video-skip-btn').forEach(btn => {
          btn.hidden = true;
          btn.classList.remove('is-visible');
          btn.onclick = null;
        });
      }
    }

    function scheduleVideoSkipButton(btnId, onSkip, delayMs = 3000) {
      clearVideoSkipButton(btnId);
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.onclick = (ev) => {
        if (ev) {
          ev.stopPropagation();
          ev.preventDefault();
        }
        userActivatedAudio = true;
        if (typeof playCardSelectTick === 'function') playCardSelectTick();
        clearVideoSkipButton(btnId);
        if (typeof onSkip === 'function') onSkip();
      };
      activeVideoSkipTimer = setTimeout(() => {
        activeVideoSkipTimer = null;
        const b = document.getElementById(btnId);
        if (!b || !isAnySceneVideoPlaying()) return;
        b.hidden = false;
        void b.offsetWidth;
        b.classList.add('is-visible');
      }, delayMs);
    }

    function setVideoUnderlyingA11yLocked(viewId, isLocked) {
      const selectorsByView = {
        1: ['#btn-start-journey', '#intro-bubble-stage', '#main-stage[data-view="1"] .scene-replay-btn'],
        2: ['#char-btn-bengu', '#char-btn-ayaz', '#main-stage[data-view="2"] .scene-replay-btn'],
        7: ['#main-stage[data-view="7"] .scene-hero-overlay', '#main-stage[data-view="7"] .scene-replay-btn']
      };
      const sels = selectorsByView[viewId] || [];
      sels.forEach(sel => {
        document.querySelectorAll(sel).forEach(el => {
          el.inert = Boolean(isLocked);
          if (isLocked) {
            el.setAttribute('aria-hidden', 'true');
            if (el.tagName === 'BUTTON') el.tabIndex = -1;
            if (document.activeElement && (document.activeElement === el || el.contains(document.activeElement))) {
              try { document.activeElement.blur(); } catch (e) { }
            }
          } else {
            if (el.id === 'intro-bubble-stage') {
              el.setAttribute('aria-hidden', state.a11y.voiceEnabled ? 'true' : 'false');
            } else {
              el.removeAttribute('aria-hidden');
            }
            if (el.tagName === 'BUTTON') el.removeAttribute('tabindex');
          }
        });
      });
      // Video sırasında Geri yan düğmesi de altta kalıyorsa erişilebilirliğini geçici kapat
      if (viewId === 2 || viewId === 7) {
        const prevBtn = document.getElementById('btn-prev');
        if (prevBtn) {
          prevBtn.inert = Boolean(isLocked);
          if (isLocked) {
            prevBtn.setAttribute('aria-hidden', 'true');
            prevBtn.tabIndex = -1;
          } else {
            prevBtn.removeAttribute('aria-hidden');
            prevBtn.removeAttribute('tabindex');
          }
        }
      }
    }

    function setJourneyTransitionA11yLock(isLocked) {
      ['eba-header', 'main-stage', 'btn-prev', 'btn-next'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.inert = Boolean(isLocked);
        if (isLocked) {
          el.setAttribute('aria-hidden', 'true');
        } else {
          el.removeAttribute('aria-hidden');
        }
      });
      if (isLocked && document.activeElement && document.activeElement !== document.body) {
        try { document.activeElement.blur(); } catch (e) { }
      }
    }

    function clearIntroTimers() {
      if (introSequenceTimer) { clearTimeout(introSequenceTimer); introSequenceTimer = null; }
      if (introFlickerTimer) { clearTimeout(introFlickerTimer); introFlickerTimer = null; }
      if (introDialogueStartTimer) { clearTimeout(introDialogueStartTimer); introDialogueStartTimer = null; }
      if (introSilentBubbleTimer) { clearTimeout(introSilentBubbleTimer); introSilentBubbleTimer = null; }
      if (introVideoHideTimer) { clearTimeout(introVideoHideTimer); introVideoHideTimer = null; }
      if (introVideoWatchdogTimer) { clearTimeout(introVideoWatchdogTimer); introVideoWatchdogTimer = null; }
      clearVideoSkipButton();
      introVideoPlaying = false;
      introVideoAwaitingStart = false;
      const introVid = document.getElementById('intro-video-layer');
      if (introVid) {
        introVid.onended = null;
        introVid.onerror = null;
        try { introVid.pause(); } catch (e) { }
      }
      const playOverlay = document.getElementById('intro-video-play-overlay');
      if (playOverlay) playOverlay.hidden = true;
      if (typeof scene2VideoHideTimer !== 'undefined' && scene2VideoHideTimer) { clearTimeout(scene2VideoHideTimer); scene2VideoHideTimer = null; }
      if (typeof scene2VideoWatchdogTimer !== 'undefined' && scene2VideoWatchdogTimer) { clearTimeout(scene2VideoWatchdogTimer); scene2VideoWatchdogTimer = null; }
      if (typeof scene2VideoPlaying !== 'undefined') scene2VideoPlaying = false;
      if (typeof scene2VideoAwaitingStart !== 'undefined') scene2VideoAwaitingStart = false;
      const s2Vid = document.getElementById('scene2-video-layer');
      if (s2Vid) {
        s2Vid.onended = null;
        s2Vid.onerror = null;
        try { s2Vid.pause(); } catch (e) { }
      }
      const s2PlayOverlay = document.getElementById('scene2-video-play-overlay');
      if (s2PlayOverlay) s2PlayOverlay.hidden = true;
      if (scene2SequenceTimer) { clearTimeout(scene2SequenceTimer); scene2SequenceTimer = null; }
      if (scene2SequenceTimer2) { clearTimeout(scene2SequenceTimer2); scene2SequenceTimer2 = null; }
      if (charChooseTimer) { clearTimeout(charChooseTimer); charChooseTimer = null; }
      if (view3SequenceTimer) { clearTimeout(view3SequenceTimer); view3SequenceTimer = null; }
      if (view3ForgeTimer) { clearTimeout(view3ForgeTimer); view3ForgeTimer = null; }
      if (view3MorphTimer) { clearTimeout(view3MorphTimer); view3MorphTimer = null; }
      document.querySelectorAll('.ember-orb-flyer').forEach(el => el.remove());
      if (typeof closeG6StageModal === 'function') closeG6StageModal(false);
      if (typeof hideG6FullBlazeCelebration === 'function') hideG6FullBlazeCelebration();
      if (typeof scene7VideoHideTimer !== 'undefined' && scene7VideoHideTimer) { clearTimeout(scene7VideoHideTimer); scene7VideoHideTimer = null; }
      if (typeof scene7VideoWatchdogTimer !== 'undefined' && scene7VideoWatchdogTimer) { clearTimeout(scene7VideoWatchdogTimer); scene7VideoWatchdogTimer = null; }
      if (typeof scene7VideoPlaying !== 'undefined') scene7VideoPlaying = false;
      if (typeof scene7VideoAwaitingStart !== 'undefined') scene7VideoAwaitingStart = false;
      const s7Vid = document.getElementById('scene7-video-layer');
      if (s7Vid) {
        s7Vid.onended = null;
        s7Vid.onerror = null;
        try { s7Vid.pause(); } catch (e) { }
      }
      const s7PlayOverlay = document.getElementById('scene7-video-play-overlay');
      if (s7PlayOverlay) s7PlayOverlay.hidden = true;
      if (view7SequenceTimer) { clearTimeout(view7SequenceTimer); view7SequenceTimer = null; }
      if (view7SpeechTimer) { clearTimeout(view7SpeechTimer); view7SpeechTimer = null; }
      if (journeyTransitionTimer1) { clearTimeout(journeyTransitionTimer1); journeyTransitionTimer1 = null; }
      if (journeyTransitionTimer2) { clearTimeout(journeyTransitionTimer2); journeyTransitionTimer2 = null; }
      journeyTransitionCallback = null;
      const jtOverlay = document.getElementById('journey-transition-overlay');
      if (jtOverlay) {
        jtOverlay.classList.remove('is-active', 'is-leaving');
        jtOverlay.hidden = true;
      }
      setJourneyTransitionA11yLock(false);
      setVideoUnderlyingA11yLocked(1, false);
      setVideoUnderlyingA11yLocked(2, false);
      setVideoUnderlyingA11yLocked(7, false);
      stopCaveSheepAmbience();
      if (typeof stopG4FireAndBreathAmbience === 'function') stopG4FireAndBreathAmbience();
      if (typeof stopDawnAmbience === 'function') stopDawnAmbience();
      if (typeof stopJourneyTransitionAudio === 'function') stopJourneyTransitionAudio(true);
    }

    let activeDialogueRunner = null;
    let lastSingleSpeech = null;
    let suppressSpeechCancelCallbacks = false;
    let activeSpeechUtterance = null;
    let activeSpeakGen = 0;
    let speechBlockedByAutoplay = false;
    let introSpeechEverStarted = false;

    const AUDIO_ICON_ON = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>';
    const AUDIO_ICON_OFF = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>';

    function updateAudioToggleButton() {
      const btn = document.getElementById('btn-audio-toggle');
      const icon = document.getElementById('btn-audio-icon');
      if (!btn) return;
      const muted = !state.a11y.voiceEnabled;
      btn.classList.toggle('is-muted', muted);
      btn.setAttribute('aria-pressed', String(muted));
      btn.setAttribute('aria-label', muted ? 'Sesi aç' : 'Sesi kapat');
      btn.title = muted ? 'Sesi aç' : 'Sesi kapat';
      if (icon) icon.innerHTML = muted ? AUDIO_ICON_OFF : AUDIO_ICON_ON;
    }

    function estimateSilentReadMs(text) {
      const len = String(text || '').trim().length;
      return Math.max(2400, Math.min(5800, len * 58));
    }

    const IS_IOS_WEBKIT = (typeof navigator !== 'undefined') && (
      /iP(hone|od|ad)/i.test(navigator.userAgent || '') ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    );
    const IS_SAFARI_WEBKIT = (typeof navigator !== 'undefined') && (
      IS_IOS_WEBKIT ||
      (/Safari/i.test(navigator.userAgent || '') && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android/i.test(navigator.userAgent || ''))
    );
    const SILENT_WAV_DATA_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

    let dedeSharedAudio = null;
    let activeDedeAudio = null;
    let dedeAudioUnlocked = false;
    let voiceAudioCtx = null;
    let voiceGainNode = null;
    let activeWebAudioSource = null;

    function isCharacterAudioMuted() {
      if (!state.a11y.voiceEnabled) return true;
      if (typeof g5StoryReadingSeq !== 'undefined' && g5StoryReadingSeq !== null && g5StoryReadingSeq === speechSequenceId && g5StoryMuted) {
        return true;
      }
      return false;
    }

    function isCharacterVoicePlaying() {
      if (activeWebAudioSource) return true;
      if (activeDedeAudio && !activeDedeAudio.paused && !activeDedeAudio.ended) return true;
      return false;
    }

    function getVoiceAudioCtx() {
      try {
        const sharedCtx = getSharedAudioContext();
        if (!sharedCtx) return null;
        if (voiceAudioCtx !== sharedCtx || !voiceGainNode) {
          voiceAudioCtx = sharedCtx;
          voiceGainNode = voiceAudioCtx.createGain();
          voiceGainNode.gain.value = isCharacterAudioMuted() ? 0 : 1;
          voiceGainNode.connect(voiceAudioCtx.destination);
        }
        return voiceAudioCtx;
      } catch (e) {
        return null;
      }
    }

    function syncActiveCharacterAudioMute() {
      const shouldMute = isCharacterAudioMuted();
      if (voiceGainNode && voiceAudioCtx) {
        try {
          voiceGainNode.gain.setValueAtTime(shouldMute ? 0 : 1, voiceAudioCtx.currentTime);
        } catch (e) {
          try { voiceGainNode.gain.value = shouldMute ? 0 : 1; } catch (e2) { }
        }
      }
      if (voiceAudioCtx && !shouldMute && voiceAudioCtx.state !== 'running' && voiceAudioCtx.state !== 'closed') {
        try {
          const rp = voiceAudioCtx.resume();
          if (rp && typeof rp.catch === 'function') rp.catch(() => { });
        } catch (e) { }
      }
      if (activeDedeAudio) {
        try {
          activeDedeAudio.muted = shouldMute;
          activeDedeAudio.volume = 1;
          if (!shouldMute && activeDedeAudio.paused && !activeDedeAudio.ended) {
            const p = activeDedeAudio.play();
            if (p && typeof p.catch === 'function') p.catch(() => { });
          }
        } catch (e) { }
      }
    }

    function getSharedDedeAudio() {
      if (!dedeSharedAudio) {
        dedeSharedAudio = new Audio();
        dedeSharedAudio.preload = 'auto';
        try { dedeSharedAudio.setAttribute('playsinline', ''); } catch (e) { }
        try { dedeSharedAudio.setAttribute('webkit-playsinline', ''); } catch (e) { }
      }
      return dedeSharedAudio;
    }

    function unlockCharacterAudioForIOS() {
      // iOS 17+ AudioSession: sesin sessiz mod anahtarında bile medya olarak çalabilmesini destekle
      try {
        if (typeof navigator !== 'undefined' && navigator.audioSession && navigator.audioSession.type !== 'playback') {
          navigator.audioSession.type = 'playback';
        }
      } catch (e) { }

      // 1) Web Audio API (AudioContext) kilidini kullanıcı dokunuşu içinde aç
      try {
        const ctx = getVoiceAudioCtx();
        if (ctx) {
          if (ctx.state !== 'running' && ctx.state !== 'closed') {
            const rp = ctx.resume();
            if (rp && typeof rp.catch === 'function') rp.catch(() => { });
          }
          const silentBuf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = silentBuf;
          src.connect(ctx.destination);
          if (typeof src.start === 'function') src.start(0);
          else if (typeof src.noteOn === 'function') src.noteOn(0);
        }
        if (typeof kopuzBgmCtx !== 'undefined' && kopuzBgmCtx && kopuzBgmCtx.state !== 'running' && kopuzBgmCtx.state !== 'closed') {
          const kp = kopuzBgmCtx.resume();
          if (kp && typeof kp.catch === 'function') kp.catch(() => { });
        }
      } catch (e) { }

      // 2) Paylaşılan HTMLAudioElement kilidini (aktif klip yoksa) sessiz mini WAV ile aç
      if (!dedeAudioUnlocked && !activeDedeAudio) {
        try {
          const audio = getSharedDedeAudio();
          audio.muted = true;
          audio.src = SILENT_WAV_DATA_URI;
          const p = audio.play();
          if (p && typeof p.then === 'function') {
            p.then(() => {
              dedeAudioUnlocked = true;
              if (!activeDedeAudio) {
                try {
                  audio.pause();
                  audio.currentTime = 0;
                } catch (e) { }
              }
            }).catch(() => { });
          } else {
            dedeAudioUnlocked = true;
          }
        } catch (e) { }
      }
    }

    function decodeAudioBufferSafe(ctx, arrayBuffer) {
      return new Promise((resolve, reject) => {
        let settled = false;
        const ok = (buf) => { if (!settled) { settled = true; resolve(buf); } };
        const fail = (err) => { if (!settled) { settled = true; reject(err); } };
        try {
          const maybePromise = ctx.decodeAudioData(arrayBuffer, ok, fail);
          if (maybePromise && typeof maybePromise.then === 'function') {
            maybePromise.then(ok, fail);
          }
        } catch (e) {
          fail(e);
        }
      });
    }

    function stopDedeAudio() {
      if (activeWebAudioSource) {
        try {
          activeWebAudioSource.onended = null;
          activeWebAudioSource.stop(0);
          activeWebAudioSource.disconnect();
        } catch (e) { }
        activeWebAudioSource = null;
      }
      if (activeDedeAudio) {
        try {
          activeDedeAudio.onended = null;
          activeDedeAudio.onerror = null;
          activeDedeAudio.onplaying = null;
          activeDedeAudio.pause();
          activeDedeAudio.currentTime = 0;
        } catch (e) { }
        activeDedeAudio = null;
      }
    }

    function cancelSpeechSynthesisSilently() {
      activeSpeakGen++;
      suppressSpeechCancelCallbacks = true;
      stopDedeAudio();
      try {
        if ('speechSynthesis' in window && window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
      } catch (e) { }
      setTimeout(() => { suppressSpeechCancelCallbacks = false; }, 60);
    }

    function toggleGlobalAudio() {
      userActivatedAudio = true;
      unlockCharacterAudioForIOS();
      const introVid = document.getElementById('intro-video-layer');
      if (state.currentView === 1 && introVideoPlaying && introVid) {
        const nextEnabled = !state.a11y.voiceEnabled;
        state.a11y.voiceEnabled = nextEnabled;
        updateAudioToggleButton();
        introVid.muted = !nextEnabled;
        if (nextEnabled) {
          introVid.removeAttribute('muted');
          introVid.defaultMuted = false;
          introVid.volume = 1;
          if (!introVideoAwaitingStart) {
            try { const p = introVid.play(); if (p && p.catch) p.catch(() => { }); } catch (e) { }
          }
          announce('Ses açıldı.', false);
        } else {
          announce('Ses kapatıldı. Sahne sessiz olarak devam ediyor.', false);
        }
        return;
      }
      const s2Vid = document.getElementById('scene2-video-layer');
      if (state.currentView === 2 && scene2VideoPlaying && s2Vid) {
        const nextEnabled = !state.a11y.voiceEnabled;
        state.a11y.voiceEnabled = nextEnabled;
        updateAudioToggleButton();
        s2Vid.muted = !nextEnabled;
        if (nextEnabled) {
          s2Vid.removeAttribute('muted');
          s2Vid.defaultMuted = false;
          s2Vid.volume = 1;
          if (!scene2VideoAwaitingStart) {
            try { const p = s2Vid.play(); if (p && p.catch) p.catch(() => { }); } catch (e) { }
          }
          announce('Ses açıldı.', false);
        } else {
          announce('Ses kapatıldı. Sahne sessiz olarak devam ediyor.', false);
        }
        return;
      }
      const s7Vid = document.getElementById('scene7-video-layer');
      if (state.currentView === 7 && scene7VideoPlaying && s7Vid) {
        const nextEnabled = !state.a11y.voiceEnabled;
        state.a11y.voiceEnabled = nextEnabled;
        updateAudioToggleButton();
        s7Vid.muted = !nextEnabled;
        if (nextEnabled) {
          s7Vid.removeAttribute('muted');
          s7Vid.defaultMuted = false;
          s7Vid.volume = 1;
          if (!scene7VideoAwaitingStart) {
            try { const p = s7Vid.play(); if (p && p.catch) p.catch(() => { }); } catch (e) { }
          }
          announce('Ses açıldı.', false);
        } else {
          announce('Ses kapatıldı. Sahne sessiz olarak devam ediyor.', false);
        }
        return;
      }
      if (speechBlockedByAutoplay && state.a11y.voiceEnabled) {
        speechBlockedByAutoplay = false;
        updateAudioToggleButton();
        syncStoryFlowBgm();
        if (activeDialogueRunner && activeDialogueRunner.seq === speechSequenceId) {
          if (activeSpeechTimer) { clearTimeout(activeSpeechTimer); activeSpeechTimer = null; }
          activeDialogueRunner.restartAloud();
        } else if (state.currentView === 1 && !introVideoPlaying) {
          startIntroDialogueWithBubbles();
        }
        announce('Seslendirme başlatıldı.', false);
        return;
      }
      const nextEnabled = !state.a11y.voiceEnabled;
      state.a11y.voiceEnabled = nextEnabled;
      updateAudioToggleButton();

      if (!nextEnabled) {
        // Sesi kapat ama aktif ses/diyalog akışını başa almadan sessiz olarak kaldığı yerden sürdür
        stopIntroKopuzBgm();
        stopCaveSheepAmbience();
        if (typeof stopG4FireAndBreathAmbience === 'function') stopG4FireAndBreathAmbience();
        if (typeof stopDawnAmbience === 'function') stopDawnAmbience();
        if (typeof stopJourneyTransitionAudio === 'function') stopJourneyTransitionAudio(true);

        if (activeDedeAudio || activeWebAudioSource) {
          syncActiveCharacterAudioMute();
        } else {
          const ttsActive = ('speechSynthesis' in window && window.speechSynthesis)
            && (window.speechSynthesis.speaking || window.speechSynthesis.pending);
          if (ttsActive) {
            if (activeSpeechTimer) { clearTimeout(activeSpeechTimer); activeSpeechTimer = null; }
            cancelSpeechSynthesisSilently();
            if (activeDialogueRunner && activeDialogueRunner.seq === speechSequenceId) {
              activeDialogueRunner.switchToSilent();
            }
          }
        }
        announce('Ses kapatıldı. Sahne sessiz olarak devam ediyor.', false);
      } else {
        // Sesi tekrar aç: başa almadan, devam eden ses akışının tam kaldığı yerinden sesi aç
        syncStoryFlowBgm();
        if (state.currentView === 3 || state.currentView === 8) startCaveSheepAmbience(state.currentView);
        if ((state.currentView === 4 || state.currentView === 5 || state.currentView === 6) && typeof startG4FireAndBreathAmbience === 'function') startG4FireAndBreathAmbience();
        if (state.currentView === 9 && typeof startDawnAmbience === 'function') startDawnAmbience();

        if (activeDedeAudio || activeWebAudioSource) {
          syncActiveCharacterAudioMute();
        }
        announce('Ses açıldı.', false);
      }
    }

    function updateSpeakerBadge() {
      // Kimin konuştuğunu gösteren üst rozet kaldırıldı
    }

    function playKopuzSnapTone() {
      if (!state.a11y.voiceEnabled) return;
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(196, now);
        osc.frequency.exponentialRampToValueAtTime(92, now + 0.14);
        osc.frequency.exponentialRampToValueAtTime(58, now + 0.42);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.48);
      } catch (e) { }
    }

    function stopSpeech() {
      speechSequenceId++;
      activeDialogueRunner = null;
      if (typeof resetG5StoryState === 'function') resetG5StoryState();
      if (activeSpeechTimer) { clearTimeout(activeSpeechTimer); activeSpeechTimer = null; }
      cancelSpeechSynthesisSilently();
      document.querySelectorAll('.is-speaking, .is-reading').forEach(el => {
        el.classList.remove('is-speaking', 'is-reading');
      });
    }

    /* Dede Korkut konuşmaya başlarken hafif, sıcak ahşap kopuz dokunuşu */
    function playDedeKopuzGraceNote() {
      if (!state.a11y.voiceEnabled || !userActivatedAudio || state.currentView === 1) return;
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime + 0.01;

        const bodyFilter = ctx.createBiquadFilter();
        bodyFilter.type = 'lowpass';
        bodyFilter.frequency.setValueAtTime(520, now);
        bodyFilter.frequency.exponentialRampToValueAtTime(210, now + 0.95);

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.linearRampToValueAtTime(0.034, now + 0.025);
        master.gain.exponentialRampToValueAtTime(0.0002, now + 0.98);

        // İki telli kopuzun sıcak beşli armoniği (Re3 + La3)
        const osc1 = ctx.createOscillator();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(146.83, now);

        const osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(220.0, now);
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.45, now);

        osc1.connect(bodyFilter);
        osc2.connect(g2);
        g2.connect(bodyFilter);
        bodyFilter.connect(master);
        master.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 1.0);
        osc2.stop(now + 1.0);
      } catch (e) { }
    }

    /* Karakter bazlı Türkçe ses profilleri:
       - dede  : Ak sakallı, ağırbaşlı, huzurlu ve bilge halk büyüğü / Ozanlar Piri (Dede Korkut)
       - bengu : 13-14 yaş kız torun sesi (Bengü)
       - ayaz  : 13-14 yaş erkek torun sesi (Ayaz)
       - narrator: Tarafsız anlatıcı / dize sesi */
    function resolveCharacterVoice(role) {
      const allVoices = ('speechSynthesis' in window) ? window.speechSynthesis.getVoices() : [];
      const trVoices = allVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith('tr'));

      const malePattern = /(tolga|ahmet|mehmet|ali|kemal|cem|murat|kerem|orhan|yusuf|male|erkek)/i;
      const femalePattern = /(emel|yelda|seda|filiz|ayse|zeynep|female|kadin|kadın|google türkçe|google turkish)/i;

      const maleVoices = trVoices.filter(v => malePattern.test(v.name) && !femalePattern.test(v.name));
      const femaleVoices = trVoices.filter(v => femalePattern.test(v.name));

      const localMale = maleVoices.find(v => v.localService && !/natural|online/i.test(v.name))
        || maleVoices.find(v => !/natural|online/i.test(v.name))
        || null;
      const onlineMale = maleVoices.find(v => /natural|online/i.test(v.name)) || null;
      const pitchFemale = femaleVoices.find(v => v.localService && !/natural|online/i.test(v.name))
        || femaleVoices.find(v => !/natural|online/i.test(v.name))
        || null;
      const onlineFemale = femaleVoices.find(v => /natural|online/i.test(v.name)) || null;
      const bestFemale = pitchFemale || onlineFemale || null;
      const fallbackTr = trVoices.find(v => v.localService && !/natural|online/i.test(v.name))
        || trVoices.find(v => !/natural|online/i.test(v.name))
        || trVoices[0]
        || null;

      if (role === 'dede') {
        // Yaşlı, tok, derin ve ağırbaşlı dede sesi: perdeyi tam uygulayan yerel erkek sesi (ör. Microsoft Tolga) en düşük tok tonda
        if (localMale) return { voice: localMale, pitch: 0.16, rate: 0.69 };
        if (fallbackTr && !/natural|online/i.test(fallbackTr.name)) return { voice: fallbackTr, pitch: 0.12, rate: 0.68 };
        if (onlineMale) return { voice: onlineMale, pitch: 0.14, rate: 0.70 };
        return { voice: fallbackTr, pitch: 0.10, rate: 0.68 };
      }
      if (role === 'bengu') {
        // Bengü: çok daha tiz, ince ve canlı 13-14 yaş kız sesi (perdeyi uygulayan kadın/Google sesi öncelikli)
        if (pitchFemale) return { voice: pitchFemale, pitch: 1.96, rate: 1.09 };
        if (onlineFemale) return { voice: onlineFemale, pitch: 2.0, rate: 1.09 };
        return { voice: fallbackTr, pitch: 2.0, rate: 1.10 };
      }
      if (role === 'ayaz') {
        // Ayaz: 13-14 yaş genç erkek sesi (Dede Korkut'tan çok daha tiz, Bengü'den hafifçe daha dolgun)
        if (localMale) return { voice: localMale, pitch: 1.64, rate: 1.09 };
        if (onlineMale) return { voice: onlineMale, pitch: 1.62, rate: 1.10 };
        if (trVoices.length > 1) {
          const second = trVoices.find(v => v !== bestFemale) || fallbackTr;
          return { voice: second, pitch: 1.56, rate: 1.09 };
        }
        return { voice: fallbackTr, pitch: 1.50, rate: 1.10 };
      }
      return { voice: localMale || onlineMale || fallbackTr, pitch: 0.94, rate: 0.92 };
    }

    function roleDisplayName(role) {
      if (role === 'dede') return 'Dede Korkut';
      if (role === 'bengu') return 'Bengü';
      if (role === 'ayaz') return 'Ayaz';
      return '';
    }

    /* Dede Korkut'un bilge, tane tane ve duraklı soylama üslubu için tümce bölücü */
    function splitDedeWisePhrases(text) {
      const cleaned = String(text || '').trim();
      if (!cleaned) return [];
      const parts = cleaned.match(/[^.!?;:]+[.!?;:]*/g);
      if (!parts || parts.length <= 1) return [{ text: cleaned, pauseMs: 0 }];
      return parts
        .map(p => p.trim())
        .filter(Boolean)
        .map(p => ({
          text: p,
          pauseMs: /[.!?…]$/.test(p) ? 430 : 270
        }));
    }

    function speakSingleUtterance(role, text, pitchOffset, rateOffset, onEnd, seq, gen) {
      if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
      if ('speechSynthesis' in window && window.speechSynthesis) {
        try {
          try { window.speechSynthesis.resume(); } catch (e) { }
          const u = new SpeechSynthesisUtterance(text);
          activeSpeechUtterance = u;
          u.lang = 'tr-TR';
          const prof = resolveCharacterVoice(role);
          if (prof.voice) u.voice = prof.voice;
          u.pitch = Math.max(0.05, Math.min(2.0, prof.pitch + (pitchOffset || 0)));
          u.rate = Math.max(0.58, Math.min(1.3, prof.rate + (rateOffset || 0)));
          u.volume = 1;
          let finished = false;
          let fallbackCheckTimer = null;
          const finish = () => {
            if (finished) return;
            finished = true;
            if (fallbackCheckTimer) { clearTimeout(fallbackCheckTimer); fallbackCheckTimer = null; }
            if (activeSpeechUtterance === u) activeSpeechUtterance = null;
            if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
            if (onEnd) onEnd();
          };
          u.onstart = () => {
            if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
            speechBlockedByAutoplay = false;
            if (state.currentView === 1) introSpeechEverStarted = true;
          };
          u.onend = finish;
          u.onerror = (ev) => {
            if (finished) return;
            if (seq !== speechSequenceId || gen !== activeSpeakGen) {
              finished = true;
              if (fallbackCheckTimer) { clearTimeout(fallbackCheckTimer); fallbackCheckTimer = null; }
              return;
            }
            const errCode = ev && ev.error ? String(ev.error) : '';
            if ((errCode === 'not-allowed' || errCode === 'service-not-allowed') && !userActivatedAudio && state.a11y.voiceEnabled) {
              speechBlockedByAutoplay = true;
              if (fallbackCheckTimer) { clearTimeout(fallbackCheckTimer); fallbackCheckTimer = null; }
              fallbackCheckTimer = setTimeout(finish, estimateSilentReadMs(text));
              return;
            }
            finish();
          };
          window.speechSynthesis.speak(u);
          fallbackCheckTimer = setTimeout(() => {
            if (!finished && seq === speechSequenceId && gen === activeSpeakGen && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
              if (!userActivatedAudio && state.a11y.voiceEnabled && !introSpeechEverStarted) {
                speechBlockedByAutoplay = true;
              }
              finish();
            }
          }, estimateSilentReadMs(text) + 1800);
          return;
        } catch (e) { }
      }
      if (seq === speechSequenceId && gen === activeSpeakGen && onEnd) onEnd();
    }

    function playDedeAudioViaWebAudio(clipPath, text, onEnd, seq, gen, onFallbackHtmlAudio) {
      if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
      const ctx = getVoiceAudioCtx();
      if (!ctx) {
        onFallbackHtmlAudio();
        return;
      }

      const startDecodedBuffer = (audioBuf) => {
        if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
        const doStart = () => {
          if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
          if (ctx.state !== 'running') {
            if (state.a11y.voiceEnabled) speechBlockedByAutoplay = true;
            activeSpeechTimer = setTimeout(() => {
              if (seq === speechSequenceId && gen === activeSpeakGen && onEnd) onEnd();
            }, estimateSilentReadMs(text));
            return;
          }
          stopDedeAudio();
          try {
            const src = ctx.createBufferSource();
            src.buffer = audioBuf;
            if (voiceGainNode) {
              voiceGainNode.gain.setValueAtTime(isCharacterAudioMuted() ? 0 : 1, ctx.currentTime);
              src.connect(voiceGainNode);
            } else {
              src.connect(ctx.destination);
            }
            activeWebAudioSource = src;
            speechBlockedByAutoplay = false;
            if (state.currentView === 1) introSpeechEverStarted = true;
            src.onended = () => {
              if (activeWebAudioSource === src) {
                activeWebAudioSource = null;
              }
              if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
              if (onEnd) onEnd();
            };
            src.start(0);
          } catch (e) {
            onFallbackHtmlAudio();
          }
        };

        if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
          try {
            const rp = ctx.resume();
            if (rp && typeof rp.then === 'function') {
              rp.then(doStart, doStart);
            } else {
              doStart();
            }
          } catch (e) {
            doStart();
          }
        } else {
          doStart();
        }
      };

      if (typeof WEB_AUDIO_BUFFER_CACHE !== 'undefined' && WEB_AUDIO_BUFFER_CACHE[clipPath]) {
        startDecodedBuffer(WEB_AUDIO_BUFFER_CACHE[clipPath]);
        return;
      }

      const dataUri = (typeof EMBEDDED_AUDIO !== 'undefined') ? EMBEDDED_AUDIO[clipPath] : null;
      if (dataUri && typeof dataUriToArrayBuffer === 'function') {
        const ab = dataUriToArrayBuffer(dataUri);
        if (!ab) {
          onFallbackHtmlAudio();
          return;
        }
        decodeAudioBufferSafe(ctx, ab).then((audioBuf) => {
          if (typeof WEB_AUDIO_BUFFER_CACHE !== 'undefined') WEB_AUDIO_BUFFER_CACHE[clipPath] = audioBuf;
          startDecodedBuffer(audioBuf);
        }).catch(() => {
          onFallbackHtmlAudio();
        });
        return;
      }

      // HTTP/HTTPS üzerinde iOS için fetch -> decodeAudioData yedeği (güncel ses dosyalarının eski önbellekten gelmesini önler)
      if (typeof fetch === 'function' && typeof location !== 'undefined' && /^https?:/i.test(location.protocol || '')) {
        fetch(clipPath, { cache: 'no-cache' })
          .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
          .then(ab => decodeAudioBufferSafe(ctx, ab))
          .then((audioBuf) => {
            if (typeof WEB_AUDIO_BUFFER_CACHE !== 'undefined') WEB_AUDIO_BUFFER_CACHE[clipPath] = audioBuf;
            startDecodedBuffer(audioBuf);
          })
          .catch(() => {
            onFallbackHtmlAudio();
          });
        return;
      }

      onFallbackHtmlAudio();
    }

    function playDedeAudioClip(clipPath, text, onEnd, seq, gen, fallbackTtsFn) {
      if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
      stopDedeAudio();

      const playViaHtmlAudio = () => {
        if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
        try {
          const audio = getSharedDedeAudio();
          audio.removeAttribute('data-fb-raw');
          audio.preload = 'auto';
          audio.volume = 1;
          audio.muted = isCharacterAudioMuted();
          activeDedeAudio = audio;
          let finished = false;
          let fbStep = 0;

          const finish = () => {
            if (finished) return;
            finished = true;
            if (activeDedeAudio === audio) {
              audio.onended = null;
              audio.onerror = null;
              audio.onplaying = null;
              activeDedeAudio = null;
            }
            if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
            if (onEnd) onEnd();
          };

          const startPlayback = () => {
            if (finished || seq !== speechSequenceId || gen !== activeSpeakGen) return;
            audio.muted = isCharacterAudioMuted();
            try {
              const p = audio.play();
              if (p && typeof p.then === 'function') {
                p.then(() => {
                  if (finished || seq !== speechSequenceId || gen !== activeSpeakGen) return;
                  dedeAudioUnlocked = true;
                  speechBlockedByAutoplay = false;
                  if (state.currentView === 1) introSpeechEverStarted = true;
                }).catch((err) => {
                  if (finished || seq !== speechSequenceId || gen !== activeSpeakGen) return;
                  const errName = err && err.name ? String(err.name) : '';
                  if (errName === 'NotAllowedError') {
                    // Web Audio kilidi açıksa doğrudan Web Audio ile çalmayı dene
                    if (voiceAudioCtx && voiceAudioCtx.state === 'running') {
                      finished = true;
                      if (activeDedeAudio === audio) activeDedeAudio = null;
                      playDedeAudioViaWebAudio(clipPath, text, onEnd, seq, gen, () => {
                        if (state.a11y.voiceEnabled) speechBlockedByAutoplay = true;
                        activeSpeechTimer = setTimeout(() => {
                          if (seq === speechSequenceId && gen === activeSpeakGen && onEnd) onEnd();
                        }, estimateSilentReadMs(text));
                      });
                      return;
                    }
                    if (state.a11y.voiceEnabled) speechBlockedByAutoplay = true;
                    activeSpeechTimer = setTimeout(finish, estimateSilentReadMs(text));
                    return;
                  }
                  if (fbStep === 0 && EMBEDDED_AUDIO[clipPath]) {
                    fbStep = 1;
                    audio.src = EMBEDDED_AUDIO[clipPath];
                    startPlayback();
                    return;
                  }
                  if (fbStep <= 1 && audio.src !== clipPath) {
                    fbStep = 2;
                    audio.src = clipPath;
                    startPlayback();
                    return;
                  }
                  if (fallbackTtsFn && state.a11y.voiceEnabled) {
                    finished = true;
                    if (activeDedeAudio === audio) activeDedeAudio = null;
                    fallbackTtsFn();
                  } else if (!state.a11y.voiceEnabled) {
                    activeSpeechTimer = setTimeout(finish, estimateSilentReadMs(text));
                  } else {
                    finish();
                  }
                });
              }
            } catch (e) {
              if (fallbackTtsFn && state.a11y.voiceEnabled) {
                finished = true;
                if (activeDedeAudio === audio) activeDedeAudio = null;
                fallbackTtsFn();
              } else if (!state.a11y.voiceEnabled) {
                activeSpeechTimer = setTimeout(finish, estimateSilentReadMs(text));
              } else {
                finish();
              }
            }
          };

          audio.onplaying = () => {
            if (seq !== speechSequenceId || gen !== activeSpeakGen) return;
            dedeAudioUnlocked = true;
            speechBlockedByAutoplay = false;
            if (state.currentView === 1) introSpeechEverStarted = true;
          };
          audio.onended = finish;
          audio.onerror = () => {
            if (finished || seq !== speechSequenceId || gen !== activeSpeakGen) return;
            if (fbStep === 0 && EMBEDDED_AUDIO[clipPath]) {
              fbStep = 1;
              audio.src = EMBEDDED_AUDIO[clipPath];
              startPlayback();
              return;
            }
            if (fbStep <= 1 && audio.getAttribute('data-fb-raw') !== '1') {
              fbStep = 2;
              audio.setAttribute('data-fb-raw', '1');
              audio.src = clipPath;
              startPlayback();
              return;
            }
            if (fallbackTtsFn) {
              finished = true;
              if (activeDedeAudio === audio) activeDedeAudio = null;
              fallbackTtsFn();
            } else {
              finish();
            }
          };

          audio.src = audioSrc(clipPath);
          startPlayback();
        } catch (e) {
          if (fallbackTtsFn) fallbackTtsFn();
          else if (seq === speechSequenceId && gen === activeSpeakGen && onEnd) onEnd();
        }
      };

      // iPhone/iPad/macOS Safari veya tek dosya gömülü ses paketinde Web Audio API (decodeAudioData) öncelikli kullanılır;
      // böylece Safari'nin yerel blob:/data: <audio> ve setTimeout sonrası autoplay engeli tamamen aşılır.
      const hasEmbedded = Boolean(typeof EMBEDDED_AUDIO !== 'undefined' && EMBEDDED_AUDIO[clipPath]);
      const preferWebAudio = IS_SAFARI_WEBKIT || (hasEmbedded && typeof location !== 'undefined' && location.protocol === 'file:');
      if (preferWebAudio && (hasEmbedded || (typeof location !== 'undefined' && /^https?:/i.test(location.protocol || '')))) {
        playDedeAudioViaWebAudio(clipPath, text, onEnd, seq, gen, playViaHtmlAudio);
        return;
      }

      playViaHtmlAudio();
    }

    function speakAs(role, text, onEnd, mySeqId) {
      const seq = mySeqId !== undefined ? mySeqId : (++speechSequenceId);
      const isSingle = mySeqId === undefined;
      if (isSingle) {
        activeDialogueRunner = null;
        lastSingleSpeech = { role, text, view: state.currentView };
        if (activeSpeechTimer) { clearTimeout(activeSpeechTimer); activeSpeechTimer = null; }
        cancelSpeechSynthesisSilently();
      }
      const gen = ++activeSpeakGen;
      const doneCb = () => {
        if (isSingle && lastSingleSpeech && lastSingleSpeech.text === text) {
          lastSingleSpeech = null;
        }
        if (typeof duckIntroKopuzBgm === 'function') duckIntroKopuzBgm(false);
        if (onEnd) onEnd();
      };
      if (state.a11y.voiceEnabled && typeof duckIntroKopuzBgm === 'function') {
        duckIntroKopuzBgm(true);
      }

      // Kayıtlı gerçek karakter sesi (Dede Korkut, Ayaz, Bengü) varsa ses kapalıyken bile sessiz akışta ilerler
      const charClip = (typeof getCharacterAudioPath === 'function')
        ? getCharacterAudioPath(role, text)
        : (role === 'dede' && typeof getDedeAudioPath === 'function' ? getDedeAudioPath(text) : null);

      if (!charClip && !state.a11y.voiceEnabled) {
        activeSpeechTimer = setTimeout(() => {
          if (seq === speechSequenceId && gen === activeSpeakGen) doneCb();
        }, estimateSilentReadMs(text));
        return;
      }

      if (role === 'dede') {
        const speakDedeWithTtsFallback = () => {
          if (!state.a11y.voiceEnabled) {
            activeSpeechTimer = setTimeout(() => {
              if (seq === speechSequenceId && gen === activeSpeakGen) doneCb();
            }, estimateSilentReadMs(text));
            return;
          }
          const phrases = splitDedeWisePhrases(text);
          if (phrases.length === 0) {
            doneCb();
            return;
          }
          let pIdx = 0;
          const speakNextPhrase = () => {
            if (seq !== speechSequenceId || gen !== activeSpeakGen || !state.a11y.voiceEnabled) return;
            if (pIdx >= phrases.length) {
              doneCb();
              return;
            }
            const isLast = pIdx === phrases.length - 1;
            const item = phrases[pIdx++];
            const pitchDelta = isLast && phrases.length > 1 ? -0.035 : (pIdx % 2 === 1 ? 0.015 : -0.01);
            const rateDelta = isLast && phrases.length > 1 ? -0.03 : 0;
            speakSingleUtterance('dede', item.text, pitchDelta, rateDelta, () => {
              if (seq !== speechSequenceId || gen !== activeSpeakGen || !state.a11y.voiceEnabled) return;
              if (pIdx < phrases.length) {
                activeSpeechTimer = setTimeout(speakNextPhrase, item.pauseMs);
              } else {
                doneCb();
              }
            }, seq, gen);
          };
          speakNextPhrase();
        };

        if (isSingle && state.a11y.voiceEnabled && text.length >= 44) {
          playDedeKopuzGraceNote();
        }
        if (charClip) {
          playDedeAudioClip(charClip, text, doneCb, seq, gen, speakDedeWithTtsFallback);
          return;
        }
        speakDedeWithTtsFallback();
        return;
      }

      const speakCharWithTtsFallback = () => {
        if (!state.a11y.voiceEnabled) {
          activeSpeechTimer = setTimeout(() => {
            if (seq === speechSequenceId && gen === activeSpeakGen) doneCb();
          }, estimateSilentReadMs(text));
          return;
        }
        speakSingleUtterance(role, text, 0, 0, () => {
          if (seq !== speechSequenceId || gen !== activeSpeakGen || !state.a11y.voiceEnabled) return;
          doneCb();
        }, seq, gen);
      };

      if (charClip) {
        playDedeAudioClip(charClip, text, doneCb, seq, gen, speakCharWithTtsFallback);
        return;
      }

      speakCharWithTtsFallback();
    }

    function speakText(text, onEnd) {
      speakAs('dede', text, onEnd);
    }

    /* Sahne 3 (Bengü): Dede Korkut'un öğüdünü hatırlama anı için kısa (~0.90s) yankılı kopuz & hatıra esintisi efekti */
    function playDedeMemoryFlashEffect() {
      if (!state.a11y.voiceEnabled) return;
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime + 0.015;
        if (typeof duckIntroKopuzBgm === 'function') duckIntroKopuzBgm(true);

        // 1) Yumuşak sinematik hatıra geçişi (yükselen filtreli esinti parıltısı)
        const noiseLen = Math.floor(ctx.sampleRate * 0.78);
        const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
        const ch = noiseBuf.getChannelData(0);
        for (let i = 0; i < noiseLen; i++) {
          ch[i] = (Math.random() * 2 - 1) * 0.65;
        }
        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.setValueAtTime(3.4, now);
        bp.frequency.setValueAtTime(320, now);
        bp.frequency.exponentialRampToValueAtTime(1480, now + 0.44);
        bp.frequency.exponentialRampToValueAtTime(680, now + 0.76);
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.0008, now);
        nGain.gain.exponentialRampToValueAtTime(0.042, now + 0.36);
        nGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.76);
        noiseSrc.connect(bp);
        bp.connect(nGain);
        nGain.connect(ctx.destination);
        noiseSrc.start(now);
        noiseSrc.stop(now + 0.78);

        // 2) Uzaktan yankılanan Dede Korkut kopuzu (sıcak D3-A3 dem + hatıra tınısı + yumuşak eko)
        const pluckNote = (freq, startOffset, dur, peakGain, oscType = 'triangle', filterFreq = 1650) => {
          const t0 = now + startOffset;
          const osc = ctx.createOscillator();
          const flt = ctx.createBiquadFilter();
          const g = ctx.createGain();
          osc.type = oscType;
          osc.frequency.setValueAtTime(freq, t0);
          flt.type = 'lowpass';
          flt.frequency.setValueAtTime(filterFreq, t0);
          flt.frequency.exponentialRampToValueAtTime(520, t0 + dur);
          g.gain.setValueAtTime(0.0008, t0);
          g.gain.linearRampToValueAtTime(peakGain, t0 + 0.025);
          g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
          osc.connect(flt);
          flt.connect(g);
          g.connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + dur + 0.03);
        };

        // Sıcak kopuz dem teli (Dede Korkut tınısı — 1.65 sn dingin yankı)
        pluckNote(146.83, 0.05, 1.48, 0.060, 'triangle', 980);
        pluckNote(220.00, 0.10, 1.38, 0.042, 'triangle', 1150);

        // Yükselen hatıra parıltısı (D4 -> A4 -> D5) + hafif yankı tekrarı
        const motif = [
          { f: 293.66, t: 0.16, g: 0.052 },
          { f: 440.00, t: 0.36, g: 0.056 },
          { f: 587.33, t: 0.58, g: 0.062 }
        ];
        motif.forEach(n => {
          pluckNote(n.f, n.t, 0.78, n.g, 'sine', 2400);
          pluckNote(n.f * 2, n.t + 0.01, 0.42, n.g * 0.24, 'sine', 3000);
          // Hatıra yankısı (+210ms)
          pluckNote(n.f, n.t + 0.21, 0.72, n.g * 0.36, 'sine', 1600);
        });
      } catch (e) { }
    }

    function preloadDialogueClipsForWebAudio(list) {
      if (!IS_SAFARI_WEBKIT || !Array.isArray(list) || !list.length) return;
      const ctx = getVoiceAudioCtx();
      if (!ctx) return;
      list.forEach(item => {
        if (!item || !item.text) return;
        const role = item.role || 'dede';
        const clipPath = (typeof getCharacterAudioPath === 'function')
          ? getCharacterAudioPath(role, item.text)
          : (role === 'dede' && typeof getDedeAudioPath === 'function' ? getDedeAudioPath(item.text) : null);
        if (!clipPath) return;
        if (typeof WEB_AUDIO_BUFFER_CACHE !== 'undefined' && WEB_AUDIO_BUFFER_CACHE[clipPath]) return;
        const dataUri = (typeof EMBEDDED_AUDIO !== 'undefined') ? EMBEDDED_AUDIO[clipPath] : null;
        if (dataUri && typeof dataUriToArrayBuffer === 'function') {
          const ab = dataUriToArrayBuffer(dataUri);
          if (ab) {
            decodeAudioBufferSafe(ctx, ab).then((buf) => {
              if (typeof WEB_AUDIO_BUFFER_CACHE !== 'undefined') WEB_AUDIO_BUFFER_CACHE[clipPath] = buf;
            }).catch(() => { });
          }
          return;
        }
        if (typeof fetch === 'function' && typeof location !== 'undefined' && /^https?:/i.test(location.protocol || '')) {
          fetch(clipPath, { cache: 'no-cache' })
            .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
            .then(ab => decodeAudioBufferSafe(ctx, ab))
            .then((buf) => {
              if (typeof WEB_AUDIO_BUFFER_CACHE !== 'undefined') WEB_AUDIO_BUFFER_CACHE[clipPath] = buf;
            })
            .catch(() => { });
        }
      });
    }

    function playCharacterSequence(list, onAllDone, onLineStart) {
      stopSpeech();
      lastSingleSpeech = null;
      preloadDialogueClipsForWebAudio(list);
      const mySeq = ++speechSequenceId;
      let idx = 0;
      function next() {
        if (mySeq !== speechSequenceId) return;
        if (idx >= list.length) {
          activeDialogueRunner = null;
          if (onAllDone) onAllDone();
          return;
        }
        const curIdx = idx++;
        const item = list[curIdx];
        const role = item.role || 'dede';
        if (onLineStart) onLineStart(curIdx, item);

        let advanced = false;
        const goNext = () => {
          if (advanced || mySeq !== speechSequenceId) return;
          advanced = true;
          activeSpeechTimer = setTimeout(next, role === 'dede' ? 420 : 320);
        };

        const startLineAudio = (silentMode) => {
          if (mySeq !== speechSequenceId || advanced) return;
          const hasCharClip = (typeof getCharacterAudioPath === 'function' && Boolean(getCharacterAudioPath(role, item.text)));
          if (hasCharClip) {
            if (!silentMode && state.a11y.voiceEnabled && curIdx === 0 && role === 'dede') playDedeKopuzGraceNote();
            speakAs(role, item.text, goNext, mySeq);
          } else if (silentMode || !state.a11y.voiceEnabled || !('speechSynthesis' in window)) {
            activeSpeechTimer = setTimeout(goNext, estimateSilentReadMs(item.text));
          } else {
            if (curIdx === 0 && role === 'dede') playDedeKopuzGraceNote();
            speakAs(role, item.text, goNext, mySeq);
          }
        };

        const runLine = (silentMode) => {
          if (mySeq !== speechSequenceId || advanced) return;
          if (activeSpeechTimer) { clearTimeout(activeSpeechTimer); activeSpeechTimer = null; }
          if (!silentMode && state.a11y.voiceEnabled && item.preEffect === 'dedeMemoryFlash') {
            if (typeof playDedeMemoryFlashEffect === 'function') playDedeMemoryFlashEffect();
            if (typeof item.onPreEffect === 'function') {
              try { item.onPreEffect(); } catch (e) { }
            }
            const waitMs = typeof item.preDelayMs === 'number' ? item.preDelayMs : 940;
            activeSpeechTimer = setTimeout(() => {
              activeSpeechTimer = null;
              startLineAudio(false);
            }, waitMs);
            return;
          }
          startLineAudio(silentMode);
        };

        activeDialogueRunner = {
          seq: mySeq,
          switchToSilent: () => {
            cancelSpeechSynthesisSilently();
            runLine(true);
          },
          restartAloud: () => {
            cancelSpeechSynthesisSilently();
            runLine(false);
          },
          advanceNow: () => {
            if (mySeq !== speechSequenceId || advanced) return;
            advanced = true;
            if (activeSpeechTimer) { clearTimeout(activeSpeechTimer); activeSpeechTimer = null; }
            cancelSpeechSynthesisSilently();
            next();
          }
        };
        runLine(!state.a11y.voiceEnabled);
      }
      next();
    }

    function advanceActiveDialogueLine() {
      userActivatedAudio = true;
      if (activeDialogueRunner && activeDialogueRunner.seq === speechSequenceId && typeof activeDialogueRunner.advanceNow === 'function') {
        if (typeof playCardSelectTick === 'function') playCardSelectTick();
        activeDialogueRunner.advanceNow();
        return true;
      }
      return false;
    }

    let toastTimer = null;

    function hideGameToast() {
      if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
      const toast = document.getElementById('game-toast');
      if (toast) toast.hidden = true;
    }

    function setDockFeedback(title, message, mode = 'neutral') {
      /* Alttan açılan süzülen uyarı/bildirim penceresi tüm sahnelerde devre dışı bırakıldı */
      hideGameToast();
      return;
    }

    function focusSafe(selector, fallbackSelector) {
      setTimeout(() => {
        const el = document.querySelector(selector) || (fallbackSelector ? document.querySelector(fallbackSelector) : null);
        if (el && typeof el.focus === 'function') {
          el.focus({ preventScroll: false });
        }
      }, 40);
    }

    /* Her doğru cevapta heyecanlı kor harlaması + çıtırtı + yükselen doğru cevap tınısı */
    let forgeAudioCtx = null;

    function playForgeHeatUpSound(levelKey, stepCount = 1, isUpgrade = false) {
      if (!state.a11y.voiceEnabled || !userActivatedAudio) return;
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        forgeAudioCtx = ctx;
        const now = ctx.currentTime + 0.01;
        const stepIdx = Math.max(1, Number(stepCount) || 1);
        const heatFactor = Math.min(1, stepIdx / 14);

        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-14, now);
        comp.knee.setValueAtTime(16, now);
        comp.ratio.setValueAtTime(3, now);
        comp.connect(ctx.destination);

        const master = ctx.createGain();
        master.gain.setValueAtTime(isUpgrade ? 1.0 : 0.88, now);
        master.connect(comp);

        // 1. KATMAN: Güçlü ateş harlama nefesi (vuuuşş!) + sıcak ocak gövdesi
        const whooshDur = isUpgrade ? 0.82 : 0.62;
        const pinkBuf = (typeof createPinkNoiseBuffer === 'function')
          ? createPinkNoiseBuffer(ctx, whooshDur + 0.08)
          : (() => {
              const bLen = Math.floor(ctx.sampleRate * (whooshDur + 0.08));
              const b = ctx.createBuffer(1, bLen, ctx.sampleRate);
              const ch = b.getChannelData(0);
              for (let i = 0; i < bLen; i++) ch[i] = (Math.random() * 2 - 1) * 0.45;
              return b;
            })();

        const whoosh = ctx.createBufferSource();
        whoosh.buffer = pinkBuf;
        const wBP = ctx.createBiquadFilter();
        wBP.type = 'bandpass';
        wBP.Q.setValueAtTime(1.25, now);
        wBP.frequency.setValueAtTime(240 + heatFactor * 90, now);
        wBP.frequency.exponentialRampToValueAtTime(1180 + heatFactor * 420, now + 0.22);
        wBP.frequency.exponentialRampToValueAtTime(340, now + whooshDur);

        const wGain = ctx.createGain();
        wGain.gain.setValueAtTime(0.0001, now);
        wGain.gain.linearRampToValueAtTime((isUpgrade ? 0.36 : 0.26) + heatFactor * 0.08, now + 0.08);
        wGain.gain.exponentialRampToValueAtTime(0.0002, now + whooshDur);

        whoosh.connect(wBP);
        wBP.connect(wGain);
        wGain.connect(master);
        whoosh.start(now);
        whoosh.stop(now + whooshDur + 0.03);

        // Alt ocak harlama derinliği (sıcak düşük frekans vuruşu)
        const boom = ctx.createBufferSource();
        boom.buffer = pinkBuf;
        const bLP = ctx.createBiquadFilter();
        bLP.type = 'lowpass';
        bLP.frequency.setValueAtTime(165, now);
        const bGain = ctx.createGain();
        bGain.gain.setValueAtTime(0.0001, now);
        bGain.gain.linearRampToValueAtTime(isUpgrade ? 0.24 : 0.16, now + 0.05);
        bGain.gain.exponentialRampToValueAtTime(0.0002, now + 0.42);
        boom.connect(bLP);
        bLP.connect(bGain);
        bGain.connect(master);
        boom.start(now);
        boom.stop(now + 0.45);

        // 2. KATMAN: Kor çıtırtıları (kıvılcım sesleri)
        const crackleOffsets = isUpgrade ? [0.05, 0.12, 0.21, 0.31, 0.42] : [0.06, 0.16, 0.27];
        const popLen = Math.max(1, Math.floor(ctx.sampleRate * 0.028));
        const popBuf = ctx.createBuffer(1, popLen, ctx.sampleRate);
        const popData = popBuf.getChannelData(0);
        for (let i = 0; i < popLen; i++) {
          const env = Math.pow(1 - i / popLen, 2.2);
          popData[i] = (Math.random() * 2 - 1) * env;
        }
        crackleOffsets.forEach((off, idx) => {
          const t = now + off;
          const pop = ctx.createBufferSource();
          pop.buffer = popBuf;
          const pBP = ctx.createBiquadFilter();
          pBP.type = 'bandpass';
          pBP.frequency.setValueAtTime(2500 + ((stepIdx + idx) % 4) * 580, t);
          pBP.Q.setValueAtTime(2.6, t);
          const pGain = ctx.createGain();
          pGain.gain.setValueAtTime(0.0001, t);
          pGain.gain.linearRampToValueAtTime(0.11 + (idx === 0 ? 0.04 : 0), t + 0.004);
          pGain.gain.exponentialRampToValueAtTime(0.0002, t + 0.026);
          pop.connect(pBP);
          pBP.connect(pGain);
          pGain.connect(master);
          pop.start(t);
          pop.stop(t + 0.028);
        });

        // 3. KATMAN: Her doğru cevapta heyecanla yükselen uyumlu "doğru cevap" akor tınısı
        const scale = [392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 739.99, 783.99];
        const rootIdx = Math.min(scale.length - 2, (stepIdx - 1) % (scale.length - 1));
        const rootFreq = levelKey === 'akkor' ? 587.33 : scale[rootIdx];
        const chordNotes = isUpgrade
          ? [rootFreq, rootFreq * 1.25, rootFreq * 1.5]
          : [rootFreq, rootFreq * 1.25];

        chordNotes.forEach((freq, i) => {
          const nt = now + 0.03 + i * 0.075;
          const dur = isUpgrade ? 0.62 : 0.44;
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, nt);

          const shimmer = ctx.createOscillator();
          shimmer.type = 'sine';
          shimmer.frequency.setValueAtTime(freq * 2, nt);

          const oGain = ctx.createGain();
          oGain.gain.setValueAtTime(0.0001, nt);
          oGain.gain.linearRampToValueAtTime(isUpgrade ? 0.13 : 0.105, nt + 0.016);
          oGain.gain.exponentialRampToValueAtTime(0.0002, nt + dur);

          const sGain = ctx.createGain();
          sGain.gain.setValueAtTime(0.0001, nt);
          sGain.gain.linearRampToValueAtTime(isUpgrade ? 0.045 : 0.032, nt + 0.014);
          sGain.gain.exponentialRampToValueAtTime(0.0002, nt + dur * 0.72);

          osc.connect(oGain);
          shimmer.connect(sGain);
          oGain.connect(master);
          sGain.connect(master);

          osc.start(nt);
          shimmer.start(nt);
          osc.stop(nt + dur + 0.03);
          shimmer.stop(nt + dur + 0.03);
        });

        setTimeout(() => { try { master.disconnect(); comp.disconnect(); } catch (e) {} }, 1100);
      } catch (e) { }
    }

    /* Sahne 4 & 6 Dinamik Ocak Çıtırtısı Atmosferi: Yalnızca saf, temiz odun ve kor çıtırtıları (uğultu/soluk yok) */
    let g4AmbienceCtx = null;
    let g4AmbienceMaster = null;
    let g4AmbienceActive = false;
    let g4AmbienceSession = 0;
    let g4AmbienceNodes = [];
    let g4CrackleTimer = null;
    let g4AmbienceIntensity = 0;

    function getHearthFireAmbienceIntensity() {
      if (state.currentView === 4 && state.g4) {
        const wheelItems = getWheelData();
        const total = Math.max(1, wheelItems.length);
        const correct = wheelItems.filter(it => ['first', 'second'].includes(state.g4.statuses[it.id])).length;
        if (correct === 0 && !state.g4.done) return 0;
        const stepRatio = Math.min(1, correct / total);
        const base = correct > 0 ? (0.18 + ((correct - 1) / Math.max(1, total - 1)) * 0.67) : 0;
        return state.g4.done ? Math.max(0.62, base) : Math.max(0.18, Math.min(0.85, base || stepRatio));
      }
      if (state.currentView === 5 && state.g5) {
        const placedCount = Object.keys(state.g5.placed || {}).length;
        if (placedCount <= 0) return 0;
        const levels5 = [0, 0.44, 0.60, 0.76, 0.90];
        return levels5[Math.min(4, placedCount)] || 0.44;
      }
      if (state.currentView === 6 && state.g6) {
        const matched = Object.keys(state.g6.matched || {}).length;
        const mcq = state.g6.mcqDone ? 1 : 0;
        const steps = Math.min(5, matched + mcq);
        // 0->0.30 (ılık kor), 1->0.46, 2->0.62, 3->0.78, 4->0.90, 5->1.00 (tam alev)
        const levels = [0.30, 0.46, 0.62, 0.78, 0.90, 1.00];
        return levels[steps] || 0.30;
      }
      return 0;
    }

    function applyHearthFireLevel(intensity, rampSec = 0.45) {
      g4AmbienceIntensity = Math.max(0, Math.min(1, intensity));
      if (!g4AmbienceActive || !g4AmbienceCtx || g4AmbienceCtx.state === 'closed') return;
      try {
        const now = g4AmbienceCtx.currentTime;
        const masterTarget = 0.30 + g4AmbienceIntensity * 0.58; // 0.30..0.88
        if (g4AmbienceMaster) {
          g4AmbienceMaster.gain.cancelScheduledValues(now);
          g4AmbienceMaster.gain.setValueAtTime(Math.max(0.0001, g4AmbienceMaster.gain.value || 0.0001), now);
          g4AmbienceMaster.gain.linearRampToValueAtTime(masterTarget, now + rampSec);
        }
      } catch (e) { }
    }

    function stopG4FireAndBreathAmbience() {
      g4AmbienceSession++;
      g4AmbienceActive = false;
      g4AmbienceIntensity = 0;
      if (g4CrackleTimer) { clearTimeout(g4CrackleTimer); g4CrackleTimer = null; }
      const nodes = g4AmbienceNodes.slice();
      g4AmbienceNodes = [];
      const mg = g4AmbienceMaster;
      g4AmbienceMaster = null;
      const ctx = g4AmbienceCtx;
      if (mg && ctx && ctx.state !== 'closed') {
        try {
          const now = ctx.currentTime;
          mg.gain.cancelScheduledValues(now);
          mg.gain.setValueAtTime(Math.max(0.0001, mg.gain.value || 0.0001), now);
          mg.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
          setTimeout(() => {
            nodes.forEach(n => { try { n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} });
            try { mg.disconnect(); } catch (e) {}
          }, 190);
        } catch (e) {
          nodes.forEach(n => { try { n.stop(); } catch (err) {} });
        }
      } else {
        nodes.forEach(n => { try { n.stop(); } catch (e) {} });
      }
    }

    function startG4FireAndBreathAmbience() {
      if (!state.a11y.voiceEnabled || !userActivatedAudio) {
        stopG4FireAndBreathAmbience();
        return;
      }
      const targetIntensity = getHearthFireAmbienceIntensity();
      if (targetIntensity <= 0) {
        stopG4FireAndBreathAmbience();
        return;
      }
      if (g4AmbienceActive) {
        if (g4AmbienceCtx && g4AmbienceCtx.state === 'suspended') {
          try { g4AmbienceCtx.resume().catch(() => {}); } catch (e) {}
        }
        applyHearthFireLevel(targetIntensity, 0.45);
        return;
      }

      stopG4FireAndBreathAmbience();
      const mySession = ++g4AmbienceSession;
      g4AmbienceActive = true;
      g4AmbienceIntensity = targetIntensity;

      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        g4AmbienceCtx = ctx;
        const now = ctx.currentTime + 0.02;

        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-16, now);
        comp.knee.setValueAtTime(18, now);
        comp.ratio.setValueAtTime(3.2, now);
        comp.connect(ctx.destination);

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.linearRampToValueAtTime(0.30 + targetIntensity * 0.58, now + 0.45);
        master.connect(comp);
        g4AmbienceMaster = master;

        // Yalnızca saf, kuru odun ve kor çıtırtıları (her doğru cevapta sıklaşır ve belirginleşir; nefes/uğultu yok)
        const popLen = Math.max(1, Math.floor(ctx.sampleRate * 0.030));
        const popBuf = ctx.createBuffer(1, popLen, ctx.sampleRate);
        const popData = popBuf.getChannelData(0);
        for (let i = 0; i < popLen; i++) {
          popData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / popLen, 2.3);
        }

        const scheduleCrackle = () => {
          const curLevel = getHearthFireAmbienceIntensity();
          if (!g4AmbienceActive || mySession !== g4AmbienceSession || curLevel <= 0 || !state.a11y.voiceEnabled) {
            stopG4FireAndBreathAmbience();
            return;
          }
          try {
            const t = ctx.currentTime + 0.01;
            const doubleChance = 0.16 + g4AmbienceIntensity * 0.34;
            const burstCount = Math.random() < doubleChance ? 2 : 1;
            for (let b = 0; b < burstCount; b++) {
              const bt = t + b * (0.042 + Math.random() * 0.055);
              const pop = ctx.createBufferSource();
              pop.buffer = popBuf;
              const pBP = ctx.createBiquadFilter();
              pBP.type = 'bandpass';
              pBP.frequency.setValueAtTime(2050 + Math.random() * (2200 + g4AmbienceIntensity * 900), bt);
              pBP.Q.setValueAtTime(2.3 + Math.random() * 1.4, bt);
              const pG = ctx.createGain();
              const amp = (0.045 + g4AmbienceIntensity * 0.088) * (0.72 + Math.random() * 0.56);
              pG.gain.setValueAtTime(0.0001, bt);
              pG.gain.linearRampToValueAtTime(amp, bt + 0.003);
              pG.gain.exponentialRampToValueAtTime(0.0002, bt + 0.026);
              pop.connect(pBP);
              pBP.connect(pG);
              pG.connect(master);
              pop.start(bt);
              pop.stop(bt + 0.030);
            }
          } catch (e) {}
          const minDelay = Math.round(540 - g4AmbienceIntensity * 350); // 540ms -> 190ms
          const spread = Math.round(680 - g4AmbienceIntensity * 370);   // 680ms -> 310ms
          const nextMs = Math.max(160, minDelay + Math.floor(Math.random() * Math.max(120, spread)));
          g4CrackleTimer = setTimeout(scheduleCrackle, nextMs);
        };
        g4CrackleTimer = setTimeout(scheduleCrackle, 240);
      } catch (e) {
        g4AmbienceActive = false;
      }
    }

    /* ==========================================================================
       3B. DOKUNSAL MİKRO SESLER & EDEBÎ ATMOSFER EFEKTLERİ (SAHNE 4, 5, 6, 8, 9, 10, 11)
       ========================================================================== */
    let uiSfxCtx = null;

    function getUiSfxCtx() {
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return null;
        uiSfxCtx = ctx;
        return uiSfxCtx;
      } catch (e) {
        return null;
      }
    }

    function createShortNoiseBuf(ctx, seconds = 0.25) {
      const len = Math.max(1, Math.floor(ctx.sampleRate * seconds));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.88 * b0 + w * 0.12;
        data[i] = (w * 0.45 + b0 * 0.85) * 0.65;
      }
      return buf;
    }

    /* Kart seçerken çok hafif parşömen/ahşap dokunuş tıkı (Sahne 4, 5, 6, 8) */
    function playCardSelectTick() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.005;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(490, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.036);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.055, now + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0002, now + 0.042);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.048);

        const p = ctx.createBufferSource();
        p.buffer = createShortNoiseBuf(ctx, 0.04);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(2300, now);
        bp.Q.setValueAtTime(1.8, now);
        const pg = ctx.createGain();
        pg.gain.setValueAtTime(0.0001, now);
        pg.gain.linearRampToValueAtTime(0.032, now + 0.006);
        pg.gain.exponentialRampToValueAtTime(0.0002, now + 0.034);
        p.connect(bp);
        bp.connect(pg);
        pg.connect(ctx.destination);
        p.start(now);
        p.stop(now + 0.038);
      } catch (e) { }
    }

    /* Yanlış yere bırakınca / yanlış cevapta tok ahşap-taş geri sekme sesi */
    function playWoodBounceSound() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.008;
        const knocks = [
          { off: 0.00, f0: 172, f1: 96, vol: 0.14, dur: 0.095 },
          { off: 0.095, f0: 138, f1: 82, vol: 0.08, dur: 0.085 }
        ];
        knocks.forEach(k => {
          const t = now + k.off;
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(k.f0, t);
          osc.frequency.exponentialRampToValueAtTime(k.f1, t + k.dur);

          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(420, t);

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(k.vol, t + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0002, t + k.dur);

          osc.connect(lp);
          lp.connect(g);
          g.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + k.dur + 0.015);
        });
      } catch (e) { }
    }

    /* Sahne 4: Harften harfe geçerken ince ahşap çark tıkı */
    function playWheelStepClick() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.005;
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(720, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(980, now);
        bp.Q.setValueAtTime(2.4, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.075, now + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0002, now + 0.052);
        osc.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.058);
      } catch (e) { }
    }

    /* Sahne 4: "Pas" deyince kısa rüzgâr geçişi */
    function playWheelPassWhoosh() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.008;
        const src = ctx.createBufferSource();
        src.buffer = createShortNoiseBuf(ctx, 0.30);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(420, now);
        bp.frequency.exponentialRampToValueAtTime(1180, now + 0.12);
        bp.frequency.exponentialRampToValueAtTime(480, now + 0.27);
        bp.Q.setValueAtTime(1.6, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.09, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0002, now + 0.28);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(now);
        src.stop(now + 0.29);
      } catch (e) { }
    }

    /* Sahne 4: Tur bitip pas geçilen harfe dönüldüğünde belirgin, sıcak geçiş tınısı */
    function playWheelPassReturnChime() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.01;
        // Kısa çark dönüş rüzgârı
        const nSrc = ctx.createBufferSource();
        nSrc.buffer = createShortNoiseBuf(ctx, 0.24);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(520, now);
        bp.frequency.exponentialRampToValueAtTime(1420, now + 0.16);
        bp.Q.setValueAtTime(2.0, now);
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.0001, now);
        ng.gain.linearRampToValueAtTime(0.065, now + 0.05);
        ng.gain.exponentialRampToValueAtTime(0.0002, now + 0.22);
        nSrc.connect(bp);
        bp.connect(ng);
        ng.connect(ctx.destination);
        nSrc.start(now);
        nSrc.stop(now + 0.23);

        // İki notalı yükselen berrak tını (D5 -> A5)
        [587.33, 880.0].forEach((freq, idx) => {
          const t0 = now + 0.04 + idx * 0.11;
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t0);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(idx === 1 ? 0.095 : 0.075, t0 + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0002, t0 + (idx === 1 ? 0.42 : 0.26));
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + (idx === 1 ? 0.44 : 0.28));
        });
      } catch (e) { }
    }

    /* Sahne 4: Söz Çemberi 10/10 tamamlandığında kopuz-santur tınılı sıcak başarı akoru + kor parlaması */
    function playWheelCompleteFanfare() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.02;
        // 1) Yükselen sıcak Anadolu beşli/oktav başarı akoru (D4 -> F#4 -> A4 -> D5)
        const notes = [293.66, 369.99, 440.0, 587.33];
        notes.forEach((freq, idx) => {
          const t0 = now + idx * 0.095;
          const dur = idx === notes.length - 1 ? 1.25 : 0.72;
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t0);

          const over = ctx.createOscillator();
          over.type = 'sine';
          over.frequency.setValueAtTime(freq * 2, t0);

          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(2800, t0);
          lp.frequency.exponentialRampToValueAtTime(860, t0 + dur);

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(idx === notes.length - 1 ? 0.11 : 0.082, t0 + 0.018);
          g.gain.exponentialRampToValueAtTime(0.0002, t0 + dur);

          const og = ctx.createGain();
          og.gain.setValueAtTime(0.0001, t0);
          og.gain.linearRampToValueAtTime(0.026, t0 + 0.014);
          og.gain.exponentialRampToValueAtTime(0.0002, t0 + dur * 0.65);

          osc.connect(lp);
          lp.connect(g);
          g.connect(ctx.destination);
          over.connect(og);
          og.connect(ctx.destination);

          osc.start(t0);
          osc.stop(t0 + dur + 0.03);
          over.start(t0);
          over.stop(t0 + dur * 0.68);
        });

        // 2) Ocakta ilk kıvılcımın tutuşma fısıltısı
        const nSrc = ctx.createBufferSource();
        nSrc.buffer = createShortNoiseBuf(ctx, 0.55);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(340, now + 0.14);
        bp.frequency.exponentialRampToValueAtTime(1180, now + 0.42);
        bp.Q.setValueAtTime(1.4, now + 0.14);
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.0001, now + 0.14);
        ng.gain.linearRampToValueAtTime(0.055, now + 0.24);
        ng.gain.exponentialRampToValueAtTime(0.0002, now + 0.66);
        nSrc.connect(bp);
        bp.connect(ng);
        ng.connect(ctx.destination);
        nSrc.start(now + 0.14);
        nSrc.stop(now + 0.68);
      } catch (e) { }
    }

    /* Sahne 3: "Bölüm 1 · Tepegöz'ün Mağarası" sinematik başlık girişi için tok, kısık davul-kopuz açılış tınısı */
    function playChapterTitleBoom() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.02;
        // 1) Derin, yumuşak bendir/davul açılış darbesi (konuşmayı bastırmayacak dozda)
        const drum = ctx.createOscillator();
        drum.type = 'sine';
        drum.frequency.setValueAtTime(118, now);
        drum.frequency.exponentialRampToValueAtTime(52, now + 0.65);
        const dg = ctx.createGain();
        dg.gain.setValueAtTime(0.0001, now);
        dg.gain.linearRampToValueAtTime(0.11, now + 0.03);
        dg.gain.exponentialRampToValueAtTime(0.0002, now + 0.82);
        drum.connect(dg);
        dg.connect(ctx.destination);
        drum.start(now);
        drum.stop(now + 0.85);

        // 2) Sıcak, gizemli D3-A3 açık beşli kopuz tınısı
        [146.83, 220.0, 293.66].forEach((freq, idx) => {
          const t0 = now + 0.05 + idx * 0.06;
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t0);
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(1400, t0);
          lp.frequency.exponentialRampToValueAtTime(420, t0 + 1.05);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(idx === 0 ? 0.048 : 0.034, t0 + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0002, t0 + 1.10);
          osc.connect(lp);
          lp.connect(g);
          g.connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + 1.15);
        });
      } catch (e) { }
    }

    /* Sahne 5: Parşömen sandıklarına doğru kart düşünce mühür/sandık mandalı tıkı */
    function playChestLatchSealSound() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.008;
        // Metal-ahşap mandal tıkı
        const latch = ctx.createOscillator();
        latch.type = 'triangle';
        latch.frequency.setValueAtTime(980, now);
        latch.frequency.exponentialRampToValueAtTime(420, now + 0.042);
        const lg = ctx.createGain();
        lg.gain.setValueAtTime(0.0001, now);
        lg.gain.linearRampToValueAtTime(0.072, now + 0.004);
        lg.gain.exponentialRampToValueAtTime(0.0002, now + 0.048);
        latch.connect(lg);
        lg.connect(ctx.destination);
        latch.start(now);
        latch.stop(now + 0.052);

        // Sıcak mühür oturuş tonu
        const seal = ctx.createOscillator();
        seal.type = 'sine';
        seal.frequency.setValueAtTime(215, now + 0.04);
        seal.frequency.exponentialRampToValueAtTime(145, now + 0.16);
        const sg = ctx.createGain();
        sg.gain.setValueAtTime(0.0001, now + 0.04);
        sg.gain.linearRampToValueAtTime(0.095, now + 0.055);
        sg.gain.exponentialRampToValueAtTime(0.0002, now + 0.18);
        seal.connect(sg);
        sg.connect(ctx.destination);
        seal.start(now + 0.04);
        seal.stop(now + 0.19);

        // Yumuşak altın onay tınısı
        const chime = ctx.createOscillator();
        chime.type = 'sine';
        chime.frequency.setValueAtTime(587.33, now + 0.075);
        const cg = ctx.createGain();
        cg.gain.setValueAtTime(0.0001, now + 0.075);
        cg.gain.linearRampToValueAtTime(0.042, now + 0.095);
        cg.gain.exponentialRampToValueAtTime(0.0002, now + 0.34);
        chime.connect(cg);
        cg.connect(ctx.destination);
        chime.start(now + 0.075);
        chime.stop(now + 0.36);
      } catch (e) { }
    }

    /* Sahne 9: Şafak rüzgârı + çok kısık uzak kuş sesi ambiyansı */
    let dawnAmbienceCtx = null;
    let dawnAmbienceMaster = null;
    let dawnAmbienceActive = false;
    let dawnAmbienceSession = 0;
    let dawnAmbienceNodes = [];
    let dawnBirdTimer = null;

    function stopDawnAmbience() {
      dawnAmbienceSession++;
      dawnAmbienceActive = false;
      if (dawnBirdTimer) { clearTimeout(dawnBirdTimer); dawnBirdTimer = null; }
      const nodes = dawnAmbienceNodes.slice();
      dawnAmbienceNodes = [];
      const mg = dawnAmbienceMaster;
      dawnAmbienceMaster = null;
      const ctx = dawnAmbienceCtx;
      if (mg && ctx && ctx.state !== 'closed') {
        try {
          const now = ctx.currentTime;
          mg.gain.cancelScheduledValues(now);
          mg.gain.setValueAtTime(Math.max(0.0001, mg.gain.value || 0.0001), now);
          mg.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
          setTimeout(() => {
            nodes.forEach(n => { try { n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} });
            try { mg.disconnect(); } catch (e) {}
          }, 260);
        } catch (e) {
          nodes.forEach(n => { try { n.stop(); } catch (err) {} });
        }
      } else {
        nodes.forEach(n => { try { n.stop(); } catch (e) {} });
      }
    }

    function startDawnAmbience() {
      if (!state.a11y.voiceEnabled || !userActivatedAudio || state.currentView !== 9) {
        stopDawnAmbience();
        return;
      }
      if (dawnAmbienceActive) return;

      stopDawnAmbience();
      const mySession = ++dawnAmbienceSession;
      dawnAmbienceActive = true;
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        dawnAmbienceCtx = ctx;
        const now = ctx.currentTime + 0.02;

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.linearRampToValueAtTime(0.55, now + 1.1);
        master.connect(ctx.destination);
        dawnAmbienceMaster = master;

        // Yumuşak şafak esintisi
        const breezeBuf = (typeof createPinkNoiseBuffer === 'function')
          ? createPinkNoiseBuffer(ctx, 4.0)
          : createShortNoiseBuf(ctx, 3.0);
        const breeze = ctx.createBufferSource();
        breeze.buffer = breezeBuf;
        breeze.loop = true;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(480, now);
        bp.Q.setValueAtTime(0.95, now);
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.16, now);
        const lfoDepth = ctx.createGain();
        lfoDepth.gain.setValueAtTime(160, now);
        lfo.connect(lfoDepth);
        lfoDepth.connect(bp.frequency);
        const bg = ctx.createGain();
        bg.gain.setValueAtTime(0.068, now);
        breeze.connect(bp);
        bp.connect(bg);
        bg.connect(master);
        breeze.start(now);
        lfo.start(now);
        dawnAmbienceNodes.push(breeze, lfo);

        // Çok kısık uzak şafak kuşu cıvıltıları
        const scheduleBird = () => {
          if (!dawnAmbienceActive || mySession !== dawnAmbienceSession || state.currentView !== 9 || !state.a11y.voiceEnabled) {
            stopDawnAmbience();
            return;
          }
          try {
            const t = ctx.currentTime + 0.02;
            const base = 2650 + Math.random() * 950;
            const notes = Math.random() < 0.5 ? [0, 0.13, 0.27] : [0, 0.16];
            notes.forEach((off, idx) => {
              const nt = t + off;
              const osc = ctx.createOscillator();
              osc.type = 'sine';
              const f0 = base * (idx === 1 ? 1.14 : 1.0);
              osc.frequency.setValueAtTime(f0, nt);
              osc.frequency.exponentialRampToValueAtTime(f0 * (idx % 2 === 0 ? 1.18 : 0.92), nt + 0.085);
              const g = ctx.createGain();
              g.gain.setValueAtTime(0.0001, nt);
              g.gain.linearRampToValueAtTime(0.016, nt + 0.018);
              g.gain.exponentialRampToValueAtTime(0.0001, nt + 0.105);
              osc.connect(g);
              g.connect(master);
              osc.start(nt);
              osc.stop(nt + 0.115);
            });
          } catch (e) { }
          dawnBirdTimer = setTimeout(scheduleBird, 2900 + Math.floor(Math.random() * 3400));
        };
        dawnBirdTimer = setTimeout(scheduleBird, 1400);
      } catch (e) {
        dawnAmbienceActive = false;
      }
    }

    /* Sahne 9: Gergin kopuz 1. telinin akort edilip tınlaması */
    function playKopuzFirstStringTuneSound() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.06;
        const body = ctx.createBiquadFilter();
        body.type = 'lowpass';
        body.frequency.setValueAtTime(1450, now);
        body.Q.setValueAtTime(1.1, now);
        body.connect(ctx.destination);

        // 1) Akort gerilme glissandosu -> 2) D3 (146.83 Hz) net kopuz tınlaması
        const partials = [
          { mult: 1, type: 'triangle', gain: 0.13, dur: 1.95 },
          { mult: 2, type: 'sine', gain: 0.065, dur: 1.45 },
          { mult: 3, type: 'sine', gain: 0.028, dur: 0.95 }
        ];
        partials.forEach(p => {
          const osc = ctx.createOscillator();
          osc.type = p.type;
          osc.frequency.setValueAtTime(134 * p.mult, now);
          osc.frequency.exponentialRampToValueAtTime(146.83 * p.mult, now + 0.24);
          osc.frequency.setValueAtTime(146.83 * p.mult, now + 0.24);

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(p.gain * 0.55, now + 0.06);
          g.gain.linearRampToValueAtTime(p.gain, now + 0.25);
          g.gain.exponentialRampToValueAtTime(0.0002, now + p.dur);

          osc.connect(g);
          g.connect(body);
          osc.start(now);
          osc.stop(now + p.dur + 0.04);
        });
      } catch (e) { }
    }

    /* Sahne 9: Divit/kalem kâğıt hışırtısı ve mühür sesi (3 sözcük eşiği tamamlanınca) */
    function playQuillSealSound() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.008;
        const nBuf = createShortNoiseBuf(ctx, 0.22);
        [0, 0.11].forEach((off, idx) => {
          const t = now + off;
          const src = ctx.createBufferSource();
          src.buffer = nBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(idx === 0 ? 2900 : 3400, t);
          bp.Q.setValueAtTime(2.6, t);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.045, t + 0.025);
          g.gain.exponentialRampToValueAtTime(0.0002, t + 0.095);
          src.connect(bp);
          bp.connect(g);
          g.connect(ctx.destination);
          src.start(t);
          src.stop(t + 0.105);
        });

        // Yumuşak balmumu mühür basışı + ince altın tını
        const st = now + 0.21;
        const thump = ctx.createOscillator();
        thump.type = 'sine';
        thump.frequency.setValueAtTime(185, st);
        thump.frequency.exponentialRampToValueAtTime(112, st + 0.12);
        const tg = ctx.createGain();
        tg.gain.setValueAtTime(0.0001, st);
        tg.gain.linearRampToValueAtTime(0.09, st + 0.014);
        tg.gain.exponentialRampToValueAtTime(0.0002, st + 0.14);
        thump.connect(tg);
        tg.connect(ctx.destination);
        thump.start(st);
        thump.stop(st + 0.15);

        const ping = ctx.createOscillator();
        ping.type = 'sine';
        ping.frequency.setValueAtTime(587.33, st + 0.03);
        const pg = ctx.createGain();
        pg.gain.setValueAtTime(0.0001, st + 0.03);
        pg.gain.linearRampToValueAtTime(0.036, st + 0.055);
        pg.gain.exponentialRampToValueAtTime(0.0002, st + 0.36);
        ping.connect(pg);
        pg.connect(ctx.destination);
        ping.start(st + 0.03);
        ping.stop(st + 0.38);
      } catch (e) { }
    }

    /* Sahne 10: Defter sayfası açılırken kâğıt çevirme sesi */
    function playPageTurnSound() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.015;
        const src = ctx.createBufferSource();
        src.buffer = createShortNoiseBuf(ctx, 0.38);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1450, now);
        bp.frequency.exponentialRampToValueAtTime(2950, now + 0.13);
        bp.frequency.exponentialRampToValueAtTime(980, now + 0.33);
        bp.Q.setValueAtTime(1.3, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.088, now + 0.075);
        g.gain.linearRampToValueAtTime(0.055, now + 0.20);
        g.gain.exponentialRampToValueAtTime(0.0002, now + 0.35);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(now);
        src.stop(now + 0.36);
      } catch (e) { }
    }

    /* Sahne 11: Kopuz 1. telinden sıcak kısa akor (3–4 sn) + Zümrüdüanka kanat çırpışı */
    function playLevel1FinaleChordAndWings() {
      if (!state.a11y.voiceEnabled) return;
      const ctx = getUiSfxCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + 0.03;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-16, now);
        comp.ratio.setValueAtTime(2.6, now);
        comp.connect(ctx.destination);

        // 1) Zümrüdüanka kanat çırpışı (iki yumuşak ritmik kanat hava akımı)
        const wingBuf = createShortNoiseBuf(ctx, 0.45);
        [0.04, 0.34].forEach((off, idx) => {
          const wt = now + off;
          const ws = ctx.createBufferSource();
          ws.buffer = wingBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(320, wt);
          bp.frequency.exponentialRampToValueAtTime(760, wt + 0.12);
          bp.frequency.exponentialRampToValueAtTime(260, wt + 0.28);
          bp.Q.setValueAtTime(1.15, wt);
          const wg = ctx.createGain();
          const peak = idx === 0 ? 0.12 : 0.085;
          wg.gain.setValueAtTime(0.0001, wt);
          wg.gain.linearRampToValueAtTime(peak, wt + 0.07);
          wg.gain.exponentialRampToValueAtTime(0.0002, wt + 0.30);
          ws.connect(bp);
          bp.connect(wg);
          wg.connect(comp);
          ws.start(wt);
          ws.stop(wt + 0.32);
        });

        // 2) Kopuz 1. telinden sıcak, destansı kısa akor (D3 - A3 - D4 - F#4 - A4, ~3,5 sn)
        const body = ctx.createBiquadFilter();
        body.type = 'lowpass';
        body.frequency.setValueAtTime(1850, now);
        body.connect(comp);

        const chordNotes = [
          { f: 146.83, off: 0.18, vol: 0.14, dur: 3.45 },
          { f: 220.00, off: 0.27, vol: 0.105, dur: 3.15 },
          { f: 293.66, off: 0.37, vol: 0.095, dur: 2.95 },
          { f: 369.99, off: 0.48, vol: 0.070, dur: 2.75 },
          { f: 440.00, off: 0.60, vol: 0.062, dur: 2.55 }
        ];
        chordNotes.forEach(n => {
          const nt = now + n.off;
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(n.f, nt);
          const over = ctx.createOscillator();
          over.type = 'sine';
          over.frequency.setValueAtTime(n.f * 2, nt);

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, nt);
          g.gain.linearRampToValueAtTime(n.vol, nt + 0.022);
          g.gain.exponentialRampToValueAtTime(0.0002, nt + n.dur);

          const og = ctx.createGain();
          og.gain.setValueAtTime(0.0001, nt);
          og.gain.linearRampToValueAtTime(n.vol * 0.32, nt + 0.018);
          og.gain.exponentialRampToValueAtTime(0.0002, nt + n.dur * 0.65);

          osc.connect(g);
          over.connect(og);
          g.connect(body);
          og.connect(body);
          osc.start(nt);
          over.start(nt);
          osc.stop(nt + n.dur + 0.05);
          over.stop(nt + n.dur * 0.68);
        });
      } catch (e) { }
    }

    /* Güç Göstergesi (Ocak Ateşi & Tepegöz'ün Uykusu — Yalnızca bulunulan sahneye kadar olan harlanmayı gösterir; sahne başa alındığında o sahnenin başındaki seviyeye döner) */
    function getForgeState(upToViewId = state.currentView) {
      const maxView = typeof upToViewId === 'number' ? upToViewId : state.currentView;
      const includeG4 = maxView >= 4;
      const includeG5 = maxView >= 5;
      const includeG6 = maxView >= 6;

      const wheelItems = getWheelData();
      const wheelDone = includeG4 ? wheelItems.filter(it => ['first', 'second', 'missed'].includes(state.g4.statuses[it.id])).length : 0;
      const wheelCorrect = includeG4 ? wheelItems.filter(it => ['first', 'second'].includes(state.g4.statuses[it.id])).length : 0;
      const g5Done = includeG5 ? Object.keys(state.g5.placed).length : 0;
      const g6MatchDone = includeG6 ? Object.keys(state.g6.matched).length : 0;
      const g6McqDone = (includeG6 && state.g6.mcqDone) ? 1 : 0;

      const totalSteps = wheelDone + g5Done + g6MatchDone + g6McqDone; // max 19
      const correctSteps = wheelCorrect + g5Done + g6MatchDone + g6McqDone;

      // Söz Çemberi (10 doğru) -> ~1/3 (0.34), Zayıf Yer (4 doğru) -> ~2/3 (0.67), Ateşi Harla (5 doğru) -> 1.00 (Derin Uyku)
      const wheelRatio = (wheelCorrect / Math.max(1, wheelItems.length)) * 0.34;
      const g5Ratio = (g5Done / 4) * 0.33;
      const g6Ratio = ((g6MatchDone + g6McqDone) / 5) * 0.33;
      const isFullBlaze = includeG6 && g6MatchDone === 4 && g6McqDone === 1;
      const glowRatio = isFullBlaze ? 1 : Math.min(1, wheelRatio + g5Ratio + g6Ratio);

      const flameOpacity = isFullBlaze ? 1 : Number((0.18 + glowRatio * 0.82).toFixed(2));
      const flameScaleX = Number((0.55 + glowRatio * 0.55).toFixed(2));
      const flameScaleY = Number((0.46 + glowRatio * 0.68).toFixed(2));

      let meta;
      if (isFullBlaze) {
        meta = { key: 'akkor', label: 'Tam Alev · Derin Uyku', sleepLabel: 'Derin Uyku' };
      } else if (totalSteps >= 12) {
        meta = { key: 'hot', label: 'Harlanan Ateş · Ağır Uyku', sleepLabel: 'Ağır Uyku' };
      } else if (wheelCorrect >= 5) {
        meta = { key: 'heating', label: 'Canlanan Alev', sleepLabel: 'Ağırlaşır' };
      } else if (totalSteps >= 3) {
        meta = { key: 'warm', label: 'Kızaran Kor', sleepLabel: 'Korlanır' };
      } else {
        meta = { key: 'cold', label: 'Sönük Kor · Hafif Uyku', sleepLabel: 'Hafif Uyku' };
      }

      return {
        ...meta,
        steps: totalSteps,
        correctSteps,
        glowRatio,
        flameOpacity,
        flameScaleX,
        flameScaleY
      };
    }

    function renderForgeMeterHtml(extraAttr = '', suppressSideEffects = false, idSuffix = '') {
      const f = getForgeState();
      const pct = Math.max(0, Math.min(100, Math.round(f.glowRatio * 100)));
      const knobLeft = (6 + (pct * 0.88)).toFixed(2);
      const isDimEmber = f.glowRatio <= 0.005;
      // Her doğru cevapta harlanmanın belirgin hissedilmesi için görsel büyüme eğrisi
      const visualHeat = isDimEmber ? 0 : Math.pow(Math.min(1, f.glowRatio), 0.7);
      const hearthGlowOp = isDimEmber ? 0.24 : Number(Math.min(1, 0.38 + visualHeat * 0.62).toFixed(2));
      const flamesScaleX = (0.58 + visualHeat * 0.62).toFixed(2);
      const flamesScaleY = (0.48 + visualHeat * 0.84).toFixed(2);
      const flamesOp = isDimEmber ? 0.42 : Number(Math.min(1, 0.58 + visualHeat * 0.42).toFixed(2));

      const isStageUpgrade = !suppressSideEffects && lastRenderedForgeKey !== null && lastRenderedForgeKey !== f.key && f.correctSteps >= lastRenderedForgeSteps;
      const isStepHeat = !suppressSideEffects && !isStageUpgrade && lastRenderedForgeKey !== null && f.correctSteps > lastRenderedForgeSteps;
      const effectCls = state.a11y.reducedMotion
        ? ''
        : (isStageUpgrade ? 'is-heat-upgrade' : (isStepHeat ? 'is-heat-tick' : ''));

      if (!suppressSideEffects) {
        if (isStageUpgrade || isStepHeat) {
          if (suppressNextForgeSound) {
            suppressNextForgeSound = false;
          } else {
            playForgeHeatUpSound(f.key, f.correctSteps, isStageUpgrade);
          }
        } else {
          suppressNextForgeSound = false;
        }
        lastRenderedForgeKey = f.key;
        lastRenderedForgeSteps = f.correctSteps;
      }

      const gradOuter = `forgeFlameOuter${idSuffix}`;
      const gradSide = `forgeFlameSide${idSuffix}`;
      const gradInner = `forgeFlameInner${idSuffix}`;

      const burstSparksHtml = (!state.a11y.reducedMotion && (isStageUpgrade || isStepHeat)) ? `
        <span class="forge-burst-sparks" aria-hidden="true">
          <span class="forge-burst-spark" style="--sx:-26px; --sy:-34px; --sdel:0ms;"></span>
          <span class="forge-burst-spark" style="--sx:18px; --sy:-42px; --sdel:35ms;"></span>
          <span class="forge-burst-spark" style="--sx:36px; --sy:-22px; --sdel:75ms;"></span>
          <span class="forge-burst-spark" style="--sx:-10px; --sy:-48px; --sdel:55ms;"></span>
          <span class="forge-burst-spark" style="--sx:28px; --sy:-6px; --sdel:105ms;"></span>
          <span class="forge-burst-spark" style="--sx:-32px; --sy:-12px; --sdel:85ms;"></span>
          ${isStageUpgrade ? `
            <span class="forge-burst-spark" style="--sx:4px; --sy:-56px; --sdel:20ms;"></span>
            <span class="forge-burst-spark" style="--sx:42px; --sy:10px; --sdel:130ms;"></span>
            <span class="forge-burst-spark" style="--sx:-22px; --sy:14px; --sdel:115ms;"></span>
          ` : ''}
        </span>
      ` : '';

      const emberSpeed = Math.max(1.15, (2.4 - visualHeat * 1.15)).toFixed(2);
      const liveEmbersHtml = (!state.a11y.reducedMotion && !isDimEmber) ? `
        <span class="forge-live-embers" aria-hidden="true" role="presentation">
          <span class="forge-live-ember" style="left:28%; --edur:${emberSpeed}s; --edel:0s; --edx:-8px;"></span>
          <span class="forge-live-ember" style="left:50%; --edur:${(Number(emberSpeed) * 0.88).toFixed(2)}s; --edel:0.45s; --edx:10px;"></span>
          <span class="forge-live-ember" style="left:68%; --edur:${(Number(emberSpeed) * 1.12).toFixed(2)}s; --edel:0.9s; --edx:-5px;"></span>
          <span class="forge-live-ember" style="left:42%; --edur:${(Number(emberSpeed) * 0.96).toFixed(2)}s; --edel:1.35s; --edx:7px;"></span>
        </span>
      ` : '';

      return `
        <div class="forge-meter ${effectCls}" ${extraAttr} data-heat="${f.key}" aria-hidden="true" role="presentation">
          <img class="forge-card-bg" src="${imgSrc('images/ocaksisalan.png')}" data-orig-src="images/ocaksisalan.png" alt="" aria-hidden="true" role="presentation">
          <span class="forge-hearth-glow" style="opacity:${hearthGlowOp};" aria-hidden="true" role="presentation"></span>
          <span class="forge-hearth-flames" style="opacity:${flamesOp}; transform:scale(${flamesScaleX}, ${flamesScaleY});" aria-hidden="true" role="presentation">
            <svg viewBox="0 0 44 48" fill="none" aria-hidden="true" focusable="false">
              <!-- Üç dilli harlanan canlı ocak alevi -->
              <path d="M22 2 C27 11 35 16 36 27 C37 36 31 45 22 45 C13 45 7 36 8 27 C9 17 16 11 22 2 Z" fill="url(#${gradOuter})"/>
              <path d="M12 18 C14 23 18 25 18 33 C18 39 14 43 11 41 C7 38 6 29 12 18 Z" fill="url(#${gradSide})" opacity="0.88"/>
              <path d="M32 16 C37 25 38 35 34 40 C31 43 27 39 27 33 C27 26 30 22 32 16 Z" fill="url(#${gradSide})" opacity="0.88"/>
              <path d="M22 13 C26 20 30 25 29.5 33 C29 40 26 44 22 44 C18 44 15 40 14.5 33 C14 25 18 20 22 13 Z" fill="url(#${gradInner})"/>
              <path d="M22 24 C24.5 28.5 26 32 25.5 37 C25 41 23.5 43 22 43 C20.5 43 19 41 18.5 37 C18 32 19.5 28.5 22 24 Z" fill="#FFFDF0" opacity="0.92"/>
              <defs>
                <linearGradient id="${gradOuter}" x1="22" y1="2" x2="22" y2="45" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#FFE885"/>
                  <stop offset="46%" stop-color="#FB7918"/>
                  <stop offset="100%" stop-color="#B81D0C"/>
                </linearGradient>
                <linearGradient id="${gradSide}" x1="22" y1="16" x2="22" y2="43" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#FFD056"/>
                  <stop offset="60%" stop-color="#F25C12"/>
                  <stop offset="100%" stop-color="#9E190B"/>
                </linearGradient>
                <linearGradient id="${gradInner}" x1="22" y1="13" x2="22" y2="44" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#FFFDE8"/>
                  <stop offset="55%" stop-color="#FFC63E"/>
                  <stop offset="100%" stop-color="#F57F17"/>
                </linearGradient>
              </defs>
            </svg>
          </span>
          ${liveEmbersHtml}
          <span class="forge-sleep-box" aria-hidden="true" role="presentation">
            <svg class="forge-sleep-moon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
              <path d="M18.5 14.2A7 7 0 0 1 9.8 5.5a7 7 0 1 0 8.7 8.7Z" fill="currentColor" opacity="0.92"/>
              <path d="M15.5 5.2 L18.8 5.2 L15.5 8.5 L18.8 8.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="${f.glowRatio >= 0.33 ? '0.95' : '0.45'}"/>
              <path d="M19.5 8.8 L21.8 8.8 L19.5 11.1 L21.8 11.1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity="${f.glowRatio >= 0.66 ? '0.95' : '0.25'}"/>
            </svg>
            <span class="forge-sleep-label">${escapeHtml(f.sleepLabel)}</span>
          </span>
          <span class="forge-scale-labels" aria-hidden="true">
            <span class="forge-scale-cold">Sönük</span>
            <span class="forge-scale-hot">Harlı</span>
          </span>
          <span class="forge-bar-wrap" aria-hidden="true" role="presentation">
            <span class="forge-bar-fill-track">
              <span class="forge-bar-fill" style="width:${pct}%;"></span>
            </span>
            <img class="forge-bar-frame" src="${imgSrc('images/dolmacubugu.png')}" data-orig-src="images/dolmacubugu.png" alt="" aria-hidden="true" role="presentation">
            <img class="forge-bar-knob" src="${imgSrc('images/dolgu_isareti.png')}" data-orig-src="images/dolgu_isareti.png" style="left:${knobLeft}%;" alt="" aria-hidden="true" role="presentation">
          </span>
          <span class="forge-meter-sheen" aria-hidden="true" role="presentation"></span>
          ${burstSparksHtml}
        </div>
      `;
    }

    /* Sahne Görseli Sol Alt Tekrar / Sıfırlama Düğmesi (Görsele Gömülü Antik Mühür Simgesi) */
    function renderSceneReplayBtnHtml(viewId) {
      return `
        <button type="button" class="scene-replay-btn no-print"
          aria-label="Sahneyi ve etkileşimleri başa al"
          title="Sahneyi başa al"
          onclick="event.stopPropagation(); resetCurrentScene(${viewId});">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" role="presentation" focusable="false">
            <path d="M4.2 12a7.8 7.8 0 1 0 2.4-5.6L4.2 8.6"/>
            <polyline points="4.2 4.4 4.2 8.6 8.4 8.6"/>
            <polygon points="12 10.4 13.6 12 12 13.6 10.4 12" fill="currentColor" stroke="none" opacity="0.72"/>
          </svg>
        </button>
      `;
    }

    function resetCurrentScene(viewId) {
      userActivatedAudio = true;
      clearIntroTimers();
      stopSpeech();
      hideGameToast();
      lastAutoSpokenView = null;

      // Açık modal pencere veya Sahne 6 tam harlanma mührü varsa temizle (DOM düğümünü silmeden gizle)
      const modalBd = document.getElementById('modal-backdrop');
      if (modalBd && modalBd.classList.contains('is-open') && typeof closeModal === 'function') {
        if (typeof modalCloseCallback !== 'undefined') modalCloseCallback = null;
        closeModal();
      }
      const g6Bd = document.getElementById('g6-stage-modal-backdrop');
      if (g6Bd && g6Bd.classList.contains('is-open') && typeof closeG6StageModal === 'function') {
        closeG6StageModal(false);
      }
      if (typeof hideG6FullBlazeCelebration === 'function') {
        hideG6FullBlazeCelebration();
      }

      // Daha önce tamamlanan sahne başa alınsa bile tamamlanma kaydı korunur
      isViewCompleted(viewId);

      const fresh = createInitialState();
      let resetAnnounceMsg = 'Sahne ve etkileşimler başa alındı.';
      if (viewId === 1) {
        state.viewedIntro = false;
      } else if (viewId === 2) {
        state.characterChosen = false;
      } else if (viewId === 3) {
        state.viewedCaveFront = false;
        view3NarrationDone = false;
      } else if (viewId === 4) {
        state.g4 = fresh.g4;
        if (typeof g4JustSolvedNodeId !== 'undefined') g4JustSolvedNodeId = null;
        if (typeof g4PrevSolvedNodeId !== 'undefined') g4PrevSolvedNodeId = null;
        if (typeof lastWheelFromIdx !== 'undefined') lastWheelFromIdx = -1;
        if (typeof g4PassedReturnAnim !== 'undefined') g4PassedReturnAnim = false;
      } else if (viewId === 5) {
        if (typeof g5SuppressCompleteBox !== 'undefined') g5SuppressCompleteBox = false;
        state.g5 = fresh.g5;
        if (typeof resetG5StoryState === 'function') resetG5StoryState();
      } else if (viewId === 6) {
        if (state.g6 && state.g6.mcqDone) {
          /* 2. aşama tamamlandıysa yalnızca 2. aşamayı başa al; 1. aşama korunsun */
          state.g6.mcqDone = false;
          state.g6.mcqAttempts = 0;
          state.g6.mcqFirstTryOk = null;
          state.g6.mcqWrongKeys = [];
          resetAnnounceMsg = '2. Aşama başa alındı.';
        } else {
          /* 1. aşama tamamlandıysa veya devam ediyorsa yalnızca 1. aşamayı başa al */
          state.g6.matched = {};
          state.g6.attempts = {};
          state.g6.firstTryOk = {};
          state.g6.selectedTile = null;
          state.g6.mcqAttempts = 0;
          state.g6.mcqFirstTryOk = null;
          state.g6.mcqWrongKeys = [];
          resetAnnounceMsg = '1. Aşama başa alındı.';
        }
        if (typeof activeG6ModalStage !== 'undefined') activeG6ModalStage = null;
        if (typeof g6ModalNotice !== 'undefined') g6ModalNotice = null;
      } else if (viewId === 8) {
        if (typeof g8SuppressCompleteBox !== 'undefined') g8SuppressCompleteBox = false;
        if (typeof g8AwakenResetTimer !== 'undefined' && g8AwakenResetTimer) { clearTimeout(g8AwakenResetTimer); g8AwakenResetTimer = null; }
        if (typeof g8SleepMood !== 'undefined') g8SleepMood = 'deep';
        state.g8 = fresh.g8;
      } else if (viewId === 9) {
        state.g9 = fresh.g9;
      }

      // Ocak har belirteci bu sahnenin başındaki harlanmış seviyesine sessizce geri dönsün
      if (viewId === 3 || viewId === 4 || viewId === 5 || viewId === 6) {
        lastRenderedForgeKey = null;
        lastRenderedForgeSteps = 0;
        suppressNextForgeSound = true;
      }

      // Mobil/dokunmatik cihazlarda sahne sıfırlanınca açık sanal klavyeyi kapat ve yeniden zorla açma
      try {
        if (document.activeElement && /^(input|textarea)$/i.test(document.activeElement.tagName || '')) {
          document.activeElement.blur();
        }
      } catch (e) { }

      persistState();
      isNavigatingView = true;
      try {
        renderCurrentView();
      } finally {
        isNavigatingView = false;
      }
      announce(resetAnnounceMsg);
    }

    function renderKopuzBadgeHtml(stringsCount) {
      const s1 = stringsCount >= 1 ? '#C7A76C' : '#CBD5E1';
      return `
        <span class="kopuz-badge">
          <img class="plaque-bg" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
          <svg width="26" height="18" viewBox="0 0 40 24" fill="none" aria-hidden="true" role="presentation" focusable="false">
            <ellipse cx="11" cy="12" rx="9" ry="7" fill="#7C4D2B" stroke="#4A2E19" stroke-width="1.5"/>
            <rect x="19" y="10" width="18" height="4" rx="1.5" fill="#7C4D2B" stroke="#4A2E19" stroke-width="1.2"/>
            <line x1="7" y1="10.5" x2="36" y2="10.5" stroke="${s1}" stroke-width="1.3"/>
            <line x1="7" y1="12.5" x2="36" y2="12.5" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="2 2"/>
            <line x1="7" y1="14" x2="36" y2="14" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="2 2"/>
          </svg>
          <span>Kopuz: İlk Tel Bağlandı (1 / 4)</span>
        </span>
      `;
    }

    function getWheelData() {
      return WHEEL_SET_1;
    }
    function getG5Data() {
      return G5_DATA[1];
    }

    /* ==========================================================================
       4. TAMAMLANMA VE KİLİT KONTROLLERİ
       ========================================================================== */
    function isViewCurrentlyCompleted(id) {
      switch (id) {
        case 1: return state.viewedIntro;
        case 2: return state.characterChosen;
        case 3: return state.viewedCaveFront;
        case 4: return state.g4.done;
        case 5: return Object.keys(state.g5.placed).length === getG5Data().cards.length;
        case 6: return Object.keys(state.g6.matched).length === G6_VERSES.length && state.g6.mcqDone;
        case 7: return state.viewedCinematic;
        case 8: return Object.keys(state.g8.placed).length === G8_CARDS.length;
        case 9: return countWords(state.g9.text) >= 3;
        default: return false;
      }
    }

    function isViewCompleted(id) {
      if (id >= 1 && id <= 9) {
        if (state.completedViews && state.completedViews[id]) return true;
        if (isViewCurrentlyCompleted(id)) {
          if (!state.completedViews) state.completedViews = {};
          state.completedViews[id] = true;
          return true;
        }
        return false;
      }
      if (id === 10) return isViewCompleted(9);
      if (id === 11) return isAllCompleted();
      return false;
    }

    function isAllCompleted() {
      return [1, 2, 3, 4, 5, 6, 7, 8, 9].every(id => isViewCompleted(id));
    }

    function isViewAccessible(id) {
      if (id < 1 || id > 11) return false;
      if (state.teacherUnlockAll) return true;
      return id <= Math.max(state.currentView || 1, state.maxUnlockedView || 1);
    }

    function unlockNextIfReady() {
      if (isViewCompleted(state.currentView) && state.currentView < 11) {
        if (state.maxUnlockedView < state.currentView + 1) {
          state.maxUnlockedView = state.currentView + 1;
        }
      }
      if (isAllCompleted() && !state.ebaCompletedSent) {
        state.ebaCompletedSent = true;
        state.hasCompletedOnce = true;
        ebaBridge.markCompleted();
      }
      updateEbaBadge();
      updateNavControls();
      persistState();
    }

    function updateEbaBadge() {
      const badge = document.getElementById('eba-completed-badge');
      if (badge) badge.hidden = true;
    }

    /* ---------- SABİT 16:9 ORANTILI SAHNE ÖLÇEKLEME VE TELEFON DİKEY YÖNELİM KİLİDİ ---------- */
    const BASE_STAGE_W = 1280;
    const BASE_STAGE_H = 720;
    let currentStageScale = 1;
    let isOrientationLocked = false;
    let responsiveRafId = null;
    let lastIdleVpW = 0;
    let lastIdleVpH = 0;

    function isPhonePortrait() {
      const vw = window.innerWidth || document.documentElement.clientWidth || 0;
      const vh = window.innerHeight || document.documentElement.clientHeight || 0;
      const activeTag = document.activeElement && document.activeElement.tagName
        ? document.activeElement.tagName.toLowerCase()
        : '';
      // Android telefonlarda yatay konumda sanal klavye açılınca yükseklik küçülse bile dikey kilide düşme
      if ((activeTag === 'input' || activeTag === 'textarea') && lastIdleVpW > lastIdleVpH && Math.abs(vw - lastIdleVpW) < 48) {
        return false;
      }
      const isPortrait = window.matchMedia
        ? (window.matchMedia('(orientation: portrait)').matches || vh > vw)
        : (vh > vw);
      if (!isPortrait) return false;

      const shortSide = Math.min(vw, vh);
      const longSide = Math.max(vw, vh);
      const isCoarse = window.matchMedia
        ? (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(hover: none)').matches)
        : false;
      const hasTouch = ('ontouchstart' in window) || ((navigator.maxTouchPoints || 0) > 0);
      const isPhoneUA = /Android.*Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini|IEMobile/i.test(navigator.userAgent || '');

      return shortSide <= 540 && longSide <= 1000 && (isPhoneUA || isCoarse || hasTouch || vw <= 520);
    }

    function updateOrientationLock() {
      const shouldLock = isPhonePortrait();
      const overlay = document.getElementById('orientation-lock-overlay');
      const viewport = document.getElementById('game-viewport');
      const card = document.getElementById('orientation-lock-card');
      if (!overlay || !viewport) return false;

      const changed = shouldLock !== isOrientationLocked;
      isOrientationLocked = shouldLock;

      if (shouldLock) {
        overlay.hidden = false;
        overlay.classList.add('is-active');
        overlay.setAttribute('aria-hidden', 'false');
        overlay.inert = false;

        viewport.classList.add('is-orientation-locked');
        viewport.setAttribute('aria-hidden', 'true');
        viewport.inert = true;

        if (changed) {
          try { stopSpeech(); } catch (e) { }
          try { stopIntroKopuzBgm(); } catch (e) { }
          try { stopCaveSheepAmbience(); } catch (e) { }
          try { if (typeof stopG4FireAndBreathAmbience === 'function') stopG4FireAndBreathAmbience(); } catch (e) { }
          try { if (typeof stopDawnAmbience === 'function') stopDawnAmbience(); } catch (e) { }
          announce('Lütfen telefonu yatay çevir.', true);
          if (card && typeof card.focus === 'function') {
            setTimeout(() => { if (isOrientationLocked) card.focus({ preventScroll: true }); }, 40);
          }
        }
        return true;
      }

      overlay.classList.remove('is-active');
      overlay.hidden = true;
      overlay.setAttribute('aria-hidden', 'true');
      overlay.inert = true;

      viewport.classList.remove('is-orientation-locked');
      viewport.setAttribute('aria-hidden', 'false');
      viewport.inert = false;

      if (changed) {
        announce('Yatay ekran algılandı, oyun hazır.', false);
        focusSafe('#scene-heading', '#main-stage');
      }
      return false;
    }

    function updateResponsiveStage() {
      const locked = updateOrientationLock();
      if (locked) return;

      const viewport = document.getElementById('game-viewport');
      const stageEl = document.getElementById('game-stage');
      if (!viewport || !stageEl) return;

      const vv = window.visualViewport;
      const rect = viewport.getBoundingClientRect();
      const activeTag = document.activeElement && document.activeElement.tagName
        ? document.activeElement.tagName.toLowerCase()
        : '';
      const isTypingFocus = (activeTag === 'input' || activeTag === 'textarea');
      const cinemaFs = document.documentElement.getAttribute('data-cinema-fs') === '1';

      const candW = [rect.width, window.innerWidth, document.documentElement.clientWidth];
      const candH = [rect.height, window.innerHeight, document.documentElement.clientHeight];
      if (vv && vv.width > 0 && vv.height > 0 && (!vv.scale || vv.scale <= 1.05)) {
        candW.push(vv.width);
      }
      const validW = candW.filter(v => typeof v === 'number' && v > 0);
      const validH = candH.filter(v => typeof v === 'number' && v > 0);
      const vpW = validW.length ? (cinemaFs ? Math.max(...validW) : Math.min(...validW)) : BASE_STAGE_W;
      let rawH = validH.length ? (cinemaFs ? Math.max(...validH) : Math.min(...validH)) : BASE_STAGE_H;

      // iOS (visualViewport küçülür) ve Android (window.innerHeight küçülür) sanal klavye algılaması
      const iosKbOpen = isTypingFocus && Boolean(vv && window.innerHeight > 0 && vv.height < window.innerHeight * 0.78);
      const androidKbOpen = isTypingFocus && lastIdleVpH > 0 && Math.abs(vpW - lastIdleVpW) < 48 && rawH < lastIdleVpH * 0.78;
      const keyboardLikelyOpen = iosKbOpen || androidKbOpen;

      if (!keyboardLikelyOpen && vv && vv.height > 0 && (!vv.scale || vv.scale <= 1.05)) {
        rawH = cinemaFs ? Math.max(rawH, vv.height) : Math.min(rawH, vv.height);
      }
      if (!isTypingFocus) {
        lastIdleVpW = vpW;
        lastIdleVpH = rawH;
      }
      const vpH = (androidKbOpen && lastIdleVpH > rawH) ? lastIdleVpH : rawH;

      stageEl.style.width = `${BASE_STAGE_W}px`;
      stageEl.style.height = `${BASE_STAGE_H}px`;

      const scale = Math.min(vpW / BASE_STAGE_W, vpH / BASE_STAGE_H);
      currentStageScale = Math.max(0.15, Number(scale.toFixed(4)));

      const uaStr = (navigator && navigator.userAgent) ? navigator.userAgent : '';
      const isMobileOrTabletUa = /Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(uaStr);
      const useCrispCssZoom = !isMobileOrTabletUa
        && typeof window.chrome !== 'undefined'
        && typeof CSS !== 'undefined'
        && typeof CSS.supports === 'function'
        && CSS.supports('zoom', '1.25');

      if (useCrispCssZoom) {
        viewport.setAttribute('data-scale-mode', 'zoom');
        stageEl.style.left = '';
        stageEl.style.top = '';
        stageEl.style.transform = 'none';
        stageEl.style.zoom = String(currentStageScale);
      } else {
        viewport.removeAttribute('data-scale-mode');
        stageEl.style.zoom = '';
        const scaledW = BASE_STAGE_W * currentStageScale;
        const scaledH = BASE_STAGE_H * currentStageScale;
        const offsetX = Math.round((vpW - scaledW) / 2);
        const offsetY = Math.round((vpH - scaledH) / 2);
        stageEl.style.left = `${offsetX}px`;
        stageEl.style.top = `${offsetY}px`;
        stageEl.style.transform = `scale(${currentStageScale})`;
      }

      if (window.scrollX !== 0 || window.scrollY !== 0) {
        try { window.scrollTo(0, 0); } catch (e) { }
      }

      positionSideNavButtons();
    }

    function scheduleResponsiveSync() {
      if (responsiveRafId !== null) cancelAnimationFrame(responsiveRafId);
      responsiveRafId = requestAnimationFrame(() => {
        responsiveRafId = null;
        updateResponsiveStage();
      });
    }

    function positionSideNavButtons() {
      const prevBtn = document.getElementById('btn-prev');
      const nextBtn = document.getElementById('btn-next');
      const stage = document.getElementById('main-stage');
      const gameStage = document.getElementById('game-stage');
      if (!prevBtn || !nextBtn || !stage || !gameStage) return;

      let target = null;
      if (state.currentView === 5) {
        target = stage.querySelector('.s5-board-showcase') || stage.querySelector('.zayifyer-workspace') || stage.querySelector('.split-workspace');
      } else if (state.currentView === 6) {
        target = stage.querySelector('.g6-hero-shell') || stage.querySelector('.hearth-stage-shell');
      } else if (state.currentView === 4) {
        target = stage.querySelector('.scene-showcase') || stage.querySelector('.wheel-layout');
      } else if (state.currentView === 8) {
        target = stage.querySelector('.s8-board-showcase') || stage.querySelector('.oguz-gates-grid');
      } else if (state.currentView === 9) {
        target = stage.querySelector('.scene-showcase') || stage.querySelector('.paper-card');
      } else if (state.currentView === 10) {
        target = stage.querySelector('.s10-board-showcase') || stage.querySelector('.journal-page');
      } else if (state.currentView === 11) {
        target = stage.querySelector('.s11-board-showcase') || stage.querySelector('.congrats-panel');
      } else {
        target = stage.querySelector('.scene-showcase') || stage.querySelector('.scene-hero');
      }
      if (!target) target = stage;

      const rect = target.getBoundingClientRect();
      const stageRect = gameStage.getBoundingClientRect();
      if (!rect.width && !rect.height) return;

      const s = (stageRect.width > 0) ? (stageRect.width / BASE_STAGE_W) : (currentStageScale || 1);
      const gap = 10;
      const prevW = prevBtn.offsetWidth || 112;
      const nextW = nextBtn.offsetWidth || 56;

      const relLeft = (rect.left - stageRect.left) / s;
      const relRight = (rect.right - stageRect.left) / s;
      const rawCenterY = ((rect.top + rect.height / 2) - stageRect.top) / s;
      const relCenterY = Math.max(106, Math.min(BASE_STAGE_H - 60, rawCenterY));

      const prevLeft = Math.max(8, relLeft - prevW - gap);
      const nextLeft = Math.min(BASE_STAGE_W - nextW - 8, relRight + gap);

      prevBtn.style.top = `${Math.round(relCenterY)}px`;
      prevBtn.style.left = `${Math.round(prevLeft)}px`;
      prevBtn.style.right = 'auto';

      nextBtn.style.top = `${Math.round(relCenterY)}px`;
      nextBtn.style.left = `${Math.round(nextLeft)}px`;
      nextBtn.style.right = 'auto';
    }

    function updateNavControls() {
      const header = document.getElementById('eba-header');
      if (header) header.hidden = false;
      const stage = document.getElementById('main-stage');
      if (stage) stage.classList.remove('is-platform');
      const titleEl = document.getElementById('eba-header-title');
      if (titleEl) {
        titleEl.textContent = '';
      }
      const prevBtn = document.getElementById('btn-prev');
      const nextBtn = document.getElementById('btn-next');
      if (prevBtn) {
        prevBtn.hidden = state.currentView <= 1;
        prevBtn.removeAttribute('disabled');
      }
      const hideNextOnView = true;
      if (nextBtn) {
        nextBtn.hidden = hideNextOnView;
        nextBtn.removeAttribute('disabled');
      }
      renderDrawerNav();
      updateAudioToggleButton();
      scheduleResponsiveSync();
      setTimeout(scheduleResponsiveSync, 90);
    }

    /* Görünüm 2 -> Görünüm 3 yolculuk ve zaman geçişi için rüzgâr, adım, kanat sesi ve kopuz yolculuk atmosferi */
    let journeyAudioCtx = null;
    let journeyMasterGain = null;
    let journeyAudioStopTimer = null;
    let journeyActiveNodes = [];

    function primeJourneyAudioContext() {
      if (!state.a11y.voiceEnabled) return;
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        journeyAudioCtx = ctx;
        // iOS / Safari üzerinde setTimeout sonrası ses kilidini açık tutmak için 1 örneklik sessiz uyandırma
        const silentBuf = journeyAudioCtx.createBuffer(1, 1, journeyAudioCtx.sampleRate);
        const src = journeyAudioCtx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(journeyAudioCtx.destination);
        src.start(0);
      } catch (e) { }
    }

    function stopJourneyTransitionAudio(immediate = false) {
      if (journeyAudioStopTimer) {
        clearTimeout(journeyAudioStopTimer);
        journeyAudioStopTimer = null;
      }
      const nodesToStop = journeyActiveNodes.slice();
      journeyActiveNodes = [];
      const mg = journeyMasterGain;
      journeyMasterGain = null;
      if (mg && journeyAudioCtx && journeyAudioCtx.state !== 'closed') {
        try {
          const now = journeyAudioCtx.currentTime;
          const fadeSec = immediate ? 0.04 : 0.32;
          mg.gain.cancelScheduledValues(now);
          mg.gain.setValueAtTime(Math.max(0.0001, mg.gain.value || 0.0001), now);
          mg.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);
          setTimeout(() => {
            nodesToStop.forEach(n => { try { n.stop(); } catch (e) { } try { n.disconnect(); } catch (e) { } });
            try { mg.disconnect(); } catch (e) { }
          }, Math.round((fadeSec + 0.08) * 1000));
        } catch (e) {
          nodesToStop.forEach(n => { try { n.stop(); } catch (err) { } });
        }
      } else {
        nodesToStop.forEach(n => { try { n.stop(); } catch (e) { } });
      }
    }

    function createPinkNoiseBuffer(ctx, durationSec) {
      const len = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const out = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        out[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11));
        b6 = white * 0.115926;
      }
      return buf;
    }

    function playJourneyTransitionTone(shortMode = false) {
      if (!state.a11y.voiceEnabled || !userActivatedAudio) return;
      stopJourneyTransitionAudio(true);
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        journeyAudioCtx = ctx;

        const totalDur = shortMode ? 1.85 : 6.6;
        const now = ctx.currentTime + 0.02;

        // Dengeli ses seviyesi için ana kazanç + yumuşak kompresör
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-16, now);
        comp.knee.setValueAtTime(18, now);
        comp.ratio.setValueAtTime(3.2, now);
        comp.attack.setValueAtTime(0.02, now);
        comp.release.setValueAtTime(0.25, now);

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.linearRampToValueAtTime(0.92, now + 0.28);
        master.gain.setValueAtTime(0.92, now + totalDur - 0.85);
        master.gain.exponentialRampToValueAtTime(0.0001, now + totalDur);

        master.connect(comp);
        comp.connect(ctx.destination);
        journeyMasterGain = master;

        const pinkBuf = createPinkNoiseBuffer(ctx, totalDur + 0.25);

        // 1. KATMAN: Bozkır ve dağ geçidi rüzgârı (iki dalgalı uğultu)
        const windBed = ctx.createBufferSource();
        windBed.buffer = pinkBuf;
        const windLP = ctx.createBiquadFilter();
        windLP.type = 'bandpass';
        windLP.Q.setValueAtTime(1.15, now);
        if (shortMode) {
          windLP.frequency.setValueAtTime(210, now);
          windLP.frequency.exponentialRampToValueAtTime(520, now + 0.85);
          windLP.frequency.exponentialRampToValueAtTime(220, now + totalDur);
        } else {
          windLP.frequency.setValueAtTime(190, now);
          windLP.frequency.exponentialRampToValueAtTime(460, now + 1.55);
          windLP.frequency.exponentialRampToValueAtTime(270, now + 2.95);
          windLP.frequency.exponentialRampToValueAtTime(590, now + 4.35);
          windLP.frequency.exponentialRampToValueAtTime(310, now + 5.55);
          windLP.frequency.exponentialRampToValueAtTime(175, now + totalDur);
        }

        const windBedGain = ctx.createGain();
        windBedGain.gain.setValueAtTime(0.0001, now);
        if (shortMode) {
          windBedGain.gain.linearRampToValueAtTime(0.32, now + 0.45);
          windBedGain.gain.exponentialRampToValueAtTime(0.0002, now + totalDur);
        } else {
          windBedGain.gain.linearRampToValueAtTime(0.28, now + 1.15);
          windBedGain.gain.linearRampToValueAtTime(0.21, now + 2.55);
          windBedGain.gain.linearRampToValueAtTime(0.36, now + 4.15);
          windBedGain.gain.linearRampToValueAtTime(0.20, now + 5.45);
          windBedGain.gain.exponentialRampToValueAtTime(0.0002, now + totalDur);
        }
        windBed.connect(windLP);
        windLP.connect(windBedGain);
        windBedGain.connect(master);
        windBed.start(now);
        windBed.stop(now + totalDur + 0.05);
        journeyActiveNodes.push(windBed);

        // 2. KATMAN: Yüksek dağ esintisi / kayalık rüzgâr ıslığı
        const whistleSrc = ctx.createBufferSource();
        whistleSrc.buffer = pinkBuf;
        const whistleBP = ctx.createBiquadFilter();
        whistleBP.type = 'bandpass';
        whistleBP.Q.setValueAtTime(4.2, now);
        if (shortMode) {
          whistleBP.frequency.setValueAtTime(640, now);
          whistleBP.frequency.exponentialRampToValueAtTime(1180, now + 0.9);
          whistleBP.frequency.exponentialRampToValueAtTime(600, now + totalDur);
        } else {
          whistleBP.frequency.setValueAtTime(580, now);
          whistleBP.frequency.exponentialRampToValueAtTime(1060, now + 1.75);
          whistleBP.frequency.exponentialRampToValueAtTime(720, now + 3.05);
          whistleBP.frequency.exponentialRampToValueAtTime(1340, now + 4.45);
          whistleBP.frequency.exponentialRampToValueAtTime(610, now + totalDur);
        }

        const whistleGain = ctx.createGain();
        whistleGain.gain.setValueAtTime(0.0001, now);
        if (shortMode) {
          whistleGain.gain.linearRampToValueAtTime(0.095, now + 0.65);
          whistleGain.gain.exponentialRampToValueAtTime(0.0002, now + totalDur);
        } else {
          whistleGain.gain.linearRampToValueAtTime(0.085, now + 1.5);
          whistleGain.gain.linearRampToValueAtTime(0.045, now + 2.85);
          whistleGain.gain.linearRampToValueAtTime(0.115, now + 4.35);
          whistleGain.gain.linearRampToValueAtTime(0.05, now + 5.6);
          whistleGain.gain.exponentialRampToValueAtTime(0.0002, now + totalDur);
        }
        whistleSrc.connect(whistleBP);
        whistleBP.connect(whistleGain);
        whistleGain.connect(master);
        whistleSrc.start(now);
        whistleSrc.stop(now + totalDur + 0.05);
        journeyActiveNodes.push(whistleSrc);

        // 3. KATMAN: Derin bozkır uğultusu (sıcak alt frekans tabanı)
        const rumbleSrc = ctx.createBufferSource();
        rumbleSrc.buffer = pinkBuf;
        const rumbleLP = ctx.createBiquadFilter();
        rumbleLP.type = 'lowpass';
        rumbleLP.frequency.setValueAtTime(135, now);
        const rumbleGain = ctx.createGain();
        rumbleGain.gain.setValueAtTime(0.0001, now);
        rumbleGain.gain.linearRampToValueAtTime(0.18, now + 0.8);
        rumbleGain.gain.setValueAtTime(0.16, now + Math.max(0.9, totalDur - 1.1));
        rumbleGain.gain.exponentialRampToValueAtTime(0.0002, now + totalDur);
        rumbleSrc.connect(rumbleLP);
        rumbleLP.connect(rumbleGain);
        rumbleGain.connect(master);
        rumbleSrc.start(now);
        rumbleSrc.stop(now + totalDur + 0.05);
        journeyActiveNodes.push(rumbleSrc);

        if (!shortMode) {
          // 4. KATMAN: Toprak ve kayalık patika üzerinde yürüyüş adımları (obadan mağaraya ritim)
          const stepBuf = createPinkNoiseBuffer(ctx, 0.14);
          const stepTimes = [0.55, 1.01, 1.46, 1.92, 2.38, 2.85, 3.32, 3.79, 4.27, 4.76, 5.26];
          stepTimes.forEach((offset, idx) => {
            const t = now + offset;
            const progress = idx / (stepTimes.length - 1);
            const envVol = progress < 0.18 ? 0.65 + progress * 2 : (progress > 0.78 ? Math.max(0.35, 1 - (progress - 0.78) * 2.5) : 1);

            // Yumuşak ayak basışı (toprak tok sesi)
            const thud = ctx.createBufferSource();
            thud.buffer = stepBuf;
            const thudLP = ctx.createBiquadFilter();
            thudLP.type = 'lowpass';
            thudLP.frequency.setValueAtTime(155 + progress * 45, t);
            const thudG = ctx.createGain();
            thudG.gain.setValueAtTime(0.0001, t);
            thudG.gain.linearRampToValueAtTime(0.14 * envVol, t + 0.014);
            thudG.gain.exponentialRampToValueAtTime(0.0002, t + 0.095);
            thud.connect(thudLP);
            thudLP.connect(thudG);
            thudG.connect(master);
            thud.start(t);
            thud.stop(t + 0.11);
            journeyActiveNodes.push(thud);

            // Hafif çakıl / toprak hışırtısı (mağaraya yaklaştıkça biraz daha taşlı tını)
            const crunch = ctx.createBufferSource();
            crunch.buffer = stepBuf;
            const crunchBP = ctx.createBiquadFilter();
            crunchBP.type = 'bandpass';
            crunchBP.frequency.setValueAtTime(1050 + progress * 550, t);
            crunchBP.Q.setValueAtTime(1.8, t);
            const crunchG = ctx.createGain();
            crunchG.gain.setValueAtTime(0.0001, t + 0.01);
            crunchG.gain.linearRampToValueAtTime(0.055 * envVol, t + 0.028);
            crunchG.gain.exponentialRampToValueAtTime(0.0002, t + 0.088);
            crunch.connect(crunchBP);
            crunchBP.connect(crunchG);
            crunchG.connect(master);
            crunch.start(t + 0.008);
            crunch.stop(t + 0.105);
            journeyActiveNodes.push(crunch);
          });

          // 5. KATMAN: Önden uçan Zümrüdüanka'nın yumuşak kanat esintisi
          const wingBuf = createPinkNoiseBuffer(ctx, 0.36);
          [1.65, 1.84, 3.88, 4.08].forEach((offset, idx) => {
            const t = now + offset;
            const ws = ctx.createBufferSource();
            ws.buffer = wingBuf;
            const wbp = ctx.createBiquadFilter();
            wbp.type = 'bandpass';
            wbp.Q.setValueAtTime(2.2, t);
            wbp.frequency.setValueAtTime(340, t);
            wbp.frequency.exponentialRampToValueAtTime(idx % 2 === 0 ? 780 : 650, t + 0.12);
            wbp.frequency.exponentialRampToValueAtTime(280, t + 0.28);
            const wg = ctx.createGain();
            wg.gain.setValueAtTime(0.0001, t);
            wg.gain.linearRampToValueAtTime(0.11, t + 0.07);
            wg.gain.exponentialRampToValueAtTime(0.0002, t + 0.29);
            ws.connect(wbp);
            wbp.connect(wg);
            wg.connect(master);
            ws.start(t);
            ws.stop(t + 0.32);
            journeyActiveNodes.push(ws);
          });

          // 6. KATMAN: Oğuz kopuzundan hafif yolculuk tınısı (Re3 - La3 - Sol3 - Fa3 - Mi3 - Re3)
          const kopuzNotes = [
            { t: 0.25, f: 146.83, d: 1.5, v: 0.06 },
            { t: 1.25, f: 220.00, d: 1.35, v: 0.052 },
            { t: 2.35, f: 196.00, d: 1.25, v: 0.048 },
            { t: 3.45, f: 174.61, d: 1.25, v: 0.046 },
            { t: 4.50, f: 164.81, d: 1.15, v: 0.042 },
            { t: 5.35, f: 146.83, d: 1.2, v: 0.05 }
          ];
          kopuzNotes.forEach(note => {
            const nt = now + note.t;
            const osc = ctx.createOscillator();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(note.f, nt);
            const lp = ctx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.setValueAtTime(1100, nt);
            lp.frequency.exponentialRampToValueAtTime(340, nt + note.d);
            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, nt);
            g.gain.linearRampToValueAtTime(note.v, nt + 0.025);
            g.gain.exponentialRampToValueAtTime(0.0002, nt + note.d);
            osc.connect(lp);
            lp.connect(g);
            g.connect(master);
            osc.start(nt);
            osc.stop(nt + note.d + 0.05);
            journeyActiveNodes.push(osc);
          });
        }

        journeyAudioStopTimer = setTimeout(() => {
          journeyAudioStopTimer = null;
          journeyActiveNodes = [];
          if (journeyMasterGain === master) journeyMasterGain = null;
          try { master.disconnect(); comp.disconnect(); } catch (e) { }
        }, Math.round((totalDur + 0.25) * 1000));
      } catch (e) { }
    }

    function finishJourneyTransitionImmediately() {
      const cb = journeyTransitionCallback;
      if (journeyTransitionTimer1) { clearTimeout(journeyTransitionTimer1); journeyTransitionTimer1 = null; }
      if (journeyTransitionTimer2) { clearTimeout(journeyTransitionTimer2); journeyTransitionTimer2 = null; }
      journeyTransitionCallback = null;
      stopJourneyTransitionAudio(false);
      const overlay = document.getElementById('journey-transition-overlay');
      if (overlay) {
        overlay.classList.remove('is-active', 'is-leaving');
        overlay.hidden = true;
      }
      setJourneyTransitionA11yLock(false);
      if (cb) cb(true);
    }

    let isNavigatingView = false;

    function performGoToViewImmediate(id, withArriveEffect = false) {
      lastAutoSpokenView = null;
      lastSingleSpeech = null;
      lastRenderedForgeKey = null;
      lastRenderedForgeSteps = 0;
      isNavigatingView = true;
      state.currentView = id;
      if (id > state.maxUnlockedView) state.maxUnlockedView = id;
      persistState();
      renderCurrentView();
      isNavigatingView = false;
      if (withArriveEffect) {
        const sc = document.querySelector('#main-stage .scene-showcase');
        if (sc && !state.a11y.reducedMotion) sc.classList.add('is-arriving');
      }
      window.scrollTo({ top: 0, behavior: state.a11y.reducedMotion ? 'auto' : 'smooth' });
      const headingEl = document.getElementById('scene-heading');
      const headingTxt = headingEl ? headingEl.textContent.trim() : '';
      const viewObj = VIEWS[id - 1];
      if (viewObj) {
        document.title = `${viewObj.label} · Kaf Dağı Yolcuları`;
        // Seslendirmeli sahnelerde karakterler zaten konuşurken ekran okuyucuya ikinci kez sahne metni okutma
        const hasVoiceScene = [1, 2, 3, 5, 6, 7, 8, 9, 10].includes(id);
        if (!state.a11y.voiceEnabled || !hasVoiceScene) {
          announce(`${viewObj.label} sahnesine geçildi. ${headingTxt}`, false);
        }
      }
      focusSafe('#scene-heading', '#main-stage');
    }

    function goToView(id, skipTransition = false) {
      if (id < 1 || id > 11) return;
      if (!isViewAccessible(id)) {
        announce('Önce bu sahnedeki görevi tamamlamanız gerekiyor.', true);
        return;
      }
      const prevView = state.currentView;
      if (typeof g5SuppressCompleteBox !== 'undefined') g5SuppressCompleteBox = false;
      if (typeof g8SuppressCompleteBox !== 'undefined') g8SuppressCompleteBox = false;
      clearIntroTimers();
      stopSpeech();

      // Karakter seçiminden (Görünüm 2) İlk Engel: Tepegöz'ün Mağarası'na (Görünüm 3) geçerken
      // mekan ve zaman değişimini hissettiren yolculuk geçiş efekti oynatılır
      if (!skipTransition && prevView === 2 && id === 3 && !state.a11y.reducedMotion) {
        const overlay = document.getElementById('journey-transition-overlay');
        const cap = document.getElementById('jt-caption-text');
        if (overlay) {
          stopIntroKopuzBgm(true);
          const heroName = state.character === 'bengu' ? 'Bengü ve Ayaz' : 'Ayaz ve Bengü';
          if (cap) cap.textContent = `${heroName} yola koyulur… Oba geride kalır, zaman akarken Tepegöz’ün mağarasına varırlar.`;
          const miniBengu = document.getElementById('jt-mini-bengu');
          const miniAyaz = document.getElementById('jt-mini-ayaz');
          if (miniBengu && miniAyaz) {
            miniBengu.classList.toggle('is-lead', state.character === 'bengu');
            miniAyaz.classList.toggle('is-lead', state.character === 'ayaz');
          }
          const heroBengu = document.getElementById('jt-hero-bengu');
          const heroAyaz = document.getElementById('jt-hero-ayaz');
          if (heroBengu && heroAyaz) {
            heroBengu.classList.toggle('is-lead', state.character === 'bengu');
            heroAyaz.classList.toggle('is-lead', state.character === 'ayaz');
          }
          overlay.hidden = false;
          setJourneyTransitionA11yLock(true);
          hydrateEmbeddedImages(overlay);
          overlay.classList.remove('is-active', 'is-leaving');
          void overlay.offsetWidth;
          overlay.classList.add('is-active');
          playJourneyTransitionTone();

          let switched = false;
          const switchNow = (instantSkip) => {
            if (!switched) {
              switched = true;
              setJourneyTransitionA11yLock(false);
              performGoToViewImmediate(3, !instantSkip);
            }
          };
          journeyTransitionCallback = switchNow;

          journeyTransitionTimer1 = setTimeout(() => {
            overlay.classList.add('is-leaving');
            switchNow(false);
            if (typeof syncStoryFlowBgm === 'function') syncStoryFlowBgm();
            journeyTransitionTimer2 = setTimeout(() => {
              journeyTransitionCallback = null;
              overlay.classList.remove('is-active', 'is-leaving');
              overlay.hidden = true;
              if (typeof syncStoryFlowBgm === 'function') syncStoryFlowBgm();
            }, 980);
          }, 6650);
          return;
        }
      }

      if (!skipTransition && prevView === 2 && id === 3 && state.a11y.reducedMotion) {
        playJourneyTransitionTone(true);
      }

      performGoToViewImmediate(id, false);
    }

