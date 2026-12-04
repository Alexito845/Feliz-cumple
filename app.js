/**
 * =========================================================================
 *  APP.JS — LÓGICA DEL CANDADO, CRONÓMETRO, AUDIO, GALERÍA Y ANIMACIONES
 * =========================================================================
 */
(function () {
  "use strict";

  const CFG = window.CONFIG_REGALO;
  if (!CFG) {
    console.error("No se encontró CONFIG_REGALO. Verifica que datos.js cargue correctamente.");
    return;
  }

  // -----------------------------------------------------------------------
  // PARÁMETROS DE PRUEBA EN LA URL (?test=true y ?unlocked=true)
  // -----------------------------------------------------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const isTestMode = urlParams.get("test") === "true";
  const isSkipUnlocked = urlParams.get("unlocked") === "true";

  // -----------------------------------------------------------------------
  // REFERENCIAS DEL DOM
  // -----------------------------------------------------------------------
  const dom = {
    body: document.body,
    sparklesCanvas: document.getElementById("sparklesCanvas"),
    confettiCanvas: document.getElementById("confettiCanvas"),

    lockScreen: document.getElementById("lockScreen"),
    lockEyebrow: document.getElementById("lockEyebrow"),
    lockTitle: document.getElementById("lockTitle"),
    lockPhrase: document.getElementById("lockPhrase"),
    padlockButton: document.getElementById("padlockButton"),
    padlockImg: document.getElementById("padlockImg"),
    unlockFlash: document.getElementById("unlockFlash"),
    timerDisplay: document.getElementById("timerDisplay"),
    timerGhost: document.getElementById("timerGhost"),
    timerText: document.getElementById("timerText"),
    teaseToast: document.getElementById("teaseToast"),
    unlockActionWrap: document.getElementById("unlockActionWrap"),
    openSurpriseBtn: document.getElementById("openSurpriseBtn"),
    openSurpriseLabel: document.getElementById("openSurpriseLabel"),

    surpriseContent: document.getElementById("surpriseContent"),
    heroEyebrow: document.getElementById("heroEyebrow"),
    heroPrefix: document.getElementById("heroPrefix"),
    heroName: document.getElementById("heroName"),
    heroSubtitle: document.getElementById("heroSubtitle"),
    scrollCueText: document.getElementById("scrollCueText"),

    galleryTitle: document.getElementById("galleryTitle"),
    gallerySubtitle: document.getElementById("gallerySubtitle"),
    memoriesGrid: document.getElementById("memoriesGrid"),

    letterEyebrow: document.getElementById("letterEyebrow"),
    letterEnvelopeTitle: document.getElementById("letterEnvelopeTitle"),
    envelopeBox: document.getElementById("envelopeBox"),
    openEnvelopeBtn: document.getElementById("openEnvelopeBtn"),
    letterPaper: document.getElementById("letterPaper"),
    letterSalutation: document.getElementById("letterSalutation"),
    letterBody: document.getElementById("letterBody"),
    letterClosing: document.getElementById("letterClosing"),
    letterSignature: document.getElementById("letterSignature"),
    letterPostscript: document.getElementById("letterPostscript"),
    footerText: document.getElementById("footerText"),

    lightbox: document.getElementById("lightbox"),
    lightboxMediaWrap: document.getElementById("lightboxMediaWrap"),
    lightboxDate: document.getElementById("lightboxDate"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxPhrase: document.getElementById("lightboxPhrase"),
    lightboxPrev: document.getElementById("lightboxPrev"),
    lightboxNext: document.getElementById("lightboxNext"),

    musicToggle: document.getElementById("musicToggle"),
    bgMusic: document.getElementById("bgMusic")
  };

  // -----------------------------------------------------------------------
  // RESPALDO VECTORIAL (SVG) DEL CANDADO DE CORAZÓN
  // Si todavía no subes candado-cerrado.png / candado-abierto.png a ./assets/,
  // se muestra este candado metálico rosa-dorado con exactamente las mismas
  // proporciones (354x460) que tu imagen de referencia.
  // -----------------------------------------------------------------------
  function crearSvgCandado(abierto) {
    const shacklePath = abierto
      ? `
        <rect x="88" y="138" width="44" height="16" rx="7" fill="url(#roseRing)" stroke="#9b2f50" stroke-width="1.5"/>
        <path d="M236 146 L236 96 C236 42 326 42 326 96 L326 140 L314 140 L314 152 L326 152 L326 160"
              fill="none" stroke="url(#shackleGrad)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M236 146 L236 96 C236 44 326 44 326 96 L326 138"
              fill="none" stroke="rgba(255,244,236,0.58)" stroke-width="6" stroke-linecap="round"/>
        <rect x="214" y="138" width="44" height="16" rx="7" fill="url(#roseRing)" stroke="#9b2f50" stroke-width="1.5"/>
      `
      : `
        <path d="M110 148 L110 100 C110 38 244 38 244 100 L244 148"
              fill="none" stroke="url(#shackleGrad)" stroke-width="28" stroke-linecap="round"/>
        <path d="M110 142 L110 100 C110 42 244 42 244 100 L244 142"
              fill="none" stroke="rgba(255,244,236,0.58)" stroke-width="6" stroke-linecap="round"/>
        <rect x="88" y="138" width="44" height="16" rx="7" fill="url(#roseRing)" stroke="#9b2f50" stroke-width="1.5"/>
        <rect x="222" y="138" width="44" height="16" rx="7" fill="url(#roseRing)" stroke="#9b2f50" stroke-width="1.5"/>
      `;

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 354 460" width="354" height="460">
        <defs>
          <linearGradient id="shackleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f9c2ce"/>
            <stop offset="35%" stop-color="#e87a90"/>
            <stop offset="70%" stop-color="#c94b6b"/>
            <stop offset="100%" stop-color="#f6c7b4"/>
          </linearGradient>
          <linearGradient id="roseRing" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#f9ccd4"/>
            <stop offset="50%" stop-color="#e37289"/>
            <stop offset="100%" stop-color="#f7d3ba"/>
          </linearGradient>
          <radialGradient id="heartBody" cx="38%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#ffceda"/>
            <stop offset="28%" stop-color="#f089a0"/>
            <stop offset="68%" stop-color="#d85877"/>
            <stop offset="100%" stop-color="#9e2d4e"/>
          </radialGradient>
          <linearGradient id="heartRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffe5ec"/>
            <stop offset="45%" stop-color="#e87a90"/>
            <stop offset="100%" stop-color="#8e2343"/>
          </linearGradient>
          <linearGradient id="screenBezel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#9c2f4f"/>
            <stop offset="50%" stop-color="#f5a2b4"/>
            <stop offset="100%" stop-color="#ffdce5"/>
          </linearGradient>
        </defs>

        ${shacklePath}

        <path d="M180 444
                 C174 440 22 342 22 232
                 C22 172 68 142 118 142
                 C149 142 170 158 180 176
                 C190 158 212 142 243 142
                 C294 142 338 172 338 232
                 C338 342 186 440 180 444 Z"
              fill="url(#heartBody)" stroke="url(#heartRim)" stroke-width="6"/>

        <path d="M180 426
                 C170 419 40 330 40 232
                 C40 184 78 158 118 158
                 C147 158 168 175 180 194
                 C192 175 213 158 242 158
                 C283 158 320 184 320 232
                 C320 330 190 419 180 426 Z"
              fill="none" stroke="rgba(255,236,241,0.5)" stroke-width="2.5"/>

        <path d="M62 192 C72 174 96 170 112 182 C122 189 116 202 106 196"
              fill="none" stroke="rgba(255,232,238,0.58)" stroke-width="3" stroke-linecap="round"/>
        <path d="M298 192 C288 174 264 170 248 182 C238 189 244 202 254 196"
              fill="none" stroke="rgba(255,232,238,0.58)" stroke-width="3" stroke-linecap="round"/>
        <path d="M114 366 C138 378 156 392 174 410"
              fill="none" stroke="rgba(255,222,231,0.45)" stroke-width="3" stroke-linecap="round"/>
        <path d="M246 366 C222 378 204 392 186 410"
              fill="none" stroke="rgba(255,222,231,0.45)" stroke-width="3" stroke-linecap="round"/>

        <rect x="76" y="234" width="227" height="87" rx="14" fill="url(#screenBezel)"/>
        <rect x="82" y="240" width="215" height="75" rx="10" fill="#210f15"/>
      </svg>
    `.trim();

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  const FALLBACK_LOCK_CLOSED = crearSvgCandado(false);
  const FALLBACK_LOCK_OPEN = crearSvgCandado(true);

  const padlockAssetState = {
    closedSrc: CFG.archivos.candadoCerrado,
    openSrc: CFG.archivos.candadoAbierto
  };

  function precargarCandados() {
    const imgCerrado = new Image();
    imgCerrado.onerror = () => {
      padlockAssetState.closedSrc = FALLBACK_LOCK_CLOSED;
      if (!state.unlocked) {
        dom.padlockImg.src = FALLBACK_LOCK_CLOSED;
      }
    };
    imgCerrado.src = CFG.archivos.candadoCerrado;

    const imgAbierto = new Image();
    imgAbierto.onerror = () => {
      padlockAssetState.openSrc = FALLBACK_LOCK_OPEN;
      if (state.unlocked) {
        dom.padlockImg.src = FALLBACK_LOCK_OPEN;
      }
    };
    imgAbierto.src = CFG.archivos.candadoAbierto;
  }

  // -----------------------------------------------------------------------
  // ESTADO GLOBAL DE LA APP
  // -----------------------------------------------------------------------
  const state = {
    unlocked: false,
    enteredSurprise: false,
    targetTimestamp: 0,
    countdownTimerId: null,
    teaseIndex: 0,
    teaseTimeoutId: null,

    // Estado de audio y videos
    musicAvailable: true,
    musicPlaying: false,
    userPausedMusic: false,
    resumeMusicAfterVideo: false,
    fadeRafId: null,
    videoResumeTimeoutId: null,
    activeVideos: new Set(),

    // Estado de Lightbox
    photoItems: [],
    currentPhotoIndex: 0,
    touchStartX: 0
  };

  // -----------------------------------------------------------------------
  // POBLAR TEXTOS DESDE DATOS.JS
  // -----------------------------------------------------------------------
  function inicializarTextos() {
    document.title = `Feliz Cumpleaños, ${CFG.nombreNovia} ✨`;

    dom.lockEyebrow.textContent = CFG.bloqueo.etiquetaSuperior;
    dom.lockTitle.textContent = CFG.bloqueo.tituloSuspenso;
    dom.lockPhrase.textContent = CFG.bloqueo.fraseRomantica;
    dom.openSurpriseLabel.textContent = CFG.bloqueo.botonAbrir;

    dom.heroEyebrow.textContent = CFG.bienvenida.eyebrow;
    dom.heroPrefix.textContent = CFG.bienvenida.tituloPrefijo;
    dom.heroName.textContent = CFG.nombreNovia;
    dom.heroSubtitle.textContent = CFG.bienvenida.subtitulo;
    dom.scrollCueText.textContent = CFG.bienvenida.indicadorScroll;

    dom.galleryTitle.textContent = CFG.galeria.titulo;
    dom.gallerySubtitle.textContent = CFG.galeria.subtitulo;

    dom.letterEyebrow.textContent = CFG.carta.etiquetaSobre;
    dom.letterEnvelopeTitle.textContent = CFG.carta.textoAbrirSobre;
    dom.letterSalutation.textContent = CFG.carta.saludo;
    dom.letterBody.innerHTML = "";
    CFG.carta.parrafos.forEach((texto) => {
      const p = document.createElement("p");
      p.textContent = texto;
      dom.letterBody.appendChild(p);
    });
    dom.letterClosing.textContent = CFG.carta.despedida;
    dom.letterSignature.textContent = CFG.carta.firma;
    dom.letterPostscript.textContent = CFG.carta.posdata || "";
    if (!CFG.carta.posdata) {
      dom.letterPostscript.hidden = true;
    }

    dom.footerText.textContent = CFG.pie;
  }

  // -----------------------------------------------------------------------
  // CONTROL DE AUDIO DE FONDO (COMPATIBLE CON iOS / ANDROID + FADE + VIDEOS)
  // -----------------------------------------------------------------------
  const targetVolume =
    typeof CFG.archivos.volumenMusica === "number"
      ? Math.max(0.05, Math.min(1, CFG.archivos.volumenMusica))
      : 0.45;

  function inicializarAudio() {
    dom.bgMusic.src = CFG.archivos.musicaFondo;
    dom.bgMusic.muted = false;
    dom.bgMusic.volume = targetVolume;

    dom.bgMusic.addEventListener("canplay", () => {
      state.musicAvailable = true;
      actualizarBotonMusica();
    });

    dom.bgMusic.addEventListener("play", () => {
      state.musicAvailable = true;
      state.musicPlaying = true;
      actualizarBotonMusica();
    });

    dom.bgMusic.addEventListener("pause", () => {
      state.musicPlaying = false;
      actualizarBotonMusica();
    });

    dom.bgMusic.addEventListener("error", () => {
      state.musicAvailable = false;
      state.musicPlaying = false;
      actualizarBotonMusica();
    });
  }

  function cancelarFadeAudio() {
    if (state.fadeRafId) {
      clearInterval(state.fadeRafId);
      state.fadeRafId = null;
    }
  }

  function fadeAudioTo(destino, duracionMs, onComplete) {
    cancelarFadeAudio();
    const volDestino = Math.max(0, Math.min(1, destino));

    if (!duracionMs || duracionMs <= 0) {
      try {
        dom.bgMusic.volume = volDestino;
      } catch (_err) {
        // En iOS Safari audio.volume es de solo lectura
      }
      if (typeof onComplete === "function") onComplete();
      return;
    }

    let inicioVol = dom.bgMusic.volume;
    if (Number.isNaN(inicioVol)) inicioVol = volDestino;
    const inicioTiempo = Date.now();

    state.fadeRafId = setInterval(() => {
      const progreso = Math.min(1, (Date.now() - inicioTiempo) / duracionMs);
      const suavizado = 1 - Math.pow(1 - progreso, 3);
      const siguienteVol = Math.max(0, Math.min(1, inicioVol + (volDestino - inicioVol) * suavizado));
      try {
        dom.bgMusic.volume = siguienteVol;
      } catch (_err) {
        // En iOS Safari audio.volume es de solo lectura; no interrumpir
      }

      if (progreso >= 1) {
        cancelarFadeAudio();
        try {
          dom.bgMusic.volume = volDestino;
        } catch (_err) {
          // Ignorar en iOS
        }
        if (typeof onComplete === "function") onComplete();
      }
    }, 40);
  }

  function reproducirMusicaConFade(duracionMs = 1500) {
    if (!dom.bgMusic) return;
    if (!dom.bgMusic.src) {
      dom.bgMusic.src = CFG.archivos.musicaFondo;
    }
    cancelarFadeAudio();
    dom.bgMusic.muted = false;

    const volInicial = Math.min(targetVolume, 0.12);
    try {
      dom.bgMusic.volume = volInicial;
    } catch (_err) {
      // iOS ignora cambios de volumen por software
    }

    let promesa;
    try {
      promesa = dom.bgMusic.play();
    } catch (_err) {
      state.musicPlaying = false;
      actualizarBotonMusica();
      return;
    }

    const subirVolumen = () => {
      state.musicAvailable = true;
      state.musicPlaying = true;
      actualizarBotonMusica();
      try {
        fadeAudioTo(targetVolume, duracionMs);
      } catch (_err) {
        try {
          dom.bgMusic.volume = targetVolume;
        } catch (_e) {
          // Ignorar en iOS
        }
      }
    };

    if (promesa && typeof promesa.then === "function") {
      promesa
        .then(subirVolumen)
        .catch(() => {
          state.musicPlaying = false;
          actualizarBotonMusica();
        });
    } else {
      subirVolumen();
    }
  }

  function pausarMusicaConFade(duracionMs = 280) {
    if (!state.musicPlaying && dom.bgMusic.paused) return;
    state.musicPlaying = false;
    actualizarBotonMusica();
    fadeAudioTo(0, duracionMs, () => {
      dom.bgMusic.pause();
      try {
        dom.bgMusic.volume = targetVolume;
      } catch (_err) {
        // Ignorar en iOS
      }
    });
  }

  function actualizarBotonMusica() {
    dom.musicToggle.classList.toggle("is-playing", state.musicPlaying);
    dom.musicToggle.classList.toggle("is-unavailable", !state.musicAvailable);
    dom.musicToggle.setAttribute("aria-pressed", String(state.musicPlaying));
    if (!state.musicAvailable) {
      dom.musicToggle.setAttribute("aria-label", "Agrega musica.mp3 en la carpeta assets");
      dom.musicToggle.title = "Agrega ./assets/musica.mp3 para activar la música";
    } else {
      dom.musicToggle.setAttribute(
        "aria-label",
        state.musicPlaying ? "Pausar música de fondo" : "Reproducir música de fondo"
      );
      dom.musicToggle.title = state.musicPlaying ? "Pausar música" : "Reproducir música";
    }
  }

  dom.musicToggle.addEventListener("click", () => {
    if (state.musicPlaying || !dom.bgMusic.paused) {
      state.userPausedMusic = true;
      state.resumeMusicAfterVideo = false;
      pausarMusicaConFade(240);
    } else {
      state.userPausedMusic = false;
      // Si hay videos sonando y ella reactiva la música manualmente, los pausamos para no mezclar audios
      state.activeVideos.forEach((v) => {
        if (!v.paused) v.pause();
      });
      reproducirMusicaConFade(900);
    }
  });

  // Coordinación automática entre videos y música de fondo
  function registrarVideoEnAudio(videoEl) {
    videoEl.addEventListener("play", () => {
      if (state.videoResumeTimeoutId) {
        clearTimeout(state.videoResumeTimeoutId);
        state.videoResumeTimeoutId = null;
      }

      // Pausar otros videos que pudieran estar reproduciéndose
      document.querySelectorAll(".polaroid-video").forEach((otro) => {
        if (otro !== videoEl && !otro.paused) {
          otro.pause();
        }
      });

      state.activeVideos.add(videoEl);

      if ((state.musicPlaying || !dom.bgMusic.paused) && !state.userPausedMusic) {
        state.resumeMusicAfterVideo = true;
        pausarMusicaConFade(240);
      }
    });

    function manejarFinOPausaVideo() {
      state.activeVideos.delete(videoEl);

      if (state.videoResumeTimeoutId) {
        clearTimeout(state.videoResumeTimeoutId);
      }

      // Breve espera por si ella solo está adelantando la barra del video
      state.videoResumeTimeoutId = setTimeout(() => {
        if (
          state.activeVideos.size === 0 &&
          state.resumeMusicAfterVideo &&
          !state.userPausedMusic &&
          state.enteredSurprise
        ) {
          state.resumeMusicAfterVideo = false;
          reproducirMusicaConFade(1000);
        }
      }, 220);
    }

    videoEl.addEventListener("pause", manejarFinOPausaVideo);
    videoEl.addEventListener("ended", manejarFinOPausaVideo);
  }

  // -----------------------------------------------------------------------
  // CRONÓMETRO Y LÓGICA DEL CANDADO
  // -----------------------------------------------------------------------
  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function actualizarReloj(msRestantes) {
    const totalSeg = Math.max(0, Math.ceil(msRestantes / 1000));
    const dias = Math.floor(totalSeg / 86400);
    const horas = Math.floor((totalSeg % 86400) / 3600);
    const minutos = Math.floor((totalSeg % 3600) / 60);
    const segundos = totalSeg % 60;

    if (dias >= 1) {
      dom.timerDisplay.classList.add("has-days");
      dom.timerGhost.textContent = "88:88:88:88";
      dom.timerText.textContent = `${pad2(dias)}:${pad2(horas)}:${pad2(minutos)}:${pad2(segundos)}`;
    } else {
      dom.timerDisplay.classList.remove("has-days");
      dom.timerGhost.textContent = "88:88:88";
      dom.timerText.textContent = `${pad2(horas)}:${pad2(minutos)}:${pad2(segundos)}`;
    }
  }

  function mostrarMensajeImpaciencia() {
    const lista = CFG.bloqueo.mensajesImpaciencia;
    if (!lista || !lista.length) return;

    const mensaje = lista[state.teaseIndex % lista.length];
    state.teaseIndex += 1;

    dom.teaseToast.textContent = mensaje;
    dom.teaseToast.classList.add("is-visible");

    if (state.teaseTimeoutId) {
      clearTimeout(state.teaseTimeoutId);
    }
    state.teaseTimeoutId = setTimeout(() => {
      dom.teaseToast.classList.remove("is-visible");
    }, 2900);
  }

  function vibrarCandado() {
    dom.padlockButton.classList.remove("is-shaking");
    // Forzar reflow para reiniciar la animación en cada toque
    void dom.padlockButton.offsetWidth;
    dom.padlockButton.classList.add("is-shaking");

    if (typeof navigator.vibrate === "function") {
      navigator.vibrate([35, 30, 35]);
    }
    mostrarMensajeImpaciencia();
  }

  function ejecutarDesbloqueoCandado(animarDestello) {
    if (state.unlocked) return;
    state.unlocked = true;

    if (state.countdownTimerId) {
      clearInterval(state.countdownTimerId);
      state.countdownTimerId = null;
    }

    actualizarReloj(0);
    dom.teaseToast.classList.remove("is-visible");
    dom.lockScreen.classList.add("is-unlocked");

    // Transición fluida a candado-abierto.png
    dom.padlockImg.classList.add("is-swapping");
    setTimeout(() => {
      dom.padlockImg.src = padlockAssetState.openSrc;
      dom.padlockImg.alt = "Candado de corazón abierto";
      dom.padlockImg.classList.remove("is-swapping");
    }, 150);

    if (animarDestello) {
      dom.unlockFlash.classList.remove("is-active");
      void dom.unlockFlash.offsetWidth;
      dom.unlockFlash.classList.add("is-active");

      dom.padlockButton.classList.remove("is-shaking", "is-popping");
      void dom.padlockButton.offsetWidth;
      dom.padlockButton.classList.add("is-popping");
    }

    // Actualizar textos y mostrar el botón llamativo
    dom.lockTitle.textContent = CFG.bloqueo.textoListo;
    dom.lockPhrase.textContent = CFG.bloqueo.fraseLista;
    dom.unlockActionWrap.hidden = false;

    // Explosión de confeti y partículas doradas desde el centro del candado
    lanzarConfeti(animarDestello ? 115 : 65, 0.5, 0.44);
  }

  function entrarALaSorpresa(iniciarAudio) {
    if (state.enteredSurprise) return;
    state.enteredSurprise = true;

    // Iniciar música dentro del gesto del usuario sin bloquear jamás la apertura visual
    if (iniciarAudio) {
      state.userPausedMusic = false;
      try {
        reproducirMusicaConFade(2000);
      } catch (_err) {
        state.musicPlaying = false;
        actualizarBotonMusica();
      }
    }

    dom.surpriseContent.hidden = false;
    dom.surpriseContent.removeAttribute("hidden");
    dom.musicToggle.hidden = false;
    dom.musicToggle.removeAttribute("hidden");

    if (!dom.lockScreen.classList.contains("is-hidden")) {
      dom.lockScreen.classList.add("is-fading-out");
      setTimeout(() => {
        dom.lockScreen.classList.add("is-hidden");
        dom.lockScreen.hidden = true;
      }, 860);
    } else {
      dom.lockScreen.hidden = true;
    }

    dom.body.classList.remove("is-locked");
    window.scrollTo(0, 0);

    requestAnimationFrame(() => {
      dom.surpriseContent.classList.add("is-visible");
      activarAnimacionesScroll();
      lanzarConfeti(85, 0.5, 0.24);
    });
  }

  function iniciarPantallaBloqueo() {
    dom.padlockImg.onerror = () => {
      if (state.unlocked) {
        if (dom.padlockImg.src !== FALLBACK_LOCK_OPEN) {
          dom.padlockImg.src = FALLBACK_LOCK_OPEN;
        }
      } else if (dom.padlockImg.src !== FALLBACK_LOCK_CLOSED) {
        dom.padlockImg.src = FALLBACK_LOCK_CLOSED;
      }
    };

    dom.padlockImg.src = padlockAssetState.closedSrc;
    if (dom.padlockImg.complete && dom.padlockImg.naturalWidth === 0) {
      dom.padlockImg.src = FALLBACK_LOCK_CLOSED;
    }

    if (dom.padlockButton) {
      dom.padlockButton.addEventListener("click", () => {
        if (!state.unlocked) {
          vibrarCandado();
        } else {
          entrarALaSorpresa(true);
        }
      });
    }

    if (dom.openSurpriseBtn) {
      dom.openSurpriseBtn.addEventListener("click", (e) => {
        e.preventDefault();
        entrarALaSorpresa(true);
      });
    }

    // Modo ?unlocked=true -> entra directo a revisar la sorpresa
    if (isSkipUnlocked) {
      state.unlocked = true;
      dom.lockScreen.classList.add("is-hidden");
      entrarALaSorpresa(false);
      return;
    }

    // Calcular fecha objetivo (?test=true arranca en 5 segundos exactos)
    if (isTestMode) {
      state.targetTimestamp = Date.now() + 5200;
    } else {
      const parsed = Date.parse(CFG.fechaDesbloqueo);
      state.targetTimestamp = Number.isNaN(parsed) ? Date.now() : parsed;
    }

    const restanteInicial = state.targetTimestamp - Date.now();
    if (restanteInicial <= 0) {
      // Si abre la página después de la medianoche: candado abierto + botón para activar música
      ejecutarDesbloqueoCandado(false);
      return;
    }

    actualizarReloj(restanteInicial);

    state.countdownTimerId = setInterval(() => {
      const restante = state.targetTimestamp - Date.now();
      if (restante <= 0) {
        ejecutarDesbloqueoCandado(true);
      } else {
        actualizarReloj(restante);
      }
    }, 250);
  }

  // -----------------------------------------------------------------------
  // GALERÍA DE RECUERDOS (POLAROIDS + PLACEHOLDERS + LIGHTBOX)
  // -----------------------------------------------------------------------
  function crearPlaceholderElemento(tipo, ruta) {
    const wrap = document.createElement("div");
    wrap.className = "media-placeholder";

    const iconoSvg =
      tipo === "video"
        ? `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5"></polygon></svg>`
        : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"></rect><circle cx="9" cy="10" r="1.5"></circle><path d="M21 16l-5-5-7 7"></path></svg>`;

    const texto = tipo === "video" ? "Tu video aparecerá aquí" : "Tu foto aparecerá aquí";
    wrap.innerHTML = `
      <span class="media-placeholder__icon">${iconoSvg}</span>
      <span class="media-placeholder__label">${texto}</span>
      <span class="media-placeholder__path">${ruta}</span>
    `;
    return wrap;
  }

  function construirGaleria() {
    dom.memoriesGrid.innerHTML = "";
    state.photoItems = [];

    const recuerdos = Array.isArray(CFG.RECUERDOS) ? CFG.RECUERDOS : [];

    recuerdos.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "polaroid-card reveal";

      const mediaBox = document.createElement("div");
      mediaBox.className = `polaroid-media polaroid-media--${item.tipo === "video" ? "video" : "photo"}`;

      if (item.tipo === "video") {
        const video = document.createElement("video");
        video.className = "polaroid-video";
        video.controls = true;
        video.playsInline = true;
        video.setAttribute("playsinline", "");
        video.setAttribute("webkit-playsinline", "");
        video.preload = "metadata";
        if (item.poster) {
          video.poster = item.poster;
        }

        const source = document.createElement("source");
        source.src = item.ruta;
        source.type = "video/mp4";
        video.appendChild(source);

        let fallbackAplicado = false;
        const aplicarPlaceholderVideo = () => {
          if (fallbackAplicado) return;
          fallbackAplicado = true;
          mediaBox.innerHTML = "";
          mediaBox.appendChild(crearPlaceholderElemento("video", item.ruta));
        };

        source.addEventListener("error", aplicarPlaceholderVideo);
        video.addEventListener("error", aplicarPlaceholderVideo);

        registrarVideoEnAudio(video);
        mediaBox.appendChild(video);
      } else {
        const photoEntry = {
          ruta: item.ruta,
          fecha: item.fecha || "",
          titulo: item.titulo || "",
          frase: item.frase || "",
          esPlaceholder: false
        };
        const photoIdx = state.photoItems.push(photoEntry) - 1;

        const img = document.createElement("img");
        img.className = "polaroid-img";
        img.src = item.ruta;
        img.alt = item.titulo || `Recuerdo ${index + 1}`;
        img.loading = "lazy";

        const badge = document.createElement("span");
        badge.className = "polaroid-zoom-badge";
        badge.textContent = "Ver foto";

        img.addEventListener("error", () => {
          photoEntry.esPlaceholder = true;
          mediaBox.innerHTML = "";
          mediaBox.appendChild(crearPlaceholderElemento("foto", item.ruta));
          mediaBox.appendChild(badge);
        });

        mediaBox.setAttribute("role", "button");
        mediaBox.setAttribute("tabindex", "0");
        mediaBox.setAttribute("aria-label", `Abrir foto: ${item.titulo || "Recuerdo"}`);

        const abrirEstaFoto = () => abrirLightbox(photoIdx);
        mediaBox.addEventListener("click", abrirEstaFoto);
        mediaBox.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            abrirEstaFoto();
          }
        });

        mediaBox.appendChild(img);
        mediaBox.appendChild(badge);
      }

      const meta = document.createElement("div");
      meta.className = "polaroid-meta";

      if (item.fecha) {
        const fechaEl = document.createElement("span");
        fechaEl.className = "polaroid-date";
        fechaEl.textContent = item.fecha;
        meta.appendChild(fechaEl);
      }

      if (item.titulo) {
        const tituloEl = document.createElement("h3");
        tituloEl.className = "polaroid-title";
        tituloEl.textContent = item.titulo;
        meta.appendChild(tituloEl);
      }

      if (item.frase) {
        const fraseEl = document.createElement("p");
        fraseEl.className = "polaroid-phrase";
        fraseEl.textContent = item.frase;
        meta.appendChild(fraseEl);
      }

      card.appendChild(mediaBox);
      card.appendChild(meta);
      dom.memoriesGrid.appendChild(card);
    });
  }

  // -----------------------------------------------------------------------
  // LIGHTBOX EN PANTALLA COMPLETA (CON NAVEGACIÓN Y SWIPE TÁCTIL)
  // -----------------------------------------------------------------------
  function renderizarFotoLightbox() {
    const item = state.photoItems[state.currentPhotoIndex];
    if (!item) return;

    dom.lightboxMediaWrap.innerHTML = "";

    if (item.esPlaceholder) {
      const box = document.createElement("div");
      box.className = "lightbox__placeholder";
      box.appendChild(crearPlaceholderElemento("foto", item.ruta));
      dom.lightboxMediaWrap.appendChild(box);
    } else {
      const img = document.createElement("img");
      img.className = "lightbox__img";
      img.src = item.ruta;
      img.alt = item.titulo || "Recuerdo";
      dom.lightboxMediaWrap.appendChild(img);
    }

    dom.lightboxDate.textContent = item.fecha;
    dom.lightboxTitle.textContent = item.titulo;
    dom.lightboxPhrase.textContent = item.frase;

    const hayVarias = state.photoItems.length > 1;
    dom.lightboxPrev.hidden = !hayVarias;
    dom.lightboxNext.hidden = !hayVarias;
  }

  function abrirLightbox(idx) {
    if (!state.photoItems.length) return;
    state.currentPhotoIndex = idx;
    renderizarFotoLightbox();

    dom.lightbox.hidden = false;
    dom.body.classList.add("lightbox-open");
    requestAnimationFrame(() => {
      dom.lightbox.classList.add("is-open");
    });
  }

  function cerrarLightbox() {
    dom.lightbox.classList.remove("is-open");
    dom.body.classList.remove("lightbox-open");
    setTimeout(() => {
      if (!dom.lightbox.classList.contains("is-open")) {
        dom.lightbox.hidden = true;
      }
    }, 280);
  }

  function moverLightbox(delta) {
    if (state.photoItems.length <= 1) return;
    state.currentPhotoIndex =
      (state.currentPhotoIndex + delta + state.photoItems.length) % state.photoItems.length;
    renderizarFotoLightbox();
  }

  dom.lightbox.addEventListener("click", (e) => {
    if (e.target.hasAttribute("data-lightbox-close")) {
      cerrarLightbox();
    }
  });
  dom.lightboxPrev.addEventListener("click", () => moverLightbox(-1));
  dom.lightboxNext.addEventListener("click", () => moverLightbox(1));

  dom.lightbox.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        state.touchStartX = e.touches[0].clientX;
      }
    },
    { passive: true }
  );

  dom.lightbox.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches.length) return;
      const diff = e.changedTouches[0].clientX - state.touchStartX;
      if (Math.abs(diff) > 48) {
        moverLightbox(diff < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (dom.lightbox.hidden) return;
    if (e.key === "Escape") cerrarLightbox();
    if (e.key === "ArrowLeft") moverLightbox(-1);
    if (e.key === "ArrowRight") moverLightbox(1);
  });

  // -----------------------------------------------------------------------
  // SOBRE INTERACTIVO DE LA CARTA FINAL
  // -----------------------------------------------------------------------
  dom.openEnvelopeBtn.addEventListener("click", () => {
    dom.openEnvelopeBtn.setAttribute("aria-expanded", "true");
    dom.envelopeBox.classList.add("is-opening");

    setTimeout(() => {
      dom.envelopeBox.classList.add("is-hidden");
      dom.letterPaper.hidden = false;
      lanzarConfeti(50, 0.5, 0.45);
      dom.letterPaper.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 680);
  });

  // -----------------------------------------------------------------------
  // ANIMACIONES AL HACER SCROLL (INTERSECTION OBSERVER)
  // -----------------------------------------------------------------------
  function activarAnimacionesScroll() {
    const elementos = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elementos.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    elementos.forEach((el) => observer.observe(el));
  }

  // -----------------------------------------------------------------------
  // PARTÍCULAS FLOTANTES DORADAS EN EL FONDO (60 FPS, LIVIANO EN MÓVILES)
  // -----------------------------------------------------------------------
  function iniciarDestellosFondo() {
    const canvas = dom.sparklesCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particulas = [];

    function redimensionar() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cantidad = width < 600 ? 30 : 48;
      particulas = Array.from({ length: cantidad }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + Math.random() * 2.8,
        vy: -0.14 - Math.random() * 0.34,
        vx: (Math.random() - 0.5) * 0.22,
        fase: Math.random() * Math.PI * 2,
        velocidadBrillo: 0.015 + Math.random() * 0.025,
        esEstrella: Math.random() > 0.65,
        color: Math.random() > 0.32 ? "246, 211, 139" : "255, 244, 224"
      }));
    }

    function dibujarEstrella(x, y, radio, alpha, rgb) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(ang) * radio * 2.1, Math.sin(ang) * radio * 2.1);
        ctx.lineTo(Math.cos(ang + Math.PI / 4) * radio * 0.55, Math.sin(ang + Math.PI / 4) * radio * 0.55);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function animar() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particulas.length; i++) {
          const p = particulas[i];
          p.fase += p.velocidadBrillo;
          const alpha = 0.22 + (Math.sin(p.fase) * 0.5 + 0.5) * 0.65;

          if (!prefersReduced) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < -12) {
              p.y = height + 12;
              p.x = Math.random() * width;
            }
            if (p.x < -12) p.x = width + 12;
            if (p.x > width + 12) p.x = -12;
          }

          if (p.esEstrella) {
            dibujarEstrella(p.x, p.y, p.r, alpha, p.color);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
            ctx.fill();
          }
        }
      }

      if (!prefersReduced) {
        requestAnimationFrame(animar);
      }
    }

    redimensionar();
    window.addEventListener("resize", redimensionar);
    animar();
  }

  // -----------------------------------------------------------------------
  // SISTEMA DE CONFETI DORADO Y ROSA METÁLICO
  // -----------------------------------------------------------------------
  const confettiState = {
    piezas: [],
    corriendo: false,
    ctx: null,
    width: 0,
    height: 0
  };

  function prepararCanvasConfeti() {
    const canvas = dom.confettiCanvas;
    confettiState.ctx = canvas.getContext("2d");
    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      confettiState.width = window.innerWidth;
      confettiState.height = window.innerHeight;
      canvas.width = Math.floor(confettiState.width * dpr);
      canvas.height = Math.floor(confettiState.height * dpr);
      if (confettiState.ctx) {
        confettiState.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    ajustar();
    window.addEventListener("resize", ajustar);
  }

  function lanzarConfeti(cantidad = 90, origenXRatio = 0.5, origenYRatio = 0.45) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!confettiState.ctx) return;

    const colores = ["#f6d38b", "#ffe9b5", "#e87a90", "#d95d7a", "#fff7ee", "#f3b3c3"];
    const origenX = confettiState.width * origenXRatio;
    const origenY = confettiState.height * origenYRatio;

    for (let i = 0; i < cantidad; i++) {
      const angulo = Math.random() * Math.PI * 2;
      const velocidad = 2.6 + Math.random() * 8.2;
      confettiState.piezas.push({
        x: origenX + (Math.random() - 0.5) * 36,
        y: origenY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angulo) * velocidad,
        vy: Math.sin(angulo) * velocidad - 3.6,
        gravedad: 0.13 + Math.random() * 0.08,
        arrastre: 0.985,
        w: 5 + Math.random() * 6,
        h: 4 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        alpha: 1,
        decay: 0.0065 + Math.random() * 0.007,
        color: colores[i % colores.length],
        circular: Math.random() > 0.62
      });
    }

    if (!confettiState.corriendo) {
      confettiState.corriendo = true;
      requestAnimationFrame(bucleConfeti);
    }
  }

  function bucleConfeti() {
    const ctx = confettiState.ctx;
    ctx.clearRect(0, 0, confettiState.width, confettiState.height);

    for (let i = confettiState.piezas.length - 1; i >= 0; i--) {
      const p = confettiState.piezas[i];
      p.vx *= p.arrastre;
      p.vy = p.vy * p.arrastre + p.gravedad;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > confettiState.height + 30) {
        confettiState.piezas.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.circular) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }

      ctx.restore();
    }

    if (confettiState.piezas.length > 0) {
      requestAnimationFrame(bucleConfeti);
    } else {
      confettiState.corriendo = false;
      ctx.clearRect(0, 0, confettiState.width, confettiState.height);
    }
  }

  // -----------------------------------------------------------------------
  // ARRANQUE DE LA APLICACIÓN
  // -----------------------------------------------------------------------
  function iniciar() {
    inicializarTextos();
    inicializarAudio();
    precargarCandados();
    prepararCanvasConfeti();
    iniciarDestellosFondo();
    construirGaleria();
    iniciarPantallaBloqueo();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
