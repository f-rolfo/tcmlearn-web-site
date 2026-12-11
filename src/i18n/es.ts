/**
 * Spanish landing copy, copied verbatim from the approved design
 * (docs/handoff/design/Main.dc.local.html: markup and renderVals()).
 * Do not edit wording without the owner's approval.
 * Additions not in the design (accessible names only): header.navLabel,
 * footer.langSwitchLabel, meta.description (the hero paragraph).
 */
import type { LandingContent } from './types';

const modeLabel = { liso: 'Liso', rx: 'Rayos X', org: 'Órganos' } as const;
const sexLabel = { m: 'masculino', f: 'femenino' } as const;

const heroText =
  'Manual, atlas 3D de puntos y repaso inteligente. Todo lo que necesitás para estudiar MTC, en español y en tu bolsillo.';

export const es: LandingContent = {
  lang: 'es',
  meta: {
    title: 'TCM Learn — Medicina China para estudiar en serio',
    description: heroText,
  },
  nav: [
    { label: 'Atlas 3D', href: '#atlas' },
    { label: 'Plataforma', href: '#app' },
    { label: 'Contenido', href: '#contenido' },
    { label: 'Método', href: '#metodo' },
    { label: 'Instituciones', href: '#instituciones' },
    { label: 'Nosotros', href: '#nosotros' },
  ],
  header: { brand: 'TCM Learn', navLabel: 'Navegación principal', cta: 'Hablemos' },
  hero: {
    eyebrow: 'Acupuntura · Moxibustión · Fitoterapia · Auriculoterapia',
    title: 'El contenido más completo de MTC en un solo lugar.',
    text: heroText,
    checks: ['Hecho por profesionales de MTC', 'iOS, Android y web'],
    hint: 'Tocá las pestañas del celular para recorrer la app',
    tabsLabel: 'Pestañas de la app',
  },
  bgWords: [
    { zh: '針灸', name: 'Acupuntura', x: '3%', y: '8%', alpha: '.09', size: '22px', dur: '9s', delay: '-0.0s' },
    { zh: '經絡', name: 'Meridianos', x: '38%', y: '4%', alpha: '.07', size: '18px', dur: '11s', delay: '-1.3s' },
    { zh: '耳針', name: 'Auriculoterapia', x: '70%', y: '6%', alpha: '.08', size: '20px', dur: '13s', delay: '-2.6s' },
    { zh: '艾灸', name: 'Moxibustión', x: '58%', y: '22%', alpha: '.06', size: '16px', dur: '15s', delay: '-3.9s' },
    { zh: '中藥', name: 'Fitoterapia', x: '8%', y: '30%', alpha: '.07', size: '17px', dur: '17s', delay: '-5.2s' },
    { zh: '穴位', name: 'Atlas 3D', x: '86%', y: '26%', alpha: '.09', size: '22px', dur: '9s', delay: '-6.5s' },
    { zh: '氣', name: 'Qi', x: '44%', y: '40%', alpha: '.05', size: '30px', dur: '11s', delay: '-7.8s' },
    { zh: '陰陽', name: 'Yin Yang', x: '2%', y: '55%', alpha: '.08', size: '19px', dur: '13s', delay: '-9.1s' },
    { zh: '五行', name: 'Cinco elementos', x: '26%', y: '62%', alpha: '.06', size: '16px', dur: '15s', delay: '-10.4s' },
    { zh: '診斷', name: 'Diagnóstico', x: '80%', y: '48%', alpha: '.07', size: '18px', dur: '17s', delay: '-11.7s' },
    { zh: '經絡', name: 'Canales', x: '62%', y: '68%', alpha: '.08', size: '21px', dur: '9s', delay: '-13.0s' },
    { zh: '推拿', name: 'Masaje', x: '12%', y: '80%', alpha: '.07', size: '18px', dur: '11s', delay: '-14.3s' },
    { zh: '拔罐', name: 'Ventosas', x: '40%', y: '86%', alpha: '.085', size: '20px', dur: '13s', delay: '-15.6s' },
    { zh: '針法', name: 'Técnicas', x: '74%', y: '88%', alpha: '.06', size: '17px', dur: '15s', delay: '-16.9s' },
    { zh: '臟腑', name: 'Zang-Fu', x: '90%', y: '70%', alpha: '.07', size: '16px', dur: '17s', delay: '-18.2s' },
    { zh: '方劑', name: 'Fórmulas', x: '52%', y: '52%', alpha: '.05', size: '15px', dur: '9s', delay: '-19.5s' },
    { zh: '舌診', name: 'Lengua', x: '22%', y: '16%', alpha: '.06', size: '15px', dur: '11s', delay: '-20.8s' },
    { zh: '脈', name: 'Pulso', x: '92%', y: '12%', alpha: '.07', size: '24px', dur: '13s', delay: '-22.1s' },
  ],
  phoneTabs: [
    { key: 'inicio', label: 'Inicio', alt: 'Pantalla inicio de la app TCM Learn' },
    { key: 'manual', label: 'Manual', alt: 'Pantalla manual de la app TCM Learn' },
    { key: 'atlas', label: 'Atlas', alt: 'Pantalla atlas de la app TCM Learn' },
    { key: 'repaso', label: 'Repaso', alt: 'Pantalla repaso de la app TCM Learn' },
  ],
  atlas: {
    eyebrow: 'El atlas 3D',
    title: 'Atlas 3D interactivo completo',
    text: 'Cuerpo femenino y masculino en 3D, con los 14 meridianos, sus puntos, el esqueleto y los órganos con sus canales internos. Tocá un punto y aparece su ficha.',
    viewLabel: 'Vista',
    bodyLabel: 'Cuerpo',
    views: [
      { key: 'liso', name: 'Liso' },
      { key: 'rx', name: 'Rayos X' },
      { key: 'org', name: 'Órganos' },
    ],
    bodies: [
      { key: 'f', name: 'Femenino' },
      { key: 'm', name: 'Masculino' },
    ],
    screenAlt: (view, body) => `Atlas 3D en el celular, vista ${modeLabel[view]}, cuerpo ${sexLabel[body]}`,
  },
  aval: {
    label: 'Avalado por',
    partners: [
      {
        name: 'Instituto Americano de Medicina Tradicional China',
        logo: 'iamtc',
        logoAlt: 'Logo del Instituto Americano de Medicina Tradicional China (IAMTC)',
      },
      {
        name: 'Fundación Cultural Tradicional China',
        logo: 'fundacion',
        logoAlt: 'Logo de la Fundación Cultural Tradicional China',
      },
    ],
  },
  app: {
    title: 'Una formación completa.',
    subtitle: 'La más innovadora manera de aprender.',
    features: [
      {
        name: 'Manual',
        zh: '書',
        icon: 'script',
        text: 'Teoría organizada por secciones, con lectura limpia, tablas pensadas para el celular y tu avance marcado capítulo por capítulo.',
      },
      {
        name: 'Atlas 3D',
        zh: '穴',
        icon: 'target',
        text: 'Cuerpo femenino y masculino con puntos, meridianos y canales internos. Vistas Liso, Rayos X y Órganos.',
      },
      {
        name: 'Práctica',
        zh: '針',
        icon: 'needle',
        text: 'Técnicas organizadas por categoría, para aprender cómo se hace antes de hacerlo.',
      },
      {
        name: 'Repaso',
        zh: '習',
        icon: 'brain',
        text: 'Preguntas de opción múltiple y respuesta escrita con repetición espaciada. Vos elegís el nivel de cada mazo.',
      },
    ],
  },
  contenido: {
    title: 'De la teoría a la práctica.',
    subtitle: 'Cada disciplina con el mismo nivel de detalle, avalado por profesionales.',
    areas: [
      { name: 'Acupuntura', zh: '針灸', text: 'Puntos, meridianos y técnicas, con ubicación en el atlas 3D.' },
      {
        name: 'Auriculoterapia',
        zh: '耳針',
        text: 'Modelo 3D de oreja con sus puntos, con la misma mecánica que el atlas del cuerpo.',
      },
      { name: 'Moxibustión', zh: '艾灸', text: 'Fundamentos y aplicación práctica.' },
      { name: 'Fitoterapia', zh: '中藥', text: 'Hierbas y fórmulas de la farmacopea china.' },
    ],
  },
  paraQuien: {
    title: 'Una app para toda la comunidad de MTC.',
    audiences: [
      {
        name: 'Estudiantes',
        text: 'Toda la carrera en un solo lugar, para leer, ubicar puntos y repasar antes de cada examen.',
      },
      { name: 'Profesores', text: 'Un material común para dar clase y seguir el avance de tus alumnos.' },
      { name: 'Instituciones', text: 'Un espacio propio para tu escuela, con sus alumnos y sus cursos.' },
      { name: 'Autodidactas', text: 'Si te interesa la Medicina China, podés usar la app por tu cuenta.' },
    ],
  },
  metodo: {
    titleLines: ['Cómo se estudia', 'con TCM Learn.'],
    steps: [
      { n: '01', name: 'Leer', text: 'Entendés la teoría en el Manual, a tu ritmo.' },
      { n: '02', name: 'Ubicar', text: 'Encontrás cada punto y su meridiano en el atlas 3D.' },
      { n: '03', name: 'Practicar', text: 'Aprendés la técnica antes de aplicarla.' },
      { n: '04', name: 'Repasar', text: 'Fijás lo aprendido con repasos que vuelven cuando hace falta.' },
    ],
  },
  instituciones: {
    titleLines: ['Tu escuela,', 'tu espacio propio.'],
    text: 'Cada institución tiene su espacio dentro de TCM Learn: sus alumnos, sus profesores y sus cursos, con el contenido de la app como base común.',
    cta: 'Pedir una demo',
    benefits: [
      'Alumnos y profesores agrupados por institución',
      'Cursos y licencias gestionados por la escuela',
      'Reportes de avance para el equipo docente',
      'Contenido avalado y revisado por profesionales de MTC',
    ],
  },
  nosotros: {
    title: 'Quiénes somos',
    readMore: 'Leer más',
    readLess: 'Leer menos',
    logoAlt: 'MaindsCode LLC',
    site: { label: 'www.maindscode.com', href: 'https://www.maindscode.com' },
    tagline: 'Software · Inteligencia artificial · Cloud',
    paragraphs: [
      'Somos una empresa de desarrollo de software que diseña y construye productos digitales con la última tecnología: apps móviles y web, infraestructura en la nube e inteligencia artificial aplicada.',
      'Combinamos oficio de ingeniería con IA para llevar ideas a producción rápido y con calidad, en productos pensados para durar y crecer.',
    ],
    allianceTitle: 'Una alianza para la Medicina China',
    allianceText:
      '**Una tradición milenaria, una nueva forma de aprenderla.** MaindsCode, el Instituto Americano de Medicina Tradicional China y la Fundación Cultural Tradicional China sumaron su experiencia para crear una nueva forma de estudiar MTC: una plataforma innovadora, con contenido muy completo y aprobado por profesionales.',
    partners: [
      {
        name: 'Instituto Americano de Medicina Tradicional China',
        logo: 'iamtc',
        logoAlt: 'Logo del Instituto Americano de Medicina Tradicional China (IAMTC)',
        subtitle: 'Tradición, conocimiento e innovación educativa',
        paragraphs: [
          'Somos una institución dedicada a la formación, el estudio y la difusión de la Medicina Tradicional China, con una amplia trayectoria académica y una red de colaboración con instituciones educativas, clínicas y hospitalarias nacionales e internacionales.',
          'Nuestra propuesta educativa integra las enseñanzas de los grandes cánones de la medicina china con los conocimientos contemporáneos de la anatomía, la fisiología, la neurofisiología y las ciencias de la salud, promoviendo una formación rigurosa, responsable y en permanente actualización.',
          'Como institución que avala TCM Learn, aportamos nuestra experiencia docente, conocimiento especializado y criterio académico al desarrollo y revisión de sus contenidos.',
          'Compartimos el compromiso de acercar la Medicina Tradicional China a estudiantes, docentes y profesionales de todo el mundo, mediante herramientas tecnológicas que faciliten su comprensión y aprendizaje, preservando la esencia de sus fundamentos clásicos.',
        ],
        motto: 'Nuestro compromiso es enseñar a comprender, no solamente a memorizar.',
        site: { label: 'www.iamtch.com', href: 'https://www.iamtch.com' },
      },
      {
        name: 'Fundación Cultural Tradicional China',
        logo: 'fundacion',
        logoAlt: 'Logo de la Fundación Cultural Tradicional China',
        subtitle: 'Preservar la tradición, compartir el conocimiento y construir puentes entre culturas',
        paragraphs: [
          'Constituida en Argentina en el año 2017, la Fundación Cultural Tradicional China tiene como misión preservar, promover y difundir el patrimonio cultural chino, su filosofía, sus artes, su medicina tradicional y sus disciplinas milenarias.',
          'Impulsamos la educación, la investigación y la cooperación nacional e internacional, favoreciendo el intercambio de conocimientos entre Oriente y Occidente, dentro de un marco de respeto cultural, responsabilidad ética y rigor científico.',
          'A través de nuestro aval institucional a TCM Learn, acompañamos el desarrollo de una herramienta educativa que permite transmitir el legado de la Medicina Tradicional China a las nuevas generaciones, integrando la riqueza de sus conocimientos ancestrales con las posibilidades que ofrece la tecnología contemporánea.',
        ],
        motto: 'Preservar el conocimiento del pasado es también construir el conocimiento del futuro.',
        site: { label: 'www.fundacionculturalchina.com', href: 'https://www.fundacionculturalchina.com' },
      },
    ],
    closing: {
      lines: ['Tradición milenaria. Conocimiento contemporáneo.', 'Tecnología al servicio del aprendizaje.'],
      text: 'Dos instituciones comprometidas con la preservación, el desarrollo y la enseñanza responsable de la Medicina Tradicional China.',
      signature: 'TCM Learn',
    },
  },
  stores: {
    label: 'Descargar la app',
    googlePlay: 'Disponible en Google Play',
    appStore: 'Descargar en App Store',
    appStoreSoon: 'App Store: próximamente',
    soon: 'Próximamente',
  },
  contacto: {
    title: 'Empezá a estudiar hoy.',
    text: 'Ya está en Google Play y muy pronto en App Store. ¿Sos docente o representás a una institución? Escribinos.',
    email: 'support@tcmlearn.com',
  },
  footer: {
    copyright: '© 2026 TCM Learn',
    privacy: 'Privacidad',
    terms: 'Términos',
    support: 'Soporte',
    langSwitchLabel: 'Cambiar a la versión en inglés',
  },
  // Not in the design (404 page); pending owner review.
  notFound: {
    title: 'Página no encontrada | TCM Learn',
    heading: 'Página no encontrada',
    text: 'La dirección que buscás no existe o cambió.',
    homeLink: 'Ir al inicio',
  },
};
