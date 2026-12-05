# Ayala Kenzhebay — personal website
Static site (HTML/CSS/JS), KZ/RU/EN. Upload the contents of this folder to InfinityFree `htdocs`.
- `index.html` — one page, sections `#about #education #projects #interests #vision #contact`
- `assets/js/translations.js` — all text (KZ/RU/EN); add a language here only
- `assets/js/main.js` — i18n, preloader, carousel, form validation, motion control
- Motion: "Reduce motion" button + `prefers-reduced-motion` (preloader is skipped, decorations stop). Preloader: once per session, about 2 s, "Skip" closes it at once.

## Photos (`assets/img/`, extensions .jpg .jpeg .png .webp, all-lowercase or all-uppercase)
- Portrait: `profile` (or `portrait`).
- Slider: `ships whales space japanese games reading guitar badminton archery hiking` (a missing image is skipped, the text still shows).
- Section backgrounds (optional, appear automatically): `bg-hero`, `bg-about` (About + Education), `bg-interests`, `bg-projects`, `bg-vision`, `bg-contact`.
  Without a photo the soft colour gradient is shown. CSS variables `--bg-hero … --bg-contact` and the veil strength `--veil-mid` / `--veil-edge` are at the end of `assets/css/style.css`.

TODO before publishing: record each image in `assets/img/CREDITS.md` (source, owner, licence), remove EXIF, compress large files (under about 300 KB; backgrounds under about 500 KB), check contrast over your photos.
Diagrams: see `docs/*.puml` (copy from the Task #01–03 document).
