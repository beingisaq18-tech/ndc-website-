# National Degree College website (Node.js)
No packages to install. You only need Node.js 18+ (https://nodejs.org).

## Run in VS Code
1. File > Open Folder > `ndc-website`. Open the terminal (Ctrl + `).
2. Run: `node server.js`  (Windows PowerShell with admin key: `$env:ADMIN_KEY="mysecret"; node server.js`)
3. Open http://localhost:3000
4. Enquiries from the Admissions form are saved in `data/enquiries.json`; view them at http://localhost:3000/admin.html with your admin key.

## Edit
- `data/content.json`: all text, phone, WhatsApp number (country code, no +), staff roles, bus timings, FAQ, stats, reviews.
- `public/images/`: your photos (see README.txt there).
- Leader names: add `"name":"..."` inside any item of `leaders` in content.json.

## Deploy
Any Node host (Render, Railway, a VPS). Start command: `node server.js`. Set the ADMIN_KEY environment variable. Do not use the default key.
