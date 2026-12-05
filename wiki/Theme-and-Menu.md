# Theme, Visual Identity and Menu

## Visual direction

- Use an original, responsive, high-contrast dark interface with restrained warm-gold/yellow accents where they fit the TRTT brand.
- Keep typography readable, layouts spacious and navigation obvious on small screens.
- Use original code, original assets and the TRTT brand. Do not use another site's name, wordmark, logo, screenshots or copied proprietary assets.
- Check keyboard focus, semantic HTML, accessible contrast, reduced-motion preferences and mobile tap targets.
- Preserve existing theme widgets, post rendering, Blogger data bindings and required widget IDs unless a separately approved migration proves they can be changed safely.

## Flat navigation

Preferred primary menu: **Home · Explore · News · Tools · About**.

- Avoid nested dropdowns and mega-menus.
- Keep important destinations reachable in one tap.
- On mobile, use a clearly labelled, keyboard-accessible menu toggle.
- Keep a visible active-page state and descriptive link names.
- Do not hide legal, privacy, contact or affiliate disclosure pages; place them in the footer where appropriate.

## Safe source workflow

1. Read the current theme and menu source.
2. Record a baseline and preserve all existing content/widgets.
3. Make the smallest scoped change on a feature branch.
4. Run XML/HTML/JavaScript validation and menu regression tests.
5. Inspect desktop and mobile layouts; record any manual checks as NOT TESTED if not performed.
6. Open a PR and inspect the complete diff, especially deleted lines and widget IDs.
7. Treat GitHub merge and live theme installation as separate operations. No live Blogger theme replacement is included in this T-4 task.
