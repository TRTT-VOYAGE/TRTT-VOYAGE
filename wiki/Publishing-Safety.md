# Publishing Safety and Approval Gates

## Distinguish the states

- **GitHub source** — version-controlled article, theme, page or workflow files.
- **Draft generated** — an automation or script created a draft artifact.
- **Editorially approved** — a human reviewer checked facts, rights, links and disclosures.
- **Externally published** — a post or theme is verified on the live publishing platform.

Never use one state as evidence for another.

## Non-negotiable safeguards

- No automatic live publication from an unreviewed source.
- No deletion, bulk editing, URL changes or relabelling of existing articles as part of a routine theme update.
- No committing tokens, API keys, passwords, private contact details or account recovery data.
- Use least-privilege GitHub workflow permissions.
- Validate external links and disclose affiliate relationships clearly.
- Preserve article history and canonical URLs.
- Record failed, skipped and untested checks honestly.
- A GitHub Actions success badge is evidence only for the job and commit it actually tested.

## Approval boundary

This repository task is limited to GitHub source, documentation and GitHub Actions validation. It does not authorize a live Blogger post, Blogger theme replacement, DNS change, deployment, account setting change or modification of an external service. Such work needs a separate explicit instruction and its own verification.
