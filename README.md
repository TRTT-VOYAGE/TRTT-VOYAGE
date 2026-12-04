# TRTT Voyage — Official Brand, Publishing & Digital Ecosystem

<div align="center">

**[TRTT Voyage — From Vision to Global Brand!](https://www.trttvoyage.com)**  
**Explore Beyond. Discover Everything.**

[![Official Website](https://img.shields.io/badge/Official%20Website-TRTT%20Voyage-E98BAF?style=for-the-badge)](https://www.trttvoyage.com)
[![GitHub](https://img.shields.io/badge/GitHub-ABU%20TAHER-11152D?style=for-the-badge&logo=github)](https://github.com/TRTT-VOYAGE)
[![GitHub account](https://img.shields.io/badge/Account-TRTT-VOYAGE-B77991?style=for-the-badge)](https://github.com/TRTT-VOYAGE)

**ONE TEAM. ONE VISION. ONE JOURNEY.**

</div>

## Brand identity

🦅🔥 **#TRTT VOYAGE 🔥🦅**  
**RISE FROM ASHES | Founder**  
**DR-DK SOVEREIGN AI OS 👑💎**  
**We are not a user. We are the OS!**  
**TRTT VOYAGE 🚢**  
**Diamond King 👑 | Abu Taher**

**ONE TEAM. ONE VISION. ONE JOURNEY.**

## About TRTT Voyage

TRTT Voyage is an independent digital publishing and product-building project founded by **Engr. Abu Taher**. Its focus is practical travel information, verified news, AI-assisted workflows, free web tools, and useful software experiments.

The project is built around four public areas:

- **News** — sourced, dated, transparent editorial content.
- **Travel** — guides, trip-planning resources, and clearly disclosed partner links.
- **AI** — explainers and human-reviewed AI-assisted workflows.
- **Tools** — practical utilities and software experiments with honest feature and privacy notes.

Not every idea or prototype is a finished or publicly deployed product. Each feature must be tested and described according to its actual status.

## Official TRTT Voyage links

- [Official website](https://www.trttvoyage.com)
- [GitHub account — ABU TAHER](https://github.com/TRTT-VOYAGE)
- [GitHub account — TRTT-VOYAGE](https://github.com/TRTT-VOYAGE)
- [WhatsApp Channel](https://whatsapp.com/channel/0029Vb8co9VDeONEz0B5e51M)
- [Telegram Channel](https://t.me/trttnews24bd)
- [Facebook](https://www.facebook.com/profile.php?id=61595319351601)
- [CodePen](https://codepen.io/Abu-Taher-the-styleful)
- [Buy Me a Coffee](https://buymeacoffee.com/engrtaher20)

## Application and repository links

- **GitHub source:** this repository.
- **Vercel project domain:** [cocvghuj-trtt-news-bot.vercel.app](https://cocvghuj-trtt-news-bot.vercel.app/) — a READY production deployment exists in the connected Vercel project, but the project live-alias flag and public access have not been independently confirmed.
- **FlightScoutPro:** a separate project with separate ownership and workflows. It is not part of TRTT Voyage publishing or credential scope.

The canonical TRTT Voyage website link is shown first. The older GitHub repository name, Blogger source folder identifiers, and Vercel project slug are technical identifiers; they are not the public brand name.

## TRTT digital ecosystem

TRTT Voyage is the public brand and publishing home. Its connected repositories have distinct responsibilities; a link between projects does not mean they share deployment credentials, private data, or release authority.

| Project area | Responsibility | Boundary |
|---|---|---|
| TRTT Voyage | Public brand, website, publishing and digital tools | Canonical public-facing identity |
| DR-DK SOVEREIGN AI OS | Governed workflow control plane and repository orchestration | Human approval, scoped actions and evidence remain required |
| Diamond King Command Center | Independent project memory, operating rules and owner control desk | Remains a separate governance repository |
| Learning Journey | Public documentation of the human–AI learning and building process | Documents progress; does not prove every planned product is live |
| Free Tools collection | Browser-based utility collection | Each tool has its own implementation and verification status |
| Founder profile | Public professional profile and project index | Personal profile content must remain accurate and evidence-based |

Private repositories and vaults are intentionally not linked from this public README.

## What this repository contains

This repository contains multiple components. Read [AGENTS.md](./AGENTS.md) before making code changes.

| Area | Main files | Purpose |
|---|---|---|
| Static web/PWA | `index.html`, `app.html`, `manifest.json`, `sw.js` | Public site and supporting browser experience |
| Blogger menu and styling | `blog-control.json`, `trtt-theme.css`, menu assets | Blogger-facing navigation and presentation |
| Content and pages | `posts/`, `pages/`, `blog/` | Source material and page templates |
| Blogger draft workflows | `post_news_draft.py`, `post_diary_draft.py`, related scripts | Controlled draft creation and validation |
| Answer Engine | `api/answer.js`, `trtt-all-in-one.js`, `public/trtt-all-in-one.js` | Server-side answer service and browser UI |
| Tests and build | `tests/`, `scripts/`, `build.js` | Offline validation and static build |

## Platform roles and publishing boundaries

- **Blogger** is the public publishing destination where configured; repository content alone does not prove that a post, theme, menu, or setting is live.
- **GitHub** is the source-control, documentation, review and audit surface.
- **Vercel** may host separately configured applications; a READY deployment record is not by itself proof that a public alias is active.
- **Cloudflare** may provide separately configured DNS, edge or delivery services; no DNS or configuration change is implied by this repository.
- **DR-DK SOVEREIGN AI OS** documents governance and workflow coordination; it does not bypass owner approval or make untested integrations operational.

## Blogger and publishing boundaries

- GitHub source files do not automatically prove that a Blogger page, theme, menu, or setting has changed.
- The Blogger content-sync workflow is currently disabled.
- The repository may contain draft-generation workflows. A draft is not a live post.
- Live Blogger publishing, theme replacement, and Blogger Layout changes require separate owner approval.
- Existing Blogger posts, pages, widgets, and historical content must be preserved.
- The directory `pages/trttnews24bd/` is retained as a legacy integration/source identifier for compatibility. Its presence does not define the public brand. Do not rename it without auditing every workflow and Blogger mapping.

## Vercel and deployment

The official site `https://www.trttvoyage.com/` was checked on 27 November 2026 and resolves to `https://www.trttvoyage.com/`, serving the TRTT Voyage Blogger website. The main website domain is Blogger-managed; it is not expected to be attached to the Vercel team. The separate Vercel route `https://cocvghuj-trtt-news-bot.vercel.app/super-app` was also checked and returned the TRTT VoyageHub Super App page. Vercel reports the latest production deployment as READY while the project-level live flag is false; treat deployment metadata and public route resolution as separate signals.

No deployment is performed by this documentation change. Production deployment, domain attachment, DNS, and security settings remain owner-approved operations.

## Development and validation

Run only the checks appropriate to the component being changed. The repository includes:

```bash
python -m unittest discover -s tests -v
npm test
npm run build
```

Do not run content-generation or publishing scripts as a substitute for tests. Follow [AGENTS.md](./AGENTS.md) and the workflow-specific documentation.

## Security and privacy

- Never commit OAuth refresh tokens, API keys, passwords, Telegram bot tokens, or deployment credentials.
- Keep TRTT Voyage and FlightScoutPro workflows, blog IDs, and secrets isolated.
- Store credentials only in the exact approved GitHub Actions or Vercel secret store required by the relevant workflow.
- Do not publish private email addresses, personal phone numbers, or account recovery details in public pages.
- Public contact is through the official social/community links above.

## Disclaimer and transparency

TRTT Voyage is an independent information and software project. It is not an airline, travel agency, law firm, or government authority. Travel information, fares, schedules, availability, regulations, and partner terms can change; verify important details with official providers before acting.

Some content may contain affiliate links. Where applicable, the relationship must be disclosed clearly near the link. Affiliate links do not guarantee a booking, saving, or result.

AI tools may assist with research, writing, translation, coding, and review. Human review remains necessary. AI assistance is not a substitute for professional legal, financial, medical, travel, or security advice.

Third-party projects and services retain their own ownership, licenses, trademarks, terms, and privacy policies. A fork or integration does not imply endorsement or ownership.

---

**Founder / Owner:** Engr. Abu Taher  
**Brand:** [TRTT Voyage](https://www.trttvoyage.com)  
**Project motto:** ONE TEAM. ONE VISION. ONE JOURNEY.


## Editorial draft handling

- Unpublished HTML news drafts belong in `editorial-drafts/`.
- The production build explicitly excludes this directory, so an editorial draft is not copied into `dist/` by `npm run build`.
- Moving a draft into a public content path, adding it to a homepage feed, publishing it to Blogger, or deploying it requires a separate review and approval.
- News drafts must identify primary sources, separate verified facts from analysis, and avoid claims about TRTT runtime capabilities unless independently tested.

---

## Start here

Choose the area that matches your goal:
- **Visit the public brand:** start at [trttvoyage.com](https://www.trttvoyage.com).
- **Inspect application source:** review the component map above and read [AGENTS.md](./AGENTS.md) before changing code or workflows.
- **Review editorial material:** distinguish drafts from published pages and follow the editorial handling rules.
- **Evaluate a tool:** inspect its source, privacy behavior, dependencies and current deployment separately. A directory entry is not proof of a working public service.

## Change acceptance checklist

A change is ready for review only when its scope is clear, the affected component is identified, relevant checks are run, and the result is read back from the proposed branch. For code, follow repository instructions and run applicable tests/build checks; for content, verify sources, dates, links, disclosures and factual claims. Record checks not run as **NOT TESTED**.

## Contribution path

1. Define the requested outcome and acceptance criteria.
2. Inspect the existing implementation and repository instructions.
3. Work on a focused feature branch; keep unrelated changes out.
4. Run relevant validation and inspect the final diff.
5. Open a PR with changed paths, evidence, limitations and remaining risks.
6. Wait for the repository owner’s review and explicit merge approval.

A README change does not authorize a live Blogger publish, Vercel deployment, Cloudflare/DNS change, credential change or production release. Those are separate owner-approved operations.
