# TRTT Voyage Blog & Publishing Wiki

**Purpose:** The GitHub-first handbook for the TRTT Voyage website, news desk, blog content, theme source, menus and editorial workflows.

**Owner:** Abu Taher  
**AI collaborator:** DIAMOND KING  
**Source repository:** [TRTT-VOYAGE-ALL-LIVE](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-ALL-LIVE)  
**Governance:** [DR-DK SOVEREIGN AI OS](https://github.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS)

This Wiki documents source-controlled work. A merged GitHub change does not by itself publish a Blogger post, replace a live theme, change a live menu, or prove that a public deployment has changed.

## Wiki index

1. [News categories and archive rules](News-Categories.md)
2. [Editorial and news workflow](Editorial-Workflow.md)
3. [Theme, visual identity and menu](Theme-and-Menu.md)
4. [Publishing safety and approval gates](Publishing-Safety.md)
5. [Content sources and provenance](Content-Sources.md)
6. [Repository and project map](Repository-Map.md)
7. [T-4 audit and preservation record](T4-Audit.md)

## Main source areas

| Area | Source paths | Responsibility |
|---|---|---|
| Public site | `index.html`, `*.html`, `assets/` | Website pages and assets |
| Blog/news content | `blog.json`, `blog/`, `posts/`, `pages/` | Content records, article pages and page sources |
| Theme/menu source | `TRTT-Voyage-Generation-2-ULTIMATE.xml`, `blog-control.json`, `trtt-blog-menu.js`, CSS files | Source-controlled presentation and navigation |
| Editorial automation | `.github/workflows/`, `scripts/`, Python draft scripts | Validation and draft-oriented automation |
| Documentation | `README.md`, `wiki/`, `docs/` | Operating instructions and evidence |

## Evidence labels

Use **PASS**, **FAIL**, **NOT TESTED**, **NOT VERIFIED**, **BLOCKED**, and **WAITING FOR OWNER**. Do not describe a workflow file as an active service until its run and permissions are verified. Do not describe a draft as a published article.
