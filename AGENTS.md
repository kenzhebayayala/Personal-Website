# Rules for AI agents
- Keep static: no backend, no frameworks, UTF-8, semantic HTML, `lang` follows selected language.
- All visible text and alt text live in `translations.js` (kk/ru/en with identical keys).
- Animate only `transform`/`opacity`; max 2 content animations at once (decorative emoji and the one-time preloader streaks excepted: edges only, `pointer-events:none`, run only in the visible section); respect `prefers-reduced-motion` and the Reduce motion button.
- Never publish phone, address, ID numbers or third-party personal data. Company names are goals only, no logos.
- Images need source, owner, licence and 3-language alt before being added.
- Form: validate empty fields, email format, message length; use textContent only (no innerHTML with user input).
- Acceptance: works at 360 px and 1280 px, keyboard-only navigation, contrast ≥ 4.5:1.
