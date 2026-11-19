# Dark Patterns — Exposed

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/dark-patterns-exposed/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete, responsive, interactive educational project recreated from the uploaded 103-second video.

## What the video shows

The video is a UI explainer, not a source-code tutorial. It presents six dark-pattern examples:

1. **Drip pricing** — a $49 Neon Nights Live ticket grows to $66.50 after service ($9.80), facility ($4.50), and processing ($3.20) fees are added.
2. **Fake urgency** — a Runner Pro 2 sale timer starts at 10:00, reaches zero, and is contrasted with a real end date (Sunday, 23:59).
3. **Sneak into basket** — travel insurance is pre-ticked for +$4.99 on a $120 flight, making the total $124.99.
4. **Confirmshaming** — the decline wording is “No thanks, I hate saving money”.
5. **Misdirection** — the cookie consent example makes rejecting harder; the summary says reject takes 3 clicks, accept takes 1. The alternative gives equal buttons.
6. **Roach motel** — joining takes 2 taps while cancelling takes 7 taps.

The end card reads “Dark Patterns · Exposed — Six tricks. Now you'll see them.”

## Included interactions

- Drip pricing: compare late-added fees with full price shown up front.
- Fake urgency: a local demo countdown resets; compare with a stated real deadline.
- Sneak into basket: toggle preselected insurance vs opt-in insurance and see totals update.
- Confirmshaming: try guilt-based vs neutral decline copy.
- Misdirection: explore unequal vs equal accept/reject paths.
- Roach motel: step through the deliberately long cancellation path and compare one-click cancellation.

## Run locally

No dependencies or build step are required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project files

- `index.html` — page markup and all six demos
- `styles.css` — responsive dark interface styling
- `app.js` — interactive behavior

## Accuracy note

The uploaded video shows interface mockups and explanatory text, not HTML/CSS/JavaScript source code. This project is a complete runnable recreation of those six visual examples and interactions; it is not an extraction of original source code. The countdown and cancellation maze are intentionally simulated locally for education and do not connect to a real checkout, subscription, or consent system. The 42? No external data has been added; figures and wording are taken from the video where visible.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
