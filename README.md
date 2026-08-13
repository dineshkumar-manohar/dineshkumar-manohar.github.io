# 🚀 Modern Portfolio 2026

A premium, responsive, and interactive developer portfolio built using **HTML5**, **CSS3**, and **Vanilla JavaScript**.

Designed with modern UI/UX principles for **2026**, this portfolio features smooth animations, glassmorphism, animated particles, dark/light mode, responsive layouts, and optimized performance.

---

# 🌐 Live Preview

Deploy using:

- GitHub Pages
- Netlify
- Vercel

---

# 📂 Project Structure

```
Portfolio/
│
├── index.html
│
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── animations.js
│   ├── particles.js
│   ├── theme.js
│   ├── config.js        (git-ignored — your real keys)
│   └── config.example.js
│
├── assets/
│   ├── profile.webp
│   ├── resume.pdf
│   ├── projects/
│   └── icons/
│
└── README.md
```

---

# ✨ Features

## 🎨 Modern UI

- Glassmorphism
- Aurora gradient background
- Premium cards
- Animated buttons
- Gradient text
- Custom cursor
- Animated particles
- Floating elements

---

## 📱 Responsive

Works perfectly on

- Desktop
- Laptop
- Tablet
- Mobile

---

## 🌙 Theme

- Dark Mode
- Light Mode
- Automatic System Theme Detection
- Theme stored using Local Storage

---

## ⚡ Performance

- Lazy Loading
- Intersection Observer
- Optimized Animations
- Smooth Scrolling
- Minimal Dependencies

---

## 🎬 Animations

- Hero Animation
- Typing Effect
- Scroll Reveal
- Counter Animation
- Progress Bars
- Card Tilt
- Magnetic Buttons
- Ripple Effect
- Floating Icons

---

## 📧 Contact

Includes

- Contact Form
- Email Copy Button
- Resume Download
- Social Links

---

# 🛠 Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Boxicons
- Google Fonts
- Particles.js

---

# 📦 External Libraries

Include these inside **index.html**

```html
<link
rel="preconnect"
href="https://fonts.googleapis.com">

<link
rel="preconnect"
href="https://fonts.gstatic.com"
crossorigin>

<link
href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
rel="stylesheet">

<link
href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
rel="stylesheet">

<script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>
```

---

# ⚙ Setup

Clone

```bash
git clone https://github.com/yourusername/portfolio.git
```

Open

```text
index.html
```

or

Use

- VS Code
- Live Server Extension

---

# 📧 Contact Form Setup (EmailJS + reCAPTCHA)

The contact form's credentials live in `js/config.js`, which is **git-ignored** — it never gets committed, so your keys stay out of the repo history.

1. Copy the template:
   ```bash
   cp js/config.example.js js/config.js
   ```
2. Open `js/config.js` and fill in your own EmailJS values (find these in your [EmailJS dashboard](https://dashboard.emailjs.com/admin)):
   - `publicKey`
   - `serviceID`
   - `templateID`
3. In your EmailJS dashboard, go to **Account → Security → Whitelist your domain(s)** and add the domain you'll deploy to. This is the real protection for your public key — without it, anyone who copies the key could send email through your account from any site.
4. **Optional — spam protection:** create a reCAPTCHA v2 ("I'm not a robot" checkbox) site key at [google.com/recaptcha/admin](https://www.google.com/recaptcha/admin), paste it into `RECAPTCHA_CONFIG.siteKey` in `js/config.js`, and enter the matching secret key in your EmailJS dashboard under **Email Services → your service → Settings → reCAPTCHA v2**. Leave `siteKey` blank to skip this — the form works fine without it.
5. Deploy as usual. Since there's no build step, make sure `js/config.js` actually ends up on your host (upload/commit it there, or set it via your host's file manager) — it's only excluded from *your git repo*, not from the deployed site.

---

# 📸 Replace These Files

```
assets/

profile.webp

resume.pdf

projects/
```

Replace with your own

- Photo
- Resume
- Project Images

---

# 📝 Customize

Update

```
index.html
```

Replace

- Name
- Title
- About
- Skills
- Projects
- Experience
- Contact
- Social Links

---

# 📁 CSS Files

## style.css

Contains

- Layout
- Colors
- Components
- Typography
- Sections

---

## animations.css

Contains

- Keyframes
- Hover Effects
- Reveal Animations
- Floating Effects

---

## responsive.css

Contains

- Desktop
- Tablet
- Mobile
- Utility Classes

---

# 📁 JavaScript Files

## app.js

Handles

- Navigation
- Typing Effect
- Progress Bar
- Counters
- Contact Form
- Scroll
- Back To Top

---

## animations.js

Handles

- Hero Animation
- Card Tilt
- Mouse Effects
- Floating Objects
- Reveal Animation

---

## particles.js

Handles

- Background Particles

---

## theme.js

Handles

- Dark Theme
- Light Theme
- Local Storage
- Theme Toggle

---

# 🚀 Deployment

## GitHub Pages

1. Push repository
2. Open Repository Settings
3. Pages
4. Select Branch
5. Save

---

## Netlify

Drag and Drop

or

Connect GitHub Repository

---

## Vercel

Import Repository

Deploy

---

# 📈 Performance Tips

- Compress Images
- Convert Images to WebP
- Optimize Icons
- Minify CSS
- Minify JavaScript

---

# 🌟 Future Improvements

- Blog Section
- CMS Integration
- Project Filtering
- Multi-language Support
- PWA Support
- Visitor Analytics
- Contact API Integration
- EmailJS Integration
- GitHub API Integration
- AI Chat Assistant

---

# 📜 License

This project is available under the MIT License.

---

# 👨‍💻 Author

**Your Name**

Software Engineer

Full Stack Developer

AI Enthusiast

---

# ⭐ If You Like This Project

Please consider giving the repository a ⭐ on GitHub.

---

## 🎯 Recommended Folder Structure

```
Portfolio/
│
├── assets/
│   ├── icons/
│   ├── projects/
│   ├── profile.webp
│   └── resume.pdf
│
├── css/
│   ├── animations.css
│   ├── responsive.css
│   └── style.css
│
├── js/
│   ├── animations.js
│   ├── app.js
│   ├── particles.js
│   ├── theme.js
│   ├── config.js        (git-ignored)
│   └── config.example.js
│
├── index.html
└── README.md
```

---

# 🎉 Happy Coding!

Thank you for checking out this portfolio project.

Feel free to customize it, improve it, and make it uniquely yours.

**Build. Learn. Share. 🚀**