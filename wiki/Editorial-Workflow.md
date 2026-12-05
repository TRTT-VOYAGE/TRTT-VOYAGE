# Editorial and News Workflow

## Intended GitHub-first pipeline

1. **Intake** — record the proposed topic, intended audience, location, event date and source URLs.
2. **Source verification** — prefer primary sources such as official notices, government data, transport operators and direct statements. For consequential breaking news, seek independent corroboration.
3. **Fact sheet** — separate confirmed facts, attributed claims, analysis and unknowns. Record publication date and event date separately.
4. **Classification** — assign one canonical category from [News Categories](News-Categories.md); add route, location, organization and year tags only when useful.
5. **Draft** — write a clear headline, concise summary, sourced body, useful context and correction path. Avoid fabricated quotes, prices, schedules or statistics.
6. **Rights and disclosures** — check image rights, quotation limits, attribution and affiliate disclosure before a draft is considered ready.
7. **Validation** — run GitHub checks for required fields, internal links and source metadata. A green check validates only the checks actually implemented.
8. **Editorial review** — human review for factual accuracy, relevance, tone, privacy and legal/safety risks.
9. **Approval gate** — keep the article in GitHub draft/review state until the Owner explicitly approves any external publishing action.
10. **Correction** — append a dated correction note; preserve the original record and explain material changes.

## Minimum article record

- Headline and short summary.
- Primary category and optional tags.
- Author/editor and language.
- Source URLs, source publisher and access/publication date.
- Event date and location where relevant.
- Claims that remain unverified.
- Image source and reuse rights.
- Affiliate disclosure where applicable.
- Editorial status: IDEA, RESEARCH, DRAFT, REVIEW, APPROVED, PUBLISHED, CORRECTION REQUIRED.

## Existing automation boundary

The repository contains multiple draft, validation and publishing-related workflow files. Their presence is not proof that they are enabled, correctly permissioned or currently working. This T-4 change adds documentation and a GitHub-only documentation validator; it does not activate, disable, rewrite or invoke existing publishing workflows.
