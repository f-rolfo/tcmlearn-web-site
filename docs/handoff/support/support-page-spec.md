# Página de soporte de TCM Learn: especificación

## Por qué

Apple rechazó la app por la guía **1.5 (Safety)**: la Support URL tiene que llevar a una página con información para hacer consultas y pedir ayuda. Hoy el "Soporte" del pie es solo un link de email, y `/soporte` da error 404.

Esta página es la que se carga como **Support URL** en App Store Connect.

## 1. Direcciones

| Idioma | Dirección | Notas |
|---|---|---|
| Español | `https://www.tcmlearn.com/soporte` | la que va en App Store Connect |
| Inglés | `https://www.tcmlearn.com/en/support` | |

- Cada una enlaza a la otra con el selector ES · EN del sitio.
- Las dos se ven **sin iniciar sesión**.
- Devuelven **200**, nunca una redirección a la app ni un 404.

## 2. Cambios en el resto del sitio

- **El "Soporte" del pie** pasa a enlazar a `/soporte` en español y a `/en/support` en inglés, y deja de abrir el email directamente.
- **Lo que hay que sacar o completar antes del reenvío**, porque el revisor va a entrar al sitio:
  - `[Presentación del IAMTC — texto a completar]` y `[Presentación de la Fundación — texto a completar]`: completarlos o sacar el bloque.
  - `App Store — [LINK]` y `Google Play — [LINK]`: sacar los botones o dejar solo el texto "Disponible próximamente", sin `[LINK]`.
  - "videos de práctica" en la frase principal, en los dos idiomas: sacarlo hasta que los videos estén en la app.
- **Permisos:** confirmar que tienen el permiso escrito de las dos instituciones que aparecen en "Avalado por".

## 3. Estructura de la página

Mismo encabezado, pie y estilo que el resto del sitio. En este orden:

1. Título.
2. Bloque de contacto: email, plazo de respuesta y qué incluir en el mensaje.
3. Preguntas frecuentes: 6 preguntas, cada una con título y respuesta. Las respuestas se ven sin desplegar nada; si usan acordeón, que arranquen abiertas.
4. Datos del responsable y links legales.

Metadatos:
- `<title>`: "Soporte — TCM Learn" / "Support — TCM Learn"
- `<meta name="description">`: el párrafo de introducción
- `<html lang="es">` / `<html lang="en">`

## 4. Textos (listos para usar)

> **Antes de publicar, confirmá el plazo de respuesta.** El texto dice "2 días hábiles" ("2 business days"); cambialo si van a responder en otro plazo.

### Español (`/soporte`)

# Soporte

¿Tenés una pregunta o un problema con TCM Learn? Escribinos y te ayudamos.

## Contacto

**Email:** [support@tcmlearn.com](mailto:support@tcmlearn.com)

Respondemos en un plazo de 2 días hábiles. Para ayudarte más rápido, contanos:

- el email con el que usás la app;
- tu dispositivo (iPhone, iPad, Android o la web) y su sistema;
- qué pasó y, si podés, una captura de pantalla.

## Preguntas frecuentes

### ¿Cómo consigo acceso a TCM Learn?

Por ahora el acceso es por invitación. Creá tu cuenta gratis en la app, con tu email y contraseña, con Apple o con Google. Si tu email no está en la lista, verás "Tu acceso está pendiente de aprobación": tu pedido ya nos llegó y te escribimos cuando esté aprobado. Crear la cuenta y pedir acceso no tiene costo.

### Entré con Apple y dice que no encuentran mi invitación

Si creaste la cuenta con "Ocultar mi email" de Apple, no recibimos tu email real y no podemos encontrar tu invitación. Eliminá esa cuenta (ver más abajo) y volvé a entrar con Apple eligiendo "Compartir mi email", o con tu email y contraseña, o con Google.

### Mi institución me dio un código

En la pantalla de acceso pendiente tocá "Unirme con un código", o entrá a "Mis instituciones" › "Unirme con un código" desde el menú de tu avatar, y escribí el código.

