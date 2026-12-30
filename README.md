<div align="center">

# IKIGAI

### Dream. Build. Innovate.

A cinematic portfolio for **Preeti Sasmal** — AI engineer, ML enthusiast, and research explorer.

[![Live site](https://img.shields.io/badge/Live_site-ikigai--seven--self.vercel.app-7a4eae?style=for-the-badge)](https://ikigai-seven-self.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-PreetiCodeweb%2FIKIGAI-1c1528?style=for-the-badge&logo=github)](https://github.com/PreetiCodeweb/IKIGAI)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![License](https://img.shields.io/badge/Made_with-care-d7b6ff?style=for-the-badge)](https://github.com/PreetiCodeweb/IKIGAI)

<br />

<img src="docs/screenshots/home-light.png" alt="IKIGAI home page in the light cinematic theme" width="100%" />

*A floating-island universe, glass navigation, and a dusk toggle that turns the whole site to night.*

</div>

---

## The idea

IKIGAI is a personal universe, not a template. Each page is a painted scene with HTML layered on top: soft glass, script headlines, and motion that follows the scroll. Light mode is lavender daylight. Dusk mode swaps the sky, the glass, and the type so the same pages feel like evening.

The work stays honest. Research is marked in progress. No invented metrics are claimed.

---

## Walk through the universe

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/home-light.png" alt="Home, light" />
      <p align="center"><strong>Home · light</strong></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/home-dusk.png" alt="Home, dusk" />
      <p align="center"><strong>Home · dusk</strong></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/about-light.png" alt="About, light" />
      <p align="center"><strong>About · light</strong></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/about-dusk.png" alt="About, dusk" />
      <p align="center"><strong>About · dusk</strong></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/projects-light.png" alt="Projects, light" />
      <p align="center"><strong>Projects · light</strong></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/projects-dusk.png" alt="Projects, dusk" />
      <p align="center"><strong>Projects · dusk</strong></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/research-light.png" alt="Research, light" />
      <p align="center"><strong>Research · light</strong></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/research-dusk.png" alt="Research, dusk" />
      <p align="center"><strong>Research · dusk</strong></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/journey-light.png" alt="Journey, light" />
      <p align="center"><strong>Journey · light</strong></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/journey-dusk.png" alt="Journey, dusk" />
      <p align="center"><strong>Journey · dusk</strong></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/contact-light.png" alt="Contact, light" />
      <p align="center"><strong>Contact · light</strong></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/contact-dusk.png" alt="Contact, dusk" />
      <p align="center"><strong>Contact · dusk</strong></p>
    </td>
  </tr>
</table>

---

## What you can do here

- **Enter through the IKIGAI intro**, then land on a cinematic home with smooth Lenis scrolling.
- **Switch light and dusk** from the sun/moon control. The scene, glass, and type all change together.
- **Read About** for the short story, interests, education, and the quieter things beyond code.
- **Open Projects** for LedgerMind, Polyglot Scholar, and the options research engine, each with a case study.
- **Visit Research** for current interests and an honest in-progress note.
- **Follow Journey** along a floating path from early curiosity to the present chapter.
- **Write from Contact**. The form validates, then offers a direct email link if mail is not configured on the host.
- **Download the resume** from the home contact section.

---

## Built with

| Layer | Tools |
| --- | --- |
| App | Next.js 16, React 19, TypeScript |
| Motion | Lenis, GSAP, Framer Motion |
| Scene | Three.js, React Three Fiber, custom cinematic art |
| Style | Tailwind CSS 4, custom CSS, glass panels |
| Type | Playfair Display, Great Vibes, Manrope, JetBrains Mono |

---

## Run it locally

```bash
git clone https://github.com/PreetiCodeweb/IKIGAI.git
cd IKIGAI
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm run start
```

`NEXT_PUBLIC_SITE_URL` should match the public URL in production so metadata, the sitemap, and Open Graph tags stay correct.

---

## Deploy

The live site is [https://ikigai-seven-self.vercel.app](https://ikigai-seven-self.vercel.app).

The site is built for Vercel.

1. Import [PreetiCodeweb/IKIGAI](https://github.com/PreetiCodeweb/IKIGAI).
2. Set `NEXT_PUBLIC_SITE_URL` to `https://ikigai-seven-self.vercel.app`.
3. Deploy. Future pushes to `main` ship automatically.

---

## Project map

```text
app/                 routes, cinematic CSS, contact API
components/          intro, nav, pages, motion, Three.js world
lib/data/            biography, projects, research, journey
public/assets/       light and dusk scene art
public/resume/       downloadable resume
docs/screenshots/    README gallery
content/writing/     notes, added only when real writing exists
```

Facts live in `lib/data`. Presentation components read from there.

---

## Connect

- Email: [sasmalpreeti@gmail.com](mailto:sasmalpreeti@gmail.com)
- GitHub: [github.com/PreetiCodeweb](https://github.com/PreetiCodeweb)
- LinkedIn: [linkedin.com/in/preeti-s-6a8a92305](https://www.linkedin.com/in/preeti-s-6a8a92305/)
- Phone: +91 8777518526

<div align="center">

*Dream big, code deeper, and keep exploring.*

</div>
