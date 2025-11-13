# PAY‑OUT — Demo (HTML/CSS/JS) v1.1

Mobile‑first demo of **PAY‑OUT — universal checkout for auto**.
Includes a VDP with a **“Checkout with PAY‑OUT”** button, a full‑screen **checkout** (accordion + progress),
and a **dealer embed** (`widget.js`) you can drop into any site.

> Demo only — no real credit pulls or payments.

## Files
- `index.html` — VDP with a PAY‑OUT button and VIN/URL intake.
- `checkout.html` — Six‑step checkout (Personal, Trade‑in, Cash/Finance, Delivery, License, Review/Pay).
- `styles.css` — **v1.1 mobile fix**: radio/checkbox styling, safe‑area padding, grid radios.
- `widget.js` — Embeddable overlay + iframe that opens the checkout.
- `checkout.js` — Flow logic + simulated payments.
- `widget-demo.html` — Minimal dealer page showing the 1‑line button embed.
- `assets/` — Placeholder images/icons.

## Run
Open `index.html` in a browser (or `widget-demo.html`). No build needed.

## Dealer embed
```html
<script src="https://safe-payout.com/widget.js" defer></script>
<button class="payout-button" data-dealer-id="YOUR_ID" data-vin="1HGBH41JXMN109186" data-title="2022 Anycar Touring" data-price="32490" data-url="https://dealer.example/vdp/123">
  Checkout with PAY‑OUT
</button>
```

## What’s simulated
- VIN/URL import
- Soft pre‑qual / finance math
- ACH / Card / **RTP (instant)** deposit
- Trade‑in estimate
- Export of application JSON
