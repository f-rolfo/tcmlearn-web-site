# Data Model: Support Page for the App Store Review

## SupportContent (one per language, `src/i18n/support.ts`)

| Field | Type | Spanish value (verbatim, owner §4) |
| --- | --- | --- |
| `lang` | `'es' \| 'en'` | `'es'` |
| `meta.title` | string | "Soporte — TCM Learn" |
| `meta.description` | string | same as `intro` |
| `title` | string | "Soporte" |
| `intro` | string | "¿Tenés una pregunta o un problema con TCM Learn? Escribinos y te ayudamos." |
| `contact.heading` | string | "Contacto" |
| `contact.emailLabel` | string | "Email:" |
| `contact.email` | string | "support@tcmlearn.com" |
| `contact.text` | string | "Respondemos en un plazo de 2 días hábiles. Para ayudarte más rápido, contanos:" |
| `contact.items` | 3 strings | the three bullet items |
| `faq.heading` | string | "Preguntas frecuentes" |
| `faq.items` | exactly 6 `{ q: string; a: Block[] }` | the six questions in the owner's order |
| `company` | inline string | "TCM Learn es un producto de **MaindsCode LLC**, 30 N Gould St Ste R, Sheridan, WY 82801, Estados Unidos." |
| `legal` | 2 `{ label; key }` | "Política de privacidad" → privacidad, "Términos y condiciones" → terminos |

`Block = { p: string } | { ul: string[] }`; strings may use `**bold**` and `[text](url)` only
(rendered by `src/lib/inline.ts`, HTML-escaped). The English object mirrors every field with the
owner's English text. Tuple types enforce 3 contact items and 6 questions in both languages.

Validation: no `[`…`]` placeholders; the deletion answer contains
`[app.tcmlearn.com/eliminar-cuenta](https://app.tcmlearn.com/eliminar-cuenta)`; legal links
resolve through `legalPath(lang, key)`.

## Page kinds (update of feature 002's table)

| Kind | Paths | In sitemap | Analytics after launch |
| --- | --- | --- | --- |
| Landing | `/es/`, `/en/` | yes | yes |
| Legal | 6 paths | yes | yes |
| **Support** | `/soporte`, `/en/support` | yes | yes |
| Chooser | `/` | no | no |
| Not found | `404.html` | no | no |

## Tracked links (update)

| Link | Location | Event |
| --- | --- | --- |
| Support email in Contacto (landing) | `contact` | `contact_email_click` |
| **Support email on the support page** | `support` | `contact_email_click` |
| Footer "Soporte"/"Support" | — | none (now a page link) |

## Hero phone tabs

| Key | Grid column | Screen |
| --- | --- | --- |
| `inicio` | 1 | phone-inicio |
| `manual` | 2 | phone-manual |
| `atlas` | 3 | phone-atlas |
| (drawn "Práctica" icon) | 4 | no button |
| `repaso` | 5 | phone-repaso |
