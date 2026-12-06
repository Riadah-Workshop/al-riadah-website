# Al-Riadah Automotive Care website

A static, Arabic-first website for حلول الريادة لصيانة السيارات with an English switch. No build step: open `index.html` or serve the folder.

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, the scroll-driven **car journey** through the workshop with the client platform on a phone, strong points, programs, services |
| `services.html` | The six service areas, maintenance tips, FAQ |
| `packages.html` | Maintenance packages and the oil-change calculator |
| `fleet.html` | Fleet contracts, plus the **Nuqati control room** demo |
| `nuqati.html` | Nuqati driver-behaviour platform, with the control room demo |
| `platform.html` | The client maintenance platform (links to the live portal) |
| `training.html` | Training programs |

## Where to edit things

- **Text:** Arabic is written in the HTML. The English version of each element is in its `data-en="…"` attribute.
- **Header, footer, WhatsApp button, phone number, portal links:** `assets/js/site.js` (top of the file).
- **Styles and colours:** `assets/css/site.css` (variables at the top; `--lime` is the brand accent).
- **Homepage journey:** markup in `index.html` (`.journey`), behaviour in `assets/js/journey.js`.
- **Nuqati control room:** `assets/js/control-room.js`. It uses sample drivers and a stylised map; it is a demo, not live data.
- **Oil-change calculator:** `assets/js/packages.js`.

## Content still to confirm

Pages marked "Draft content" (`packages.html`, `training.html`) use placeholder package contents and training programs. Replace them with the real offer, and add prices if you want them shown. Real workshop photos can replace `assets/img/workshop-hero.jpg`.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
2. Under **Custom domain**, enter `al-riadah.sa` (this creates a `CNAME` file).
3. At your domain registrar, point the apex domain to GitHub Pages' A records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` as a CNAME to `riadah-workshop.github.io`.
4. Once the certificate is issued, tick **Enforce HTTPS**.

The client portal (`client.wrshah.com`) and Nuqati dashboard (`nuqati.al-riadah.sa`) are separate services; the site links to them.
