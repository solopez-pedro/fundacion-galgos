# Deployment & Live Presentation Guide (`fundacion-galgos` · OMEGA v3.2)

## 1. Local Workflow in Termux (Lenovo Tab P11 Pro Gen 2)

Sync latest patches from Google Drive and rebuild the standalone offline bundle (`dist/index.html`) with automated QA checks:

```bash
rclone copy gdrive:fundacion-galgos/v3.2-patch /storage/emulated/0/Download/fundacion-galgos-v2 --progress && cd /storage/emulated/0/Download/fundacion-galgos-v2 && python build_portable.py
```

Preview locally over HTTP (modular ES version):
```bash
cd /storage/emulated/0/Download/fundacion-galgos-v2
python -m http.server 8000
# Open http://localhost:8000
```

Push your updated workspace back to Google Drive anytime:
```bash
termux-wake-lock && rclone copy /storage/emulated/0/Download/fundacion-galgos-v2 gdrive:fundacion-galgos --progress --transfers=4 && termux-wake-unlock
```

---

## 2. Publish Live in 30 Seconds (Netlify Drop — Free HTTPS)
1. Open [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag & drop the entire `fundacion-galgos-v2/` folder (or upload `dist/` directly, which already contains the self-contained `index.html`).
3. Share the live HTTPS URL or generate a QR code for your final slide.

## 3. Publish on GitHub Pages
1. Push `fundacion-galgos-v2/` to a GitHub repository.
2. Go to **Settings → Pages → Deploy from branch (`main` / root)**.
3. Both the modular ES app (`index.html`) and the offline bundle (`dist/index.html`) work over HTTPS with zero external dependencies.

---

## 4. Express Oral Pitch Launch (`ENG1205-5` — `< 02:00`)

Open the bundle with URL parameters to skip all live setup:
* **Full English Defense Mode:** `dist/index.html?lang=en&demo=1&pitch=thesis`
* **Donor View with Demo Member Loaded:** `dist/index.html?lang=en&demo=1`

### Live Keyboard Shortcuts (inside Pitch Mode 2.0)
* **`P`** — Toggle Executive Pitch Mode (`Donor View` ↔ `Pitch Deck`).
* **`1` / `2` / `3` / `4`** — Jump directly to *Thesis*, *Financial Simulator*, *SMART & PoC Merch*, or *Defense Room*.
* **`Space`** — Start / Pause the `02:00` countdown timer.
* **`R`** — Reset countdown to `02:00`.
* **`D`** — Load full demo state (Guardian Member with 640 pts, Demo Cart, Simulator at 210 guardians).
* **`Esc`** — Close any active modal/drawer and restore keyboard focus.
