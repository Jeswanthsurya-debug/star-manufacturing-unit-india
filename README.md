# star-manufacturing-unit-india
# Star Manufacturing Unit India — React Landing Page

Responsive, mobile-first React landing page for **Star Manufacturing Unit India**, built with React 18, Vite, semantic HTML5, CSS custom properties, and scoped CSS Modules.

## Tech Stack
- **Framework:** React 18 + Vite
- **Styling:** CSS Variables (`src/styles/tokens.css`), Global Reset (`src/styles/global.css`), and CSS Modules (`*.module.css`) — zero inline styles or external UI libraries
- **Accessibility:** Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), skip-to-content link, `:focus-visible` outlines, descriptive image `alt` attributes, and keyboard-accessible mobile menu & enquiry checklist

## Project Structure
```text
├── public/
│   ├── assets/
│   │   ├── facility.svg
│   │   └── logo.svg
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx & Header.module.css
│   │   ├── Hero.jsx & Hero.module.css
│   │   ├── Capabilities.jsx & Capabilities.module.css
│   │   ├── Contact.jsx & Contact.module.css
│   │   └── Footer.jsx & Footer.module.css
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   ├── App.jsx
│   ├── App.module.css
│   ├── content.json
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
