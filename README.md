# ATLANTIC GLOBAL Website

## Website V2 positioning

The public website positions Atlantic as **Your China Purchasing Department**, with dedicated content for supplier sourcing, negotiation, product inspection, multiple-supplier consolidation, sea freight, and door-to-door air freight.

The trust metrics marked with an asterisk are placeholders and should be replaced with verified company figures before publishing.

Responsive eight-page B2B website built with plain HTML, CSS, and JavaScript. No build step is required.

## Run locally

Open PowerShell in the `outputs` folder and run:

```powershell
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Atlantic CRM

Open `crm.html` directly or visit:

```text
http://localhost:8000/crm.html
```

The CRM includes Dashboard, Leads, Quotations, Orders, Representatives, and Suppliers. Records are saved in the browser on the current device using local storage. Version 1 does not require a server or login.

### Install as an app

Run the local server and open `http://localhost:8000/crm.html` in Chrome or Edge. Use the **Install App** button when it appears. Installation and offline mode require `localhost` or a deployed HTTPS website; they do not work when opening the HTML file directly with a `file:///` address.

## Customize before launch

Edit `assets/app.js` to replace:

- `ATLANTIC GLOBAL` if the company name changes
- `ahmad.jaber212@hotmail.com` if the company email changes
- `+86 13160964899` and the WhatsApp link if the contact number changes

The forms currently provide an on-page demo confirmation. Connect them to Formspree, Basin, Netlify Forms, or your own API/CRM before publishing.

## Add languages

Move the visible strings in `assets/app.js` into locale objects for `en`, `pt`, `fr`, and `ar`. Set the document language for each locale and use `dir="rtl"` for Arabic. The shared page structure and responsive styles are already suitable for this approach.

## Deploy

- **Netlify:** Drag the entire `outputs` folder into Netlify Drop. No build command is needed.
- **Vercel:** Choose the `Other` framework preset, leave the build command empty, and use `outputs` as the output directory.
- **GitHub Pages:** Publish the contents of `outputs` from a branch using repository Pages settings.
- **Traditional hosting:** Upload everything inside `outputs` to the web root, commonly `public_html`.
"# atlantic-global." 
