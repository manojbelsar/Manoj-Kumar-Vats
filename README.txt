Manoj Kumar Vats — Jan Suraaj Party Website
===========================================

WHATSAPP NUMBER
Messages go to the number in WHATSAPP_NUMBER, the first setting in script.js
(country code + number, digits only). After uploading, send one test message.

UPLOADING
Upload everything in this folder to public_html, keeping the folder structure.

HOW THE FORM WORKS
It opens WhatsApp with the visitor's details filled in, addressed to
WHATSAPP_NUMBER. The visitor presses Send. The website stores nothing.

EDITING TEXT
Each text has an English and a Hindi version in index.html:
  data-en="..."  data-hi="..."
Change both, and also the visible text between the tags.

IMAGES
The site uses the .webp files. Gallery cards use assets/gallery/thumbs/, and
the full-size preview uses assets/gallery/. The original .jpg files are kept.

STYLES
tailwind.css is generated. If you add new Tailwind classes, rebuild it:
  npx tailwindcss@3 -c tailwind.config.js -i tailwind.src.css -o tailwind.css --minify

WEBSITE ADDRESS
The share preview (photo shown on WhatsApp / Facebook) uses this address:
  https://manojbelsar.github.io/Manoj-Kumar-Vats/
If the site moves to another address, replace it everywhere in index.html.
