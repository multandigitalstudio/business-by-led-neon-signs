NEON STUDIO WEBSITE
===================

Brand: Business by Neon – Neon LED Signs
Theme: Navy #0C2032, LED Red #F04443, White #FFFFFF
Reference: https://neonly.io/

HOW TO USE
1. Upload the complete contents of this folder to Hostinger public_html (or the domain's document root).
2. Keep the folder structure unchanged.
3. Add the client's logo at: images/logo.png
4. Add six gallery photos as images/gallery/project-01.jpg through project-06.jpg. The Gallery page displays six projects.
9. Add the eight home category images in images/categories/: weddings.jpg, lets-party.jpg, your-logo.jpg, home.jpg, acrylic.jpg, menu.jpg, special.jpg, happy-birthday.jpg.
5. Replace the contact email and WhatsApp number in contact.html and assets/js/site.js with the client’s verified details.
6. Product photos can be added in images/ and the relevant image paths updated in index.html.
7. Design Your Sign is a front-end configurator. It previews text and uploaded logos locally. It does not process payments or upload logo files to a server.
8. Customer reviews require the Supabase setup described below for shared submissions across all visitors. Without Supabase keys, the form works only as a local browser preview. No payment gateway or order database is connected in this package.

FONTS
The previous discussion specified a classic feel but did not provide exact font-family names.
This build uses Cormorant Garamond for elegant headings and Montserrat for readable body text.
Change them in assets/css/style.css if the client later supplies exact fonts.

LOGO
The header uses images/logo.png. If the file is missing, a text fallback is displayed.

PLACEHOLDERS TO REPLACE
- hello@yourdomain.com
- +1 000 000 0000
- Shipping / returns / warranty policies
- Social links


LATEST UPDATE
- Home hero rotates WEDDING, LET'S PARTY, YOUR LOGO, HOME and other phrases with animated neon colours.
- Glow heading animation runs on desktop and mobile.
- Sign designer has 12 fonts, expanded LED colour palette, custom colour and two-colour mix, adjustable 8-40 inch width, height presets/custom height, 9 backgrounds, and individual letter editing by clicking a letter in the preview.
- Uploaded logo preview responds to width and height and receives the selected LED glow.
- Gallery images use images/gallery/project-01.jpg through project-12.jpg. Add your real files with those exact names.
- Mobile and desktop navigation stays sticky at the top.

CUSTOMER REVIEWS
The review form can submit to a Supabase REST endpoint once configured. Create a Supabase project, run backend/reviews.sql in its SQL Editor, then enter the Project URL and anon/public key in assets/js/reviews.js under REVIEWS_CONFIG. Never put a service-role key in browser code. Submitted reviews are pending by default. Approve a review by changing its status to approved in the Supabase table; only approved reviews are displayed publicly. Until the Supabase settings are added, the form shows a setup message and does not pretend to submit.

NOTE
The website front end and ZIP are packaged, but no live browser/deployment test has been performed. Actual customer review storage requires the Supabase setup above.


HOME PAGE / LIVE SERVER
- The home page file is index.html in the website root. Hostinger is configured with .htaccess to use index.html as the directory home page.
- In VS Code Live Server, first open index.html and then click Go Live. Live Server opens whichever HTML file is currently active; if gallery.html is active, it will open the gallery page.

HOME CATEGORY IMAGES
- Put the eight category pictures in images/categories/ using the exact filenames listed in ADD_CATEGORY_IMAGES_HERE.txt.

REVIEWS
- The form now asks only for name, rating and review.
- To accept reviews from all visitors, create a Supabase project, run backend/reviews.sql, then add the Project URL and anon/public key in assets/js/reviews.js. Never use a service-role key in frontend code.
- If Supabase is not configured, the form stores a preview review only in the current browser's localStorage; it is not shared with other visitors.

PRICE DISPLAY
- The designer now uses the previously retrieved legacy size-tier prices in USD: Mini $84, Extra Small $95, Small $118, Medium $134, Large $170, X Large $180, XX Large $211, Supersized $281. Width bands are used as a display estimate; confirm exact size-to-width mapping with the client before accepting payment.
