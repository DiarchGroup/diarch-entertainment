# Diarch site

Next.js (App Router) build of `design_handoff_diarch_site`.

```bash
npm install && npm run dev
```

- `app/page.js` — the whole page + content arrays (divisions, showcase, talent, socials)
- `app/globals.css` — tokens, motion, layout, breakpoints (single column under 900px)
- `app/api/contact/` — form endpoint; `npm test` runs the validation check

## Assets

Drop photos at `public/images/<id>.jpg`: `hero-bg`, `div-01`…`div-05`, `show-1`…`show-3`, `talent-1`…`talent-4`.

## Contact form

Unset, submissions are validated and logged server-side. Set `CONTACT_WEBHOOK_URL` (Slack/Zapier/mail-proxy) to deliver them.
