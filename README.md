# Ashutosh Yadav — Personal Portfolio (React + Vite + Tailwind CSS)

A clean, dark-mode, liquid-glass portfolio designed for recruiters, showcasing both **Cybersecurity** and **Computer Science / Software Development** work.

## 1. Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

---

## 2. How to Update Content (Centralized Data File)

**All portfolio content lives in a single file:** `src/data/portfolio.js`.  
You never need to edit React components for routine updates.

- **Update Email / LinkedIn / TryHackMe:** Edit `contact.email`, `contact.linkedin`, or `contact.tryhackme` in `src/data/portfolio.js`.
- **Add a New Project:** Append a new object to the `projects` array in `src/data/portfolio.js` (and optionally drop a screenshot in `public/assets/projects/`).
- **Add a New Certification:** Append `{ title, issuer, category, imagePath, credentialUrl }` to `certifications` in `src/data/portfolio.js`.
- **Add a New Achievement:** Append an entry to `achievements` in `src/data/portfolio.js`.
- **Update Language Proficiency:** Edit the `proficiency` strings inside `languages` in `src/data/portfolio.js`.

---

## 3. Replacing Your Photograph & Resume

- **Profile Photograph:** Save your headshot inside `public/assets/profile/ashutosh.jpg`, then set `photoPath: '/assets/profile/ashutosh.jpg'` in `src/data/portfolio.js`.
- **Resume PDF:** Save your PDF as `public/assets/resume/Ashutosh_Yadav_Resume.pdf` (or update `resumePath` in `src/data/portfolio.js`).
- **Project Screenshots:** Save in `public/assets/projects/`.
- **Certificate Images:** Save in `public/assets/certificates/`.

---

## 4. Free Hosting & Automatic Updates

### Option A: Vercel (Simplest — Recommended)
1. Push this folder to a free GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click **Add New → Project**.
3. Select your repository and click **Deploy** (Vite is auto-detected).
4. Whenever you edit `src/data/portfolio.js` and push to GitHub (even directly in GitHub's web editor!), Vercel automatically rebuilds and updates your live site for free.

### Option B: Netlify (Free Tier)
1. Push this folder to GitHub.
2. Go to [netlify.com](https://netlify.com) → **Add new site → Import an existing project**.
3. `netlify.toml` is already configured (`npm run build` → `dist`).

### Option C: GitHub Pages (Free)
1. In `vite.config.js`, set `base: '/<your-repo-name>/'`.
2. Run `npm run build` and deploy the `dist/` folder via GitHub Actions or `gh-pages`.

---

## 5. Optional Free Contact Form Backend
Right now, the Contact form uses a zero-cost `mailto:` link. If you later want in-browser email submissions without a server, you can connect a free **Formspree** or **Web3Forms** endpoint directly inside `handleContactSubmit` in `src/App.jsx`.
