# Temp Plan — temp.0.0.1
**Session goal:** Apply quick fix checklist from ENHANCEMENT.md

## Checklist Status
| # | Fix | File | Status |
|---|-----|------|--------|
| 1 | Meta description "4+ years" | `src/index.html` | ✅ Already done |
| 2 | Add OG + Twitter meta tags | `src/index.html` | ✅ Done |
| 3 | Remove fake project star/fork counts | `projects.component.ts` | ✅ None existed in template |
| 4 | Remove "Mobile" filter | `projects.component.ts` | ✅ Already done |
| 5 | Replace "UI/UX Design" card → "API Design" | `about.component.html` | ✅ Done |
| 6 | Add "Download Resume" button to hero | `hero.component.html` | ✅ Already existed |
| 7 | Integrate EmailJS for contact form | `contact.component.ts` | ✅ Done (needs credentials) |

## Files Changed
- `src/index.html` — added OG + Twitter Card meta tags
- `src/app/components/about/about.component.html` — replaced UI/UX card with API Design
- `src/app/components/contact/contact.component.ts` — wired EmailJS `send()`, added `submitError` state
- `src/app/components/contact/contact.component.html` — added error state to submit button

## Pending User Action
- EmailJS: create account at https://emailjs.com, get `SERVICE_ID`, `TEMPLATE_ID`, `PUBLIC_KEY` and replace placeholders in `contact.component.ts`
- OG preview image: create a 1200×630px image and place at `public/images/og-preview.jpg`

## Rollback Notes
- All changes are in HTML/TS/SCSS only — no DB or infra changes
- EmailJS package added: `@emailjs/browser` — remove with `npm uninstall @emailjs/browser` if needed
