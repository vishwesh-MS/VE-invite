# Digital Wedding Reception Invitation

A static, mobile-first, bilingual (English & Tamil) digital wedding reception invitation designed for free hosting on GitHub Pages. Everything about the couple, parents, timing, venue, gallery, theme tokens, and copy lives in a single configuration file: [`data/invite.config.js`](data/invite.config.js).

---

## Features

- **Zero build step**: Pure HTML, CSS, and vanilla JavaScript (`index.html`, `css/style.css`, `js/app.js`, `js/fx.js`).
- **GitHub Pages project-site safe**: All asset paths are relative, with `.nojekyll` included.
- **Single-file configuration**: Edit only `data/invite.config.js` (`window.INVITE`) to replace couple names, dates, venue coordinates, timeline, gallery items, colors, and copy.
- **Guest personalization**: Append `?to=Guest%20Name` (and optionally `&lang=ta`) to personalize the cover greeting and prefilled WhatsApp RSVP message.
- **Bilingual EN / தமிழ் toggle**: Remembers language preference in `localStorage` and pairs `Cormorant Garamond` / `Great Vibes` / `Plus Jakarta Sans` with `Noto Serif Tamil` / `Mukta Malar`.
- **Live IST countdown**: Automatically switches from countdown to a live *"Celebrating Today"* banner during the event and a *"Thank You"* state afterward.
- **Optional Muhurtham block**: Toggle `ceremony.enabled = true` in `data/invite.config.js` to show a morning Muhurtham card above the reception details.
- **RSVP, `.ics` calendar & share**: Pre-filled WhatsApp RSVP chips with a thank-you modal and petal burst, client-side `.ics` download (`Asia/Kolkata` timezone + 24-hour reminder), and Web Share API with clipboard fallback.
- **Accessible & motion-safe**: Keyboard-navigable gallery lightbox, WCAG AA contrast, semantic landmarks, print-friendly one-page card stylesheet, and full `prefers-reduced-motion` support.

---

## Run Locally

Open a terminal inside the project folder and start any static HTTP server:

```bash
python3 -m http.server 8000
```

*(On Windows, use `python -m http.server 8000` if `python3` is not aliased.)*

Then open [http://localhost:8000](http://localhost:8000) in your browser.

To test guest personalization and Tamil mode locally:
```text
http://localhost:8000/?to=Karthik%20Family&lang=ta
```

---

## Publish on GitHub Pages

1. **Create a GitHub repository** (for example, `VE-invite`) on [github.com/new](https://github.com/new).
2. **Push the project** to the `main` branch:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial wedding reception invitation"
   git remote add origin https://github.com/vishwesh-MS/VE-invite.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**:
   - Open your repository on GitHub and go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **Deploy from a branch**.
   - Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. **Access your live site**:
   - Your invitation will be published at:
     ```text
     https://<username>.github.io/<repo-name>/
     ```
     For `vishwesh-MS/VE-invite`, the URL is `https://vishwesh-MS.github.io/VE-invite/`.
5. **Update after edits**:
   - Edit `data/invite.config.js` (or any asset), commit, and push:
     ```bash
     git add .
     git commit -m "Update real wedding details"
     git push
     ```
   - GitHub Pages automatically redeploys within ~1–2 minutes.

---

## How to Inject Real Details

All stand-in data is isolated inside [`data/invite.config.js`](data/invite.config.js) (`window.INVITE`).

1. Open `data/invite.config.js` and replace the stand-in values for `couple`, `parents`, `event`, `ceremony` (set `enabled: true` if needed), `venue` (`lat`/`lng`), `timeline`, `rsvp.whatsappNumber`, `compliments`, and `meta.canonicalUrl`.
2. Review the `copy.ta` Tamil block with a native speaker to confirm honorifics and family phrasing.
3. As you replace each field, delete its path from the `dummyFields` array at the bottom of `data/invite.config.js`.
4. Open the site in your browser with **DevTools Console** open — `console.table()` automatically prints every remaining entry in `dummyFields` (developer-only; never visible on the page) until the checklist is empty.
5. *(Optional for WhatsApp link previews)*: WhatsApp's link scraper reads static `<meta>` tags without running JavaScript, so update the static `<meta property="og:...">` text in `index.html` and re-export `assets/preview.png` from `assets/preview.svg` once your final details are locked.

---

## Personalizing Guest Links

Share custom links with guests by adding `?to=` (capped safely at 40 characters) and optionally `&lang=ta`:

```text
https://vishwesh-MS.github.io/VE-invite/?to=Suresh%20Uncle
https://vishwesh-MS.github.io/VE-invite/?to=Priya%20%26%20Family&lang=ta
```

---

## Adding Music & Photos

- **Background Music**: Drop an `.mp3` file at `assets/audio/theme.mp3`. The floating music toggle button stays hidden while the file is absent and appears automatically once `theme.mp3` exists. Playback only starts after the guest taps **Open Invitation**.
- **Gallery Photos**: Replace `assets/gallery/01.svg`–`06.svg` with your own optimized photos (e.g., WebP/JPEG under 250 KB each) and update the `src`, `title`, `caption`, and `alt` entries under `window.INVITE.gallery` in `data/invite.config.js`.
