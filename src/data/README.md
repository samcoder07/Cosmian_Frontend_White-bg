# Website content

Edit the JSON file for the section you want to change. Save files as UTF-8 and keep the existing field names. The order of items in each array controls their display order.

| Area | Files |
| --- | --- |
| Site identity and menus | `brand.json`, `navigation.json`, `dropdown-names.json`, `service-menus.json`, `footer.json` |
| Hero and company overview | `hero-capabilities.json`, `platforms.json`, `principles.json`, `highlights.json`, `process.json` |
| Services and solutions | `services.json`, `solutions.json`, `ai-capabilities.json` |
| Industries and work | `industries.json`, `portfolio.json` |
| Technology showcase | `technologies.json`, `marquee-row-a.json`, `marquee-row-b.json`, `marquee-row-c.json` |
| Why Cosmian | `why-cosmian.json`, `featured-proofs.json` |
| Work with us | `work-with-us.json` |
| Engineering excellence | `engineering-excellence.json` |
| Client experiences | `client-experiences.json` |
| Project planning and downloadable briefs | `project-planning.json` |
| Let’s build what’s next | `build-next.json` |
| FAQ and contact form | `faqs.json`, `contact.json`, `contact-options.json` |
| Page titles, descriptions and legal routes | `metadata.json`, `legal.json` |

`site.ts` re-exports shared content. Page metadata and legal routes import their files directly. Components resolve icon and diagram names to artwork. Keep service slugs and menu links in sync when changing URLs.

Run `npm run typecheck` and `npm run lint` after editing.
