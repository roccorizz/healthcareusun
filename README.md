# Usun Digital website

Marketing website for Usun Digital, a medical tourism digital agency in Bangkok, Thailand. Built from the "Usun Digital Homepage UI/UX v8" design.

Built with Next.js (App Router) and Tailwind CSS v4.

## Pages

| Route | Page |
| --- | --- |
| `/` | Homepage: audience switcher (hospital, dental, aesthetics, wellness), stats and charts, tools, process, free growth audit form |
| `/ai-agent-demo` | Scripted WhatsApp and LINE patient chat in English, Arabic, Bengali and Chinese, with a live lead card |
| `/ai-visibility-check` | Sample AI search visibility check for ChatGPT, Gemini, Google AI Overviews and Perplexity |
| `/build-your-stack` | Growth stack builder with a launch timeline |

Every page has an EN / ไทย switch. The choice is saved in the browser.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Configuration

Copy `.env.example` to `.env.local` and set:

- `LEAD_WEBHOOK_URL`: where the free growth audit form sends each lead, as a JSON POST (for example a Zapier, Make or Google Apps Script webhook). Without it the form shows an error and points people to WhatsApp.

Contact details (WhatsApp number, email) live in `src/lib/site.ts`.

## Where things are

- `src/content/home.ts`: homepage copy in English and Thai
- `src/content/thai.ts`: Thai translations for the three tool pages
- `src/components/pages/`: one component per page
- `src/components/`: header, footer, floating assistant, photo loader
- `src/app/globals.css`: brand colours, fonts and the design's animations
- `public/images/`: logo, client logos and illustrations

Some illustrations are replaced by photos hosted on the design tool's image CDN once they load. If those photos are unavailable, the bundled illustrations stay in place.
