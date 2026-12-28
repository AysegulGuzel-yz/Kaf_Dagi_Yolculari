    /* ---------- GÖRÜNÜM 6: ATEŞİ HARLA (2 AŞAMALI MODAL PENCERELİ OCAK SAHNESİ) ---------- */
    let activeG6ModalStage = null; // null | 1 | 2
    let g6ModalNotice = null;      // { type: 'hint' | 'reveal' | 'success', title, text }

    function renderView6(stage) {
      const matchedCount = Object.keys(state.g6.matched).length;
      const allMatched = matchedCount === G6_VERSES.length;
      const heatLevel = matchedCount + (state.g6.mcqDone ? 1 : 0);
      const forgeHtml = renderForgeMeterHtml();

      stage.innerHTML = `
        <h1 id="scene-heading" class="sr-only" tabindex="-1">Ateşi Harla · İki aşamalı görevi tamamlayınız.</h1>
        ${forgeHtml}

        <section class="g6-hero-shell" aria-label="Ateşi Harla ocak başı sahnesi ve aşama kartları">
          <img class="g6-board-bg" src="${imgSrc('images/sahne06_ilkekran.jpg')}" data-orig-src="images/sahne06_ilkekran.jpg" alt="" aria-hidden="true" role="presentation">

          <figure class="g6-hearth-showcase" data-heat="${heatLevel}" role="presentation">
            <div class="hearth-glow-overlay" data-level="${heatLevel}" aria-hidden="true" role="presentation"></div>
            <div class="hearth-sparks" aria-hidden="true" role="presentation">
              <span class="hearth-spark" style="left:32%; width:5px; height:5px; --dur:4.2s; --delay:0.2s; --dx:-12px;"></span>
              <span class="hearth-spark" style="left:44%; width:6px; height:6px; --dur:3.8s; --delay:1.1s; --dx:10px;"></span>
              <span class="hearth-spark" style="left:52%; width:4px; height:4px; --dur:4.9s; --delay:0.6s; --dx:-8px;"></span>
              <span class="hearth-spark" style="left:60%; width:6px; height:6px; --dur:4.1s; --delay:2.0s; --dx:14px;"></span>
              <span class="hearth-spark" style="left:38%; width:4px; height:4px; --dur:5.2s; --delay:2.7s; --dx:-6px;"></span>
              <span class="hearth-spark" style="left:66%; width:5px; height:5px; --dur:4.5s; --delay:1.6s; --dx:12px;"></span>
              <span class="hearth-spark" style="left:48%; width:5px; height:5px; --dur:3.6s; --delay:3.1s; --dx:-10px;"></span>
            </div>
            ${state.g6.mcqDone ? `
              <div class="g6-complete-overlay">
                <span class="g6-complete-text">Ocak harlandı, Tepegöz derin uykuya daldı!</span>
                ${renderPlaqueModalBtn('Derin Uyku sahnesine geç', 'goToView(7)', 'is-modal-primary', 'btn-g6-next')}
              </div>
            ` : ''}
          </figure>

          <div class="g6-stages-grid" role="group" aria-label="Ateşi Harla aşamaları">
            <article class="g6-stage-card ${allMatched ? 'is-done' : 'is-ready'}">
              <div class="g6-stage-card-top">
                <h2 class="g6-stage-title">1. Aşama - İmge Eşleştirme</h2>
              </div>
              <div class="g6-stage-card-body">
                <div class="g6-stage-parchment">
                  <img class="g5-modal-text-frame-bg" src="${imgSrc('images/yazialanikare.png')}" data-orig-src="images/yazialanikare.png" alt="" aria-hidden="true" role="presentation">
                  <p class="g6-stage-desc">Faruk Nafiz Çamlıbel’in San’at şiirinden alınan 4 dizeyi okurda uyandırdığı anlamla eşleştirin.</p>
                </div>
              </div>
              <div class="g6-stage-actions">
                ${renderPlaqueModalBtn(allMatched ? '1. Aşamayı İncele' : '1. Aşamayı Aç', 'openG6StageModal(1)', 'is-g6-stage-btn', 'btn-g6-open-1')}
              </div>
            </article>

            <article class="g6-stage-card ${state.g6.mcqDone ? 'is-done' : (allMatched ? 'is-ready' : 'is-locked')}">
              <div class="g6-stage-card-top">
                <h2 class="g6-stage-title">2. Aşama - Sembol Yorumu</h2>
              </div>
              <div class="g6-stage-card-body">
                <div class="g6-stage-parchment">
                  <img class="g5-modal-text-frame-bg" src="${imgSrc('images/yazialanikare.png')}" data-orig-src="images/yazialanikare.png" alt="" aria-hidden="true" role="presentation">
                  <p class="g6-stage-desc">Şiirdeki “sen” ve “biz” karşıtlığının neyi sembolize ettiğini yorumlayarak ateşi tam harlayın.</p>
                </div>
              </div>
              <div class="g6-stage-actions">
                ${renderPlaqueModalBtn(state.g6.mcqDone ? '2. Aşamayı İncele' : (allMatched ? '2. Aşamayı Aç' : 'Önce 1. Aşamayı Bitir'), 'openG6StageModal(2)', 'is-g6-stage-btn', 'btn-g6-open-2', !allMatched)}
              </div>
            </article>
          </div>
          ${renderSceneReplayBtnHtml(6)}
        </section>
      `;

      if (activeG6ModalStage) {
        renderG6StageModalContent(activeG6ModalStage);
        syncG6ModalForgeMeter(forgeHtml);
      }

      if (state.g6.mcqDone) {
        setDockFeedback('Ateş Tam Harlandı', 'Mağara ocağın sıcağıyla doldu, Tepegöz derin uykuya daldı. “Derin Uyku” sahnesine geçebilirsiniz.', 'correct');
      } else if (allMatched) {
        setDockFeedback('Son Kor', '2. Aşama penceresini açarak sembol sorusunu yanıtlayınız.', 'neutral');
      } else {
        setDockFeedback('Ateşi Harla', '1. Aşama penceresini açarak dize ve anlam eşleştirmesini tamamlayınız.', 'neutral');
      }
      if (typeof startG4FireAndBreathAmbience === 'function') {
        startG4FireAndBreathAmbience();
      }
      if (lastAutoSpokenView !== 6) {
        lastAutoSpokenView = 6;
        speakAs('dede', 'Ateşi odun değil, söz harlar. Faruk Nafiz’in San’at şiirini hatırlayın. Her dizenin okurun zihninde uyandırdığı anlamı bulun; her doğru söz ateşe bir kor katar.');
      }
    }

    let g6AmberPulseTimer = null;

    function triggerG6AmberGlowPulse(stepLevel = 1) {
      if (state.a11y && state.a11y.reducedMotion) return;
      const stageRoot = document.getElementById('game-stage');
      if (!stageRoot) return;
      let pulseEl = document.getElementById('g6-amber-pulse-overlay');
      if (!pulseEl) {
        pulseEl = document.createElement('div');
        pulseEl.id = 'g6-amber-pulse-overlay';
        pulseEl.className = 'g6-amber-pulse-overlay';
        pulseEl.setAttribute('aria-hidden', 'true');
        stageRoot.appendChild(pulseEl);
      }
      const strengths = [0.74, 0.85, 0.96, 1.08, 1.22];
      const clampedIdx = Math.max(0, Math.min(strengths.length - 1, (stepLevel || 1) - 1));
      pulseEl.style.setProperty('--amber-pulse-strength', String(strengths[clampedIdx]));
      pulseEl.classList.remove('is-pulsing');
      void pulseEl.offsetWidth;
      pulseEl.classList.add('is-pulsing');
      if (g6AmberPulseTimer) { clearTimeout(g6AmberPulseTimer); g6AmberPulseTimer = null; }
      g6AmberPulseTimer = setTimeout(() => {
        pulseEl.classList.remove('is-pulsing');
        g6AmberPulseTimer = null;
      }, 1180);
    }

    let g6FullBlazeSealTimer = null;

    function syncG6ModalForgeMeter(sourceHtml = null) {
      const slot = document.getElementById('g6-modal-forge-slot');
      if (!slot) return;
      if (!activeG6ModalStage || state.currentView !== 6) {
        slot.innerHTML = '';
        return;
      }
      const html = sourceHtml
        ? sourceHtml
            .replace(/forgeFlameOuter/g, 'forgeFlameOuterModal')
            .replace(/forgeFlameSide/g, 'forgeFlameSideModal')
            .replace(/forgeFlameInner/g, 'forgeFlameInnerModal')
        : renderForgeMeterHtml('', true, 'Modal');
      slot.innerHTML = html;
      hydrateEmbeddedImages(slot);
    }

    function hideG6FullBlazeCelebration() {
      if (g6FullBlazeSealTimer) {
        clearTimeout(g6FullBlazeSealTimer);
        g6FullBlazeSealTimer = null;
      }
      const seal = document.getElementById('g6-fullblaze-seal');
      if (seal) {
        seal.classList.remove('is-active', 'is-leaving');
        seal.hidden = true;
        seal.innerHTML = '';
      }
    }

    function playG6FullBlazeFanfare() {
      if (!state.a11y.voiceEnabled || !userActivatedAudio) return;
      try {
        const ctx = (typeof getSharedAudioContext === 'function') ? getSharedAudioContext() : null;
        if (!ctx) return;
        forgeAudioCtx = ctx;
        const now = ctx.currentTime + 0.03;

        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-14, now);
        comp.knee.setValueAtTime(18, now);
        comp.ratio.setValueAtTime(4, now);
        comp.attack.setValueAtTime(0.008, now);
        comp.release.setValueAtTime(0.18, now);
        comp.connect(ctx.destination);

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.95, now);
        master.connect(comp);

        // 1. KATMAN: Güçlü ateş tutuşma darbesi (ocakta kor birden harlandığında çıkan derin bas)
        const thumpOsc = ctx.createOscillator();
        thumpOsc.type = 'sine';
        thumpOsc.frequency.setValueAtTime(142, now);
        thumpOsc.frequency.exponentialRampToValueAtTime(58, now + 0.36);
        const thumpG = ctx.createGain();
        thumpG.gain.setValueAtTime(0.0001, now);
        thumpG.gain.linearRampToValueAtTime(0.42, now + 0.035);
        thumpG.gain.exponentialRampToValueAtTime(0.0002, now + 0.48);
        thumpOsc.connect(thumpG);
        thumpG.connect(master);
        thumpOsc.start(now);
        thumpOsc.stop(now + 0.52);

        // 2. KATMAN: Çift katmanlı gür ocak harlaması ("HARRRR / VUUUŞŞ!")
        const pBuf = (typeof createPinkNoiseBuffer === 'function')
          ? createPinkNoiseBuffer(ctx, 2.35)
          : (() => {
              const l = Math.floor(ctx.sampleRate * 2.35);
              const b = ctx.createBuffer(1, l, ctx.sampleRate);
              const d = b.getChannelData(0);
              for (let i = 0; i < l; i++) d[i] = (Math.random() * 2 - 1) * 0.55;
              return b;
            })();

        // Alt gövde: kalın ve sıcak alev kükremesi
        const deepRoar = ctx.createBufferSource();
        deepRoar.buffer = pBuf;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.Q.setValueAtTime(1.4, now);
        lp.frequency.setValueAtTime(170, now);
        lp.frequency.exponentialRampToValueAtTime(760, now + 0.34);
        lp.frequency.exponentialRampToValueAtTime(520, now + 0.95);
        lp.frequency.exponentialRampToValueAtTime(190, now + 2.20);
        const deepG = ctx.createGain();
        deepG.gain.setValueAtTime(0.0001, now);
        deepG.gain.linearRampToValueAtTime(0.62, now + 0.16);
        deepG.gain.setValueAtTime(0.56, now + 0.52);
        deepG.gain.exponentialRampToValueAtTime(0.0002, now + 2.25);
        deepRoar.connect(lp);
        lp.connect(deepG);
        deepG.connect(master);
        deepRoar.start(now);
        deepRoar.stop(now + 2.30);

        // Üst harlama: alevin havayı yalayan canlı "harrr" sesi (ikinci yükselişle)
        const airRoar = ctx.createBufferSource();
        airRoar.buffer = pBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.setValueAtTime(0.85, now);
        bp.frequency.setValueAtTime(290, now);
        bp.frequency.exponentialRampToValueAtTime(1750, now + 0.38);
        bp.frequency.exponentialRampToValueAtTime(1120, now + 0.88);
        bp.frequency.exponentialRampToValueAtTime(340, now + 2.15);
        const airG = ctx.createGain();
        airG.gain.setValueAtTime(0.0001, now);
        airG.gain.linearRampToValueAtTime(0.46, now + 0.22);
        airG.gain.linearRampToValueAtTime(0.36, now + 0.72);
        airG.gain.exponentialRampToValueAtTime(0.0002, now + 2.20);
        airRoar.connect(bp);
        bp.connect(airG);
        airG.connect(master);
        airRoar.start(now);
        airRoar.stop(now + 2.24);

        // 3. KATMAN: Canlı kor çıtırtıları (harlanan odun ve kıvılcımlar)
        const crackleOffsets = [0.14, 0.27, 0.41, 0.58, 0.76, 0.98, 1.24, 1.52];
        crackleOffsets.forEach((off, idx) => {
          const ct = now + off;
          const clen = Math.floor(ctx.sampleRate * 0.038);
          const cbuf = ctx.createBuffer(1, clen, ctx.sampleRate);
          const cd = cbuf.getChannelData(0);
          for (let i = 0; i < clen; i++) {
            cd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (clen * 0.22));
          }
          const csrc = ctx.createBufferSource();
          csrc.buffer = cbuf;
          const chp = ctx.createBiquadFilter();
          chp.type = 'bandpass';
          chp.frequency.setValueAtTime(1900 + (idx % 3) * 850, ct);
          chp.Q.setValueAtTime(2.2, ct);
          const cg = ctx.createGain();
          cg.gain.setValueAtTime(0.22 - idx * 0.015, ct);
          cg.gain.exponentialRampToValueAtTime(0.0002, ct + 0.036);
          csrc.connect(chp);
          chp.connect(cg);
          cg.connect(master);
          csrc.start(ct);
        });

        // 4. KATMAN: Mutluluk, gurur ve azim fanfarı (Parlak Re Majör yükselen kopuz ezgisi + görkemli zafer akoru)
        // Yükselen azim melodisi: Re4 -> Fa#4 -> La4 -> Re5 -> Fa#5
        const riseNotes = [
          { f: 293.66, t: 0.14, d: 0.55, v: 0.16 },
          { f: 369.99, t: 0.25, d: 0.58, v: 0.17 },
          { f: 440.00, t: 0.36, d: 0.68, v: 0.19 },
          { f: 587.33, t: 0.48, d: 1.45, v: 0.22 },
          { f: 739.99, t: 0.62, d: 1.55, v: 0.18 }
        ];
        riseNotes.forEach(({ f, t, d, v }) => {
          const st = now + t;
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, st);
          const sh = ctx.createOscillator();
          sh.type = 'sine';
          sh.frequency.setValueAtTime(f * 2, st);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, st);
          g.gain.linearRampToValueAtTime(v, st + 0.022);
          g.gain.exponentialRampToValueAtTime(0.0002, st + d);
          const sg = ctx.createGain();
          sg.gain.setValueAtTime(0.0001, st);
          sg.gain.linearRampToValueAtTime(v * 0.38, st + 0.02);
          sg.gain.exponentialRampToValueAtTime(0.0002, st + d * 0.72);
          osc.connect(g); sh.connect(sg);
          g.connect(master); sg.connect(master);
          osc.start(st); sh.start(st);
          osc.stop(st + d + 0.05); sh.stop(st + d * 0.75 + 0.05);
        });

        // Doruk noktasında sıcak, dolgun Re Majör zafer akoru + altın pırıltı (Re3 + La3 + Re4 + Fa#4 + La4 + La5)
        const chordStart = now + 0.58;
        [146.83, 220.0, 293.66, 369.99, 440.0, 880.0].forEach((cf, i) => {
          const osc = ctx.createOscillator();
          osc.type = i < 2 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(cf, chordStart);
          const flt = ctx.createBiquadFilter();
          flt.type = 'lowpass';
          flt.frequency.setValueAtTime(i < 2 ? 780 : 2400, chordStart);
          const cg = ctx.createGain();
          const amp = i === 5 ? 0.055 : (i < 2 ? 0.065 : 0.085);
          cg.gain.setValueAtTime(0.0001, chordStart);
          cg.gain.linearRampToValueAtTime(amp, chordStart + 0.14);
          cg.gain.setValueAtTime(amp * 0.85, chordStart + 0.78);
          cg.gain.exponentialRampToValueAtTime(0.0002, chordStart + 1.85);
          osc.connect(flt);
          flt.connect(cg);
          cg.connect(master);
          osc.start(chordStart);
          osc.stop(chordStart + 1.92);
        });

        setTimeout(() => {
          try { master.disconnect(); comp.disconnect(); } catch (e) {}
        }, 2800);
      } catch (e) {}
    }

    function triggerG6FullBlazeCelebration() {
      hideG6FullBlazeCelebration();
      playG6FullBlazeFanfare();
      if (typeof triggerG6AmberGlowPulse === 'function') triggerG6AmberGlowPulse(5);

      const slotMeter = document.querySelector('#g6-modal-forge-slot .forge-meter');
      if (slotMeter && !state.a11y.reducedMotion) {
        slotMeter.classList.remove('is-fullblaze-climax');
        void slotMeter.offsetWidth;
        slotMeter.classList.add('is-fullblaze-climax');
      }

      if (state.a11y.reducedMotion) return;
      const seal = document.getElementById('g6-fullblaze-seal');
      if (!seal) return;
      seal.innerHTML = `
        <div class="g6-fullblaze-aura" aria-hidden="true"></div>
        <div class="g6-fullblaze-card" aria-hidden="true">
          <span class="g6-fullblaze-ring" aria-hidden="true"></span>
          <span class="g6-fullblaze-ring is-ring-2" aria-hidden="true"></span>
          <div class="g6-fullblaze-icons" aria-hidden="true">
            <svg class="g6-fullblaze-rays" viewBox="0 0 120 72" fill="none" aria-hidden="true" focusable="false">
              <path d="M10 44 L36 39 M18 22 L40 31 M22 58 L42 46 M110 44 L84 39 M102 22 L80 31 M98 58 L78 46" stroke="#FFD978" stroke-width="2.4" stroke-linecap="round" opacity="0.82"/>
            </svg>
            <svg class="g6-fullblaze-flame" viewBox="0 0 48 54" fill="none" aria-hidden="true" focusable="false">
              <path d="M24 2 C30 12 40 18 41 31 C42 42 35 51 24 51 C13 51 6 42 7 31 C8 19 17 12 24 2 Z" fill="url(#sealFlameO)"/>
              <path d="M24 13 C29 21 34 27 33.5 36 C33 44 29 49 24 49 C19 49 15 44 14.5 36 C14 27 19 21 24 13 Z" fill="url(#sealFlameI)"/>
              <path d="M24 25 C27 30 29 34 28.5 40 C28 45 26 48 24 48 C22 48 20 45 19.5 40 C19 34 21 30 24 25 Z" fill="#FFFDF2"/>
              <defs>
                <linearGradient id="sealFlameO" x1="24" y1="2" x2="24" y2="51" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#FFF099"/>
                  <stop offset="44%" stop-color="#FF8418"/>
                  <stop offset="100%" stop-color="#BD1E0A"/>
                </linearGradient>
                <linearGradient id="sealFlameI" x1="24" y1="13" x2="24" y2="49" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#FFFEE8"/>
                  <stop offset="100%" stop-color="#F7A71C"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <p class="g6-fullblaze-title">Ocak Harlandı</p>
          <p class="g6-fullblaze-sub">Sözün gücüyle başardın · Çıkış yolu açıldı</p>
          <span class="g6-fullblaze-sparks" aria-hidden="true">
            <span class="forge-burst-spark" style="--sx:-130px; --sy:-78px; --sdel:0ms;"></span>
            <span class="forge-burst-spark" style="--sx:138px; --sy:-74px; --sdel:30ms;"></span>
            <span class="forge-burst-spark" style="--sx:-88px; --sy:-110px; --sdel:55ms;"></span>
            <span class="forge-burst-spark" style="--sx:94px; --sy:-106px; --sdel:20ms;"></span>
            <span class="forge-burst-spark" style="--sx:-154px; --sy:10px; --sdel:75ms;"></span>
            <span class="forge-burst-spark" style="--sx:158px; --sy:14px; --sdel:50ms;"></span>
            <span class="forge-burst-spark" style="--sx:-68px; --sy:88px; --sdel:95ms;"></span>
            <span class="forge-burst-spark" style="--sx:74px; --sy:84px; --sdel:70ms;"></span>
            <span class="forge-burst-spark" style="--sx:0px; --sy:-124px; --sdel:10ms;"></span>
            <span class="forge-burst-spark" style="--sx:-112px; --sy:54px; --sdel:115ms;"></span>
            <span class="forge-burst-spark" style="--sx:116px; --sy:52px; --sdel:105ms;"></span>
            <span class="forge-burst-spark" style="--sx:-38px; --sy:-118px; --sdel:45ms;"></span>
            <span class="forge-burst-spark" style="--sx:42px; --sy:-116px; --sdel:65ms;"></span>
            <span class="forge-burst-spark" style="--sx:-146px; --sy:-34px; --sdel:85ms;"></span>
            <span class="forge-burst-spark" style="--sx:150px; --sy:-30px; --sdel:90ms;"></span>
          </span>
        </div>
      `;
      seal.hidden = false;
      seal.classList.remove('is-leaving');
      void seal.offsetWidth;
      seal.classList.add('is-active');

      g6FullBlazeSealTimer = setTimeout(() => {
        hideG6FullBlazeCelebration();
      }, 3200);
    }

    function openG6StageModal(stageNum) {
      if (state.currentView !== 6) return;
      const allMatched = Object.keys(state.g6.matched).length === G6_VERSES.length;
      if (stageNum === 2 && !allMatched) {
        announce('Önce 1. Aşama olan İmge Eşleştirme görevini tamamlamanız gerekiyor.', true);
        return;
      }
      activeG6ModalStage = stageNum;
      g6ModalNotice = null;
      userActivatedAudio = true;
      stopSpeech();
      if (typeof duckIntroKopuzBgm === 'function') duckIntroKopuzBgm(false);
      if (typeof startG4FireAndBreathAmbience === 'function') startG4FireAndBreathAmbience();
      const bd = document.getElementById('g6-stage-modal-backdrop');
      const dlg = document.getElementById('g6-stage-modal-dialog');
      if (!bd || !dlg) return;

      dlg.classList.toggle('is-stage-1', stageNum === 1);
      dlg.classList.toggle('is-stage-2', stageNum === 2);
      hydrateEmbeddedImages(dlg);
      renderG6StageModalContent(stageNum);
      syncG6ModalForgeMeter();

      bd.classList.add('is-open');
      bd.setAttribute('aria-hidden', 'false');
      bd.inert = false;
      setBackgroundInert(true);

      announce(stageNum === 1
        ? '1. Aşama: İmge Eşleştirme penceresi açıldı. Anlam kartlarından birini seçip ilgili dize yuvasına yerleştiriniz.'
        : '2. Aşama: Sembol Yorumu penceresi açıldı. Soruyu okuyup uygun seçeneği işaretleyiniz.', false);

      focusSafe(
        stageNum === 1
          ? (allMatched ? '#btn-g6-modal-to-2' : '#g6-stage-modal-body .g6-tile-card:not(.is-used)')
          : (state.g6.mcqDone ? '#btn-g6-modal-next-scene' : '#g6-stage-modal-body .mcq-option:not(.is-locked)'),
        '#g6-stage-modal-close'
      );
    }

    function closeG6StageModal(restoreFocus = false) {
      const prevStage = activeG6ModalStage;
      activeG6ModalStage = null;
      g6ModalNotice = null;
      const bd = document.getElementById('g6-stage-modal-backdrop');
      hideG6FullBlazeCelebration();
      const slot = document.getElementById('g6-modal-forge-slot');
      if (slot) slot.innerHTML = '';
      if (!bd) return;
      const wasOpen = bd.classList.contains('is-open');
      bd.classList.remove('is-open');
      bd.setAttribute('aria-hidden', 'true');
      bd.inert = true;
      if (wasOpen) {
        setBackgroundInert(false);
      }
      if (restoreFocus && state.currentView === 6) {
        const allMatched = Object.keys(state.g6.matched).length === G6_VERSES.length;
        const targetSel = state.g6.mcqDone
          ? '#btn-g6-next'
          : (prevStage === 2 || allMatched ? '#btn-g6-open-2' : '#btn-g6-open-1');
        focusSafe(targetSel, '#scene-heading');
      }
    }

    function renderG6StageModalContent(stageNum) {
      const titleEl = document.getElementById('g6-stage-modal-title');
      const bodyEl = document.getElementById('g6-stage-modal-body');
      const footEl = document.getElementById('g6-stage-modal-footer');
      const dlgEl = document.getElementById('g6-stage-modal-dialog');
      if (!titleEl || !bodyEl || !footEl || !dlgEl) return;

      dlgEl.classList.toggle('is-stage-1', stageNum === 1);
      dlgEl.classList.toggle('is-stage-2', stageNum === 2);
      hydrateEmbeddedImages(dlgEl);
      const matchedCount = Object.keys(state.g6.matched).length;
      const allMatched = matchedCount === G6_VERSES.length;
      const usedSet = new Set(Object.values(state.g6.matched));

      if (stageNum === 1) {
        titleEl.innerHTML = `
          <img class="g6-stage1-title-bg" src="${imgSrc('images/g6_asama1_baslik.png')}" data-orig-src="images/g6_asama1_baslik.png" alt="" aria-hidden="true" role="presentation">
          <span class="g6-stage1-title-text">1. Aşama · İmge Eşleştirme<br>(Faruk Nafiz Çamlıbel, San’at)</span>
        `;

        const renderVerseCard = (v, vIdx) => {
          const filledText = state.g6.matched[v.id];
          const isFilled = Boolean(filledText);
          return `
            <article class="ember-verse-card ${isFilled ? 'is-matched' : ''} ${state.g6.selectedTile && !isFilled ? 'is-awaiting' : ''}"
              data-verse-id="${v.id}"
              ondragover="if(!this.classList.contains('is-matched')){ event.preventDefault(); this.classList.add('is-dragover'); }"
              ondragleave="this.classList.remove('is-dragover');"
              ondrop="this.classList.remove('is-dragover'); if(!this.classList.contains('is-matched')) handleG6Drop(event, '${v.id}');">
              <img class="g6-stage1-card-bg" src="${imgSrc('images/g6_asama1_kart.png')}" data-orig-src="images/g6_asama1_kart.png" alt="" aria-hidden="true" role="presentation">
              <div class="ember-verse-head">
                <span class="verse-text">${escapeHtml(v.verse)}</span>
              </div>
              ${isFilled ? `
                <div class="drop-slot is-filled" role="note" aria-label="Eşleştirildi — ${escapeHtml(v.verse)}: ${escapeHtml(filledText)}">
                  ${escapeHtml(filledText)}
                </div>
              ` : `
                <button type="button" class="drop-slot ${state.g6.selectedTile ? 'is-ready' : ''}"
                  data-verse-id="${v.id}"
                  aria-label="Anlam yuvası: ${escapeHtml(v.verse)}. ${state.g6.selectedTile ? 'Seçili anlam kartını buraya yerleştirmek için tıklayın veya Enter tuşuna basın.' : 'Önce aşağıdaki anlam kartlarından birini seçiniz.'}"
                  onclick="dropG6Into('${v.id}')"
                  ondragover="event.preventDefault(); this.classList.add('is-dragover');"
                  ondragleave="this.classList.remove('is-dragover');"
                  ondrop="event.stopPropagation(); handleG6Drop(event, '${v.id}')">
                  Anlam kartını seçip buraya tıklayın veya bırakın
                </button>
              `}
            </article>
          `;
        };

        bodyEl.innerHTML = `
          ${allMatched ? `
            <div class="g6-stage1-scroll-box is-short-banner" role="note">
              <p class="g6-scroll-lead"><strong>İmgeler Çözüldü!</strong> Artık 2. Aşamaya geçebilirsin.</p>
            </div>
          ` : `
            <div class="word-bank hearth-meaning-bank" role="group" aria-label="Anlam kartları (${G6_VERSES.length - matchedCount} dize kaldı)">
              <div class="word-bank-label">Anlam Kartları (İki kart çeldiricidir · Kartı seçip ilgili dize yuvasına tıklayın veya sürükleyin)</div>
              <div class="tiles-wrap cols-3">
                ${G6_TILES.map((txt, idx) => {
          const used = usedSet.has(txt);
          const sel = state.g6.selectedTile === txt;
          return `
                    <button type="button" class="g6-tile-card ${sel ? 'is-selected' : ''} ${used ? 'is-used' : ''}"
                      data-tile-idx="${idx}"
                      draggable="${!used}"
                      aria-pressed="${sel}"
                      aria-label="${escapeHtml(txt)}${sel ? ' — Seçili. Şimdi eşleşen dize yuvasını seçiniz.' : ' — Seçmek için tıklayın veya Enter tuşuna basın.'}"
                      ${used ? 'tabindex="-1" aria-hidden="true"' : ''}
                      ondragstart="this.classList.add('is-dragging'); handleG6DragStart(event, ${idx})"
                      ondragend="this.classList.remove('is-dragging');"
                      onclick="selectG6Tile(${idx})">
                      <img class="g6-tile-card-bg" src="${imgSrc('images/suruklebirakkarti.png')}" data-orig-src="images/suruklebirakkarti.png" alt="" aria-hidden="true" role="presentation">
                      <span class="g6-tile-card-text">${escapeHtml(txt)}</span>
                    </button>
                  `;
        }).join('')}
              </div>
            </div>
          `}

          <div class="g6-modal-verses-grid" role="group" aria-label="San’at şiirinden dizeler">
            ${G6_VERSES.map((v, idx) => renderVerseCard(v, idx)).join('')}
          </div>
        `;

        footEl.innerHTML = `
          ${renderPlaqueModalBtn('Sahneye Dön', 'closeG6StageModal(true)', 'is-modal-sm')}
          ${allMatched
            ? renderPlaqueModalBtn('2. Aşamaya Geç · Sembol Yorumu', 'openG6StageModal(2)', 'is-modal-wide', 'btn-g6-modal-to-2')
            : ''}
        `;
      } else {
        titleEl.innerHTML = `
          <img class="g6-stage1-title-bg" src="${imgSrc('images/g6_asama1_baslik.png')}" data-orig-src="images/g6_asama1_baslik.png" alt="" aria-hidden="true" role="presentation">
          <span class="g6-stage1-title-text">2. Aşama · Sembol Yorumu<br>(Faruk Nafiz Çamlıbel, San’at)</span>
        `;

        bodyEl.innerHTML = `
          <div class="g6-stage2-question-card">
            <img class="g6-stage1-card-bg" src="${imgSrc('images/g6_asama1_kart.png')}" data-orig-src="images/g6_asama1_kart.png" alt="" aria-hidden="true" role="presentation">
            <h3 class="g6-stage2-question-text">${escapeHtml(G6_MCQ.question)}</h3>
          </div>
          <div class="mcq-list" role="group" aria-label="Seçenekler">
            ${G6_MCQ.options.map(opt => {
          const isWrong = state.g6.mcqWrongKeys.includes(opt.key);
          const isCorrectHighlight = state.g6.mcqDone && opt.correct;
          return `
                <button type="button" class="mcq-option ${isCorrectHighlight ? 'is-correct' : ''} ${isWrong ? 'is-wrong' : ''} ${state.g6.mcqDone || isWrong ? 'is-locked' : ''}"
                  aria-label="${opt.key} seçeneği: ${escapeHtml(opt.text)}${isCorrectHighlight ? ' — Doğru cevap' : (isWrong ? ' — Yanlış seçenek' : '')}"
                  onclick="answerG6Mcq('${opt.key}')">
                  <span class="mcq-key">${opt.key}</span>
                  <span class="mcq-option-text">${escapeHtml(opt.text)}</span>
                  ${isCorrectHighlight ? '<span class="mcq-status-badge" aria-hidden="true">✓</span>' : (isWrong ? '<span class="mcq-status-badge" aria-hidden="true">✕</span>' : '')}
                </button>
              `;
        }).join('')}
          </div>
          ${state.g6.mcqDone ? `
            <div class="g6-stage1-scroll-box is-short-banner" role="note">
              <p class="g6-scroll-lead"><strong>Sembol Yorumu Tamamlandı!</strong> Ocak harlandı.</p>
            </div>
          ` : ''}
        `;

        footEl.innerHTML = `
          ${renderPlaqueModalBtn('Şiiri Gör', 'openG6PoemModal()', 'is-modal-sm', 'btn-g6-modal-poem')}
          ${renderPlaqueModalBtn('1. Aşamayı Gör', 'openG6StageModal(1)', 'is-modal-sm')}
          ${renderPlaqueModalBtn('Sahneye Dön', 'closeG6StageModal(true)', 'is-modal-sm')}
          ${state.g6.mcqDone
            ? renderPlaqueModalBtn('Derin Uyku sahnesine geç', 'closeG6StageModal(false); goToView(7);', 'is-modal-primary', 'btn-g6-modal-next-scene')
            : ''}
        `;
      }
    }

    function openG6PoemModal() {
      userActivatedAudio = true;
      const bodyHtml = renderModalParchmentBox(`
        <div class="g6-poem-sheet">
          <h3 class="g6-poem-title">SAN’AT</h3>
          <div class="g6-poem-columns">
            <div class="g6-poem-col">
              <p class="g6-poem-stanza">Yalnız senin gezdiğin bahçede açmaz çiçek,<br>Bizim diyarımız da binbir bahârı saklar!<br>Kolumuzdan tutarak sen istersen bizi çek,<br>İncinir düz caddede dağda gezen ayaklar.</p>
              <p class="g6-poem-stanza">Sen kubbesinde ince bir mozayik arar da<br>Gezersin kırk asırlık bir mabedin içini,<br>Bizi sarar bir sülüs yazı görsek duvarda,<br>Bize heyecan verir bir parça yeşil çini...</p>
              <p class="g6-poem-stanza">Sen raksına dalarken için titrer derinden<br>Çiçekli bir sahnede bir beyaz kelebeğin,<br>Bizim de kalbimizi kımıldatır yerinden<br>Toprağa diz vuruşu dağ gibi bir zeybeğin.</p>
            </div>
            <div class="g6-poem-col">
              <p class="g6-poem-stanza">Fırtınayı andıran orkestra sesleri<br>Bir ürperiş getirir senin sinirlerine,<br>Istırap çekenlerin acıklı nefesleri<br>Bizde geçer en hazin bir mûsikî yerine!</p>
              <p class="g6-poem-stanza">Sen anlayan bir gözle süzersin uzun uzun<br>Yabancı bir şehirde bir kadın heykelini,<br>Biz duyarız en büyük zevkini ruhumuzun<br>Görünce bir köylünün kıvrılmayan belini...</p>
              <p class="g6-poem-stanza">Başka san’at bilmeyiz, karşımızda dururken<br>Yazılmamış bir destan gibi Anadolu’muz.<br>Arkadaş, biz bu yolda türküler tuttururken<br>Sana uğurlar olsun... Ayrılıyor yolumuz!</p>
            </div>
          </div>
          <p class="g6-poem-author">Faruk Nafiz Çamlıbel, Han Duvarları</p>
        </div>
      `, 'is-poem-frame');
      openModal('San’at · Şiir Metni', bodyHtml, null, renderPlaqueModalBtn('Kapat', 'closeModal()', 'is-modal-ok', 'modal-close-ok'), 'is-poem-modal');
    }

    function speakG6Verse(idx) {
      if (G6_VERSES[idx]) speakAs('dede', G6_VERSES[idx].verse);
    }

    function handleG6DragStart(e, idx) {
      const txt = G6_TILES[idx];
      if (!txt) return;
      e.dataTransfer.setData('text/plain', txt);
      state.g6.selectedTile = txt;
    }

    function selectG6Tile(idx) {
      const txt = G6_TILES[idx];
      if (!txt || Object.values(state.g6.matched).includes(txt)) return;
      userActivatedAudio = true;
      if (typeof playCardSelectTick === 'function') playCardSelectTick();
      state.g6.selectedTile = state.g6.selectedTile === txt ? null : txt;
      if (activeG6ModalStage === 1) {
        renderG6StageModalContent(1);
      } else {
        renderView6(document.getElementById('main-stage'));
      }
      if (state.g6.selectedTile) {
        announce(`“${txt}” anlam kartı seçildi. Şimdi eşleşen dize yuvasını seçiniz.`, false);
        const firstSlot = document.querySelector('#g6-stage-modal-body .drop-slot:not(.is-filled), .drop-slot:not(.is-filled)');
        if (firstSlot && typeof firstSlot.focus === 'function') {
          try { firstSlot.focus({ preventScroll: true }); } catch (e) { firstSlot.focus(); }
        }
      } else {
        announce('Anlam kartı seçimi iptal edildi.', false);
        const backTile = document.querySelector(`#g6-stage-modal-body .g6-tile-card[data-tile-idx="${idx}"]:not(.is-used), #g6-stage-modal-body .duo-tile[data-tile-idx="${idx}"]:not(.is-used)`);
        if (backTile && typeof backTile.focus === 'function') {
          try { backTile.focus({ preventScroll: true }); } catch (e) { backTile.focus(); }
        }
      }
    }

    function handleG6Drop(e, verseId) {
      e.preventDefault();
      e.currentTarget.classList.remove('is-dragover');
      const txt = e.dataTransfer.getData('text/plain') || state.g6.selectedTile;
      if (txt) {
        state.g6.selectedTile = txt;
        dropG6Into(verseId);
      }
    }

    function dropG6Into(verseId) {
      const txt = state.g6.selectedTile;
      if (!txt) {
        announce('Önce aşağıdaki anlam kartlarından birini seçiniz.', true);
        const firstCard = document.querySelector('#g6-stage-modal-body .g6-tile-card:not(.is-used)');
        if (firstCard && typeof firstCard.focus === 'function') {
          try { firstCard.focus({ preventScroll: true }); } catch (e) { firstCard.focus(); }
        }
        return;
      }
      const verse = G6_VERSES.find(v => v.id === verseId);
      if (!verse || state.g6.matched[verseId]) return;

      const prevAttempts = state.g6.attempts[verseId] || 0;
      if (verse.answer === txt) {
        userActivatedAudio = true;
        state.g6.matched[verseId] = txt;
        if (state.g6.firstTryOk[verseId] === undefined) state.g6.firstTryOk[verseId] = (prevAttempts === 0);
        state.g6.selectedTile = null;
        const matchedNow = Object.keys(state.g6.matched).length;
        const rem = G6_VERSES.length - matchedNow;
        g6ModalNotice = null;
        unlockNextIfReady();
        renderView6(document.getElementById('main-stage'));
        triggerG6AmberGlowPulse(matchedNow);
        if (typeof launchG6EmberSparkFlight === 'function') launchG6EmberSparkFlight(verseId);
        announce(`“${txt}” ögesi ${verse.verse} dizesine yerleştirildi. ${rem > 0 ? `Kalan ${rem} dize var.` : 'Tüm dizeler eşleşti! 2. Aşamaya geçebilirsiniz.'}`, false);
        const nextFocus = document.querySelector(rem > 0 ? '#g6-stage-modal-body .g6-tile-card:not(.is-used)' : '#btn-g6-modal-to-2');
        if (nextFocus && typeof nextFocus.focus === 'function') {
          try { nextFocus.focus({ preventScroll: true }); } catch (e) { nextFocus.focus(); }
        }
      } else {
        userActivatedAudio = true;
        if (typeof playWoodBounceSound === 'function') playWoodBounceSound();
        const triedTileIdx = G6_TILES.indexOf(txt);
        const nextAttempts = prevAttempts + 1;
        state.g6.attempts[verseId] = nextAttempts;
        state.g6.firstTryOk[verseId] = false;
        if (nextAttempts === 1) {
          state.g6.selectedTile = null;
          g6ModalNotice = null;
          persistState();
          renderView6(document.getElementById('main-stage'));
          if (typeof triggerWrongShakeFeedback === 'function') {
            if (triedTileIdx >= 0) triggerWrongShakeFeedback(`#g6-stage-modal-body .g6-tile-card[data-tile-idx="${triedTileIdx}"]`);
            triggerWrongShakeFeedback(`#g6-stage-modal-body .ember-verse-card[data-verse-id="${verseId}"]`);
          }
          announce('Yanlış eşleştirme. Tekrar deneyiniz.', true);
          const nextCard = document.querySelector('#g6-stage-modal-body .g6-tile-card:not(.is-used)');
          if (nextCard && typeof nextCard.focus === 'function') {
            try { nextCard.focus({ preventScroll: true }); } catch (e) { nextCard.focus(); }
          }
        } else {
          state.g6.matched[verseId] = verse.answer;
          state.g6.selectedTile = null;
          const rem = G6_VERSES.length - Object.keys(state.g6.matched).length;
          g6ModalNotice = null;
          unlockNextIfReady();
          renderView6(document.getElementById('main-stage'));
          announce(`${verse.verse} dizesi doğru anlamıyla eşleştirildi. ${rem > 0 ? `Kalan ${rem} dize var.` : 'Tüm dizeler eşleşti, 2. aşamaya geçebilirsiniz.'}`, true);
          const nextFocus = document.querySelector(rem > 0 ? '#g6-stage-modal-body .g6-tile-card:not(.is-used)' : '#btn-g6-modal-to-2');
          if (nextFocus && typeof nextFocus.focus === 'function') {
            try { nextFocus.focus({ preventScroll: true }); } catch (e) { nextFocus.focus(); }
          }
        }
      }
    }

    function answerG6Mcq(key) {
      if (state.g6.mcqDone || state.g6.mcqWrongKeys.includes(key)) return;
      userActivatedAudio = true;
      const opt = G6_MCQ.options.find(o => o.key === key);
      if (!opt) return;
      if (opt.correct) {
        if (state.g6.mcqFirstTryOk === null) state.g6.mcqFirstTryOk = (state.g6.mcqAttempts === 0);
        state.g6.mcqDone = true;
        g6ModalNotice = null;
        unlockNextIfReady();
        renderView6(document.getElementById('main-stage'));
        triggerG6AmberGlowPulse(5);
        triggerG6FullBlazeCelebration();
        if (G6_VERSES.every(v => state.g6.firstTryOk[v.id] === true) && state.g6.mcqFirstTryOk === true && typeof showGoldSealNotification === 'function') {
          showGoldSealNotification();
        }
        announce('Doğru cevap! Ocak ateşi tam harlandı ve Tepegöz derin uykuya daldı. Derin Uyku sahnesine geçebilirsiniz.', false);
        focusSafe('#btn-g6-modal-next-scene', '#btn-g6-next');
      } else {
        if (typeof playWoodBounceSound === 'function') playWoodBounceSound();
        state.g6.mcqAttempts += 1;
        state.g6.mcqFirstTryOk = false;
        state.g6.mcqWrongKeys.push(key);
        if (state.g6.mcqAttempts === 1) {
          g6ModalNotice = null;
          persistState();
          renderView6(document.getElementById('main-stage'));
          if (typeof triggerWrongShakeFeedback === 'function') {
            triggerWrongShakeFeedback(`#g6-stage-modal-body .mcq-option.is-wrong`);
          }
          announce('Yanlış seçenek. Tekrar deneyiniz.', true);
          focusSafe('#g6-stage-modal-body .mcq-option:not(.is-locked)');
        } else {
          state.g6.mcqDone = true;
          g6ModalNotice = null;
          unlockNextIfReady();
          renderView6(document.getElementById('main-stage'));
          triggerG6FullBlazeCelebration();
          announce('Doğru seçenek B olarak işaretlendi. Ocak ateşi tam harlandı ve Tepegöz derin uykuya daldı. Derin Uyku sahnesine geçebilirsiniz.', true);
          focusSafe('#btn-g6-modal-next-scene', '#btn-g6-next');
        }
      }
    }

    /* Görünüm 7: Ocağın sıcağında derinleşen uyku ve yumuşak mağara esintisi (şiddetsiz Web Audio sentezi) */
    function playDeepSlumberTone() {
      if (!state.a11y.voiceEnabled) return;
      try {
        const ctx = (typeof getSharedAudioContext === 'function') ? getSharedAudioContext() : null;
        if (!ctx) return;
        const now = ctx.currentTime + 0.02;

        // Yumuşak, derin uyku soluğu ve sıcak ocak uğultusu
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(76, now);
        osc.frequency.exponentialRampToValueAtTime(58, now + 0.9);
        osc.frequency.exponentialRampToValueAtTime(66, now + 1.8);

        const bufLen = Math.floor(ctx.sampleRate * 1.9);
        const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1);
        const noise = ctx.createBufferSource();
        noise.buffer = buf;

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(220, now);
        lp.frequency.exponentialRampToValueAtTime(125, now + 1.85);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0005, now);
        gain.gain.linearRampToValueAtTime(0.065, now + 0.55);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 1.85);

        osc.connect(lp);
        noise.connect(lp);
        lp.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        noise.start(now);
        osc.stop(now + 1.88);
        noise.stop(now + 1.88);
      } catch (e) { }
    }

    /* ---------- GÖRÜNÜM 7: DERİN UYKU (ÖNCE TEPEGOZ.MP4 VİDEOSU -> YAVAŞÇA 2. GÖRSEL VE AKIŞ) ---------- */
    let scene7VideoPlaying = false;
    let scene7VideoAwaitingStart = false;
    let scene7VideoHideTimer = null;
    let scene7VideoWatchdogTimer = null;

    function startScene7Cinematic(dialogue, shouldSpeak) {
      if (view7SequenceTimer) { clearTimeout(view7SequenceTimer); view7SequenceTimer = null; }
      if (view7SpeechTimer) { clearTimeout(view7SpeechTimer); view7SpeechTimer = null; }
      if (scene7VideoHideTimer) { clearTimeout(scene7VideoHideTimer); scene7VideoHideTimer = null; }
      if (scene7VideoWatchdogTimer) { clearTimeout(scene7VideoWatchdogTimer); scene7VideoWatchdogTimer = null; }

      const vid = document.getElementById('scene7-video-layer');
      const playOverlay = document.getElementById('scene7-video-play-overlay');
      const showcase = document.querySelector('#main-stage[data-view="7"] .scene-showcase');
      const hero = document.getElementById('scene7-hero');
      const f2 = document.getElementById('scene7-frame-2');
      const dust = document.getElementById('scene7-dust');

      if (f2) f2.classList.remove('is-visible');
      if (dust) dust.classList.remove('is-settling');
      if (hero) hero.classList.remove('is-scene7-revealing');

      const beginScene7NormalFlow = () => {
        scene7VideoPlaying = false;
        scene7VideoAwaitingStart = false;
        if (typeof setVideoUnderlyingA11yLocked === 'function') setVideoUnderlyingA11yLocked(7, false);
        if (playOverlay) playOverlay.hidden = true;
        if (showcase) showcase.classList.remove('is-video-playing');
        if (hero) {
          hero.classList.remove('is-video-playing');
          if (!state.a11y.reducedMotion) {
            hero.classList.remove('is-scene7-revealing');
            void hero.offsetWidth;
            hero.classList.add('is-scene7-revealing');
          }
        }
        if (f2) f2.classList.add('is-visible');
        if (dust) dust.classList.add('is-settling');
        if (userActivatedAudio && !state.a11y.reducedMotion) playDeepSlumberTone();
        scheduleResponsiveSync();
        setTimeout(scheduleResponsiveSync, 80);
        if (typeof syncStoryFlowBgm === 'function') syncStoryFlowBgm();

        if (shouldSpeak && state.currentView === 7) {
          view7SpeechTimer = setTimeout(() => {
            view7SpeechTimer = null;
            if (state.currentView !== 7 || scene7VideoPlaying) return;
            playCharacterSequence(dialogue);
          }, state.a11y.reducedMotion ? 150 : 900);
        }
      };

      if (vid && !state.a11y.reducedMotion) {
        let videoEndedOnce = false;
        let videoFbStep = 0;
        const origVideoPath = vid.getAttribute('data-orig-src') || 'video/koyunlar.mp4';

        const hidePlayOverlay = () => {
          scene7VideoAwaitingStart = false;
          if (playOverlay) playOverlay.hidden = true;
        };

        const showPlayOverlay = () => {
          if (videoEndedOnce || state.currentView !== 7 || !scene7VideoPlaying) return;
          if (typeof setVideoLoaderVisible === 'function') setVideoLoaderVisible(hero, false);
          try { vid.pause(); } catch (e) { }
          try { if (vid.currentTime > 0) vid.currentTime = 0; } catch (e) { }
          scene7VideoAwaitingStart = true;
          if (playOverlay) playOverlay.hidden = false;
        };

        const finishScene7Video = () => {
          if (videoEndedOnce || state.currentView !== 7) return;
          videoEndedOnce = true;
          if (typeof setVideoLoaderVisible === 'function') setVideoLoaderVisible(hero, false);
          if (scene7VideoWatchdogTimer) { clearTimeout(scene7VideoWatchdogTimer); scene7VideoWatchdogTimer = null; }
          if (typeof clearVideoSkipButton === 'function') clearVideoSkipButton('scene7-video-skip-btn');
          hidePlayOverlay();
          vid.onended = null;
          vid.onerror = null;
          vid.classList.add('is-finished');
          scene7VideoHideTimer = setTimeout(() => {
            vid.hidden = true;
            scene7VideoHideTimer = null;
          }, 660);
          beginScene7NormalFlow();
        };
        if (typeof bindVideoLoadingIndicator === 'function') {
          bindVideoLoadingIndicator(vid, hero, () => scene7VideoAwaitingStart || videoEndedOnce, 'Sahne hazırlanıyor…');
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
                try { vid.play().catch(() => finishScene7Video()); } catch (e2) { finishScene7Video(); }
              });
            }
          } catch (e) {
            finishScene7Video();
          }
        };

        if (playOverlay) {
          playOverlay.onclick = startManualPlay;
        }

        const attemptPlay = (retryOnCanPlay) => {
          if (videoEndedOnce || state.currentView !== 7) return;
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
                if (videoEndedOnce || state.currentView !== 7) return;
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
          if (videoEndedOnce || state.currentView !== 7) return;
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
          finishScene7Video();
        };

        scene7VideoPlaying = true;
        if (typeof setVideoUnderlyingA11yLocked === 'function') setVideoUnderlyingA11yLocked(7, true);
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
        vid.onended = finishScene7Video;
        vid.onerror = handleVideoError;
        vid.addEventListener('playing', () => {
          hidePlayOverlay();
          if (scene7VideoWatchdogTimer) { clearTimeout(scene7VideoWatchdogTimer); scene7VideoWatchdogTimer = null; }
          if (typeof scheduleVideoSkipButton === 'function') scheduleVideoSkipButton('scene7-video-skip-btn', finishScene7Video, 3000);
        }, { once: true });

        if (vid.readyState >= 2) {
          attemptPlay(false);
        } else {
          vid.addEventListener('loadeddata', () => {
            if (!videoEndedOnce && vid.paused) attemptPlay(false);
          }, { once: true });
          attemptPlay(true);
        }

        scene7VideoWatchdogTimer = setTimeout(() => {
          if (!videoEndedOnce && state.currentView === 7 && scene7VideoPlaying && vid.paused && vid.currentTime < 0.05) {
            showPlayOverlay();
          }
        }, 1800);
        return;
      }

      if (vid) vid.hidden = true;
      beginScene7NormalFlow();
    }

    function renderView7(stage) {
      const isBengu = state.character === 'bengu';
      const dialogue = [
        { role: 'dede', text: 'Tepegöz uyudu ama kapıyı bırakmadı; uykusunda bile geçeni eliyle yoklar. Onu uyandırmadan geçmeniz gerek.' },
        { role: isBengu ? 'bengu' : 'ayaz', text: 'Basat nasıl çıkmıştı, Dede?' },
        { role: 'dede', text: 'Bir koçun postuna büründü, sürünün arasına karıştı. Tepegöz kapıda her koyunu eliyle yokladı; Basat’ı fark etmedi.' }
      ];
      currentSceneDialogue = dialogue;

      stage.innerHTML = `
        <h1 id="scene-heading" class="sr-only" tabindex="-1">Derin Uyku</h1>

        <section class="scene-showcase is-video-playing" aria-label="Derin Uyku sahnesi">
          <figure id="scene7-hero" class="scene-hero scene7-stage-hero is-video-playing" role="presentation" style="border-bottom:none;">
            <img id="scene7-frame-2" class="intro-frame intro-frame-2" src="${imgSrc('images/sahne07_derin_uyku.jpg')}" data-orig-src="images/sahne07_derin_uyku.jpg" alt="" aria-hidden="true" role="presentation">
            <video id="scene7-video-layer" class="intro-video-layer" src="${videoSrc('video/koyunlar.mp4')}" data-orig-src="video/koyunlar.mp4" playsinline webkit-playsinline x5-playsinline x5-video-player-type="h5" preload="auto" aria-hidden="true" tabindex="-1"></video>
            <button type="button" id="scene7-video-play-overlay" class="intro-video-play-overlay" aria-label="Derin uyku videosunu başlat" hidden>
              <img class="intro-cover-bg" src="${imgSrc('images/sahne07_derin_uyku.jpg')}" data-orig-src="images/sahne07_derin_uyku.jpg" alt="" aria-hidden="true" role="presentation">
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
            <button type="button" id="scene7-video-skip-btn" class="video-skip-btn" aria-label="Derin uyku videosunu geç" hidden>Geç ›</button>
            <div id="scene7-dust" class="cave-dust-layer" aria-hidden="true">
              <span class="cave-dust-mote" style="left:16%; width:6px; height:6px; --ddur:5.2s; --ddel:0.1s; --ddx:10px;"></span>
              <span class="cave-dust-mote" style="left:29%; width:4px; height:4px; --ddur:5.8s; --ddel:0.4s; --ddx:-8px;"></span>
              <span class="cave-dust-mote" style="left:46%; width:6px; height:6px; --ddur:5.0s; --ddel:0.2s; --ddx:12px;"></span>
              <span class="cave-dust-mote" style="left:62%; width:5px; height:5px; --ddur:5.6s; --ddel:0.6s; --ddx:-10px;"></span>
              <span class="cave-dust-mote" style="left:78%; width:4px; height:4px; --ddur:5.4s; --ddel:0.5s; --ddx:-12px;"></span>
            </div>
            <div class="scene-hero-scrim" aria-hidden="true" style="z-index:5;"></div>
            ${renderSceneReplayBtnHtml(7)}
            <div class="scene-hero-overlay" style="z-index:6; justify-content:flex-end;">
              ${renderPlaqueModalBtn('Devam et', 'completeView7()', 'is-modal-secondary')}
            </div>
          </figure>
        </section>
      `;

      setDockFeedback('Derin Uyku', 'Tepegöz’ü uyandırmadan koç postuyla mağaradan çıkmak için “Devam et” düğmesine basabilirsiniz.', 'neutral');
      const shouldAutoSpeak = lastAutoSpokenView !== 7;
      lastAutoSpokenView = 7;
      startScene7Cinematic(dialogue, shouldAutoSpeak);
    }

    function completeView7() {
      state.viewedCinematic = true;
      unlockNextIfReady();
      goToView(8);
    }

    let g8OpeningGate = null;
    let g8OpeningTimer = null;
    let g8ShakingGate = null;
    let g8ShakeTimer = null;
    let g8SuppressCompleteBox = false;

    function playGateOpenSound() {
      if (!state.a11y.voiceEnabled) return;
      try {
        const ctx = (typeof getSharedAudioContext === 'function') ? getSharedAudioContext() : null;
        if (!ctx) return;
        const now = ctx.currentTime + 0.01;
        // Yumuşak ahşap kapı gıcırtısı + sıcak şafak tınısı
        const creak = ctx.createOscillator();
        const cGain = ctx.createGain();
        creak.type = 'sawtooth';
        creak.frequency.setValueAtTime(145, now);
        creak.frequency.exponentialRampToValueAtTime(215, now + 0.24);
        creak.frequency.exponentialRampToValueAtTime(168, now + 0.42);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(420, now);
        filter.Q.setValueAtTime(4.5, now);
        cGain.gain.setValueAtTime(0.001, now);
        cGain.gain.linearRampToValueAtTime(0.055, now + 0.08);
        cGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.44);
        creak.connect(filter);
        filter.connect(cGain);
        cGain.connect(ctx.destination);
        creak.start(now);
        creak.stop(now + 0.46);

        [392.0, 523.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + 0.12 + i * 0.09);
          g.gain.setValueAtTime(0.001, now + 0.12 + i * 0.09);
          g.gain.linearRampToValueAtTime(0.048, now + 0.15 + i * 0.09);
          g.gain.exponentialRampToValueAtTime(0.0008, now + 0.62 + i * 0.09);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now + 0.12 + i * 0.09);
          osc.stop(now + 0.65 + i * 0.09);
        });
      } catch (e) { }
    }

    function triggerG8GateOpenEffect(gate) {
      g8OpeningGate = gate;
      if (g8OpeningTimer) { clearTimeout(g8OpeningTimer); g8OpeningTimer = null; }
      playGateOpenSound();
      g8OpeningTimer = setTimeout(() => {
        g8OpeningGate = null;
        g8OpeningTimer = null;
        const el = document.getElementById('gate-' + gate);
        if (el) el.classList.remove('is-opening');
      }, 1380);
    }

    let g8TensionVignetteTimer = null;
    let g8SleepMood = 'deep'; // 'deep' | 'stirring' | 'settling' | 'awake'
    let g8SleepTimer1 = null;
    let g8SleepTimer2 = null;
    let g8AwakenResetTimer = null;
    let g8SleepCalmFlash = false;
    let g8SleepCalmTimer = null;

    function getG8SleepMoodMeta(mood, isAllDone = false, wrongStreak = 0) {
      if (mood === 'awake') {
        return { label: 'Gözünü araladı!', cls: 'is-stirring is-awake', bars: 0, eye: 'open' };
      }
      if (isAllDone && mood === 'deep') {
        return { label: 'Derin uykuda kaldı ✓', cls: 'is-deep is-escaped', bars: 3, eye: 'closed' };
      }
      if (mood === 'stirring') {
        return { label: wrongStreak >= 2 ? 'Gözü aralanıyor!' : 'Kıpırdandı!', cls: 'is-stirring', bars: 1, eye: 'open' };
      }
      if (mood === 'settling') {
        return { label: 'Yeniden dalıyor…', cls: 'is-settling', bars: 2, eye: 'half' };
      }
      return { label: wrongStreak >= 2 ? 'Uykusu çok hafif!' : 'Derin uyku', cls: wrongStreak >= 2 ? 'is-settling' : 'is-deep', bars: Math.max(1, 3 - wrongStreak), eye: wrongStreak >= 2 ? 'half' : 'closed' };
    }

    function renderG8SleepBadgeIconHtml(eyeState) {
      const map = {
        open: 'images/tepegoz_kipirdadi.jpg',
        half: 'images/tepegoz_daliyor.jpg',
        closed: 'images/tepegoz_uyku.jpg'
      };
      const path = map[eyeState] || 'images/tepegoz_uyku.jpg';
      return `
        <img class="s8-sleep-portrait-img" src="${imgSrc(path)}" data-orig-src="${path}" alt="" aria-hidden="true" role="presentation">
      `;
    }

    function renderG8SleepBadgeInnerHtml(meta, wrongStreak = 0) {
      const streak = Math.max(0, Math.min(3, wrongStreak || 0));
      const dotsHtml = [0, 1, 2].map(i => {
        const isLost = i >= (3 - streak);
        return `<span class="s8-silence-dot ${isLost ? 'is-alert' : 'is-safe'}"></span>`;
      }).join('');
      return `
        <span class="s8-sleep-icon-wrap" aria-hidden="true">${renderG8SleepBadgeIconHtml(meta.eye)}</span>
        <span class="s8-sleep-text-col">
          <span class="s8-sleep-top-row">
            <span class="s8-sleep-dot"></span>
            <span class="s8-sleep-title">TEPEGÖZ</span>
            <span class="s8-silence-dots" aria-hidden="true">${dotsHtml}</span>
          </span>
          <span class="s8-sleep-state">${meta.label}</span>
        </span>
      `;
    }

    function syncG8SleepBadgeDom(withPulse = true) {
      const el = document.getElementById('s8-sleep-badge');
      if (!el) return;
      const allDone = G8_CARDS.every(c => Boolean(state.g8.placed[c.id]));
      const streak = state.g8.wrongStreak || 0;
      const meta = getG8SleepMoodMeta(g8SleepMood, allDone, streak);
      el.className = `s8-sleep-badge ${meta.cls}${g8SleepCalmFlash ? ' is-calm-flash' : ''}`;
      el.innerHTML = renderG8SleepBadgeInnerHtml(meta, streak);
      if (typeof hydrateEmbeddedImages === 'function') hydrateEmbeddedImages(el);
      if (withPulse && !state.a11y.reducedMotion) {
        el.classList.remove('is-transitioning');
        void el.offsetWidth;
        el.classList.add('is-transitioning');
      }
    }

    function triggerG8TepegozAwakenReset() {
      if (g8SleepTimer1) { clearTimeout(g8SleepTimer1); g8SleepTimer1 = null; }
      if (g8SleepTimer2) { clearTimeout(g8SleepTimer2); g8SleepTimer2 = null; }
      if (g8AwakenResetTimer) { clearTimeout(g8AwakenResetTimer); g8AwakenResetTimer = null; }
      g8SleepCalmFlash = false;
      g8SleepMood = 'awake';
      if (typeof playWoodBounceSound === 'function') playWoodBounceSound();
      playG8WrongGateTensionSound();
      triggerG8TensionVignette();
      syncG8SleepBadgeDom(true);

      const canvas = document.querySelector('.s8-board-canvas');
      if (canvas) {
        let ov = document.getElementById('s8-awaken-overlay');
        if (!ov) {
          ov = document.createElement('div');
          ov.id = 's8-awaken-overlay';
          ov.className = 's8-awaken-overlay';
          ov.setAttribute('aria-hidden', 'true');
          canvas.appendChild(ov);
        }
        ov.innerHTML = `
          <div class="s8-awaken-card">
            <img class="s8-awaken-portrait" src="${imgSrc('images/tepegoz_kipirdadi.jpg')}" data-orig-src="images/tepegoz_kipirdadi.jpg" alt="" aria-hidden="true" role="presentation">
            <div class="s8-awaken-copy">
              <div class="s8-awaken-title">Tepegöz gözünü araladı!</div>
              <div class="s8-awaken-sub">Üst üste üç hata sürüde ses çıkardı; kapı önünden sessizce yeniden deneyin…</div>
            </div>
          </div>
        `;
        if (typeof hydrateEmbeddedImages === 'function') hydrateEmbeddedImages(ov);
      }

      announce('Tepegöz gözünü araladı! Üst üste üç hata sürüde ses çıkardı; Postla Çık sahnesi başa alınıyor.', true);
      const delayMs = (state.a11y && state.a11y.reducedMotion) ? 1100 : 2150;
      g8AwakenResetTimer = setTimeout(() => {
        g8AwakenResetTimer = null;
        if (state.currentView !== 8) {
          g8SleepMood = 'deep';
          return;
        }
        state.g8.placed = {};
        state.g8.attempts = {};
        state.g8.firstTryOk = {};
        state.g8.selectedCardId = null;
        state.g8.explanationShown = false;
        state.g8.cardOrder = null;
        state.g8.wrongStreak = 0;
        state.g8.awakenedOnce = true;
        g8SleepMood = 'settling';
        persistState();
        renderView8(document.getElementById('main-stage'));
        g8SleepTimer2 = setTimeout(() => {
          g8SleepTimer2 = null;
          if (state.currentView === 8) {
            g8SleepMood = 'deep';
            syncG8SleepBadgeDom(true);
          }
        }, 1600);
        announce('Tepegöz yeniden uykuya dalıyor. Kartlar yeniden dizildi, sessizce devam edebilirsiniz.', false);
      }, delayMs);
    }

    function triggerG8SleepMoodCalm() {
      if (g8SleepMood !== 'deep') return;
      if (g8SleepCalmTimer) { clearTimeout(g8SleepCalmTimer); g8SleepCalmTimer = null; }
      g8SleepCalmFlash = true;
      g8SleepCalmTimer = setTimeout(() => {
        g8SleepCalmFlash = false;
        g8SleepCalmTimer = null;
        const el = document.getElementById('s8-sleep-badge');
        if (el) el.classList.remove('is-calm-flash');
      }, 950);
    }

    function triggerG8SleepMoodStir() {
      if (g8SleepTimer1) { clearTimeout(g8SleepTimer1); g8SleepTimer1 = null; }
      if (g8SleepTimer2) { clearTimeout(g8SleepTimer2); g8SleepTimer2 = null; }
      g8SleepCalmFlash = false;
      g8SleepMood = 'stirring';
      syncG8SleepBadgeDom(true);
      g8SleepTimer1 = setTimeout(() => {
        g8SleepTimer1 = null;
        if (state.currentView !== 8) { g8SleepMood = 'deep'; return; }
        g8SleepMood = 'settling';
        syncG8SleepBadgeDom(true);
        g8SleepTimer2 = setTimeout(() => {
          g8SleepTimer2 = null;
          g8SleepMood = 'deep';
          syncG8SleepBadgeDom(true);
        }, 1900);
      }, 2400);
    }

    function playG8WrongGateTensionSound() {
      if (!state.a11y.voiceEnabled) return;
      try {
        const ctx = (typeof getSharedAudioContext === 'function') ? getSharedAudioContext() : null;
        if (!ctx) return;
        const now = ctx.currentTime + 0.015;

        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-16, now);
        comp.knee.setValueAtTime(16, now);
        comp.ratio.setValueAtTime(3.2, now);
        comp.connect(ctx.destination);

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.95, now);
        master.connect(comp);

        // Mağara içi kısa yankı hattı
        const echoDelay = ctx.createDelay(0.4);
        echoDelay.delayTime.setValueAtTime(0.15, now);
        const echoLP = ctx.createBiquadFilter();
        echoLP.type = 'lowpass';
        echoLP.frequency.setValueAtTime(640, now);
        const echoGain = ctx.createGain();
        echoGain.gain.setValueAtTime(0.28, now);
        echoDelay.connect(echoLP);
        echoLP.connect(echoGain);
        echoGain.connect(master);

        const sendToCave = (node) => {
          node.connect(master);
          node.connect(echoDelay);
        };

        // 1) Uykuda kıpırdanma: boğuk taş/post sürtünmesi ve alçak ağırlık kayması (0.00s -> 0.56s)
        const noiseLen = Math.floor(ctx.sampleRate * 0.85);
        const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
        const nd = noiseBuf.getChannelData(0);
        let b0 = 0, b1 = 0;
        for (let i = 0; i < noiseLen; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.96 * b0 + w * 0.04;
          b1 = 0.85 * b1 + w * 0.15;
          nd[i] = (b0 * 1.4 + b1 * 0.6) * 0.55;
        }

        const stirNoise = ctx.createBufferSource();
        stirNoise.buffer = noiseBuf;
        const stirLP = ctx.createBiquadFilter();
        stirLP.type = 'lowpass';
        stirLP.frequency.setValueAtTime(185, now);
        stirLP.frequency.linearRampToValueAtTime(270, now + 0.22);
        stirLP.frequency.exponentialRampToValueAtTime(120, now + 0.56);
        const stirGain = ctx.createGain();
        stirGain.gain.setValueAtTime(0.0001, now);
        stirGain.gain.linearRampToValueAtTime(0.24, now + 0.12);
        stirGain.gain.exponentialRampToValueAtTime(0.0002, now + 0.58);
        stirNoise.connect(stirLP);
        stirLP.connect(stirGain);
        sendToCave(stirGain);
        stirNoise.start(now);
        stirNoise.stop(now + 0.60);

        const thump = ctx.createOscillator();
        thump.type = 'sine';
        thump.frequency.setValueAtTime(66, now);
        thump.frequency.exponentialRampToValueAtTime(38, now + 0.34);
        const thumpGain = ctx.createGain();
        thumpGain.gain.setValueAtTime(0.0001, now);
        thumpGain.gain.linearRampToValueAtTime(0.18, now + 0.04);
        thumpGain.gain.exponentialRampToValueAtTime(0.0002, now + 0.38);
        thump.connect(thumpGain);
        thumpGain.connect(master);
        thump.start(now);
        thump.stop(now + 0.40);

        // 2) Mağara içinden kısa, boğuk Tepegöz homurtusu (0.06s -> 0.74s)
        const gt0 = now + 0.06;
        const grumbleOsc = ctx.createOscillator();
        grumbleOsc.type = 'sawtooth';
        grumbleOsc.frequency.setValueAtTime(84, gt0);
        grumbleOsc.frequency.linearRampToValueAtTime(98, gt0 + 0.20);
        grumbleOsc.frequency.exponentialRampToValueAtTime(66, gt0 + 0.64);

        const grumbleSub = ctx.createOscillator();
        grumbleSub.type = 'triangle';
        grumbleSub.frequency.setValueAtTime(44, gt0);
        grumbleSub.frequency.linearRampToValueAtTime(50, gt0 + 0.22);
        grumbleSub.frequency.exponentialRampToValueAtTime(36, gt0 + 0.64);

        // Gırtlak titreşimi (~19 Hz hafif homurtu dokusu)
        const gutturalGain = ctx.createGain();
        gutturalGain.gain.setValueAtTime(0.76, gt0);
        const gutturalLfo = ctx.createOscillator();
        gutturalLfo.type = 'sine';
        gutturalLfo.frequency.setValueAtTime(19, gt0);
        const gutturalDepth = ctx.createGain();
        gutturalDepth.gain.setValueAtTime(0.24, gt0);
        gutturalLfo.connect(gutturalDepth);
        gutturalDepth.connect(gutturalGain.gain);

        const gFormant1 = ctx.createBiquadFilter();
        gFormant1.type = 'bandpass';
        gFormant1.frequency.setValueAtTime(225, gt0);
        gFormant1.Q.setValueAtTime(2.2, gt0);

        const gFormant2 = ctx.createBiquadFilter();
        gFormant2.type = 'bandpass';
        gFormant2.frequency.setValueAtTime(450, gt0);
        gFormant2.Q.setValueAtTime(2.6, gt0);

        const gMuffle = ctx.createBiquadFilter();
        gMuffle.type = 'lowpass';
        gMuffle.frequency.setValueAtTime(590, gt0);

        const gEnv = ctx.createGain();
        gEnv.gain.setValueAtTime(0.0001, gt0);
        gEnv.gain.linearRampToValueAtTime(0.28, gt0 + 0.14);
        gEnv.gain.linearRampToValueAtTime(0.22, gt0 + 0.42);
        gEnv.gain.exponentialRampToValueAtTime(0.0002, gt0 + 0.68);

        grumbleOsc.connect(gFormant1);
        grumbleOsc.connect(gFormant2);
        grumbleSub.connect(gFormant1);
        gFormant1.connect(gMuffle);
        gFormant2.connect(gMuffle);
        gMuffle.connect(gutturalGain);
        gutturalGain.connect(gEnv);
        sendToCave(gEnv);

        grumbleOsc.start(gt0);
        grumbleSub.start(gt0);
        gutturalLfo.start(gt0);
        grumbleOsc.stop(gt0 + 0.72);
        grumbleSub.stop(gt0 + 0.72);
        gutturalLfo.stop(gt0 + 0.72);

        // 3) Koyunların kısa ürkme sesi (iki telaşlı, kısa meleme + hafif sürü kıpırtısı)
        const triggerStartledBleat = (startOffset, baseFreq, dur, vol) => {
          const st = now + startOffset;
          const osc = ctx.createOscillator();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(baseFreq * 1.05, st);
          osc.frequency.linearRampToValueAtTime(baseFreq * 1.14, st + dur * 0.28);
          osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.90, st + dur);

          const vib = ctx.createOscillator();
          const vibG = ctx.createGain();
          vib.type = 'sine';
          vib.frequency.setValueAtTime(15.5, st);
          vibG.gain.setValueAtTime(16, st);
          vib.connect(vibG);
          vibG.connect(osc.frequency);

          const f1 = ctx.createBiquadFilter();
          f1.type = 'bandpass';
          f1.frequency.setValueAtTime(760, st);
          f1.Q.setValueAtTime(3.8, st);

          const f2 = ctx.createBiquadFilter();
          f2.type = 'bandpass';
          f2.frequency.setValueAtTime(1820, st);
          f2.Q.setValueAtTime(4.8, st);

          const muffle = ctx.createBiquadFilter();
          muffle.type = 'lowpass';
          muffle.frequency.setValueAtTime(1320, st);

          const env = ctx.createGain();
          env.gain.setValueAtTime(0.0001, st);
          env.gain.linearRampToValueAtTime(vol, st + 0.045);
          env.gain.setValueAtTime(vol * 0.84, st + dur * 0.56);
          env.gain.exponentialRampToValueAtTime(0.0002, st + dur);

          osc.connect(f1);
          osc.connect(f2);
          f1.connect(muffle);
          f2.connect(muffle);
          muffle.connect(env);
          sendToCave(env);

          osc.start(st);
          vib.start(st);
          osc.stop(st + dur + 0.04);
          vib.stop(st + dur + 0.04);
        };

        triggerStartledBleat(0.18, 332, 0.30, 0.075);
        triggerStartledBleat(0.36, 392, 0.25, 0.055);

        // Kısa sürü ürkme / yün-toynak kıpırtısı
        const rustle = ctx.createBufferSource();
        rustle.buffer = noiseBuf;
        const rustleBP = ctx.createBiquadFilter();
        rustleBP.type = 'bandpass';
        rustleBP.frequency.setValueAtTime(980, now + 0.16);
        rustleBP.Q.setValueAtTime(1.4, now + 0.16);
        const rustleG = ctx.createGain();
        rustleG.gain.setValueAtTime(0.0001, now + 0.16);
        rustleG.gain.linearRampToValueAtTime(0.065, now + 0.24);
        rustleG.gain.exponentialRampToValueAtTime(0.0002, now + 0.56);
        rustle.connect(rustleBP);
        rustleBP.connect(rustleG);
        rustleG.connect(master);
        rustle.start(now + 0.16);
        rustle.stop(now + 0.60);
      } catch (e) { }
    }

    function triggerG8TensionVignette() {
      if (state.a11y && state.a11y.reducedMotion) return;
      const stageRoot = document.getElementById('game-stage');
      if (!stageRoot) return;
      let vig = document.getElementById('g8-tension-vignette');
      if (!vig) {
        vig = document.createElement('div');
        vig.id = 'g8-tension-vignette';
        vig.className = 'g8-tension-vignette';
        vig.setAttribute('aria-hidden', 'true');
        stageRoot.appendChild(vig);
      }
      vig.classList.remove('is-active');
      void vig.offsetWidth;
      vig.classList.add('is-active');
      if (g8TensionVignetteTimer) { clearTimeout(g8TensionVignetteTimer); g8TensionVignetteTimer = null; }
      g8TensionVignetteTimer = setTimeout(() => {
        vig.classList.remove('is-active');
        g8TensionVignetteTimer = null;
      }, 1040);
    }

    function triggerG8GateShakeEffect(gate) {
      g8ShakingGate = gate;
      if (g8ShakeTimer) { clearTimeout(g8ShakeTimer); g8ShakeTimer = null; }
      if (typeof playWoodBounceSound === 'function') playWoodBounceSound();
      playG8WrongGateTensionSound();
      triggerG8TensionVignette();
      triggerG8SleepMoodStir();
      g8ShakeTimer = setTimeout(() => {
        g8ShakingGate = null;
        g8ShakeTimer = null;
        const el = document.getElementById('gate-' + gate);
        if (el) el.classList.remove('is-shaking');
      }, 420);
    }

    /* ---------- GÖRÜNÜM 8: POSTLA ÇIK (EDEBÎ DİL & GÜNLÜK DİL — ENTEGRE PANO) ---------- */
    function getOrderedG8Cards() {
      const byId = new Map(G8_CARDS.map(c => [c.id, c]));
      const validExisting = Array.isArray(state.g8.cardOrder)
        && state.g8.cardOrder.length === G8_CARDS.length
        && state.g8.cardOrder.every(id => byId.has(id));
      if (validExisting) {
        return state.g8.cardOrder.map(id => byId.get(id));
      }
      const isAlternating = (arr) => arr.every((c, i) => i === 0 || c.category !== arr[i - 1].category);
      const isSplitInHalf = (arr) => arr[0].category === arr[1].category && arr[1].category === arr[2].category;
      let shuffled = G8_CARDS.slice();
      for (let tries = 0; tries < 20; tries++) {
        shuffled = G8_CARDS.slice();
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = shuffled[i];
          shuffled[i] = shuffled[j];
          shuffled[j] = tmp;
        }
        if (!isAlternating(shuffled) && !isSplitInHalf(shuffled)) break;
      }
      state.g8.cardOrder = shuffled.map(c => c.id);
      return shuffled;
    }

    function renderView8(stage) {
      const orderedCards = getOrderedG8Cards();
      const remaining = orderedCards.filter(c => !state.g8.placed[c.id]);
      const allDone = remaining.length === 0;

      stage.innerHTML = `
        <h1 id="scene-heading" class="sr-only" tabindex="-1">Cümle kartlarını “Edebî dil” ve “Günlük dil” kapılarına yerleştiriniz.</h1>

        <section class="scene-showcase s8-board-showcase" aria-label="Postla Çık — Edebî Dil ve Günlük Dil etkinliği">
          <div class="s8-board-canvas">
            <img class="s8-board-img" src="${imgSrc('images/sahne08_magara_kapisi.jpg')}" data-orig-src="images/sahne08_magara_kapisi.jpg" alt="" aria-hidden="true" role="presentation">

            <div id="s8-sleep-badge" class="s8-sleep-badge ${getG8SleepMoodMeta(g8SleepMood, allDone, state.g8.wrongStreak || 0).cls}${g8SleepCalmFlash ? ' is-calm-flash' : ''}${g8SleepMood !== 'deep' ? ' is-transitioning' : ''}" aria-hidden="true">
              ${renderG8SleepBadgeInnerHtml(getG8SleepMoodMeta(g8SleepMood, allDone, state.g8.wrongStreak || 0), state.g8.wrongStreak || 0)}
            </div>

            <div class="s8-cards-zone" role="group" aria-label="Cümle kartları (${remaining.length} kalan)">
              ${allDone ? (g8SuppressCompleteBox ? '' : `
                <div class="s8-complete-box">
                  <div class="s8-complete-title">Sürü sessizce geçti; dışarıda şafak söküyor!</div>
                  <div class="s8-complete-actions">
                    ${renderPlaqueModalBtn('Yolculuk Defteri’ne geç', 'goToView(9)', 'is-modal-primary', 'btn-g8-next')}
                  </div>
                </div>
              `) : `
                <div class="s8-cards-grid">
                  ${remaining.map(c => {
        const sel = state.g8.selectedCardId === c.id;
        return `
                      <button type="button" class="duo-tile s8-card-item ${sel ? 'is-selected' : ''}"
                        data-card-id="${c.id}"
                        draggable="true"
                        aria-pressed="${sel}"
                        aria-label="${escapeHtml(c.text)}${sel ? ' — Seçili. Şimdi Edebî Dil Kapısı (1) veya Günlük Dil Kapısını (2) seçiniz.' : ' — Seçmek için tıklayın veya Enter tuşuna basın.'}"
                        ondragstart="this.classList.add('is-dragging'); stopSpeech(); if(typeof duckIntroKopuzBgm==='function') duckIntroKopuzBgm(false); event.dataTransfer.setData('text/plain','${c.id}'); state.g8.selectedCardId='${c.id}';"
                        ondragend="this.classList.remove('is-dragging');"
                        onclick="selectG8Card('${c.id}')">
                        <img class="s8-card-bg" src="${imgSrc('images/sahne08_kart.png')}" data-orig-src="images/sahne08_kart.png" alt="" aria-hidden="true" role="presentation">
                        <span class="s8-card-text">${escapeHtml(c.text)}</span>
                      </button>
                    `;
      }).join('')}
                </div>
              `}
            </div>

            <div class="s8-gate-zone is-edebi ${state.g8.selectedCardId ? 'is-ready' : ''} ${g8OpeningGate === 'edebi' ? 'is-opening' : ''} ${g8ShakingGate === 'edebi' ? 'is-shaking' : ''}"
              id="gate-edebi" data-gate="edebi" tabindex="0" role="button"
              aria-keyshortcuts="1"
              aria-label="Edebî Dil Kapısı — İmgeli, çok anlamlı, sanatsal söyleyiş. ${state.g8.selectedCardId ? 'Seçili kartı bu kapıya yerleştirmek için tıklayın veya Enter tuşuna basın.' : 'Önce bir cümle kartı seçiniz.'}"
              onclick="dropG8Into('edebi')"
              onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();dropG8Into('edebi');}"
              ondragover="event.preventDefault(); this.classList.add('is-dragover');"
              ondragleave="this.classList.remove('is-dragover');"
              ondrop="handleG8Drop(event, 'edebi')">
              <div class="s8-gate-plaque-label" aria-hidden="true">
                <span>Edebî Dil</span>
              </div>
              <div class="s8-door-frame" aria-hidden="true" role="presentation">
                <div class="s8-door-portal"></div>
                <div class="s8-door-leaf is-left">
                  <img src="${imgSrc('images/sahne08_kapi_edebi.jpg')}" data-orig-src="images/sahne08_kapi_edebi.jpg" alt="" aria-hidden="true" role="presentation">
                </div>
                <div class="s8-door-leaf is-right">
                  <img src="${imgSrc('images/sahne08_kapi_edebi.jpg')}" data-orig-src="images/sahne08_kapi_edebi.jpg" alt="" aria-hidden="true" role="presentation">
                </div>
              </div>
            </div>

            <div class="s8-gate-zone is-gunluk ${state.g8.selectedCardId ? 'is-ready' : ''} ${g8OpeningGate === 'gunluk' ? 'is-opening' : ''} ${g8ShakingGate === 'gunluk' ? 'is-shaking' : ''}"
              id="gate-gunluk" data-gate="gunluk" tabindex="0" role="button"
              aria-keyshortcuts="2"
              aria-label="Günlük Dil Kapısı — Yalın, doğrudan bilgi veren söyleyiş. ${state.g8.selectedCardId ? 'Seçili kartı bu kapıya yerleştirmek için tıklayın veya Enter tuşuna basın.' : 'Önce bir cümle kartı seçiniz.'}"
              onclick="dropG8Into('gunluk')"
              onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();dropG8Into('gunluk');}"
              ondragover="event.preventDefault(); this.classList.add('is-dragover');"
              ondragleave="this.classList.remove('is-dragover');"
              ondrop="handleG8Drop(event, 'gunluk')">
              <div class="s8-gate-plaque-label" aria-hidden="true">
                <span>Günlük Dil</span>
              </div>
              <div class="s8-door-frame" aria-hidden="true" role="presentation">
                <div class="s8-door-portal"></div>
                <div class="s8-door-leaf is-left">
                  <img src="${imgSrc('images/sahne08_kapi_gunluk.jpg')}" data-orig-src="images/sahne08_kapi_gunluk.jpg" alt="" aria-hidden="true" role="presentation">
                </div>
                <div class="s8-door-leaf is-right">
                  <img src="${imgSrc('images/sahne08_kapi_gunluk.jpg')}" data-orig-src="images/sahne08_kapi_gunluk.jpg" alt="" aria-hidden="true" role="presentation">
                </div>
              </div>
            </div>

            ${renderSceneReplayBtnHtml(8)}
          </div>
        </section>
      `;

      hideGameToast();
      startCaveSheepAmbience(8);
      if (lastAutoSpokenView !== 8) {
        lastAutoSpokenView = 8;
        speakAs('dede', 'Tepegöz’ün eli sözden anlar: Edebî söz, ağır ve süslüdür; gündelik söz, yalın. Her sözü doğru kapıdan geçirin ki sürü ürkmesin. Sürü sessizce geçerse siz de geçersiniz.');
      }
    }

    function selectG8Card(cardId) {
      if (state.g8.placed[cardId]) return;
      userActivatedAudio = true;
      stopSpeech();
      if (typeof duckIntroKopuzBgm === 'function') duckIntroKopuzBgm(false);
      if (typeof playCardSelectTick === 'function') playCardSelectTick();
      state.g8.selectedCardId = state.g8.selectedCardId === cardId ? null : cardId;
      renderView8(document.getElementById('main-stage'));
      if (state.g8.selectedCardId) {
        const card = G8_CARDS.find(c => c.id === cardId);
        announce(`“${card.text}” seçildi. Şimdi Edebî Dil Kapısı (1) veya Günlük Dil Kapısını (2) seçiniz.`, false);
        const firstGate = document.getElementById('gate-edebi');
        if (firstGate && typeof firstGate.focus === 'function') {
          try { firstGate.focus({ preventScroll: true }); } catch (e) { firstGate.focus(); }
        }
      } else {
        announce('Kart seçimi iptal edildi.', false);
        const backCard = document.querySelector(`.s8-card-item[data-card-id="${cardId}"], .duo-tile[data-card-id="${cardId}"]:not(.is-used)`);
        if (backCard && typeof backCard.focus === 'function') {
          try { backCard.focus({ preventScroll: true }); } catch (e) { backCard.focus(); }
        }
      }
    }

    function captureG8CardFlight(cardId, targetGate, dropPt) {
      if (state.a11y.reducedMotion) return null;
      const canvas = document.querySelector('.s8-board-canvas');
      const cardEl = document.querySelector(`.s8-card-item[data-card-id="${cardId}"]`);
      const doorEl = document.querySelector(`#gate-${targetGate} .s8-door-frame`);
      if (!canvas || !cardEl || !doorEl) return null;
      const cRect = canvas.getBoundingClientRect();
      const kRect = cardEl.getBoundingClientRect();
      const dRect = doorEl.getBoundingClientRect();
      if (!cRect.width || !cRect.height) return null;
      const s = currentStageScale || 1;
      const wPct = (kRect.width / cRect.width) * 100;
      const hPct = (kRect.height / cRect.height) * 100;
      let startLeftPx = kRect.left;
      let startTopPx = kRect.top;
      let fromDrop = false;
      if (dropPt && typeof dropPt.x === 'number' && typeof dropPt.y === 'number') {
        startLeftPx = dropPt.x - kRect.width / 2;
        startTopPx = dropPt.y - kRect.height / 2;
        fromDrop = true;
      }
      const leftPct = ((startLeftPx - cRect.left) / cRect.width) * 100;
      const topPct = ((startTopPx - cRect.top) / cRect.height) * 100;
      const dx = ((dRect.left + dRect.width / 2) - (startLeftPx + kRect.width / 2)) / s;
      const dy = ((dRect.top + dRect.height * 0.52) - (startTopPx + kRect.height / 2)) / s;
      return {
        leftPct,
        topPct,
        wPct,
        hPct,
        dx: Math.round(dx),
        dy: Math.round(dy),
        fromDrop
      };
    }

    function animateG8CardThroughGate(cardText, flight) {
      if (!flight) return;
      const canvas = document.querySelector('.s8-board-canvas');
      if (!canvas) return;
      const el = document.createElement('div');
      el.className = 's8-flying-card' + (flight.fromDrop ? ' is-from-drop' : '');
      el.setAttribute('aria-hidden', 'true');
      el.style.left = `${flight.leftPct}%`;
      el.style.top = `${flight.topPct}%`;
      el.style.width = `${flight.wPct}%`;
      el.style.height = `${flight.hPct}%`;
      el.style.setProperty('--s8-dx', `${flight.dx}px`);
      el.style.setProperty('--s8-dy', `${flight.dy}px`);
      el.innerHTML = `
        <img class="s8-card-bg" src="${imgSrc('images/sahne08_kart.png')}" data-orig-src="images/sahne08_kart.png" alt="" aria-hidden="true" role="presentation">
        <span class="s8-card-text">${escapeHtml(cardText)}</span>
      `;
      canvas.appendChild(el);
      setTimeout(() => { if (el && el.parentNode) el.remove(); }, flight.fromDrop ? 840 : 1040);
    }

    function handleG8Drop(e, gate) {
      e.preventDefault();
      e.currentTarget.classList.remove('is-dragover');
      const id = e.dataTransfer.getData('text/plain') || state.g8.selectedCardId;
      if (id) {
        state.g8.selectedCardId = id;
        const dropPt = (typeof e.clientX === 'number' && (e.clientX || e.clientY))
          ? { x: e.clientX, y: e.clientY }
          : null;
        dropG8Into(gate, dropPt);
      }
    }

    function goFromG8ModalToView9() {
      g8SuppressCompleteBox = false;
      if (typeof modalCloseCallback !== 'undefined') modalCloseCallback = null;
      closeModal();
      goToView(9);
    }

    function openG8CompleteModal(autoPlacedGateName = '') {
      g8SuppressCompleteBox = true;
      const boxEl = document.querySelector('.s8-complete-box');
      if (boxEl) boxEl.hidden = true;
      const leadHtml = autoPlacedGateName
        ? `<p class="g5-modal-lead">Son cümle doğru kapı olan <strong>${escapeHtml(autoPlacedGateName)}</strong> bölümüne yerleştirildi.</p>`
        : '';
      openModal(
        'Mağaradan Çıkıldı · Edebî Dil ve Günlük Dil',
        renderModalParchmentBox(`
          ${leadHtml}
          <p class="g5-modal-lead" style="font-weight:700;">Sürü sessizce geçti; iki kardeş şafağa çıktı!</p>
        `, 'is-short-result'),
        () => {
          g8SuppressCompleteBox = false;
          if (state.currentView === 8) renderView8(document.getElementById('main-stage'));
          focusSafe('#btn-g8-next', '#btn-next');
        },
        `
          ${renderPlaqueModalBtn('Sahneyi İncele', 'closeModal()', 'is-modal-secondary')}
          ${renderPlaqueModalBtn('Yolculuk Defteri’ne geç', 'goFromG8ModalToView9()', 'is-modal-primary', 'modal-g8-next-btn')}
        `,
        'is-g5-complete is-modal-compact'
      );
    }

    function animateG8SheepThroughGate(gate, isFinal = false) {
      if (state.a11y && state.a11y.reducedMotion) return;
      const gateEl = document.getElementById('gate-' + gate);
      const frame = gateEl ? gateEl.querySelector('.s8-door-frame') : null;
      if (!frame) return;

      const sheep = document.createElement('div');
      sheep.className = 's8-escaping-sheep';
      sheep.setAttribute('aria-hidden', 'true');
      sheep.innerHTML = `
        <svg viewBox="0 0 64 44" fill="none" aria-hidden="true" focusable="false">
          <!-- Stilize koyun/koç silueti (karanlıktan şafağa süzülen) -->
          <path d="M18 32 L18 41 M24 33 L24 41 M40 33 L40 41 M46 32 L46 41" stroke="#1E140B" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M16 26 C11 26 9 20 13 16 C14 11 20 8 26 10 C30 7 38 7 42 11 C48 10 53 15 51 21 C53 26 49 32 43 32 L21 32 C17 32 15 29 16 26 Z" fill="#23170D" stroke="#F7DF9E" stroke-width="1.2"/>
          <!-- Baş ve kıvrık koç boynuzu -->
          <ellipse cx="53" cy="18" rx="6.5" ry="4.8" transform="rotate(14 53 18)" fill="#1A1109" stroke="#F7DF9E" stroke-width="1"/>
          <path d="M49 14 C46 9 53 7 54 12 C54.5 14 52 15 51 13.5" stroke="#E8C272" stroke-width="1.6" stroke-linecap="round" fill="none"/>
        </svg>
      `;
      frame.appendChild(sheep);
      setTimeout(() => { if (sheep && sheep.parentNode) sheep.remove(); }, 1260);

      if (isFinal) {
        const canvas = document.querySelector('.s8-board-canvas');
        if (canvas) {
          canvas.classList.add('is-dawn-flood');
        }
      }
    }

    function dropG8Into(gate, dropPt = null) {
      userActivatedAudio = true;
      stopSpeech();
      if (typeof duckIntroKopuzBgm === 'function') duckIntroKopuzBgm(false);
      const cardId = state.g8.selectedCardId;
      if (!cardId) {
        announce('Önce bir cümle kartı seçiniz.', true);
        if (lastInputModality === 'keyboard') focusSafe('.duo-tile:not(.is-used):not([disabled])');
        return;
      }
      const card = G8_CARDS.find(c => c.id === cardId);
      if (!card || state.g8.placed[cardId]) return;

      const prevAttempts = state.g8.attempts[cardId] || 0;
      if (g8AwakenResetTimer) return;
      if (card.category === gate) {
        const flight = captureG8CardFlight(cardId, gate, dropPt);
        state.g8.placed[cardId] = gate;
        state.g8.wrongStreak = 0;
        if (state.g8.firstTryOk[cardId] === undefined) state.g8.firstTryOk[cardId] = (prevAttempts === 0);
        state.g8.selectedCardId = null;
        const rem = G8_CARDS.filter(c => !state.g8.placed[c.id]).length;
        if (rem === 0) g8SuppressCompleteBox = true;
        unlockNextIfReady();
        triggerG8GateOpenEffect(gate);
        triggerG8SleepMoodCalm();
        renderView8(document.getElementById('main-stage'));
        animateG8CardThroughGate(card.text, flight);
        animateG8SheepThroughGate(gate, rem === 0);
        hideGameToast();
        const gName = gate === 'edebi' ? 'Edebî dil' : 'Günlük dil';
        announce(`“${card.text}” ögesi ${gName} kapısına yerleştirildi. ${rem > 0 ? `Kalan ${rem} kart var.` : 'Tüm cümleler yerleştirildi, mağaradan çıkıldı.'}`, false);
        if (rem === 0) {
          openG8CompleteModal();
          if (!state.g8.awakenedOnce && G8_CARDS.every(c => state.g8.firstTryOk[c.id] === true) && typeof showGoldSealNotification === 'function') {
            showGoldSealNotification();
          }
        } else if (lastInputModality === 'keyboard') {
          focusSafe('.duo-tile:not(.is-used):not([disabled])', '#btn-next');
        }
      } else {
        const nextAttempts = prevAttempts + 1;
        state.g8.attempts[cardId] = nextAttempts;
        state.g8.firstTryOk[cardId] = false;
        state.g8.wrongStreak = (state.g8.wrongStreak || 0) + 1;
        if (state.g8.wrongStreak >= 3) {
          state.g8.selectedCardId = null;
          persistState();
          triggerG8TepegozAwakenReset();
          return;
        }
        if (nextAttempts === 1) {
          state.g8.selectedCardId = null;
          persistState();
          triggerG8GateShakeEffect(gate);
          renderView8(document.getElementById('main-stage'));
          if (typeof triggerWrongShakeFeedback === 'function') {
            triggerWrongShakeFeedback(`.s8-card-item[data-card-id="${cardId}"]`);
          }
          setDockFeedback('Tepegöz Duraksadı · İpucu', G8_HINT, 'warning');
          announce(`Tepegöz’ün eli kapıda duraksadı. İpucu: ${G8_HINT}`, true);
          if (lastInputModality === 'keyboard') focusSafe(`.duo-tile[data-card-id="${cardId}"]:not(.is-used)`);
        } else {
          const flight = captureG8CardFlight(cardId, card.category, null);
          state.g8.placed[cardId] = card.category;
          state.g8.selectedCardId = null;
          state.g8.explanationShown = true;
          const rem = G8_CARDS.filter(c => !state.g8.placed[c.id]).length;
          if (rem === 0) g8SuppressCompleteBox = true;
          unlockNextIfReady();
          triggerG8GateOpenEffect(card.category);
          renderView8(document.getElementById('main-stage'));
          animateG8CardThroughGate(card.text, flight);
          animateG8SheepThroughGate(card.category, rem === 0);
          hideGameToast();
          const trueName = card.category === 'edebi' ? 'Edebî dil' : 'Günlük dil';
          if (rem === 0) {
            openG8CompleteModal(trueName);
          } else {
            setTimeout(() => {
              if (state.currentView !== 8) return;
              openModal(
                'Edebî Dil ve Günlük Dil',
                renderModalParchmentBox(`
                  <p class="g5-modal-lead">Cümle doğru kapı olan <strong>${trueName}</strong> bölümüne yerleştirildi.</p>
                `, 'is-short-result'),
                () => { if (lastInputModality === 'keyboard') focusSafe('.duo-tile:not(.is-used):not([disabled])', '#btn-next'); },
                null,
                'is-modal-compact'
              );
            }, 1050);
          }
          announce(`“${card.text}” ögesi ${trueName} kapısına yerleştirildi. ${rem > 0 ? `Kalan ${rem} kart var.` : 'Tüm cümleler yerleştirildi.'}`, true);
        }
      }
    }

    /* ---------- GÖRÜNÜM 9: YOLCULUK DEFTERİ (ÜRETİM & ÖZ DEĞERLENDİRME) ---------- */
    const G9_CHECKLIST = [
      'Sözcüklere yeni bir anlam yükleyerek bir imge kurdum.',
      'Mağarayı okurun gözünde canlandıracak ayrıntılar kullandım.',
      'Yazım ve noktalama kurallarına uydum.'
    ];
    const G9_SAMPLE = 'Mağara, dağın açılmış karanlık bir ağzıydı; her nefesinde içimize bir parça gece çekiyordu.';
    let g9KopuzJustStrung = false;

    function renderEmeraldSparkleStar(cx, cy, r, delaySec) {
      const inner = +(r * 0.24).toFixed(2);
      const d = `M ${cx} ${cy - r} L ${cx + inner} ${cy - inner} L ${cx + r} ${cy} L ${cx + inner} ${cy + inner} L ${cx} ${cy + r} L ${cx - inner} ${cy + inner} L ${cx - r} ${cy} L ${cx - inner} ${cy - inner} Z`;
      return `<g class="kopuz-em-star" style="animation-delay:${delaySec}s;">
        <circle cx="${cx}" cy="${cy}" r="${(r * 0.62).toFixed(1)}" class="kopuz-em-star-glow" />
        <path d="${d}" class="kopuz-em-star-shape" />
      </g>`;
    }

    function renderView9(stage) {
      const wc = countWords(state.g9.text);
      const enoughWords = wc >= 3;
      const canFinish = typeof isViewCurrentlyCompleted === 'function' ? isViewCurrentlyCompleted(9) : isViewCompleted(9);

      stage.innerHTML = `
        <h1 id="scene-heading" class="sr-only" tabindex="-1">Tepegöz’ün mağarasını tek bir imge kullanarak bir ya da iki cümleyle anlatın.</h1>

        <section class="scene-showcase" aria-label="Yolculuk Defteri yazma sahnesi">
          <figure class="scene-hero s9-book-hero" role="presentation" style="border-bottom:none;">
            <img class="scene-hero-img" src="${imgSrc('images/sahne09_safak_kus.jpg')}" data-orig-src="images/sahne09_safak_kus.jpg" alt="" aria-hidden="true" role="presentation">

            <svg id="s9-kopuz-string-svg" class="s9-kopuz-string-svg ${canFinish ? 'is-strung' : ''} ${g9KopuzJustStrung ? 'is-animating' : ''}" viewBox="0 0 1200 848" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="presentation" focusable="false">
              <defs>
                <filter id="s9-em-bloom" x="-45%" y="-45%" width="190%" height="190%">
                  <feGaussianBlur stdDeviation="11" result="b1" />
                  <feGaussianBlur stdDeviation="3.5" in="SourceGraphic" result="b2" />
                  <feMerge>
                    <feMergeNode in="b1" />
                    <feMergeNode in="b2" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="s9-em-knot" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#F2FFFA" stop-opacity="1" />
                  <stop offset="32%" stop-color="#2BFFB2" stop-opacity="0.88" />
                  <stop offset="68%" stop-color="#10CC84" stop-opacity="0.38" />
                  <stop offset="100%" stop-color="#0B9E68" stop-opacity="0" />
                </radialGradient>
              </defs>
              <!-- Geniş zümrüt yeşili parıltı halesi (yalnızca 1. kopuz teli) -->
              <g filter="url(#s9-em-bloom)">
                <path d="M 1126 302 L 1121 348 L 1055 768 L 1044 822" fill="none" class="s9-kopuz-string-glow" />
              </g>
              <!-- 1. telin hafif titreşim halesi (üst eşik -> alt eşik) -->
              <path d="M 1121 348 Q 1083 557, 1055 768" fill="none" class="kopuz-tel-vibe is-a" />
              <path d="M 1121 348 Q 1093 559, 1055 768" fill="none" class="kopuz-tel-vibe is-b" />
              <!-- Gergin 1. tel katmanları (gölge + koyu kenar + zümrüt tel + metalik sarım + parlak yansıma) -->
              <path d="M 1126 302 L 1121 348 L 1055 768 L 1044 822" fill="none" class="kopuz-tel-shadow" transform="translate(2.4, 1.5)" />
              <path d="M 1126 302 L 1121 348 L 1055 768 L 1044 822" fill="none" class="kopuz-tel-edge" />
              <path d="M 1126 302 L 1121 348 L 1055 768 L 1044 822" fill="none" class="s9-kopuz-string-core" />
              <path d="M 1126 302 L 1121 348 L 1055 768 L 1044 822" fill="none" class="kopuz-tel-winding" />
              <path d="M 1126 302 L 1121 348 L 1055 768 L 1044 822" fill="none" class="kopuz-tel-highlight" transform="translate(-0.6, -0.3)" />
              <path d="M 1126 302 L 1121 348 L 1055 768 L 1044 822" fill="none" class="s9-kopuz-string-shimmer" />
              <!-- Üst ve alt eşik parıltıları -->
              <circle cx="1121" cy="348" r="18" fill="url(#s9-em-knot)" class="s9-kopuz-knot-halo" style="animation-delay:0.4s;" />
              <circle cx="1055" cy="768" r="20" fill="url(#s9-em-knot)" class="s9-kopuz-knot-halo" style="animation-delay:1.1s;" />
              <!-- 1. tel üzerindeki 4 köşeli zümrüt yıldız parıltıları -->
              ${renderEmeraldSparkleStar(1121, 348, 12, 0.0)}
              ${renderEmeraldSparkleStar(1088, 558, 9.5, 0.9)}
              ${renderEmeraldSparkleStar(1055, 768, 12.5, 1.4)}
            </svg>

            <div class="s9-left-header">
              <p class="s9-page-prompt">Tepegöz’ün mağarasını tek bir imgeyle anlatın.</p>
            </div>

            <div class="s9-right-editor">
              <div class="s9-editor-top-bar">
                <span id="g9-word-count" class="s9-word-pill">Sözcük sayısı: ${wc} (en az 3 sözcük)</span>
              </div>
              <label for="g9-textarea" class="sr-only">Tepegöz’ün mağarasını tek bir imgeyle anlatın.</label>
              <textarea id="g9-textarea" class="s9-textarea" placeholder="Mağaranın karanlığını, taşlarını ya da sesini özgün bir imgeyle anlatın..." oninput="handleG9Input(this.value)">${escapeHtml(state.g9.text)}</textarea>
            </div>

            <div class="s9-right-actions" role="group" aria-label="Defter kontrolleri">
              <div class="s9-btn-row-top">
                ${renderPlaqueModalBtn(state.g9.sampleOpened ? 'Örnek cevap ✓' : 'Örnek cevap', 'openG9Sample()', 'is-s9-sm', 'btn-g9-sample', false)}
              </div>
              ${renderPlaqueModalBtn('Defter sayfasını gör', 'openG9Continue()', 'is-s9-primary', 'btn-g9-continue', !canFinish)}
            </div>

            ${renderSceneReplayBtnHtml(9)}
          </figure>
        </section>
      `;

      hideGameToast();
      g9KopuzJustStrung = false;
      g9PrevWordCount = wc;
      if (typeof startDawnAmbience === 'function') startDawnAmbience();
      if (canFinish) {
        announce('Cümleniz hazır. Defter sayfanızı görmek için Defter sayfasını gör düğmesine basabilirsiniz.', false);
      } else {
        setDockFeedback('Yolculuk Defteri', 'En az 3 sözcüklük cümlenizi yazıp “Defter sayfasını gör” düğmesine basınız.', 'neutral');
      }
      if (lastAutoSpokenView !== 9) {
        lastAutoSpokenView = 9;
        speakAs('dede', 'Kopuzuma ilk tel bağlandı, yavrularım. Bir söz kazandınız. Şimdi o sözü deftere yazın ki yol unutmasın.');
      }
    }

    let g9PrevWordCount = 0;

    function handleG9Input(val) {
      userActivatedAudio = true;
      state.g9.text = val;
      const wc = countWords(val);
      const enough = wc >= 3;
      if (g9PrevWordCount < 3 && wc >= 3) {
        if (typeof playQuillSealSound === 'function') playQuillSealSound();
      }
      g9PrevWordCount = wc;
      const wcEl = document.getElementById('g9-word-count');
      if (wcEl) wcEl.textContent = `Sözcük sayısı: ${wc} (en az 3 sözcük)`;
      const btnCont = document.getElementById('btn-g9-continue');
      const doneNow = typeof isViewCurrentlyCompleted === 'function' ? isViewCurrentlyCompleted(9) : isViewCompleted(9);
      if (btnCont) {
        btnCont.classList.toggle('is-locked', !doneNow);
        btnCont.setAttribute('aria-label', doneNow ? 'Defter sayfasını gör' : 'Defter sayfasını gör — önce en az 3 sözcük yazınız');
      }
      const kSvg = document.getElementById('s9-kopuz-string-svg');
      if (kSvg) {
        const wasStrung = kSvg.classList.contains('is-strung');
        kSvg.classList.toggle('is-strung', doneNow);
        if (doneNow && !wasStrung) {
          kSvg.classList.remove('is-animating');
          void kSvg.offsetWidth;
          kSvg.classList.add('is-animating');
        }
      }
      unlockNextIfReady();
    }

    function openG9Continue() {
      const doneNow = typeof isViewCurrentlyCompleted === 'function' ? isViewCurrentlyCompleted(9) : isViewCompleted(9);
      if (!doneNow) {
        announce('Devam etmek için en az 3 sözcük yazınız.', true);
        focusSafe('#g9-textarea');
        return;
      }
      unlockNextIfReady();
      goToView(10);
    }

    function openG9Sample() {
      const html = `
        <div class="g9-sample-modal-wrap">
          <p class="g9-sample-intro">Aşağıdaki örnek cevabı inceleyip kendi imgenizle karşılaştırın:</p>
          <div class="g5-modal-text-frame is-short-result g9-sample-parchment">
            <img class="g5-modal-text-frame-bg" src="${imgSrc('images/yazialanikare.png')}" data-orig-src="images/yazialanikare.png" alt="" aria-hidden="true" role="presentation">
            <blockquote class="g5-modal-text-inner g9-sample-quote">“${escapeHtml(G9_SAMPLE)}”</blockquote>
          </div>
          <p class="g9-sample-note">
            Bu cümlede mağara, “dağın açılmış karanlık bir ağzı” ve “içine gece çeken bir nefes” imgeleriyle okurun gözünde canlandırılmıştır.
          </p>
        </div>
      `;
      openModal('Örnek Cevap', html, () => {
        state.g9.sampleOpened = true;
        unlockNextIfReady();
        renderView9(document.getElementById('main-stage'));
        focusSafe('#g9-textarea');
      }, null, 'is-modal-compact');
    }

    /* ---------- GÖRÜNÜM 10: YOLCULUK DEFTERİ · LEVEL 1 SAYFASI ---------- */
    function computeLevel1Summary() {
      const wheel = getWheelData();
      const g5Data = getG5Data();

      const wheelFirst = wheel.filter(it => state.g4.statuses[it.id] === 'first').length;
      const g5First = g5Data.cards.filter(c => state.g5.firstTryOk[c.id] === true).length;
      const g6MatchFirst = G6_VERSES.filter(v => state.g6.firstTryOk[v.id] === true).length;
      const g6First = g6MatchFirst + (state.g6.mcqFirstTryOk === true ? 1 : 0);
      const g8First = G8_CARDS.filter(c => state.g8.firstTryOk[c.id] === true).length;

      // Yalnızca ilk denemede yanlış yapılan kavramları topla (tekrarsız)
      const missedSet = new Set();
      wheel.forEach(it => {
        if (state.g4.statuses[it.id] && state.g4.statuses[it.id] !== 'first') missedSet.add(it.concept);
      });
      g5Data.cards.forEach(c => {
        if (state.g5.firstTryOk[c.id] === false) missedSet.add(c.concept);
      });
      if (G6_VERSES.some(v => state.g6.firstTryOk[v.id] === false)) missedSet.add('imge');
      if (state.g6.mcqFirstTryOk === false) missedSet.add('sembol');
      G8_CARDS.forEach(c => {
        if (state.g8.firstTryOk[c.id] === false) missedSet.add(c.concept);
      });

      const missedConcepts = Array.from(missedSet).map(name => ({
        name,
        desc: CONCEPT_GLOSSARY[name] || ''
      }));

      return { wheelFirst, g5First, g6First, g8First, missedConcepts };
    }

    function renderView10(stage) {
      const r = computeLevel1Summary();
      const noteText = state.g9.text.trim() || '(Henüz defter notu yazılmadı.)';

      stage.innerHTML = `
        <h1 id="scene-heading" class="sr-only" tabindex="-1">Yolculuk Defteri · Tepegöz Sayfası</h1>

        <article class="scene-showcase s10-board-showcase" aria-label="Yolculuk Defteri sayfası">
          <div class="s10-board-canvas">
            <img class="s10-board-img" src="${imgSrc('images/deftersayfa.jpg')}" data-orig-src="images/deftersayfa.jpg" alt="" aria-hidden="true" role="presentation">

            <svg class="kopuz-emerald-string-svg is-s10" viewBox="0 0 1491 1055" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="presentation" focusable="false">
              <defs>
                <filter id="s10-em-bloom" x="-45%" y="-45%" width="190%" height="190%">
                  <feGaussianBlur stdDeviation="12" result="b1" />
                  <feGaussianBlur stdDeviation="4" in="SourceGraphic" result="b2" />
                  <feMerge>
                    <feMergeNode in="b1" />
                    <feMergeNode in="b2" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="s10-em-knot" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#F2FFFA" stop-opacity="1" />
                  <stop offset="32%" stop-color="#28FFB0" stop-opacity="0.90" />
                  <stop offset="68%" stop-color="#0FC882" stop-opacity="0.40" />
                  <stop offset="100%" stop-color="#0A9662" stop-opacity="0" />
                </radialGradient>
                <linearGradient id="s10-em-ribbon" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#7CFFCE" stop-opacity="0.92" />
                  <stop offset="65%" stop-color="#1CE298" stop-opacity="0.70" />
                  <stop offset="100%" stop-color="#10B278" stop-opacity="0.10" />
                </linearGradient>
              </defs>
              <!-- Geniş zümrüt ışık halesi (kopuz gövdesi ve sapına yansıyan parıltı) -->
              <g filter="url(#s10-em-bloom)">
                <path d="M 68 304 L 72 353 L 164 683 L 177 730" fill="none" class="kopuz-tel-bloom" />
                <path d="M 63 354 Q 60 398, 63 446" fill="none" class="kopuz-ribbon-glow" />
              </g>
              <!-- Görseldeki mevcut yeşil bağ kurdelesinin yumuşak zümrüt parıltısı -->
              <path d="M 63 354 Q 60 398, 63 446" fill="none" stroke="url(#s10-em-ribbon)" class="kopuz-ribbon-sheen" />
              <!-- Üst eşik -> alt eşik arası tınlayan tel titreşim halesi -->
              <path d="M 72 353 Q 112 520, 164 683" fill="none" class="kopuz-tel-vibe is-a" />
              <path d="M 72 353 Q 124 516, 164 683" fill="none" class="kopuz-tel-vibe is-b" />
              <!-- Gergin 1. kopuz teli (ahşaba düşen gölge + metalik sarımlı 3 katmanlı tel + akan ışık dalgası) -->
              <path d="M 68 304 L 72 353 L 164 683 L 177 730" fill="none" class="kopuz-tel-shadow" transform="translate(2.8, 1.8)" />
              <path d="M 68 304 L 72 353 L 164 683 L 177 730" fill="none" class="kopuz-tel-edge" />
              <path d="M 68 304 L 72 353 L 164 683 L 177 730" fill="none" class="kopuz-tel-body" />
              <path d="M 68 304 L 72 353 L 164 683 L 177 730" fill="none" class="kopuz-tel-winding" />
              <path d="M 68 304 L 72 353 L 164 683 L 177 730" fill="none" class="kopuz-tel-highlight" transform="translate(-0.7, -0.3)" />
              <path d="M 68 304 L 72 353 L 164 683 L 177 730" fill="none" class="kopuz-tel-pulse" />
              <!-- Üst eşikte ve burgu ucunda sarılı yeşil tel düğümü -->
              <path d="M 62 352 L 80 350 M 63 356 L 81 354 M 63 305 L 74 303" fill="none" class="kopuz-tel-coil" />
              <!-- Düğüm, ses deliği ve alt eşik ışık haleleri -->
              <circle cx="71" cy="353" r="24" fill="url(#s10-em-knot)" class="kopuz-em-knot-halo" />
              <circle cx="118" cy="518" r="18" fill="url(#s10-em-knot)" class="kopuz-em-knot-halo" style="animation-delay:0.55s;" />
              <circle cx="164" cy="683" r="22" fill="url(#s10-em-knot)" class="kopuz-em-knot-halo" style="animation-delay:1.1s;" />
              <!-- Belirgin 4 köşeli zümrüt yıldız parıltıları -->
              ${renderEmeraldSparkleStar(71, 353, 14, 0.0)}
              ${renderEmeraldSparkleStar(96, 440, 10.5, 0.6)}
              ${renderEmeraldSparkleStar(124, 540, 12, 1.15)}
              ${renderEmeraldSparkleStar(164, 683, 13.5, 1.7)}
              ${renderEmeraldSparkleStar(62, 404, 8.5, 0.9)}
            </svg>

            <div class="s10-sky-title-zone">
              <h2 class="s10-sky-title">${state.character === 'bengu' ? 'Bengü’nün' : 'Ayaz’ın'} Defterinden</h2>
              <div class="s10-sky-subtitle">1. Durak · Tepegöz’ün Mağarası</div>
            </div>

            <div class="s10-notebook-zone">
              <div class="s10-nb-header">
                <h3 class="s10-nb-title">Yolculuk Notunuz</h3>
              </div>
              <div class="s10-nb-note-box">
                <p class="s10-nb-note-text">“${escapeHtml(noteText)}”</p>
              </div>
            </div>

            <h3 class="s10-plaque-title is-left">Tekrarı Önerilen Kavramlar</h3>
            <section class="s10-card-zone is-left" aria-label="Tekrarı önerilen kavramlar">
              ${r.missedConcepts.length === 0
          ? '<div class="s10-all-ok">Tekrar etmeniz gereken bir kavram yok. Yolunuz açık olsun.</div>'
          : `<ul class="s10-concepts-list">
                    ${r.missedConcepts.map(c => `
                      <li class="s10-concept-item">
                        <strong>${escapeHtml(c.name)}:</strong><span>${escapeHtml(c.desc)}</span>
                      </li>
                    `).join('')}
                  </ul>`}
            </section>

            <h3 class="s10-plaque-title is-right">İlk Deneme Sonuçları</h3>
            <div class="s10-card-zone is-right">
              <ul class="s10-results-list" aria-label="Görev bazlı ilk deneme sonuçları">
                <li class="s10-results-row" style="animation-delay:0ms;">
                  <span>Söz Çemberi</span>
                  <span class="s10-results-val">${r.wheelFirst} / 10 ilk denemede</span>
                </li>
                <li class="s10-results-row" style="animation-delay:120ms;">
                  <span>Zayıf Yer</span>
                  <span class="s10-results-val">${r.g5First} / 4 ilk denemede</span>
                </li>
                <li class="s10-results-row" style="animation-delay:240ms;">
                  <span>Ateşi Harla</span>
                  <span class="s10-results-val">${r.g6First} / 5 ilk denemede</span>
                </li>
                <li class="s10-results-row" style="animation-delay:360ms;">
                  <span>Postla Çık</span>
                  <span class="s10-results-val">${r.g8First} / 6 ilk denemede</span>
                </li>
              </ul>
            </div>

            <div class="s10-actions-zone no-print">
              <button type="button" class="plaque-action-btn s10-action-btn" onclick="completeView10()">
                <img class="plaque-bg is-gri" src="${imgSrc('images/btn_gri.png')}" data-orig-src="images/btn_gri.png" alt="" aria-hidden="true" role="presentation">
                <img class="plaque-bg is-sari" src="${imgSrc('images/btn_sari.png')}" data-orig-src="images/btn_sari.png" alt="" aria-hidden="true" role="presentation">
                <img class="plaque-bg is-yesil" src="${imgSrc('images/btn_yesil.png')}" data-orig-src="images/btn_yesil.png" alt="" aria-hidden="true" role="presentation">
                <span class="plaque-btn-label">Devam et</span>
              </button>
            </div>

            ${renderSceneReplayBtnHtml(10)}
          </div>
        </article>
      `;

      hideGameToast();
      if (!state.a11y.voiceEnabled) {
        announce('Defter sayfanız hazır. Devam et düğmesiyle Oyun Özeti sahnesine geçebilirsiniz.', false);
      }
      if (lastAutoSpokenView !== 10) {
        lastAutoSpokenView = 10;
        if (typeof playPageTurnSound === 'function') playPageTurnSound();
        speakAs('dede', 'Tepegöz’ün kapısından söz geçirdi. Yolun ötesinde canını bir şişede saklayan bir dev var. Ama önce dinlenin.');
      }
    }

    function completeView10() {
      unlockNextIfReady();
      goToView(11);
    }

    /* Altın Mühürler (ilk denemede hatasız tamamlama) ve Yolcu Ünvanı hesabı */
    function computeGoldSeals() {
      const r = computeLevel1Summary();
      const byView = {
        4: isViewCompleted(4) && r.wheelFirst === getWheelData().length,
        5: isViewCompleted(5) && r.g5First === getG5Data().cards.length,
        6: isViewCompleted(6) && r.g6First === (G6_VERSES.length + 1),
        8: isViewCompleted(8) && !state.g8.awakenedOnce && r.g8First === G8_CARDS.length
      };
      const count = [4, 5, 6, 8].filter(id => byView[id]).length;
      let rankTitle = 'Genç Yolcu';
      let rankCls = 'is-rank-novice';
      if (count === 4) {
        rankTitle = 'Usta Ozan';
        rankCls = 'is-rank-master';
      } else if (count >= 2) {
        rankTitle = 'Bilge Yolcu';
        rankCls = 'is-rank-sage';
      }
      return { byView, count, total: 4, rankTitle, rankCls };
    }

    /* ---------- GÖRÜNÜM 11: TEBRİKLER & EBA TAMAMLAMA KONTROLÜ (tebrikler.png ENTEGRE PANO) ---------- */
    function renderView11(stage) {
      const allDone = isAllCompleted();
      const goldSeals = computeGoldSeals();
      const tasks = VIEWS.filter(v => v.trackable);
      const pendingTasks = tasks.filter(t => !isViewCompleted(t.id));
      const pendingCount = pendingTasks.length;
      const firstPending = pendingTasks[0];

      if (allDone && !state.ebaCompletedSent) {
        state.ebaCompletedSent = true;
        state.hasCompletedOnce = true;
        ebaBridge.markCompleted();
        persistState();
        updateEbaBadge();
      }

      stage.innerHTML = `
        <section class="scene-showcase congrats-panel s11-board-showcase ${allDone ? '' : 'is-incomplete'}" aria-label="Oyun Özeti ve görev durumu">
          <div class="s11-board-canvas">
            <img class="s11-board-img" src="${imgSrc('images/sahne11_tebrikler.jpg')}" data-orig-src="images/sahne11_tebrikler.jpg" alt="" aria-hidden="true" role="presentation">

            <svg class="kopuz-emerald-string-svg is-s11" viewBox="0 0 1400 990" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="presentation" focusable="false">
              <defs>
                <filter id="s11-em-bloom" x="-45%" y="-45%" width="190%" height="190%">
                  <feGaussianBlur stdDeviation="12.5" result="b1" />
                  <feGaussianBlur stdDeviation="4" in="SourceGraphic" result="b2" />
                  <feMerge>
                    <feMergeNode in="b1" />
                    <feMergeNode in="b2" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="s11-em-knot" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#F2FFFA" stop-opacity="1" />
                  <stop offset="32%" stop-color="#28FFB0" stop-opacity="0.90" />
                  <stop offset="68%" stop-color="#0FC882" stop-opacity="0.40" />
                  <stop offset="100%" stop-color="#0A9662" stop-opacity="0" />
                </radialGradient>
                <linearGradient id="s11-em-ribbon" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#7CFFCE" stop-opacity="0.95" />
                  <stop offset="65%" stop-color="#1CE298" stop-opacity="0.72" />
                  <stop offset="100%" stop-color="#10B278" stop-opacity="0.18" />
                </linearGradient>
              </defs>
              <!-- Geniş zümrüt ışık halesi -->
              <g filter="url(#s11-em-bloom)">
                <path d="M 1338 252 L 1313 339 L 1176 856 L 1158 937" fill="none" class="kopuz-tel-bloom" />
                <path d="M 1314 338 Q 1291 317, 1272 327" fill="none" class="kopuz-ribbon-glow" />
              </g>
              <!-- Görseldeki mevcut kurdele düğümünün yumuşak zümrüt parıltısı -->
              <path d="M 1314 338 Q 1291 317, 1272 327" fill="none" stroke="url(#s11-em-ribbon)" class="kopuz-ribbon-sheen" />
              <!-- Üst eşik -> alt eşik arası tınlayan tel titreşim halesi -->
              <path d="M 1313 339 Q 1237 596, 1176 856" fill="none" class="kopuz-tel-vibe is-a" />
              <path d="M 1313 339 Q 1252 600, 1176 856" fill="none" class="kopuz-tel-vibe is-b" />
              <!-- Gergin 1. kopuz teli (ahşaba düşen gölge + metalik sarımlı 3 katmanlı tel + akan ışık dalgası) -->
              <path d="M 1338 252 L 1313 339 L 1176 856 L 1158 937" fill="none" class="kopuz-tel-shadow" transform="translate(2.8, 1.8)" />
              <path d="M 1338 252 L 1313 339 L 1176 856 L 1158 937" fill="none" class="kopuz-tel-edge" />
              <path d="M 1338 252 L 1313 339 L 1176 856 L 1158 937" fill="none" class="kopuz-tel-body" />
              <path d="M 1338 252 L 1313 339 L 1176 856 L 1158 937" fill="none" class="kopuz-tel-winding" />
              <path d="M 1338 252 L 1313 339 L 1176 856 L 1158 937" fill="none" class="kopuz-tel-highlight" transform="translate(-0.7, -0.3)" />
              <path d="M 1338 252 L 1313 339 L 1176 856 L 1158 937" fill="none" class="kopuz-tel-pulse" />
              <!-- Üst eşikte ve burgu ucunda sarılı yeşil tel düğümü -->
              <path d="M 1303 336 L 1325 342 M 1302 340 L 1324 346 M 1332 251 L 1345 254" fill="none" class="kopuz-tel-coil" />
              <!-- Düğüm, gövde orta ve alt eşik ışık haleleri -->
              <circle cx="1313" cy="339" r="26" fill="url(#s11-em-knot)" class="kopuz-em-knot-halo" />
              <circle cx="1244" cy="598" r="20" fill="url(#s11-em-knot)" class="kopuz-em-knot-halo" style="animation-delay:0.6s;" />
              <circle cx="1176" cy="856" r="24" fill="url(#s11-em-knot)" class="kopuz-em-knot-halo" style="animation-delay:1.15s;" />
              <!-- Belirgin 4 köşeli zümrüt yıldız parıltıları -->
              ${renderEmeraldSparkleStar(1313, 339, 15, 0.0)}
              ${renderEmeraldSparkleStar(1280, 464, 10.5, 0.5)}
              ${renderEmeraldSparkleStar(1244, 598, 13, 1.05)}
              ${renderEmeraldSparkleStar(1208, 734, 11, 1.55)}
              ${renderEmeraldSparkleStar(1176, 856, 14.5, 2.0)}
            </svg>

            ${renderSceneReplayBtnHtml(11)}

            <div class="s11-header-zone">
              <h1 id="scene-heading" class="s11-title" tabindex="-1">Oyun Özeti</h1>
            </div>

            <div class="s11-tasks-zone">
              <ul class="s11-completion-grid" aria-label="Oyun görevleri durumu">
                ${tasks.map((t, idx) => {
        const done = isViewCompleted(t.id);
        const isGold = Boolean(goldSeals.byView[t.id]);
        return `
                    <li>
                      <button type="button" class="s11-task-pill ${done ? 'is-done' : 'is-pending'} ${isGold ? 'is-gold-seal' : ''}"
                        style="animation-delay:${idx * 55}ms;"
                        onclick="goToView(${t.id})"
                        aria-label="${escapeHtml(t.label)}: ${isGold ? 'Altın Mühür ile tamamlandı' : (done ? 'Tamamlandı' : 'Tamamlanmadı, gitmek için seçiniz')}">
                        <span class="s11-task-left">
                          <span class="s11-task-seal" aria-hidden="true">${isGold ? renderGoldSealEmblemSvg(14) : (done ? '✓' : (idx + 1))}</span>
                          <span class="s11-task-name">${escapeHtml(t.label)}</span>
                        </span>
                        <span class="s11-task-state">${isGold ? 'Altın Mühür' : (done ? 'Tamamlandı' : 'Bekliyor')}</span>
                      </button>
                    </li>
                  `;
      }).join('')}
              </ul>
            </div>

            <div class="s11-message-zone">
              ${allDone ? `
                <div class="s11-kopuz-wrap">
                  <div class="s11-rank-badge ${goldSeals.rankCls}" role="note" aria-label="Kazanılan ünvan: ${escapeHtml(goldSeals.rankTitle)} — ${goldSeals.count} / ${goldSeals.total} Altın Mühür">
                    <span class="s11-rank-medallion" aria-hidden="true">${renderGoldSealEmblemSvg(19)}</span>
                    <span class="s11-rank-title">${escapeHtml(goldSeals.rankTitle)}</span>
                    <span class="s11-rank-sep" aria-hidden="true">◆</span>
                    <span class="s11-rank-count">${goldSeals.count}/${goldSeals.total} Altın Mühür</span>
                  </div>
                </div>
                <h2 class="s11-subtitle">Tebrikler</h2>
                <p class="s11-desc">
                  Sözün İnceliği temasındaki görevlerle Tepegöz engelini aştınız, Zümrüdüanka yavrusunun yarasını sardınız ve Dede Korkut’un kopuzuna ilk teli kazandırdınız.
                </p>
              ` : `
                <h2 class="s11-subtitle">Yolculuk henüz tamamlanmadı.</h2>
                <p class="s11-desc">
                  Yukarıda “Bekliyor” yazan sahneye tıklayarak<br>maceraya kaldığın yerden devam edebilirsin.
                </p>
              `}
            </div>

            <div class="s11-journey-zone" role="region" aria-label="Sonraki yolculuk durakları">
              <div class="s11-journey-heading">Kaf Dağı Yolculuğu · Sonraki Duraklar</div>
              <div class="s11-journey-steps">
                ${JOURNEY_LEVELS.map((lv, idx) => {
        const cls = idx === 0 ? (allDone ? 'is-done' : 'is-active') : (idx === 1 ? 'is-next-teaser' : '');
        const badge = idx === 0 ? (allDone ? '✓ Tamamlandı' : 'Devam Ediyor') : (idx === 1 ? 'Sıradaki Durak' : 'Tema Sonunda');
        const kickerHtml = lv.code === 'Final' ? `Final<br>${badge}` : badge;
        return `
                    <div class="s11-journey-node ${cls}">
                      <div class="s11-node-kicker">${kickerHtml}</div>
                      <div class="s11-node-name">${escapeHtml(lv.title)}</div>
                      <div class="s11-node-theme">${escapeHtml(lv.theme)}</div>
                    </div>
                  `;
      }).join('')}
              </div>
            </div>

            <div class="s11-actions-zone">
              ${allDone
                ? renderPlaqueModalBtn('Defter Sayfasına Dön', 'goToView(10)', 'is-modal-secondary')
                : (firstPending ? renderPlaqueModalBtn(`${firstPending.label} Sahnesine Git`, `goToView(${firstPending.id})`, 'is-modal-secondary') : '')}
            </div>
          </div>
        </section>
      `;

      if (allDone) {
        setDockFeedback('Etkinlik Tamamlandı', 'Tebrikler! Tüm aşamaları başarıyla tamamladınız.', 'correct');
        if (lastAutoSpokenView !== 11) {
          lastAutoSpokenView = 11;
          if (typeof playLevel1FinaleChordAndWings === 'function') playLevel1FinaleChordAndWings();
        }
      } else {
        setDockFeedback('Yolculuk Devam Ediyor', 'Yukarıda “Bekliyor” yazan sahneye tıklayarak maceraya kaldığın yerden devam edebilirsin.', 'warning');
        if (lastAutoSpokenView !== 11) {
          lastAutoSpokenView = 11;
        }
      }
    }

