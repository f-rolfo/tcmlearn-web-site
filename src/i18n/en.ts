/**
 * English landing copy: a translation of src/i18n/es.ts.
 * English copy pending owner review before launch.
 * Chinese characters are unchanged; placeholders stay placeholders.
 * App terms follow the app's English UI (apps/mobile/lib/i18n/messages/en): Home, Practice,
 * Review, Skin / X-ray / Organs, internal pathways.
 */
import type { LandingContent } from './types';

const viewLabel = { liso: 'Skin', rx: 'X-ray', org: 'Organs' } as const;
const bodyLabel = { m: 'male', f: 'female' } as const;

const heroText =
  'A manual, a 3D point atlas and smart review. Everything you need to study TCM, in your pocket.';

export const en: LandingContent = {
  lang: 'en',
  meta: {
    title: 'TCM Learn — Chinese Medicine for serious study',
    description: heroText,
  },
  nav: [
    { label: '3D Atlas', href: '#atlas' },
    { label: 'Platform', href: '#app' },
    { label: 'Content', href: '#contenido' },
    { label: 'Method', href: '#metodo' },
    { label: 'Institutions', href: '#instituciones' },
    { label: 'About us', href: '#nosotros' },
  ],
  header: { brand: 'TCM Learn', navLabel: 'Main navigation', cta: "Let's talk" },
  hero: {
    eyebrow: 'Acupuncture · Moxibustion · Herbal medicine · Auriculotherapy',
    title: 'The most complete TCM content, all in one place.',
    text: heroText,
    checks: ['Made by TCM professionals', 'iOS, Android and web'],
    hint: 'Tap the phone’s tabs to explore the app',
    tabsLabel: 'App tabs',
  },
  bgWords: [
    { zh: '針灸', name: 'Acupuncture', x: '3%', y: '8%', alpha: '.09', size: '22px', dur: '9s', delay: '-0.0s' },
    { zh: '經絡', name: 'Meridians', x: '38%', y: '4%', alpha: '.07', size: '18px', dur: '11s', delay: '-1.3s' },
    { zh: '耳針', name: 'Auriculotherapy', x: '70%', y: '6%', alpha: '.08', size: '20px', dur: '13s', delay: '-2.6s' },
    { zh: '艾灸', name: 'Moxibustion', x: '58%', y: '22%', alpha: '.06', size: '16px', dur: '15s', delay: '-3.9s' },
    { zh: '中藥', name: 'Herbal medicine', x: '8%', y: '30%', alpha: '.07', size: '17px', dur: '17s', delay: '-5.2s' },
    { zh: '穴位', name: '3D Atlas', x: '86%', y: '26%', alpha: '.09', size: '22px', dur: '9s', delay: '-6.5s' },
    { zh: '氣', name: 'Qi', x: '44%', y: '40%', alpha: '.05', size: '30px', dur: '11s', delay: '-7.8s' },
    { zh: '陰陽', name: 'Yin Yang', x: '2%', y: '55%', alpha: '.08', size: '19px', dur: '13s', delay: '-9.1s' },
    { zh: '五行', name: 'Five elements', x: '26%', y: '62%', alpha: '.06', size: '16px', dur: '15s', delay: '-10.4s' },
    { zh: '診斷', name: 'Diagnosis', x: '80%', y: '48%', alpha: '.07', size: '18px', dur: '17s', delay: '-11.7s' },
    { zh: '經絡', name: 'Channels', x: '62%', y: '68%', alpha: '.08', size: '21px', dur: '9s', delay: '-13.0s' },
    { zh: '推拿', name: 'Massage', x: '12%', y: '80%', alpha: '.07', size: '18px', dur: '11s', delay: '-14.3s' },
    { zh: '拔罐', name: 'Cupping', x: '40%', y: '86%', alpha: '.085', size: '20px', dur: '13s', delay: '-15.6s' },
    { zh: '針法', name: 'Techniques', x: '74%', y: '88%', alpha: '.06', size: '17px', dur: '15s', delay: '-16.9s' },
    { zh: '臟腑', name: 'Zang-Fu', x: '90%', y: '70%', alpha: '.07', size: '16px', dur: '17s', delay: '-18.2s' },
    { zh: '方劑', name: 'Formulas', x: '52%', y: '52%', alpha: '.05', size: '15px', dur: '9s', delay: '-19.5s' },
    { zh: '舌診', name: 'Tongue', x: '22%', y: '16%', alpha: '.06', size: '15px', dur: '11s', delay: '-20.8s' },
    { zh: '脈', name: 'Pulse', x: '92%', y: '12%', alpha: '.07', size: '24px', dur: '13s', delay: '-22.1s' },
  ],
  phoneTabs: [
    { key: 'inicio', label: 'Home', alt: 'TCM Learn app Home screen' },
    { key: 'manual', label: 'Manual', alt: 'TCM Learn app Manual screen' },
    { key: 'atlas', label: 'Atlas', alt: 'TCM Learn app Atlas screen' },
    { key: 'repaso', label: 'Review', alt: 'TCM Learn app Review screen' },
  ],
  atlas: {
    eyebrow: 'The 3D atlas',
    title: 'A complete interactive 3D atlas',
    text: 'Female and male bodies in 3D, with the 14 meridians, their points, the skeleton and the organs with their internal pathways. Tap a point and its card appears.',
    viewLabel: 'View',
    bodyLabel: 'Body',
    views: [
      { key: 'liso', name: 'Skin' },
      { key: 'rx', name: 'X-ray' },
      { key: 'org', name: 'Organs' },
    ],
    bodies: [
      { key: 'f', name: 'Female' },
      { key: 'm', name: 'Male' },
    ],
    screenAlt: (view, body) => `3D atlas on the phone, ${viewLabel[view]} view, ${bodyLabel[body]} body`,
  },
  aval: {
    label: 'Endorsed by',
    partners: [
      {
        name: 'American Institute of Traditional Chinese Medicine',
        logo: 'iamtc',
        logoAlt: 'Logo of the American Institute of Traditional Chinese Medicine (IAMTC)',
      },
      {
        name: 'Traditional Chinese Cultural Foundation',
        logo: 'fundacion',
        logoAlt: 'Logo of the Traditional Chinese Cultural Foundation',
      },
    ],
  },
  app: {
    title: 'A complete education.',
    subtitle: 'The most innovative way to learn.',
    features: [
      {
        name: 'Manual',
        zh: '書',
        icon: 'script',
        text: 'Theory organized by section, with clean reading, tables designed for your phone and your progress marked chapter by chapter.',
      },
      {
        name: '3D Atlas',
        zh: '穴',
        icon: 'target',
        text: 'Female and male bodies with points, meridians and internal pathways. Skin, X-ray and Organs views.',
      },
      {
        name: 'Practice',
        zh: '針',
        icon: 'needle',
        text: "Techniques organized by category, so you learn how it's done before you do it.",
      },
      {
        name: 'Review',
        zh: '習',
        icon: 'brain',
        text: 'Multiple-choice and written-answer questions with spaced repetition. You choose the level of each deck.',
      },
    ],
  },
  contenido: {
    title: 'From theory to practice.',
    subtitle: 'Every discipline with the same level of detail, endorsed by professionals.',
    areas: [
      { name: 'Acupuncture', zh: '針灸', text: 'Points, meridians and techniques, located in the 3D atlas.' },
      {
        name: 'Auriculotherapy',
        zh: '耳針',
        text: 'A 3D ear model with its points, working just like the body atlas.',
      },
      { name: 'Moxibustion', zh: '艾灸', text: 'Fundamentals and practical application.' },
      { name: 'Herbal medicine', zh: '中藥', text: 'Herbs and formulas from the Chinese pharmacopoeia.' },
    ],
  },
  paraQuien: {
    title: 'An app for the whole TCM community.',
    audiences: [
      {
        name: 'Students',
        text: 'Your whole program in one place, to read, locate points and review before every exam.',
      },
      { name: 'Teachers', text: 'Shared material to teach with and follow your students’ progress.' },
      { name: 'Institutions', text: 'A space of its own for your school, with its students and courses.' },
      { name: 'Self-learners', text: 'If Chinese Medicine interests you, you can use the app on your own.' },
    ],
  },
  metodo: {
    titleLines: ['How you study', 'with TCM Learn.'],
    steps: [
      { n: '01', name: 'Read', text: 'Understand the theory in the Manual, at your own pace.' },
      { n: '02', name: 'Locate', text: 'Find each point and its meridian in the 3D atlas.' },
      { n: '03', name: 'Practice', text: 'Learn the technique before you apply it.' },
      { n: '04', name: 'Review', text: 'Lock in what you learned with reviews that come back when you need them.' },
    ],
  },
  instituciones: {
    titleLines: ['Your school,', 'your own space.'],
    text: 'Each institution has its own space inside TCM Learn: its students, its teachers and its courses, with the app’s content as a shared foundation.',
    cta: 'Request a demo',
    benefits: [
      'Students and teachers grouped by institution',
      'Courses and licenses managed by the school',
      'Progress reports for the teaching team',
      'Content endorsed and reviewed by TCM professionals',
    ],
  },
  nosotros: {
    title: 'About us',
    readMore: 'Read more',
    readLess: 'Read less',
    logoAlt: 'MaindsCode LLC',
    site: { label: 'www.maindscode.com', href: 'https://www.maindscode.com' },
    tagline: 'Software · Artificial intelligence · Cloud',
    paragraphs: [
      'We are a software development company that designs and builds digital products with the latest technology: mobile and web apps, cloud infrastructure and applied artificial intelligence.',
      'We combine engineering craft with AI to take ideas to production quickly and with quality, in products built to last and grow.',
    ],
    allianceTitle: 'An alliance for Chinese Medicine',
    allianceText:
      '**An age-old tradition, a new way to learn it.** MaindsCode, the American Institute of Traditional Chinese Medicine and the Traditional Chinese Cultural Foundation combined their experience to create a new way to study TCM: an innovative platform, with very complete content approved by professionals.',
    partners: [
      {
        name: 'American Institute of Traditional Chinese Medicine',
        logo: 'iamtc',
        logoAlt: 'Logo of the American Institute of Traditional Chinese Medicine (IAMTC)',
        subtitle: 'Tradition, knowledge and educational innovation',
        paragraphs: [
          'We are an institution devoted to the training, study and dissemination of Traditional Chinese Medicine, with a long academic track record and a network of collaboration with educational, clinical and hospital institutions at home and abroad.',
          'Our educational approach brings together the teachings of the great canons of Chinese medicine and contemporary knowledge of anatomy, physiology, neurophysiology and the health sciences, for training that is rigorous, responsible and constantly updated.',
          'As an institution that endorses TCM Learn, we contribute our teaching experience, specialized knowledge and academic judgment to the development and review of its content.',
          'We share the commitment to bring Traditional Chinese Medicine closer to students, teachers and professionals around the world, through technology that makes it easier to understand and learn, while preserving the essence of its classical foundations.',
        ],
        motto: 'Our commitment is to teach understanding, not just memorization.',
        site: { label: 'www.iamtch.com', href: 'https://www.iamtch.com' },
      },
      {
        name: 'Traditional Chinese Cultural Foundation',
        logo: 'fundacion',
        logoAlt: 'Logo of the Traditional Chinese Cultural Foundation',
        subtitle: 'Preserving tradition, sharing knowledge and building bridges between cultures',
        paragraphs: [
          "Founded in Argentina in 2017, the Traditional Chinese Cultural Foundation's mission is to preserve, promote and share Chinese cultural heritage: its philosophy, its arts, its traditional medicine and its age-old disciplines.",
          'We foster education, research and national and international cooperation, encouraging the exchange of knowledge between East and West, with cultural respect, ethical responsibility and scientific rigor.',
          "Through our institutional endorsement of TCM Learn, we support the development of an educational tool that passes the legacy of Traditional Chinese Medicine on to new generations, bringing together the richness of its ancestral knowledge and the possibilities of today's technology.",
        ],
        motto: 'Preserving the knowledge of the past is also building the knowledge of the future.',
        site: { label: 'www.fundacionculturalchina.com', href: 'https://www.fundacionculturalchina.com' },
      },
    ],
    closing: {
      lines: ['Age-old tradition. Contemporary knowledge.', 'Technology at the service of learning.'],
      text: 'Two institutions committed to the preservation, development and responsible teaching of Traditional Chinese Medicine.',
      signature: 'TCM Learn',
    },
  },
  stores: {
    label: 'Download the app',
    googlePlay: 'Get it on Google Play',
    appStore: 'Download on the App Store',
    appStoreSoon: 'App Store: coming soon',
    soon: 'Coming soon',
  },
  contacto: {
    title: 'Start studying today.',
    text: 'Now on Google Play, and coming soon to the App Store. Are you a teacher or do you represent an institution? Write to us.',
    email: 'support@tcmlearn.com',
  },
  footer: {
    copyright: '© 2026 TCM Learn',
    privacy: 'Privacy',
    terms: 'Terms',
    support: 'Support',
    langSwitchLabel: 'Switch to the Spanish version',
  },
  notFound: {
    title: 'Page not found | TCM Learn',
    heading: 'Page not found',
    text: 'The address you are looking for does not exist or has moved.',
    homeLink: 'Go to the home page',
  },
};
