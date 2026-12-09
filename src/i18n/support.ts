/**
 * Support page copy (/soporte, /en/support), verbatim from the owner's document
 * docs/handoff/support/support-page-spec.md §4. Do not edit wording without the owner.
 * Inline formatting: **bold** and [label](url) only (src/lib/inline.ts).
 * Contract: specs/003-support-page/contracts/support-page.md
 */
import type { SupportContent } from './types';

const esIntro = '¿Tenés una pregunta o un problema con TCM Learn? Escribinos y te ayudamos.';

export const supportEs: SupportContent = {
  lang: 'es',
  meta: { title: 'Soporte — TCM Learn', description: esIntro },
  title: 'Soporte',
  intro: esIntro,
  contact: {
    heading: 'Contacto',
    emailLabel: 'Email:',
    email: 'support@tcmlearn.com',
    text: 'Respondemos en un plazo de 2 días hábiles. Para ayudarte más rápido, contanos:',
    items: [
      'el email con el que usás la app;',
      'tu dispositivo (iPhone, iPad, Android o la web) y su sistema;',
      'qué pasó y, si podés, una captura de pantalla.',
    ],
  },
  faq: {
    heading: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Cómo consigo acceso a TCM Learn?',
        a: [
          {
            p: 'Por ahora el acceso es por invitación. Creá tu cuenta gratis en la app, con tu email y contraseña, con Apple o con Google. Si tu email no está en la lista, verás "Tu acceso está pendiente de aprobación": tu pedido ya nos llegó y te escribimos cuando esté aprobado. Crear la cuenta y pedir acceso no tiene costo.',
          },
        ],
      },
      {
        q: 'Entré con Apple y dice que no encuentran mi invitación',
        a: [
          {
            p: 'Si creaste la cuenta con "Ocultar mi email" de Apple, no recibimos tu email real y no podemos encontrar tu invitación. Eliminá esa cuenta (ver más abajo) y volvé a entrar con Apple eligiendo "Compartir mi email", o con tu email y contraseña, o con Google.',
          },
        ],
      },
      {
        q: 'Mi institución me dio un código',
        a: [
          {
            p: 'En la pantalla de acceso pendiente tocá "Unirme con un código", o entrá a "Mis instituciones" › "Unirme con un código" desde el menú de tu avatar, y escribí el código.',
          },
        ],
      },
      {
        q: 'Olvidé mi contraseña',
        a: [
          {
            p: 'En la pantalla de inicio de sesión tocá "¿Olvidaste tu contraseña?" y seguí los pasos: te mandamos un código a tu email para crear una nueva.',
          },
        ],
      },
      {
        q: '¿Cómo elimino mi cuenta?',
        a: [
          {
            ul: [
              '**En la app:** tocá tu avatar › "Información personal" › "Eliminar cuenta".',
              '**En la web:** entrá a [app.tcmlearn.com/eliminar-cuenta](https://app.tcmlearn.com/eliminar-cuenta).',
            ],
          },
          {
            p: 'Se borran tu acceso, tu información personal y tu progreso. Si no podés entrar a tu cuenta, escribinos a support@tcmlearn.com desde el email de la cuenta y la eliminamos por vos.',
          },
        ],
      },
      {
        q: '¿TCM Learn reemplaza la consulta con un profesional?',
        a: [
          {
            p: 'No. TCM Learn es una herramienta educativa para estudiar Medicina Tradicional China. No sirve para diagnosticar ni tratar, y no reemplaza la consulta con un profesional de la salud.',
          },
        ],
      },
    ],
  },
  company:
    'TCM Learn es un producto de **MaindsCode LLC**, 30 N Gould St Ste R, Sheridan, WY 82801, Estados Unidos.',
  legal: [
    { label: 'Política de privacidad', key: 'privacidad' },
    { label: 'Términos y condiciones', key: 'terminos' },
  ],
};

const enIntro = "Have a question or a problem with TCM Learn? Write to us and we'll help.";

export const supportEn: SupportContent = {
  lang: 'en',
  meta: { title: 'Support — TCM Learn', description: enIntro },
  title: 'Support',
  intro: enIntro,
  contact: {
    heading: 'Contact',
    emailLabel: 'Email:',
    email: 'support@tcmlearn.com',
    text: 'We reply within 2 business days. To help you faster, tell us:',
    items: [
      'the email you use in the app;',
      'your device (iPhone, iPad, Android or the web) and its system version;',
      'what happened and, if you can, a screenshot.',
    ],
  },
  faq: {
    heading: 'Frequently asked questions',
    items: [
      {
        q: 'How do I get access to TCM Learn?',
        a: [
          {
            p: `For now, access is by invitation. Create your free account in the app, with your email and password, with Apple or with Google. If your email isn't on the list, you'll see "Your access is pending approval": we've received your request and will write to you once it's approved. Creating an account and requesting access is free.`,
          },
        ],
      },
      {
        q: "I signed in with Apple and it says you can't find my invitation",
        a: [
          {
            p: `If you created the account with Apple's "Hide My Email", we don't receive your real email and can't find your invitation. Delete that account (see below) and sign in again with Apple choosing "Share My Email", or with your email and password, or with Google.`,
          },
        ],
      },
      {
        q: 'My institution gave me a code',
        a: [
          {
            p: `On the pending-access screen tap "Join with a code", or open "My institutions" › "Join with a code" from your avatar's menu, and enter the code.`,
          },
        ],
      },
      {
        q: 'I forgot my password',
        a: [
          {
            p: `On the sign-in screen tap "Forgot your password?" and follow the steps: we'll email you a code to set a new one.`,
          },
        ],
      },
      {
        q: 'How do I delete my account?',
        a: [
          {
            ul: [
              '**In the app:** tap your avatar › "Personal information" › "Delete account".',
              '**On the web:** go to [app.tcmlearn.com/eliminar-cuenta](https://app.tcmlearn.com/eliminar-cuenta).',
            ],
          },
          {
            p: `Your access, your personal information and your progress are deleted. If you can't sign in, write to support@tcmlearn.com from the account's email and we'll delete it for you.`,
          },
        ],
      },
      {
        q: 'Does TCM Learn replace a consultation with a professional?',
        a: [
          {
            p: `No. TCM Learn is an educational tool for studying Traditional Chinese Medicine. It isn't meant to diagnose or treat, and it doesn't replace a consultation with a health professional.`,
          },
        ],
      },
    ],
  },
  company:
    'TCM Learn is a product of **MaindsCode LLC**, 30 N Gould St Ste R, Sheridan, WY 82801, United States.',
  legal: [
    { label: 'Privacy policy', key: 'privacidad' },
    { label: 'Terms and conditions', key: 'terminos' },
  ],
};
