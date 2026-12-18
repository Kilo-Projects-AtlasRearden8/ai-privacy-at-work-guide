# AI Privacy at Work

A beginner's manual for employees who are unsure what is safe to paste into AI at work. Plain English, step by step, never condescending.

Credit: **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and guides.

## What this is

You want to use AI at work, but you're not sure what's safe to paste. So you guess. You ask a coworker. Or you avoid AI entirely — even when it could actually help you.

The problem is that guessing can cost you. When you paste the wrong thing into an AI chatbot, employer data can leak, patient or customer confidentiality can break, and people can lose their jobs.

This manual is written like a friend would explain it: plain English, step by step, never condescending. It gives non-technical workers clear guidance on four things:

- How AI data training works and how to opt out (`docs/data-training-opt-outs.md`)
- Free vs. enterprise AI accounts and what changes about your data (`docs/free-vs-enterprise-accounts.md`)
- What never to paste into AI at work (`docs/never-paste.md`)
- How to check your employer's AI policy, plus a printable checklist (`docs/employer-policy-checklist.md`)

A static HTML version of the manual lives in `site/` and can be opened in any browser or hosted anywhere static files are served.

## Usage

Open the HTML site in your browser:

```bash
open site/index.html
```

Or, if you do not have the `open` command:

```bash
# Linux
xdg-open site/index.html

# macOS
open site/index.html

# Windows
start site/index.html
```

Read the full printable documents in `docs/`:

```bash
# View any guide
cat docs/data-training-opt-outs.md
cat docs/free-vs-enterprise-accounts.md
cat docs/never-paste.md
cat docs/employer-policy-checklist.md
```

Serve the site locally (optional, requires Node.js):

```bash
# From the project folder
npx serve site

# Or with Python
python3 -m http.server 8000 --directory site
# Then visit http://localhost:8000
```

Run the offline test suite:

```bash
npm test
```

Print the checklists from any guide page and keep them at your desk. If you cannot check every box, do not paste the text.

## The golden rule

If you would not want to see the text printed on a bulletin board in your office lobby, do not paste it into an AI chatbot. When in doubt, leave it out.

## Project structure

```
ai-privacy-at-work-guide/
├── idea.md                 # STEP 0 idea validation
├── README.md               # This file
├── LICENSE                 # MIT License
├── STATUS.md               # Build and verification summary
├── docs/                   # Beginner manual (4 guides, 3000+ words each)
│   ├── data-training-opt-outs.md
│   ├── free-vs-enterprise-accounts.md
│   ├── never-paste.md
│   └── employer-policy-checklist.md
├── site/                   # Static HTML site
│   ├── index.html
│   ├── data-training-opt-outs.html
│   ├── free-vs-enterprise-accounts.html
│   ├── never-paste.html
│   └── employer-policy-checklist.html
│   └── style.css
└── test/                   # Offline automated tests
    └── index.test.js
```

## Credit

Prepared by **Asdale Dynamics, LLC**, beginner-friendly AI education, books, and guides. Founded by Dylan Asdale, registered nurse turned AI author, Indiana (formed October 2026).

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

## Disclaimer

Education only — not legal or medical advice. Always follow your employer's policies.
