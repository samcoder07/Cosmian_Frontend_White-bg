# COSMIAN TECHNOLOGIES website

Premium Next.js App Router website built from `COSMIAN-Website-Asset-Pack/COSMIAN-Website-Assets/COSMIAN-Website-Content.md` and the supplied asset library.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Open <http://localhost:3000>. For production verification, run `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run build`. The browser check (`node scripts/visual-check.mjs`) requires Chrome installed and a running production server on port 3000.

## Pages

Home, Services and five service detail pages, Solutions, Industries, Portfolio, Technologies, About Us, Blog, Contact Us, and three pending legal document routes. The homepage follows the approved content order. The reviews and recognition section is omitted because the source contains no verified evidence. The testimonial section displays only the approved collaboration statement.

## Assets and motion

The supplied poster and prototype GIF sit behind a new transparent glass infinity render derived from the user-provided hero reference. The supplied service illustrations appear in the service showcase and AI section, and the supplied mesh and wave SVGs appear in the hero and about sections. The 3×3 storyboard and full-page reference screenshots are not served as page imagery. Application stylesheets are in `src/styles/`. Brand colors in `src/styles/tokens.css` reproduce the supplied token file. Inter is self-hosted with `next/font/local` to keep builds independent of Google Fonts. Motion uses lightweight CSS for hero float, orbit, service marquee, and interaction transitions, with a reduced-motion fallback.

The Google Cloud, Docker, React, and Node.js marks in the technology strip come from Simple Icons. AWS and Microsoft Azure use text because the available icon library does not contain their approved marks. No partnership is implied.

## Before launch

- Replace the typographic brand treatment with the approved master logo when available. The supplied wordmark is labeled as a concept and is not used.
- Verify company email, phone number, and full office addresses. The site deliberately shows the source placeholders until verified.
- Connect `src/components/contact-form.tsx` to a real inquiry API. It validates fields but honestly reports that no message was sent.
- Add verified HRMS and CIC project stacks and capabilities, genuine testimonials or reviews, and legal documents when approved. Concept projects are marked as concepts, and browser mockups are marked as illustrative visuals.
- Set `NEXT_PUBLIC_SITE_URL` to the deployed origin for absolute canonical, Open Graph, and sitemap URLs.
- Confirm which services and technologies are currently offered, as requested in the supplied publishing notes.
