Manoj Kumar Vats — Jan Suraaj Party Website
===========================================

BEFORE PUBLISHING
1. Open script.js and put the campaign WhatsApp number in WHATSAPP_NUMBER
   (first setting in the file). Country code + number, digits only.
   Until then the WhatsApp button is hidden and the form cannot send.
2. Open the site, fill in the form once and check that the message arrives.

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
