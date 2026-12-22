# Maxwell Asiamah — portfolio

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4. Exported as a static site.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to ./out
firebase deploy    # from this folder; publishes ./out to portfolio-85dae
```

## Where to edit

| What | File |
| --- | --- |
| Name, intro, about, stats, experience, skills, services, contact | `src/content/site.ts` |
| Case studies, more work, client websites | `src/content/projects.ts` |
| Colours, fonts, theme | `src/app/globals.css` |
| CV download | `public/Maxwell_Asiamah_CV.pdf` |

### Adding screenshots to a case study

1. Export each screen to `public/work/<project>/<name>.webp` (about 600 px wide).
2. In `projects.ts`, add a `gallery` to the project. The drawn mockup is then replaced by the real screens.
3. Use sample data only. Never show a real customer or patient record, even blurred.

## Features

- One page per case study at `/work/<slug>/`: problem, role, what was built, the hard decision, result, links.
- Command menu (⌘K / Ctrl K) to jump to any section, project or contact action.
- Light and dark themes, remembered per visitor.
- Contact composer that fills in an email or WhatsApp message.
- Live Ghana clock, screenshot lightbox, project filter, scroll progress.
- Real HTML for search engines, Open Graph preview image, sitemap, robots.txt, Person structured data.
- Content stays visible without JavaScript; animations respect reduced-motion settings.
