# OpenGroup Incident Registry Dashboard

A **premium, modern web dashboard** built with vanilla HTML, CSS, and JavaScript to interact with a smart‑contract‑based incident registry on Polygon Amoy.

## Features
- **Stamp**, **Assign Vendor**, **Resolve**, and **Audit** portals.
- Real‑time logs rendered with clickable transaction hashes on Polygonscan.
- **Simulator mode** for rapid testing without a wallet.
- Full **Web3 integration** using MetaMask (contract calls with gas overrides).
- **Supabase** backend for incident persistence and event history.
- Responsive, glass‑morphic UI with dark‑mode support.

## Getting Started
1. Open `index.html` in a browser.
2. Click **Connect Wallet** to switch to live Web3 mode, or stay in **Simulator** mode.
3. Use the sidebar to navigate between portals.
4. All actions persist to Supabase – the project URL and anon key are already configured in `app.js`.

## Development
```bash
# Install a simple HTTP server (optional)
python -m http.server 8080   # then browse to http://localhost:8080
```
The dashboard works without any build step – just edit the HTML/JS/CSS files.

## License
MIT – feel free to fork, modify, and deploy.