### Olvidé mi contraseña

En la pantalla de inicio de sesión tocá "¿Olvidaste tu contraseña?" y seguí los pasos: te mandamos un código a tu email para crear una nueva.

### ¿Cómo elimino mi cuenta?

- **En la app:** tocá tu avatar › "Información personal" › "Eliminar cuenta".
- **En la web:** entrá a [app.tcmlearn.com/eliminar-cuenta](https://app.tcmlearn.com/eliminar-cuenta).

Se borran tu acceso, tu información personal y tu progreso. Si no podés entrar a tu cuenta, escribinos a support@tcmlearn.com desde el email de la cuenta y la eliminamos por vos.

### ¿TCM Learn reemplaza la consulta con un profesional?

No. TCM Learn es una herramienta educativa para estudiar Medicina Tradicional China. No sirve para diagnosticar ni tratar, y no reemplaza la consulta con un profesional de la salud.

---

TCM Learn es un producto de **MaindsCode LLC**, 30 N Gould St Ste R, Sheridan, WY 82801, Estados Unidos.

[Política de privacidad](/privacidad) · [Términos y condiciones](/terminos)

### English (`/en/support`)

# Support

Have a question or a problem with TCM Learn? Write to us and we'll help.

## Contact

**Email:** [support@tcmlearn.com](mailto:support@tcmlearn.com)

We reply within 2 business days. To help you faster, tell us:

- the email you use in the app;
- your device (iPhone, iPad, Android or the web) and its system version;
- what happened and, if you can, a screenshot.

## Frequently asked questions

### How do I get access to TCM Learn?

For now, access is by invitation. Create your free account in the app, with your email and password, with Apple or with Google. If your email isn't on the list, you'll see "Your access is pending approval": we've received your request and will write to you once it's approved. Creating an account and requesting access is free.

### I signed in with Apple and it says you can't find my invitation

If you created the account with Apple's "Hide My Email", we don't receive your real email and can't find your invitation. Delete that account (see below) and sign in again with Apple choosing "Share My Email", or with your email and password, or with Google.

### My institution gave me a code

On the pending-access screen tap "Join with a code", or open "My institutions" › "Join with a code" from your avatar's menu, and enter the code.

### I forgot my password

On the sign-in screen tap "Forgot your password?" and follow the steps: we'll email you a code to set a new one.

### How do I delete my account?

- **In the app:** tap your avatar › "Personal information" › "Delete account".
- **On the web:** go to [app.tcmlearn.com/eliminar-cuenta](https://app.tcmlearn.com/eliminar-cuenta).

Your access, your personal information and your progress are deleted. If you can't sign in, write to support@tcmlearn.com from the account's email and we'll delete it for you.

### Does TCM Learn replace a consultation with a professional?

No. TCM Learn is an educational tool for studying Traditional Chinese Medicine. It isn't meant to diagnose or treat, and it doesn't replace a consultation with a health professional.

---

TCM Learn is a product of **MaindsCode LLC**, 30 N Gould St Ste R, Sheridan, WY 82801, United States.

[Privacy policy](/en/privacy) · [Terms and conditions](/en/terms)

## 5. Control antes de reenviar a Apple

- [ ] `https://www.tcmlearn.com/soporte` y `https://www.tcmlearn.com/en/support` abren con 200, sin iniciar sesión, en el celular y en la computadora.
- [ ] El "Soporte" del pie lleva a la página de soporte de su idioma.
- [ ] El link a `app.tcmlearn.com/eliminar-cuenta` funciona.
- [ ] Un email de prueba a `support@tcmlearn.com` llega a alguien que lo lee.
- [ ] No quedan `[LINK]` ni "texto a completar" en ninguna página del sitio.
- [ ] La frase principal ya no menciona "videos de práctica".
- [ ] En App Store Connect, versión 1.0 › **URL de soporte** = `https://www.tcmlearn.com/soporte`, guardado.
