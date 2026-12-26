# Aman Bhatt — Developer Portfolio & Interactive CV

A modern, SEO-optimized, responsive personal portfolio and printable CV website built from Aman Bhatt's resume.

## Key Features & Optimizations
- **Complete & Refined CV Content:** Structured reverse-chronological work experience, MCA & BCA education, Android/SQLite project showcase, categorized technical skills, soft skills, and certifications.
- **Interactive Project Preview:** Live interactive phone mockup demonstrating the **To-Do & Notes Android App** (Authentication, Priority Tasks, and Notes views).
- **Skill Filtering & Code Card:** Interactive skill category filters (`All`, `Languages`, `Frameworks & Libraries`, `Databases`, `Tools & Platforms`) and an IDE-style Java developer profile card.
- **Dark / Light Theme Switcher:** Persists user preference with `localStorage` and respects `prefers-color-scheme`.
- **ATS-Friendly Print / Save PDF CV:** Built-in `@media print` stylesheet turns the page into a clean, print-ready resume via the **Print / Save CV** button.
- **SEO & Accessibility:** Semantic HTML5 landmarks, Open Graph / Twitter cards, Schema.org `Person` JSON-LD structured data, ARIA attributes, skip-to-content navigation, and reduced-motion support.
- **Zero Build Friction:** Pure HTML5, CSS3, and vanilla ES6 JavaScript — opens directly in any browser or deploys seamlessly to GitHub Pages, Netlify, or Vercel.

## Quick Local Preview
Open `index.html` directly in your browser, or run a local static server with Node.js:
```powershell
npx serve .
```
Or Python (if Python is installed):
```powershell
python -m http.server 8080
```
Then open the displayed `http://localhost:...` URL in your browser.

## Deploy to GitHub Pages
1. Create a repository named `Amanbhatt2626.github.io` (or any project repo) on GitHub (`github.com/Amanbhatt2626`).
2. Push all files in this folder to the `main` branch.
3. Enable GitHub Pages under **Settings → Pages → Deploy from branch (`main` / `root`)**.
