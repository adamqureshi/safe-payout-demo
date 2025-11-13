# PAY‑OUT — Demo (HTML/CSS/JS)

This repository contains a **fully client‑side demo** of PAY‑OUT — a universal checkout for auto.
It includes a simple **Vehicle Detail Page (VDP)** with a **“Checkout with PAY‑OUT”** button, a
full‑screen **checkout flow** (accordion with progress), and an **embeddable widget** that a dealer can drop into any site.

> Demo only — no real credit checks or payments.

## Files
- `index.html` — VDP with a PAY‑OUT button. Click to open the checkout overlay.
- `checkout.html` — The checkout flow (six steps) used by the overlay.
- `styles.css` — Mobile‑first styles, no frameworks.
- `widget.js` — Embeddable script. Adds overlay + iframe and binds to `.payout-button`.
- `checkout.js` — Logic for the accordion steps, validation, and simulated payments.
- `widget-demo.html` — Example “dealer website” showing the 1‑line button embed.
- `assets/` — Placeholder images/icons.

## How to run
Open `index.html` in a browser (double‑click). Everything is client‑side.
For the embed example, open `widget-demo.html`.

## Dealer embed (copy/paste)
```html
<script src="https://safe-payout.com/widget.js" defer></script>

<button
  class="payout-button"
  data-dealer-id="YOUR_DEALER_ID"
  data-vin="1HGBH41JXMN109186"
  data-title="2022 Anycar Touring"
  data-price="32490"
  data-url="https://dealer.example/vdp/123">
  Checkout with PAY‑OUT
</button>
```

## What’s simulated
- VIN/URL intake: on the VDP you can paste a VIN or URL and we’ll prefill demo data.
- Soft pre‑qualification and finance terms.
- ACH/Card/RTP deposit (shows status message only).
- Trade‑in instant estimate (very rough).

## Notes
- The code is **mobile‑first** and accessible (uses native `<details>` for the accordion).
- The overlay uses an `iframe` (`checkout.html`) so the same script can be dropped onto any dealer site.
- Use the “Export application JSON” button on the Review step to download the current application object.

## License
MIT — use freely for demos.
