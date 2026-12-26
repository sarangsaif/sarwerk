# SARWERK website

Next.js (App Router), TypeScript, Tailwind CSS, Motion.

```
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Where things are

| What | Where |
| --- | --- |
| All text, one file per language | `messages/` |
| Email, phone, owner and address for the legal notice | `lib/site.ts` |
| Languages, currency, hreflang | `lib/locales.ts`, `lib/i18n.ts` |
| Colours, type scale, motion | `app/globals.css` |
| Package prices | `lib/site.ts` |
| Page sections | `components/` |
| Rendered pictures | `public/render/` |
| Blender scripts that made the pictures | `design/` |

## Contact form

The form sends by itself when these are set in Vercel (Settings, Environment Variables), followed by a new deployment:

| Name | Value |
| --- | --- |
| `SMTP_USER` | the mailbox, `hello@sarwerk.ch` |
| `SMTP_PASS` | its password |
| `SMTP_HOST`, `SMTP_PORT` | only if the mailbox is not at GoDaddy (default `smtpout.secureserver.net`, `465`) |

Without them it opens the visitor's email app or WhatsApp with the text filled in. The privacy page changes its wording to match.

## Still open

- Fill `owner` and `address` in `lib/site.ts`. Until then the legal notice says the details will follow.
- Replace the three concepts in `messages/*.json` under `work` when real projects can be shown.

## Rules of the design

- One idea: the joint. Things made apart that lock into one piece.
- Blue marks contact: primary actions, focus and the inquiry section.
- `/` always opens `/de-ch/`. Browser language is only used to suggest another version.
