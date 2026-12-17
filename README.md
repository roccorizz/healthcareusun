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
npm run build   # static site in out/ (upload its contents to any web host)
npm run lint
```

## Deploy

`npm run build` writes a complete static site to `out/`. Upload everything inside `out/` (including the hidden `.htaccess`) to the web root of your hosting, for example `public_html` on cPanel. No Node.js is needed on the server.

## Contact details and leads

Contact details live in `src/lib/site.ts`: WhatsApp number, email, LINE Official Account ID.

The free growth audit form sends each lead by email to `info@usundigital.com` through [FormSubmit](https://formsubmit.co). The first time the form is used, FormSubmit sends that inbox an activation email. Click the link in it, and leads arrive from then on.

## Where things are

- `src/content/home.ts`: homepage copy in English and Thai
- `src/content/thai.ts`: Thai translations for the three tool pages
- `src/components/pages/`: one component per page
- `src/components/`: header, footer, floating assistant, photo loader
- `src/app/globals.css`: brand colours, fonts and the design's animations
- `public/images/`: logo, client logos and illustrations

All homepage photos are in `public/images/photos`. The tool pages still load photos from the design tool's image CDN; if those are unavailable, the bundled illustrations stay in place.
