# Samphire

Samphire is a free storefront theme for **Wave**, the Swell storefront app with a visual editor and an AI agent. It is fresh and joyful, for florists, plant shops and gift shops that deliver locally: petal white, stem green and peony pink, a romantic serif and arched photo frames. It is built around what a gift buyer asks first: will it arrive in time, will it look like the photo, and can I say something with it?

![Samphire on a desktop screen](assets/preview.png)

- Listing copy (the Swell Theme Store page): [`DESCRIPTION.md`](DESCRIPTION.md)
- The installable theme app: [`app/`](app)

## Using it

1. Install Samphire from the Swell Theme Store. It is free.
2. Customize it in the Wave editor: click any section or line of text to change it, set fonts, colors, spacing and Samphire's own settings in the Theme tab, or ask the AI agent for a change in plain words.
3. Publish when it's ready. Until then every change stays a draft.

Samphire reads the store's own Swell data (products with their options, tags, attributes, cross-sells, up-sells and subscription plans, categories, menus and store details), so set those up in the Swell dashboard first. A product offers delivery days only when it has a "Delivery date" text option. Shoppers check out on Swell's hosted checkout.

## What's inside

Samphire changes the store's look and adds what a florist needs: a delivery cutoff, delivery days and pages for delivery, care, subscriptions and events. Its own sections:

- `cutoff_bar`: the bar above the header on every page: "Order within 2h 10m for delivery today", or the next delivery day once the cutoff has passed, then the store-wide announcement and a link
- `seasonal_hero`: the home page opening: a seasonal photo in an arched frame beside the words (or full width behind them), a headline with italic accent words, two buttons, optional promises and pills for the store's categories; a bouquet drawn in the store's colors until there is a photo
- `occasion_tiles`: categories as arched, round or square photo tiles, with two tabs when there is a second list, such as by recipient; also the categories page
- `product_showcase`: products as cards with badges from their tags, a second photo on hover and an Add button for products with nothing to choose, in a grid or a row, with an optional promo tile; on collection and search pages, the count, sort, filters, search box and pages
- `price_bands`: price pills, such as Under $50, that open a category page with Swell's price filter set
- `collection_spotlight`: a seasonal category in the spotlight: one big photo, your words and a few of its products as small cards
- `subscription_plans`: a product's subscription plans as cards: the price per delivery, how often it comes, the saving and how many deliveries, with the biggest saving marked
- `gifting_steps`: how sending flowers (or a subscription, or an event) works, in three or four numbered steps joined by a dotted stem, with an optional button
- `delivery_info`: delivery and pickup: the cutoff rule and delivery days, your words on areas and fees, and each shop with its address, map link, hours and phone; a compact band for the home page
- `gift_product`: the product page: the gallery beside a column of blocks (badges, name, price, options with delivery days as pills, purchase options, add-ons, the button, the earliest delivery day, promises, Make it extra special, the description, what's inside and care notes)
- `care_guide`: care steps with icons, as a row under the buy box or a list on the care page, with a link to the full guide

Its own blocks fill the product page: badges from product tags; the options, with the next delivery days as pills for a "Delivery date" option (the chosen date is kept on the order line); purchase options; add-on tick boxes from the cross-sells; the quantity box; the earliest delivery day; promises; Make it extra special (the up-sells); a bundle's items; what's inside (the product's attributes); care notes.

Its own templates are home, product, collection, categories, search, cart and password, plus Care, Contact, Delivery and pickup, Subscriptions, and Weddings and events page layouts; its own Header group holds the delivery cutoff bar and a centered header, and its own Footer group a footer in columns with payment icons. Its theme settings (`theme/config/settings_content.json`) cover: the delivery rules (order cutoff, same-day or next-day delivery, closed weekdays and dates, time zone), shared by the cutoff bar, the product page and the delivery cards; whether Buy once or Subscribe is chosen first; the quantity box; the cards' second photo on hover, Add button, sale and sold-out badges and star rating; a sticky header; what happens after adding to the cart; Powered by Swell. Its colors, fonts (Playfair Display and DM Sans) and style choices are in `theme/config/settings.json`.

## How it's built

Samphire is built on Swell's shared theme core, like every Wave theme. The core provides the sections every theme has (header, footer, cart, account, search, blog, policies and the rest) and Store text, and every theme must show a Header and a Footer group on every page; Samphire adds its own sections, templates, settings and design over it. `app/` is the assembled theme, built from the core and the files here; change Samphire's own files and rebuild it, never edit `app/` by hand.

How a section is written, the repository layout and how a theme is assembled are the same for every theme on the core: see the README of [Tide](https://github.com/swellstores/wave-tide-theme), Swell's first free theme.

## License

Samphire is open source under the MIT license (`LICENSE`).
