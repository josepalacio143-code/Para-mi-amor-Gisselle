/**
 * ============================================================================
 * CONFIGURACIÓN PRINCIPAL DE LA EXPERIENCIA NAVIDEÑA PARA GISSELLE
 * ============================================================================
 * Edita únicamente este archivo para personalizar fechas, textos, canciones,
 * fotografías y mensajes de la carta final.
 */

export const christmasData = {
  // --------------------------------------------------------------------------
  // 1. Nombres y dedicatoria general
  // --------------------------------------------------------------------------
  recipientName: 'Gisselle',
  senderName: 'Jose Gregorio',

  // --------------------------------------------------------------------------
  // 2. Pantalla de bienvenida (Sobre / Regalo inicial)
  // --------------------------------------------------------------------------
  welcome: {
    subtitle: 'Un pequeño rincón navideño hecho solo para ti',
    buttonLabel: 'Abrir mi regalo ✨',
    // Saludos que rotan suavemente en la portada
    greetings: [
      { code: 'ES', dir: 'ltr', text: 'Feliz Navidad, Gisselle' },
      { code: 'EN', dir: 'ltr', text: 'Merry Christmas, Gisselle' },
      { code: 'FR', dir: 'ltr', text: 'Joyeux Noël, Gisselle' },
      { code: 'AR', dir: 'rtl', text: 'عيد ميلاد مجيد، جيسيل' },
      { code: 'PT', dir: 'ltr', text: 'Feliz Natal, Gisselle' },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. Reproductor de música flotante
  // --------------------------------------------------------------------------
  music: {
    targetVolume: 0.45, // Volumen moderado (0.0 a 1.0)
    // Coloca tus MP3 en /public/audio/ y agrégalos aquí en el orden que prefieras
    tracks: [
      { title: 'La mejor para empezar', src: './audio/cancion.mp3' },
      { title: 'Un clasico', src: './audio/cancion2.mp3' },
      { title: 'La elegi por que las cantas', src: './audio/cancion3.mp3' },
      { title: 'Una Venezolana', src: './audio/cancion4.mp3' },
      { title: 'Una Dominicana', src: './audio/cancion5.mp3' },

    ],
  },

  // --------------------------------------------------------------------------
  // 4. Contadores de tiempo en vivo
  // --------------------------------------------------------------------------
  counters: {
    // Formato recomendado: 'YYYY-MM-DDTHH:mm:ss'
    startDate: '2026-09-28T00:00:00',
    startLabel: 'Tiempo juntos',
    startSubtext: 'Desde el 28 de septiembre de 2026',

    // Cambia a false si aún no hay una fecha fija de reencuentro
    showReunionCountdown: false,
    reunionDate: '2027-01-15T00:00:00',
    reunionLabel: 'Para volver a vernos',
    reunionSubtext: 'Cuenta regresiva para nuestro próximo abrazo',
  },

  // --------------------------------------------------------------------------
  // 5. Detalle interactivo: "En tus 5 idiomas"
  // --------------------------------------------------------------------------
  languagesSection: {
    eyebrow: 'Cinco formas de decirte lo mismo',
    title: 'En tus 5 idiomas',
    items: [
      {
        code: 'ES',
        name: 'Español',
        dir: 'ltr',
        greeting: 'Feliz Navidad, mi amor',
        message:
          'Ni todos los kilómetros del mundo pueden apagar lo que siento por ti. Esta Navidad, mi mejor regalo sigue siendo tenerte en mi vida.',
      },
      {
        code: 'EN',
        name: 'English',
        dir: 'ltr',
        greeting: 'Merry Christmas, my love',
        message:
          'No matter how many miles are between us, you are always the warmest part of my days. Every Christmas feels brighter just because you are in my life.',
      },
      {
        code: 'FR',
        name: 'Français',
        dir: 'ltr',
        greeting: 'Joyeux Noël, mon amour',
        message:
          'Même loin des yeux, tu es toujours au plus près de mon cœur. Tu es la plus belle lumière de mon année, Gisselle.',
      },
      {
        code: 'AR',
        name: 'العربية',
        dir: 'rtl',
        greeting: 'عيد ميلاد مجيد، يا حبيبتي',
        message:
          'مهما أبعدتنا المسافات، تبقين دائماً الأقرب إلى قلبي. وجودكِ في حياتي هو أجمل هدية في هذا العيد وكل عام.',
      },
      {
        code: 'PT',
        name: 'Português',
        dir: 'ltr',
        greeting: 'Feliz Natal, meu amor',
        message:
          'Mesmo com a distância, você é o meu lugar favorito no mundo. Que o nosso próximo Natal já seja bem juntinhos.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. Arbolito de Navidad interactivo (8 recuerdos en las esferas)
  // --------------------------------------------------------------------------
  treeSection: {
    eyebrow: 'Toca cada esfera del árbol',
    title: 'Nuestros momentos',
    subtitle: 'Cada adorno guarda un recuerdo especial y un detalle pensado para ti.',
    // Si es true, la estrella superior solo se abre al descubrir los 8 recuerdos.
    // Si es false, la estrella puede abrirse en cualquier momento (y brilla aún más al completar los 8).
    requireAllMemoriesForStar: false,
  },

  // Reemplaza `imagen` por tus fotos reales en /public/images/ (ej. './images/foto-1.jpg')
  memories: [
    {
      id: 1,
      titulo: 'El comienzo de nuestra historia',
      fecha: 'septiembre 2026',
      imagen: './images/recuerdo1.jpeg',
      mensaje:
        'Todavía recuerdo la primera vez que escuché tu voz, y lo sorprendente que fue escucharte hablar tantos idiomas acompañado de esa linda carita .',
      notaIdioma: {
        code: 'ES',
        dir: 'ltr',
        text: 'Mi persona favorita',
      },
    },
    {
      id: 2,
      titulo: 'Llamadas que duran hasta tarde',
      fecha: 'septiembre 2026',
      imagen: './images/recuerdo2.jpeg',
      mensaje:
        'No importa la hora ni el cansancio del día; escuchar tu risa al otro lado siempre logra reiniciar mi mundo.',
      notaIdioma: {
        code: 'EN',
        dir: 'ltr',
        text: 'Always worth the wait',
      },
    },
    {
      id: 3,
      titulo: 'Bajo el mismo cielo',
      fecha: 'septiembre 2026',
      imagen: './images/recuerdo3.jpeg',
      mensaje:
        'Aunque estemos en lugares distintos, siempre me calma saber que miramos las mismas estrellas cada noche.',
      notaIdioma: {
        code: 'FR',
        dir: 'ltr',
        text: 'Mon étoile préférée',
      },
    },
    {
      id: 4,
      titulo: 'Tu luz en mis días',
      fecha: 'septiembre 2026',
      imagen: './images/recuerdo4.jpeg',
      mensaje:
        'Admiro tu inteligencia, tu dulzura y la forma en la que haces especial incluso el día más común.',
      notaIdioma: {
        code: 'AR',
        dir: 'rtl',
        text: 'أنتِ نور أيامي',
      },
    },
    {
      id: 5,
      titulo: 'Pequeños mensajes inesperados',
      fecha: 'septiembre 2026',
      imagen: './images/recuerdo5.jpeg',
      mensaje:
        'Cada notificación tuya sigue sacándome la misma sonrisa tonta que el primer mes.',
      notaIdioma: {
        code: 'PT',
        dir: 'ltr',
        text: 'Saudade boa de você',
      },
    },
    {
      id: 6,
      titulo: 'Conversaciones en mil matices',
      fecha: 'septiembre 2026',
      imagen: './images/recuerdo6.jpeg',
      mensaje:
        'Me enamora escucharte cambiar de idioma con tanta naturalidad, pero más me enamora lo que dices cuando hablas desde el corazón.',
      notaIdioma: {
        code: 'FR',
        dir: 'ltr',
        text: 'Avec toi, tout est plus doux',
      },
    },
    {
      id: 7,
      titulo: 'Promesas en voz baja',
      fecha: 'septiembre 2026',
      imagen: './images/recuerdo7.jpeg',
      mensaje:
        'Guardo cada plan que hemos imaginado juntos como un tesoro que muy pronto vamos a vivir de verdad.',
      notaIdioma: {
        code: 'AR',
        dir: 'rtl',
        text: 'قلبي معكِ دائماً',
      },
    },
    {
      id: 8,
      titulo: 'Esta Navidad y las que vienen',
      fecha: 'Diciembre 2026',
      imagen: './images/recuerdo8.jpeg',
      mensaje:
        'Falta cada vez menos para cambiar las pantallas por abrazos largos y celebrar sin relojes ni distancias.',
      notaIdioma: {
        code: 'EN',
        dir: 'ltr',
        text: 'Counting down the days to hug you',
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 7. Estrella superior y carta final de Navidad
  // --------------------------------------------------------------------------
  finalLetter: {
    starTooltip: 'Toca la estrella para leer tu carta',
    eyebrow: 'Desde la estrella más alta',
    title: 'Para ti, Gisselle',
    paragraphs: [
      'Quería darte algo distinto esta Navidad: un lugar pequeño y tranquilo donde pudieras sentirte tan especial como eres para mí todos los días.',
      'Gracias por tu paciencia, por tu ternura, por cada conversación y por enseñarme que el cariño verdadero no entiende de fronteras ni de husos horarios.',
      'Que esta Navidad te abrace fuerte, ilumine tus sueños y nos acerque un poquito más a ese momento en el que por fin celebremos frente a frente.',
    ],
    signature: 'Con todo mi amor, Jose Gregorio',
    // Cierre emotivo en sus 5 idiomas
    loveClosings: [
      { code: 'ES', dir: 'ltr', text: 'Te amo, Gisselle.' },
      { code: 'EN', dir: 'ltr', text: 'I love you, Gisselle.' },
      { code: 'FR', dir: 'ltr', text: "Je t'aime, Gisselle." },
      { code: 'AR', dir: 'rtl', text: 'أحبكِ يا جيسيل.' },
      { code: 'PT', dir: 'ltr', text: 'Eu te amo, Gisselle.' },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. Botón discreto de deseo al final de la página
  // --------------------------------------------------------------------------
  wishSection: {
    buttonLabel: 'Pedir un deseo ✨',
    messages: [
      'Mi deseo de Navidad siempre vas a ser tú, Gisselle.',
      'Que cada estrella nos acerque un poco más a vernos sonreír.',
      'Deseo que esta Navidad te abrace todo lo bonito que mereces.',
    ],
  },

  // --------------------------------------------------------------------------
  // 9. Regalo izquierdo bajo el árbol: Mapa de América (28 de septiembre)
  // --------------------------------------------------------------------------
  nightSky: {
    eyebrow: '28 de septiembre de 2026',
    title: 'Dos luces en un mismo cielo',
    message:
      'Entre Santo Domingo y Acarigua hay un mar de por medio, pero desde aquel 28 de septiembre un hilo rojo nos mantiene unidos sin importar la distancia.',
    note: {
      code: 'ES',
      dir: 'ltr',
      text: 'Santo Domingo ↔ Acarigua',
    },
  },
}
