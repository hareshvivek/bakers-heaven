# Baker's Heaven

A website for **Baker's Heaven**, a home bakery in JP Nagar, Bengaluru. It has a Swiggy-style menu with prices, a cart and a demo checkout.

This is a student project for a Web Design final assignment, made with permission from the business owner.

**Live site:** https://hareshvivek.github.io/bakers-heaven/

## What the site does

- Single page with Home, Menu, About Us, Reviews and Contact sections
- Menu with 7 categories and 28 items, search, and an "Eggless only" filter
- Customise popup for size, eggless, less sugar, a note on the cake and quantity
- Cart with quantity controls, coupon codes (`SWEET10`, `FIRST50`) and a delivery fee
- Checkout with delivery or pickup, form checks, and an order confirmation
- Cart is saved in the browser (`localStorage`), so it survives a refresh
- Responsive: works on phone, tablet and desktop

**This is a demo.** Orders are not sent to the bakery and no payment is taken.

## Built with

Plain HTML, CSS and JavaScript. No framework, no build step, no server.

## Run it locally

Download or clone the repo and open `index.html` in a browser. Nothing else is needed.

## Files

| File | Role |
| --- | --- |
| `index.html` | Page content and structure |
| `css/styles.css` | Colours, typography, layout and responsive rules |
| `js/data.js` | Menu items, prices and customer reviews |
| `js/app.js` | Menu display, cart, coupons and checkout |
| `images/` | Photos (see below) |

## Photos and placeholders

- Files in `images/` **without** the `web-` prefix are the bakery's own cake photos.
- Files starting with `web-` are free stock photos used as placeholders. Credits are in [`images/CREDITS.txt`](images/CREDITS.txt).
- Prices, delivery fee, coupons, the phone number and opening hours are placeholders until confirmed with the owner.
- Customer reviews are taken from the bakery's public Google reviews.

## Notes

The bakery has no logo, so its name is shown as text in a serif font. No logo was created.
