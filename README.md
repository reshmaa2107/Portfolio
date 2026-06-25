# Reshmaa SS — Portfolio

## 🚀 Setup (takes 2 minutes)

```bash
# 1. Enter the project folder
cd reshmaa-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Then open http://localhost:5173 in your browser.

---

## 📁 File Structure

```
reshmaa-portfolio/
│
├── index.html                  ← Vite entry + Google Fonts
├── vite.config.js              ← Vite config
├── package.json
│
├── public/
│   ├── portrait.png            ← ★ ADD YOUR WPAP portrait here
│   └── resume.pdf              ← ★ ADD your resume PDF here
│
└── src/
    ├── main.jsx                ← React root
    ├── App.jsx                 ← Wires all sections
    ├── index.css               ← Global resets
    │
    └── components/
        ├── Navbar.jsx          ← Fixed pill navbar
        ├── Navbar.module.css
        ├── Hero.jsx            ← Hero section (shapes + portrait + text)
        └── Hero.module.css
```

---

## 🖼️ Adding your portrait

1. Save your bg-removed WPAP image as: `public/portrait.png`
2. Open `src/components/Hero.jsx`
3. Find the `portraitPlaceholder` div and delete it
4. Uncomment the `<img>` block below it:
   ```jsx
   <img
     src="/portrait.png"
     alt="Reshmaa SS"
     className={styles.portraitImg}
   />
   ```

---

## 🔗 Update your links

In `src/components/Hero.jsx`, update these 3 lines:

```jsx
href="https://linkedin.com/in/YOUR_PROFILE"
href="https://github.com/YOUR_USERNAME"
href="mailto:YOUR_EMAIL@gmail.com"
```

---

## 📦 Build for production

```bash
npm run build
```

Output goes to the `dist/` folder — ready to deploy on Vercel, Netlify, or GitHub Pages.
