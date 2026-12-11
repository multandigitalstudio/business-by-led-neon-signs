BUSINESS BY LED – NEON LED SIGNS | HOMEPAGE UPDATE

This ZIP updates the homepage structure and shared homepage styling:
- index.html
- css/style.css
- js/script.js
- assets/logo.jpg (client logo)

Upload the CONTENTS of this folder to the repository root so index.html is beside css/, js/ and assets/.
The buttons link to design.html, gallery.html, contact.html and faq.html. Keep the other page files in the repository.

Gallery artwork on this page is CSS concept artwork, not real customer projects. Replace with client-approved photographs.
The Book Your Order button currently opens contact.html; this is a quote/enquiry flow, not an online payment/booking system.
Confirm actual business details, order terms, pricing, production and delivery information with the client before launch.


NEW IN THIS VERSION: INTERACTIVE DESIGN YOUR SIGN PAGE
- Open design.html to test the sign builder.
- Includes 13 font-style choices and 12 colour choices.
- Live text preview, per-letter colour selection, width slider, backing selection and preview backgrounds.
- Automatic USD sample estimate and design summary.
- Continue to order passes the design details in the contact page URL query string.

PRICING WARNING:
The JavaScript file js/builder.js contains DEMO values:
setupFee = 35 USD
pricePerInch = 4 USD
pricePerCharacter = 1.50 USD
backing sample fees = 20 / 30 / 0 USD
RGB multiplier = 1.15
These are invented demonstration placeholders, NOT actual supplier prices and NOT a validated Neonly formula. Before taking real orders, replace these values with the client's approved manufacturing, shipping, tax, installation and profit-margin rules. See the config object at the top of js/builder.js.
The current "Continue to order" action opens contact.html with a URL-encoded design summary; the contact page must be updated to read and display that query value before going live.
