# Manan Mishra — Personal Portfolio

A chess-inspired, interactive personal portfolio built with React, JavaScript, and Vite. The website showcases my engineering experience, personal projects, academic background, technical skills, and interests through an unconventional navigation system centered around an interactive chessboard.

**Website:** [mananmishra.dev](https://mananmishra.dev) (intended domain)

**GitHub:** [MananM2m](https://github.com/MananM2m)

---

## Overview

I wanted to create a personal website that reflects both my technical background and my personality. Rather than building a conventional portfolio with a navigation bar and vertically stacked sections, I designed an interactive experience around one of my personal interests: chess.

Each chess piece serves as an entry point to a different section of the website. Visitors can explore my background, engineering projects, professional experience, and personal interests by interacting with the board.

The website is built as a lightweight, client-side React application without requiring a backend server, database, or dedicated routing library.

## Features

### Interactive Chessboard Navigation

- Fully rendered 8×8 chessboard.
- Interactive chess pieces representing different sections of the portfolio.
- Animated hover states and contextual navigation labels.
- Chess-inspired visual feedback and iconography.
- Animated transitions between the chessboard and content pages.
- Navigation managed through React state.

### Portfolio and Project Showcase

- Horizontally scrollable project gallery.
- Categorized project cards with descriptions and technical highlights.
- Dedicated detail views for individual projects.
- Desktop navigation arrows and horizontal scrolling.
- Integration with my GitHub profile.
- Structured project data designed to accommodate future additions.

### Professional and Academic Background

- Personal introduction and academic information.
- Professional and engineering experience.
- Technical projects spanning hardware and software engineering.
- Integrated PDF resume.
- Contact information with copy-to-clipboard functionality.
- External links to professional and personal profiles.

### Responsive Design

- Desktop-first interface designed around the chessboard experience.
- Adaptive layouts for tablets and mobile devices.
- Responsive project cards and content sections.
- CSS Grid and Flexbox-based layouts.
- Screen-size detection for conditional interface controls.

### Accessibility

- Semantic HTML elements.
- Keyboard-accessible navigation buttons.
- ARIA labels for interactive controls.
- Visible keyboard focus indicators.
- Alternative text for meaningful images.
- Reduced-motion CSS support.
- Accessible labels and visual feedback for clipboard operations.

### Automated Deployment

- Static production builds through Vite.
- GitHub Actions deployment workflow.
- GitHub Pages hosting support.
- Custom domain support.
- No backend infrastructure required.

---

## Chessboard Navigation

Each chess piece represents a different area of the portfolio.

| Piece | Section | Purpose |
|---|---|---|
| ♚ King | About Me | Personal background, education, resume, and contact information |
| ♛ Queen | Projects I've Made | Technical projects, implementations, and engineering concepts |
| ♞ Knight | Work I've Done | Professional experience and engineering contributions |
| ♝ Bishop | Other Cool Stuff | External profiles, resources, and personal interests |
| ♜ Rook | What's This? | The concept and motivation behind the website |

The chessboard acts as the primary navigation interface rather than serving as a purely decorative element.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface and state management |
| JavaScript ES6+ | Application logic and interactivity |
| JSX | Declarative interface structure |
| Vite 8 | Development environment and production bundling |
| CSS3 | Styling, animations, transitions, and responsive layouts |
| HTML5 | Semantic document structure |
| SVG | Scalable chess piece graphics |
| Oxlint | Static code analysis and linting |
| Node.js | JavaScript development and build environment |
| npm | Dependency management |
| GitHub Actions | Automated build and deployment |
| GitHub Pages | Static website hosting |

---

## Application Architecture

The website follows a client-side, single-page application architecture.

```text
User Interaction
       |
       v
Chessboard Navigation
       |
       v
React State Management
       |
       v
Conditional Content Rendering
       |
       +-- About Me
       +-- Projects
       |     |
       |     +-- Project Details
       |
       +-- Professional Experience
       +-- External Links
       +-- Portfolio Information
```

The application does not require server-side rendering or a dedicated routing library. Navigation is handled internally through React state and conditional rendering.

### State Management

React hooks manage the application's interactive behavior.

| Hook | Responsibility |
|---|---|
| `useState` | Active sections, selected projects, transitions, viewport state, and clipboard feedback |
| `useEffect` | Animation timing and viewport event listeners |
| `useRef` | Direct references to the scrollable project gallery |

### Project Data Model

Project information is stored in a structured JavaScript array. Each project contains summary information for its gallery card and more detailed information for its dedicated project view.

```javascript
{
  tag: 'Engineering',
  cardTitle: 'Project name',
  cardDescription: 'A brief overview of the project.',
  cardBullets: [
    'Technology one',
    'Technology two',
    'Technology three'
  ],
  detailTitle: 'Detailed project title',
  detailDescription: 'A comprehensive project overview.',
  detailBullets: [
    'Implementation details',
    'Technical challenges',
    'Engineering decisions'
  ]
}
```

This structure separates project content from the rendering logic, allowing new projects to be added without redesigning the gallery or detail views.

### Styling Architecture

The visual design uses custom CSS rather than a third-party UI component framework.

CSS custom properties define reusable colors and visual characteristics, while CSS Grid, Flexbox, media queries, transitions, and keyframe animations control the layout and interactive behavior.

---

## Repository Structure

```text
personal-website/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── Chess_*.svg
│   │   ├── brilliant!.png
│   │   ├── check.webp
│   │   ├── copy.png
│   │   ├── flag.png
│   │   ├── github_PNG15.png
│   │   ├── gm_symbol.png
│   │   ├── pfp.png
│   │   ├── resume.pdf
│   │   └── tamu.png
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Important Files

| File | Description |
|---|---|
| `src/App.jsx` | Main application, navigation logic, project data, and portfolio sections |
| `src/App.css` | Component styling, animations, and responsive layouts |
| `src/index.css` | Global styling, typography, and CSS variables |
| `src/main.jsx` | React application entry point |
| `src/assets/` | Images, chess graphics, icons, and documents |
| `index.html` | HTML entry point and website metadata |
| `vite.config.js` | Vite build and development configuration |
| `.oxlintrc.json` | Static analysis configuration |
| `.github/workflows/deploy.yml` | Automated GitHub Pages deployment pipeline |

---

## Getting Started

### Prerequisites

Ensure the following software is installed:

- Node.js 22.12 or newer within a supported release line
- npm
- Git
- A modern web browser

### Installation

Clone the repository:

```bash
git clone https://github.com/MananM2m/personal-website.git
```

Navigate into the project directory:

```bash
cd personal-website
```

Install the required dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local development URL displayed in the terminal, typically:

```text
http://localhost:5173
```

Vite provides hot module replacement, allowing changes to the source code to appear during development without manually rebuilding the application.

---

## Available Commands

| Command | Description |
|---|---|
| `npm ci` | Install dependencies using the lockfile |
| `npm install` | Install or update dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Generate an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Analyze the source code using Oxlint |

### Production Build

To generate the production-ready website:

```bash
npm run build
```

The compiled application is generated in the `dist/` directory.

To test the production build locally:

```bash
npm run preview
```

The generated files can be hosted by any compatible static website hosting provider.

---

## Instructions for Customization

If you like this design, feel free to use any part of it in your own project — the chessboard navigation, individual animations, styling, or even the entire website. You are welcome to make it your own! You do not need to recreate the design from scratch or ask me for permission to reuse the parts I created.

The following guide walks through turning this repository into your own personal portfolio, even if you are relatively new to React.

### 1. Create Your Own Copy

Fork this repository using the **Fork** button on GitHub, then clone your fork. Alternatively, create a new repository using a local copy of the source files.

```bash
git clone https://github.com/YOUR_USERNAME/personal-website.git
cd personal-website
npm ci
npm run dev
```

Replace `YOUR_USERNAME` with your GitHub username and adjust the repository name if you renamed your fork. Open the localhost URL printed by Vite. Keep the development server running while editing; most changes will appear automatically in the browser.

### 2. Replace the Personal Information

Open `src/App.jsx`. Most of the site's content is defined directly in this file. Search for the following sections and replace my information with your own:

| Section | What to change |
|---|---|
| Home / identity | Name, decorative badges, country flag, and other identity elements |
| About me | Biography, location, university, major, academic information, and personal interests |
| Projects | Project titles, descriptions, technologies, technical details, and repository links, if present |
| Work I've done | Employers or organizations, job titles, dates, responsibilities, and accomplishments |
| Other cool stuff | External links, social profiles, and personal interests |
| What's this? | Your own explanation of the website, its design, and any acknowledgments |
| Contact | Displayed email and phone number, as well as the corresponding copy-to-clipboard values |

Use your editor's global search to find any remaining references to `Manan Mishra`, `MananM2m`, `mananmishra.dev`, Texas A&M, or my contact details. Check the README, links, image alternative text, and metadata as well as the visible page content.

### 3. Replace the Images, Resume, and Other Assets

Most images and documents are imported from `src/assets/`.

| Asset | Customization |
|---|---|
| `pfp.png` | Replace with your own profile photograph |
| `resume.pdf` | Replace with your own resume |
| `tamu.png` | Replace with your university or organization logo, or remove it |
| `flag.png` | Replace with a flag of your choice, or remove it |
| `gm_symbol.png` | Replace or remove the decorative chess title symbol |
| `Chess_*.svg` | Change the chess piece graphics if you prefer a different style |
| `brilliant!.png`, `copy.png`, `check.webp` | Replace the interaction icons if desired |
| `public/favicon.svg` | Replace with your own favicon and reference it in `index.html` |

Keeping the existing filenames lets you reuse the current imports. If you choose different filenames or formats, update the corresponding imports at the top of `src/App.jsx` and any references in the JSX or CSS. Remove unused personal assets from your copy, including any old resume files.

### 4. Add Your Own Projects

Find the `projectCards` array near the top of `src/App.jsx`. Replace the existing entries with your own projects, using this structure:

```javascript
{
  tag: 'Embedded Systems',
  cardTitle: 'Smart desk controller',
  cardDescription: 'A short description of what the project does.',
  cardBullets: ['ESP32', 'C++', 'Python'],
  detailTitle: 'Designing a smart desk controller',
  detailDescription: 'Explain the problem, your approach, and what you built.',
  detailBullets: [
    'Describe an important technical feature.',
    'Explain a design decision or engineering challenge.',
    'Summarize what you learned or achieved.'
  ],
},
```

The gallery and project detail views are generated from this array, so you do not need to manually create a new page for every project. Keep `cardBullets` and `detailBullets` as arrays of strings. Use the same fields for each entry and separate objects with commas.

If you want a link to an individual GitHub repository, add a URL or repository field to each project object and render it as a link in the detail view (or update the existing link logic if your version already includes it). Do not leave links pointing to my GitHub account.

### 5. Customize the Chessboard Navigation

The `pieces` array in `src/App.jsx` defines the chess pieces displayed on the home screen. A typical entry looks like this:

```javascript
{
  square: 10,
  image: kingImage,
  title: 'About me',
  tone: 'light',
},
```

| Property | Meaning |
|---|---|
| `square` | Zero-based board position, from 0 to 63 |
| `image` | Imported chess piece image |
| `title` | Navigation label and accessible name |
| `tone` | Visual styling variant (`light` or `dark`) |

Board positions are numbered from left to right, starting in the top-left corner:

```text
 0  1  2  3  4  5  6  7
 8  9 10 11 12 13 14 15
16 17 18 19 20 21 22 23
24 25 26 27 28 29 30 31
32 33 34 35 36 37 38 39
40 41 42 43 44 45 46 47
48 49 50 51 52 53 54 55
56 57 58 59 60 61 62 63
```

You can move pieces by changing `square`, but avoid assigning two pieces to the same square. To add or rename a section, also update the piece click handler, its destination, and the corresponding `activePage` conditional rendering block. The existing implementation maps destinations using the piece titles, so changing a title alone is not sufficient. Add a back button to any new section so visitors can return to the board.

### 6. Change the Colors, Typography, and Layout

The global theme is defined in `src/index.css` using CSS custom properties. For example, these values from the original theme can be changed to create a different chessboard palette:

```css
:root {
  --square-light: #e9e7dc;
  --square-dark: #758373;
  --board-edge: #343c34;
  --piece-light: #fbfaf4;
  --piece-dark: #29332b;
  --label-bg: #f6f5f0;
  --label-ink: #232923;
  --sans: 'Segoe UI', sans-serif;
}
```

Change the root font family to adjust typography throughout the website. Use `src/App.css` for section layouts, project cards, piece sizes, hover effects, and responsive breakpoints. Some component colors are defined directly in CSS, so inspect those rules if a global color change does not affect every element.

### 7. Customize or Reuse Individual Animations

The chess piece hover effects, loading animation, and visual transitions are primarily implemented in `src/App.css`. Search for `.piece`, `.brilliant-icon`, `.piece-label`, `.loading-screen`, `.loading-piece-square`, and `@keyframes loading-spin`.

- Change CSS transition durations and easing functions to adjust how quickly elements respond.
- Modify keyframes to create your own loading animation.
- In `src/App.jsx`, adjust the transition timer inside the effect that handles `transition` if you want the loading screen to last longer or shorter. The original timer is 520 ms; keep it coordinated with your CSS changes.
- Preserve keyboard focus states and the `prefers-reduced-motion` media query so your custom effects remain usable for more visitors.

If you only want one animation or UI element for an unrelated project, copy its JSX structure, relevant CSS selectors and keyframes, required React state or event handlers, and any referenced assets. Rename classes where needed to avoid conflicts with your existing styles. You do not have to use the rest of this portfolio.

### 8. Update the Website Title, Metadata, and Favicon

Open `index.html` and replace the title and description with your own. For example:

```html
<title>Your Name | Portfolio</title>
<meta name="description" content="Personal portfolio of Your Name." />
<link rel="icon" type="image/svg+xml" href="%BASE_URL%favicon.svg" />
```

Replace the favicon file in `public/`, and update the theme color if you changed the palette. You can also add Open Graph metadata for social sharing after deciding on your final domain and preview image.

### 9. Build, Test, and Deploy Your Version

Before publishing, run:

```bash
npm run lint
npm run build
npm run preview
```

Check every chess piece, project detail, external link, contact copy button, and resume download. Test both desktop and mobile layouts, keyboard navigation, and reduced-motion settings. Fix any errors before deploying.

For GitHub Pages, update `.github/workflows/deploy.yml` so its push trigger matches your own repository's default branch (`main` or `master`). Use the build base appropriate for your hosting location:

| Hosting location | Vite base path |
|---|---|
| `https://YOUR_USERNAME.github.io/YOUR_REPO/` | `/YOUR_REPO/` |
| `https://YOUR_USERNAME.github.io/` | `/` |
| `https://your-custom-domain.dev/` | `/` |

Set the base path in the Vite configuration or the workflow build command; ensure that any command-line override matches your chosen destination. Enable GitHub Pages with **GitHub Actions** as the source, push the changes, and follow the [Deployment](#deployment) section below. If using a custom domain, use your own domain and DNS records, not mine.

### Final Customization Checklist

- [ ] Replace all personal information and profile links.
- [ ] Replace the profile image, university branding, resume, and favicon.
- [ ] Add your own projects, academic information, and work experience.
- [ ] Update the browser title, metadata, and README.
- [ ] Customize the theme and animations to your liking.
- [ ] Verify third-party asset permissions and retain required notices.
- [ ] Remove unwanted personal information and check for secrets before publishing.
- [ ] Confirm the production build and deployment work.

Feel free to experiment, modify the design, or use it as a starting point for something completely different. Credit is appreciated, but not required for the original parts I have permitted you to reuse. Have fun making it your own :)

---

## Deployment

The website supports deployment through GitHub Pages using GitHub Actions.

### Deployment Pipeline

```text
Local Development
       |
       v
Push Changes to GitHub
       |
       v
GitHub Actions
       |
       +-- Checkout Repository
       +-- Configure Node.js
       +-- Install Dependencies
       +-- Build React Application
       +-- Upload Build Artifact
       |
       v
GitHub Pages
       |
       v
Public Website
```

### Configuring GitHub Pages

1. Open the repository settings on GitHub.
2. Navigate to the Pages section.
3. Select GitHub Actions as the deployment source.
4. Ensure the deployment workflow targets the repository's default branch.
5. Push changes to that branch.
6. Monitor deployment progress through the Actions tab.

The repository's deployment workflow is located at:

```text
.github/workflows/deploy.yml
```

### Custom Domain

The intended production domain for this portfolio is:

```text
mananmishra.dev
```

For deployment through a custom root domain, the Vite base path should be `/`.

```javascript
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/',
})
```

The GitHub Actions build command must also use the correct base path:

```bash
npm run build -- --base=/
```

When deploying to the default repository-based GitHub Pages URL instead, use `/personal-website/` as the base path.

The custom domain must be verified and configured through GitHub Pages and the domain registrar's DNS settings. HTTPS should be enabled after domain verification.

Additional documentation:

- [Vite Static Deployment Guide](https://vite.dev/guide/static-deploy.html)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Pages Custom Domain Configuration](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

---

## Design Philosophy

This website was designed around several principles.

**Personal identity:** The chess-inspired interface reflects my interests instead of relying on a conventional portfolio template.

**Simplicity:** The application avoids unnecessary infrastructure and dependencies wherever practical.

**Interactivity:** Navigation and transitions make exploring the portfolio an interactive experience.

**Extensibility:** Structured project data and reusable rendering patterns allow the portfolio to evolve alongside my technical experience.

**Performance:** Static hosting and optimized production bundling keep the deployment architecture lightweight.

**Intentional design:** Visual elements, typography, animations, and navigation are designed around a consistent chess-inspired theme.

---

## Future Improvements

The portfolio will continue to evolve as I gain additional engineering experience and complete new projects.

Potential improvements include:

- Dedicated project URLs and shareable links.
- Additional project demonstrations and technical documentation.
- Expanded academic and technical skills sections.
- Improved search engine optimization.
- Social media preview cards.
- Automated component and integration testing.
- Automated accessibility and performance checks.
- Further improvements to mobile navigation.
- Privacy-conscious website analytics.
- Continued refinement of animations and visual interactions.

---

## About the Developer

My name is Manan Mishra, and I am a Computer Engineering student at Texas A&M University with a minor in Mathematics.

My technical interests include embedded systems, software engineering, hardware design, machine learning, and the integration of hardware and software systems.

I am involved in spacecraft electrical power subsystem engineering through the AggieSat Laboratory at Texas A&M University. Outside of engineering, I enjoy music, chess, video games, and exploring new technologies.

This portfolio serves as a continuously evolving collection of my work, experiences, and interests.

## Contact

- **Portfolio:** [mananmishra.dev](https://mananmishra.dev) (intended domain)
- **GitHub:** [github.com/MananM2m](https://github.com/MananM2m)
- **Email:** manan.mishra@tamu.edu
- **Chess.com:** [MananM2m](https://www.chess.com/member/mananm2m)

## License and Attribution

You are welcome to copy, adapt, and reuse the original source code, design elements, and animations that I created for this portfolio, including using the site as a starting point for your own website. Credit is appreciated, but not required for those original materials.

Please replace my personal information, photograph, resume, and other identifying content with your own. Third-party graphics, logos, icons, dependencies, and other assets remain subject to their respective ownership and licensing terms; this permission does not override those terms. Retain any required third-party attribution and license notices, or replace assets you do not have permission to reuse.

---

Designed and developed by **Manan Mishra**.

*An intersection of engineering, creativity, and chess.*
