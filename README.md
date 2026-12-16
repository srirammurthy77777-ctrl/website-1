# Kanhaji Family Restaurant

Responsive restaurant website. Open `index.html` in a browser or serve this folder using `python -m http.server 8000`.

No ordering, booking, customer-data forms, payments, server, or database are included. General call, WhatsApp, and directions links remain hidden until configured. Use only public business information in `config.js`; never put credentials there. Set each corresponding `confirmed` flag to true only after owner approval. Menu entries use `name`, `category`, `description`, and numeric INR `price` (or `null` if not confirmed). Do not add sample dishes to the public build.

Deploy using GitHub Pages: Settings → Pages → Deploy from a branch → main / root. Do not publish until business details are approved.
