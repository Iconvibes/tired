# Tired.com

Welcome to **Tired.com** — the playful little web experience that judges whether you are actually tired, mildly drained, or secretly a sleep-deprived legend.

This project is a mobile-first tiredness quiz with a calm chill break mode, a silly certificate generator, and a personality that thinks Lagos energy is real.

---

## What it does

- Asks whether you are tired or just in low-power mode
- Lets you choose between a quick quiz and a chill break path
- Gives you a funny certificate with one of five tiredness rankings
- Drops roast lines like “NEPA took your energy?” and “Error 404: Energy not found.”
- Lets you download a custom `PNG` certificate for the record

---

## Why this exists

Because sometimes the world needs:

- a playful way to check your tiredness level
- a mini digital pause that doesn’t require actual productivity
- a certificate to prove you’re officially done with adulting

---

## Files included

- `index.html` — the full app markup and experience shell
- `style.css` — the soft, mobile-friendly vibes, buttons, and certificate styling
- `index.js` — the quiz logic, sound effects, button flow, and certificate generator
- `mobile-sitemap.xml` — mobile sitemap metadata for search relevance
- `robots.txt` — site crawl instructions

---

## How to run it

### Option 1: Open directly

1. Open `index.html` in your browser.
2. Click the big button. You know the one.

### Option 2: Use a local server

If you want to run it like a proper website:

```bash
# from the project folder
npx serve .
```

Then open the local URL in your browser.

> Pro tip: this app is happiest on mobile or a narrow browser width.

---

## Notes

- The sound effects are loaded from `freesound.org`
- The certificate is generated using `html2canvas`
- iOS devices use an alternate save flow: the certificate opens in a new tab, and users should tap-and-hold the image to save it
- The app is intentionally light, cheeky, and designed for quick scrolling and tap-focused interaction

---

## Customize the fun

Want to make the app even more ridiculous? Edit `index.js` to tweak the quiz and certificate behavior:

- `roastLines` — add, remove, or rewrite the floating roast text that falls across the screen
- `questions` — change the quiz prompts, answer options, and point values
- `levels` — adjust tiredness ranks, score ranges, and certificate messages

For example, add a new roast like `"I see you’re still in energy-saving mode."` or make the highest rank `"Exhausted Emperor"`.

---

## Fun facts

- The certificate states it was issued by `tired.com • Lagos, NG • 2026`
- If you say “Not now” at the quiz gate, the app tells you “Told you. 😏”
- The quiz can label you as anything from `Certified Fraud` to `Tired.com CEO`

---

## Credits

Built with love by **Codeferd Digital**.

For collaboration, feedback, or extra ridiculousness: https://www.ferdinardashonibare.com

If you want to make it more ridiculous, add more roast lines, certificate levels, or a sleeping panda animation.

---

## License

This project is open for fun and remixing. Feel free to fork, tweak, or add more tired-themed content.
