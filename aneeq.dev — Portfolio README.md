# aneeq.dev — Personal Developer Portfolio

A responsive, single-page developer portfolio for **Mohammed Aneeq** — B.Tech AI & Data Science student at KL University, Hyderabad, and full stack developer.

Built from scratch with **HTML, CSS and vanilla JavaScript**. No frameworks, no build step, no dependencies to install — every file is served exactly as written.

**Design direction:** dark terminal-tech — a near-black canvas, mono type for UI labels, a mint terminal-green accent (`#34e5a4`), and a procedurally animated particle network in the hero.

---

## Features

### Core

| Feature | Where |
| --- | --- |
| Responsive layout with sticky nav + mobile hamburger menu | Header, all sections |
| Profile / hero with live typing effect and terminal card | `#hero` |
| About section with animated stat counters | `#about` |
| Skills grouped into six categories + core CS topics | `#skills` |
| Four project cards — descriptions, highlights, tech tags, links | `#projects` |
| Live GitHub profile and repository feed | `#github` |
| Education timeline | `#education` |
| Certifications and achievements | `#certifications` |
| Working contact section — email, phone, location, form | `#contact` |
| GitHub and LinkedIn links | Hero, contact, footer |

### Bonus features

- **Dark / light mode** — header toggle, dark by default, choice persisted in a cookie so it survives reloads (degrades gracefully to in-memory state inside sandboxed iframes).
- **Smooth animations and transitions** — `IntersectionObserver` scroll reveals, a typewriter role line, count-up statistics, an infinite tech marquee, a cursor-following spotlight on cards, a top scroll-progress bar, and scroll-spy nav highlighting. All animation respects `prefers-reduced-motion`.
- **Résumé download** — the real PDF, wired to buttons in the header, hero and contact section.
- **GitHub API integration** — fetches the profile and most recently updated repositories from the public GitHub REST API on page load, with an explicit fallback panel when the API is rate-limited or the profile is unavailable.
- **Interactive project filtering** — All / Full Stack / Frontend / Data & ML chips with live per-category counts and animated card transitions.

---

## Project structure

```
portfolio/
├── index.html                        # Single page — all sections, inline SVG logo + favicon
├── style.css                         # Design tokens, dark + light palettes, all components
├── main.js                           # 13 self-contained IIFE modules
├── README.md
└── assets/
    └── Mohammed-Aneeq-Resume.pdf     # Résumé served by the download buttons
```

### `main.js` modules

1. Theme toggle
2. Social links (from `CONFIG`)
3. Nav, mobile menu, scroll progress
4. Hero typing effect
5. Tech marquee
6. Skills render
7. Projects render + filtering
8. GitHub API fetch
9. Contact form validation and submit
10. Copy-to-clipboard + toast
11. Scroll reveal, counters, scroll-spy
12. Card spotlight hover
13. Hero particle canvas

---

## Running locally

No install and no build required. Any static file server works:

```bash
cd portfolio

# Python
python3 -m http.server 4173

# or Node
npx serve .
```

Then open `http://localhost:4173`.

> Open it through a server rather than double-clicking `index.html` — the `file://` protocol blocks the GitHub API fetch and the web font requests.

---

## Configuration

Everything personal lives in a single `CONFIG` object at the top of `main.js`:

```js
const CONFIG = {
  email: 'mohammedaneeqq@gmail.com',
  github: 'mohammedaneeq',        // GitHub username (no @, no URL)
  linkedin: 'https://www.linkedin.com/in/mohammed-aneeq',
  ghRepoCount: 6,                 // repos to show in the GitHub feed
};
```

Change the username or LinkedIn URL there and it updates the hero links, the contact buttons, the footer and the GitHub API calls at once.

> **Note:** the GitHub username and LinkedIn URL above are placeholders that were not on the résumé — replace them with the real handles. Project "View code" links currently point at the GitHub profile rather than individual repositories; update the `repo` field on each entry in the `projects` array in `main.js` once the repo URLs are known.

### Design tokens

Colours, type scale, spacing, radii and transitions are all CSS custom properties declared at the top of `style.css` under `:root` (dark) and `[data-theme="light"]`. Change the accent everywhere by editing one line:

```css
--color-primary: #34e5a4;   /* dark theme accent */
```

---

## Contact form

The form is **backend-free by design**, so it works on any free static host.

1. All four fields are validated client-side (name, a well-formed email, a subject, and a message of at least 12 characters).
2. Inline errors appear per-field with a status line above the button.
3. On a valid submit it builds a `mailto:` link with a prefilled `[Portfolio] …` subject and a body containing the sender's name and reply-to address, then opens the visitor's mail client.

The email address is also displayed directly with a copy button, so a visitor without a configured mail client can still reach out.

To switch to a hosted form service instead, replace the `mailto:` construction in module 9 of `main.js` with a `fetch()` POST to the provider's endpoint — the validation logic stays as-is.

---

## Deployment

The site is fully static, so any free host works. Push the folder to a repository and connect it, or drag the folder into the host's dashboard.

| Host | Notes |
| --- | --- |
| GitHub Pages | Push to a repo, enable Pages on the `main` branch, root folder |
| Netlify | Drag-and-drop the folder, or connect the repo |
| Vercel | Import the repo — no framework preset, no build command |
| Cloudflare Pages | Connect the repo, leave build settings empty |

There is no build command and no output directory — the repository root **is** the site.

---

## Accessibility and quality

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) with labelled section headings
- `aria-label` on every icon-only control, `aria-live` on the form status and toast
- Visible keyboard focus rings, skip-safe tab order, `role="list"` where list semantics are styled away
- `prefers-reduced-motion` disables reveals, the marquee, the typing effect and the hero canvas
- JSON-LD `Person` schema, Open Graph and Twitter card tags, an inline data-URI favicon
- Verified at 1440×900 and 390×844 with zero horizontal overflow and no console errors

---

## Tech

`HTML5` · `CSS3` (custom properties, grid, flexbox, container-free responsive layout) · `JavaScript (ES6+)` · `Canvas API` · `IntersectionObserver` · `GitHub REST API` · `Cabinet Grotesk` + `Satoshi` ([Fontshare](https://www.fontshare.com/)) · `JetBrains Mono` ([Google Fonts](https://fonts.google.com/specimen/JetBrains+Mono))

---

## Contact

**Mohammed Aneeq** — AI & Data Science student, full stack developer · Hyderabad, Telangana, India

- Email: mohammedaneeqq@gmail.com
- Phone: +91 81210 29139

---

Built from scratch with HTML, CSS and JavaScript.
