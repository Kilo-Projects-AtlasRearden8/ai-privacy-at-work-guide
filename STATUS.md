# STATUS — AI Privacy at Work

## What was built

A beginner manual for employees who are unsure what is safe to paste into AI at work, prepared by Asdale Dynamics, LLC. The manual is plain English, step by step, never condescending, local-first, and contains no secrets, API keys, or personal data.

It directly addresses the original goal: employees guess what is safe to paste into AI and risk employer data. This manual gives them clear guidance on data-training opt-outs, free vs. enterprise accounts, what never to paste, checking employer policy, and a printable checklist.

### Files created

- `idea.md` — STEP 0 idea validation (Problem, Who, Today, Alternatives, Why this wins, VERDICT: BUILD).
- `README.md` — project overview, warm beginner-friendly tone, credit to Asdale Dynamics, LLC, and a Usage section with copy-paste commands.
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- `docs/data-training-opt-outs.md` (3056 words) — how AI data training works and how to opt out in common AI tools.
- `docs/free-vs-enterprise-accounts.md` (3004 words) — free vs. paid individual vs. enterprise accounts and what changes about your data.
- `docs/never-paste.md` (3148 words) — the never-paste list, real examples, what to do instead, printable checklist.
- `docs/employer-policy-checklist.md` (3010 words) — how to find and read your employer's AI policy, what to ask, printable desk checklist.
- `site/index.html` — homepage linking to all four guides, with the golden rule.
- `site/data-training-opt-outs.html` — HTML guide with link to full markdown document.
- `site/free-vs-enterprise-accounts.html` — HTML guide with link to full markdown document.
- `site/never-paste.html` — HTML guide with link to full markdown document.
- `site/employer-policy-checklist.html` — HTML guide with link to full markdown document.
- `site/style.css` — shared styles for the static site.
- `package.json` — npm project with `npm test` script.
- `test/index.test.js` — offline automated tests run with `node --test`.
- `STATUS.md` — this file.

## How to run it

Open the site in any browser:

```bash
open site/index.html
```

Or view the full printable documents directly:

```bash
cat docs/data-training-opt-outs.md
cat docs/free-vs-enterprise-accounts.md
cat docs/never-paste.md
cat docs/employer-policy-checklist.md
```

Serve locally (optional):

```bash
npx serve site
# or
python3 -m http.server 8000 --directory site
# Then visit http://localhost:8000
```

Run the offline test suite:

```bash
npm test
```

## Verification results

`npm test` (Node `node --test`) — 10 tests, 10 pass, 0 fail:

- README.md exists
- README.md has a Usage section
- README.md credits Asdale Dynamics, LLC
- LICENSE exists with exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC`
- docs directory has 4 guides with 3000+ words each (3056, 3004, 3148, 3010)
- site HTML files exist (5 pages + style.css)
- all local links in HTML pages resolve to existing files
- each HTML guide page links to its source markdown doc
- index.html links to all guides
- no stubs, TODOs, or placeholder content in README, docs, site HTML, or CSS

No build step is required; the docs are markdown and the site is static HTML. No server, API key, or network access is needed.

## Known gaps

- The HTML guide pages summarize each guide and link to the full markdown document in `docs/`; the full text is in `docs/`, which is printable and readable in any text editor.
- The site is not deployed or hosted; it is intended to be opened locally or statically hosted by Asdale Dynamics, LLC.
- This guide is education only — not legal or medical advice; it does not replace any employer policy.
- No CI workflows were added, per requirements (no `.github/workflows` files).
- Git initialized and committed locally; no remote repository, no push.
