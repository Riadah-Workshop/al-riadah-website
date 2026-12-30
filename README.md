# Al-Riadah Automotive Care website

A static, Arabic-first website for حلول الريادة لصيانة السيارات with an English switch. No build step: open `index.html` or serve the folder.

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Pages 

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, the scroll-driven **car journey**, what makes us different, goals, programs, services, team |
| `simulators.html` | **Maintenance simulator** (service → car → gearbox, common issues, parts, step-by-step job with times) and **bodywork simulator** (click each damaged piece, choose repair / paint / replace) |
| `services.html` | All eight services, maintenance tips, oil-change calculator, FAQ |
| `car-mechanic.html`, `engine-overhaul.html`, `car-ac-repair.html`, `car-electrical-repair.html`, `car-body-paint.html`, `gearbox-repair.html` | One page per main service: signs, steps, prices, FAQ. Their prices come from `assets/js/trust.js` (`page`) |
| `nuqati.html` | Nuqati program with the **live control room** demo, its six features and goals |
| `presentation/index.html`, `presentation/en/index.html` | **Nuqati presentation** by role (Arabic and English), 17 slides with next / previous, arrow keys, swipe, full screen and a link per slide (`#s5`). On a phone held upright all slides are listed one under another. Slide 16 shows the cockpit simulation live |
| `simulation/index.html`, `simulation/en/index.html` | Nuqati **driver cockpit simulation** (Arabic and English): gas and brake pedals, the 80 km/h road-limit alert, harsh-braking notes, sample document and inspection-sticker scans, oil-change tracker. One self-contained file each; an illustrative demo, not the real app |
| `platform.html` | The online maintenance platform for clients and companies |
| `fleet.html` | Fleet contracts, with the control room demo |
| `team.html` | Our team |
| `investor-plan/index.html` | **Investor proposal** as slides (Arabic and English in one page), behind a password |
| `investor-simulator/index.html` | **Interactive investor guide**, behind a password |

## Where to edit things

- **Text:** Arabic is written in the HTML. The English version of each element is in its `data-en="…"` attribute.
- **Team:** add a person in `assets/js/team.js` (copy a block) and put their portrait in `assets/img/team/`. They appear on the home page and the team page automatically.
- **Goals:** the five goals are in `assets/js/site.js` (`GOALS`), shown on the home and Nuqati pages.
- **Header, footer, WhatsApp button, phone number, portal links:** top of `assets/js/site.js`.
- **Fonts:** served from `assets/fonts/` (IBM Plex Sans Arabic and DM Sans), declared at the top of `assets/css/site.css`.
- **Footer links:** the plain links inside `<footer class="site-footer">` in each HTML file are for search engines and visitors without JavaScript; `site.js` replaces them. Add a new page there too.
- **Colours:** `assets/css/site.css`, variables at the top. The palette follows the Nuqati logo (navy `--bg`, lime `--lime`).
- **Logo:** `assets/img/logo-emblem.png` (header, watermarks, team cards) and `assets/img/logo-full.png` (footer).
- **Homepage journey:** markup in `index.html` (`.journey`), behaviour in `assets/js/journey.js`.
- **Nuqati control room:** `assets/js/control-room.js`. Sample drivers on a stylised map; a demo, not live data.
- **Simulators:** cars, gearboxes and timeline helpers in `assets/js/sim-data.js` (add a car by copying a line); services, issues, parts and step minutes in `assets/js/sim-service.js`; body pieces, actions and hours in `assets/js/sim-body.js`. All figures are indicative and labelled so on the page.
- **Nuqati presentation:** each slide is one `<section id="…">` inside `presentation/index.html` (Arabic) and `presentation/en/index.html` (English), drawn on a fixed 1920×1080 canvas that the page scales to the screen. Change the words in both files; the shared look is the second half of the `<style>` block; the logo is `presentation/solutions-logo.png`. The app and dashboard screens on the slides are drawn illustrations with illustrative numbers and are labelled so.
- **Oil-change calculator:** `assets/js/estimator.js`.

## Investor pages (password)

`investor-plan/` and `investor-simulator/` are each one file encrypted with [StatiCrypt](https://github.com/robinmoisson/staticrypt): the content is stored encrypted and opens in the visitor's browser only with the password. The readable sources and the password are **not** in this repository, and must never be added to it (the repository is public). Every page of the site loads the Google tag just before `</head>`; a new page needs the same snippet. Inside the encrypted content both pages load the Google tag (`GTM-57JXBWRN`, which sends to Google Analytics `G-SVNYWHJ05G`), so only visitors who entered the password are counted; the slides also send `slide_view` and `language_switch` events. `privacy.html` says so. Both pages carry `noindex` and are left out of `sitemap.xml` and of the site's menus. To change the text, rebuild the page from its source and encrypt it again with the same salt (`8cea86e4a5a6d8f11d0e90fae502f7e2`), so that "Remember me" keeps working across both pages; a new password means encrypting both pages again.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
2. Under **Custom domain**, enter `al-riadah.sa` (this creates a `CNAME` file).
3. At your domain registrar, point the apex domain to GitHub Pages' A records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` as a CNAME to `riadah-workshop.github.io`.
4. Once the certificate is issued, tick **Enforce HTTPS**.

The client portal (`client.wrshah.com`) and Nuqati dashboard (`nuqati.al-riadah.sa`) are separate services; the site links to them.
