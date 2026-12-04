/**
 * =========================================================================
 *  DATOS.JS — PERSONALIZA AQUÍ TU REGALO DE CUMPLEAÑOS
 * =========================================================================
 *  Este es el ÚNICO archivo que necesitas editar para cambiar los textos,
 *  la fecha, las fotos, los videos y tu carta final.
 *  No hace falta tocar index.html, styles.css ni app.js.
 * =========================================================================
 */

window.CONFIG_REGALO = {
  // -----------------------------------------------------------------------
  // 1. FECHA Y HORA EXACTA DE DESBLOQUEO
  //    Formato ISO 8601 con zona horaria (-05:00 = hora de Colombia).
  //    Para probar antes de tiempo, abre la web con:
  //      - ?test=true      -> arranca faltando 5 segundos
  //      - ?unlocked=true  -> salta directo a la sorpresa abierta
  // -----------------------------------------------------------------------
  fechaDesbloqueo: "2026-12-05T00:00:00-05:00",

  // -----------------------------------------------------------------------
  // 2. NOMBRE Y TEXTOS DE LA PANTALLA DE BLOQUEO (CANDADO)
  // -----------------------------------------------------------------------
  nombreNovia: "Mi Talimara",

  bloqueo: {
    etiquetaSuperior: "Solo para ti",
    tituloSuspenso: "Tu sorpresa está a punto de despertar...",
    fraseRomantica:
      "Cada segundo que pasa me acerca más al momento de celebrar tu vida y todo lo que significas para mí.",
    textoListo: "¡Feliz cumpleaños, mi bruja!",
    fraseLista:
      "El candado se abrió... guarda este instante en tu corazón antes de entrar.",
    botonAbrir: "Toca para abrir tu sorpresa",

    // Mensajes coquetos que aparecen si ella toca el candado antes de tiempo
    mensajesImpaciencia: [
      "Todavía no, amor... un poquito más de paciencia 💕",
      "¡Trampa detectada! Aún falta poquito para tu sorpresa ✨",
      "Lo bueno se hace esperar, mi vida... ya casi 🩷",
      "Ni aunque le hagas ojitos al candado se abre antes 😉",
      "Cuenta regresiva en marcha... promete que valdrá la pena 💛"
    ]
  },

  // -----------------------------------------------------------------------
  // 3. ARCHIVOS MULTIMEDIA PRINCIPALES (en la carpeta ./assets/)
  // -----------------------------------------------------------------------
  archivos: {
    candadoCerrado: "./assets/candado-cerrado.png",
    candadoAbierto: "./assets/candado-abierto.png",
    musicaFondo: "./assets/musica.mp3",
    // Volumen máximo de la música de fondo (de 0.0 a 1.0)
    volumenMusica: 0.45
  },

  // -----------------------------------------------------------------------
  // 4. ENCABEZADO DE BIENVENIDA (PANTALLA DESBLOQUEADA)
  // -----------------------------------------------------------------------
  bienvenida: {
    eyebrow: "5 de diciembre · Tu día especial",
    tituloPrefijo: "Feliz Cumpleaños,",
    subtitulo:
      "Hoy celebro tu risa, tu luz y cada pequeño instante que hemos convertido en un recuerdo inolvidable.",
    indicadorScroll: "Desliza despacito para recorrer nuestra historia"
  },

  // -----------------------------------------------------------------------
  // 5. SECCIÓN DE GALERÍA DE RECUERDOS (FOTOS Y VIDEOS)
  // -----------------------------------------------------------------------
  galeria: {
    titulo: "Nosotros en fotos (y tus locuras)",
    subtitulo:
      "Un poquito de todo lo que me encanta de ti y de los momentos que guardo conmigo."
  },

  RECUERDOS: [
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-01.jpg",
      fecha: "Nuestro comienzo",
      titulo: "De las primeras juntos",
      frase: "De nuestras primeras fotos así juntos."
    },
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-02.jpg",
      fecha: "Cita especial",
      titulo: "Nuestra primera cena",
      frase: "Nuestra primera cena."
    },
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-03.jpg",
      fecha: "Primeras visitas",
      titulo: "Yendo a verte",
      frase: "Primeras veces yendo a tu casa."
    },
    {
      tipo: "video",
      ruta: "./assets/videos/video-01.mp4",
      poster: "",
      fecha: "El gran sí",
      titulo: "Cuando te pedí ser mi novia",
      frase: "Video de pedida de novios."
    },
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-04.jpg",
      fecha: "Tu esencia",
      titulo: "Esa mirada tan tuya",
      frase: "Siempre miras las cosas con amor, sigue así."
    },
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-05.jpg",
      fecha: "Modo princesa",
      titulo: "La propia Rapunzel",
      frase:
        "La propia Rapunzel que no me dejaba ni entrar, pero tampoco salía jajaja."
    },
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-06.jpg",
      fecha: "Verdad absoluta",
      titulo: "La linda de la relación",
      frase:
        "Pues mi vida, pa' qué decir que no, eres la linda de la relación."
    },
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-07.jpg",
      fecha: "Recuerdo gracioso",
      titulo: "Por ser muy respetuoso",
      frase: "Ay amor, ahí sí te quejabas porque yo fui muy respetuoso."
    },
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-08.jpg",
      fecha: "Mamá orgullosa",
      titulo: "Tu consentida",
      frase: "Tú con tu hija que no pariste."
    },
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-09.jpg",
      fecha: "Puro cariño",
      titulo: "Amor a golpes",
      frase: "Eso pegue y pegue y maltrate."
    },
    {
      tipo: "foto",
      ruta: "./assets/fotos/foto-10.jpg",
      fecha: "Tu sello personal",
      titulo: "La del dedito",
      frase: "A cada rato saca ese dedo jajaja."
    },
    {
      tipo: "video",
      ruta: "./assets/videos/video-02.mp4",
      poster: "",
      fecha: "Tus locuras",
      titulo: "En tu hábitat natural",
      frase: "Tú loca como siempre jejeje."
    }
  ],

  // -----------------------------------------------------------------------
  // 6. CARTA FINAL DE CUMPLEAÑOS
  // -----------------------------------------------------------------------
  carta: {
    etiquetaSobre: "Un mensaje guardado para el final",
    textoAbrirSobre: "Toca el sello dorado para abrir mi carta",
    saludo: "Mi amor,",
    parrafos: [
      "No pude hacer mucho, pero deseo de corazón que la pases súper bien en el día de tu cumpleaños. Que nadie te lo arruine y recuerda siempre que hoy es tu día.",
      "Puede que no esté ahí contigo en este momento y que tampoco sea un gran regalo, pero te lo doy con muchísimo amor y espero de verdad que te guste."
    ],
    despedida: "Te amo Talimara... ¿o digo más bien mi bruja?",
    firma: "Alexander",
    posdata: "P.D. Ponle volumen, que elegí la canción pensando en ti."
  },

  // -----------------------------------------------------------------------
  // 7. PIE DE PÁGINA
  // -----------------------------------------------------------------------
  pie: "Hecho con amor infinito solo para ti ✨"
};
