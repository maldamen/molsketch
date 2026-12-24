# MolSketch & StickerLab

**Author:** Prof. Dr. Murad A. AlDamen, Department of Chemistry, School of Science, The University of Jordan, Amman, Jordan

There are two separate apps:

| App | What it does |
|---|---|
| **MolSketch** | Chemical drawing: structures, reactions, apparatus, Schlenk line, 3D, spectra, orbitals, MO diagrams. It has a **simple sticker tool**: 10,000 stickers in 13 languages, your own text stickers, and molecule stickers. |
| **StickerLab** | Separate science sticker studio: 635 designs, die-cut/holo/neon finishes, shapes, text, motion and sticker packs. |

They come in two versions:

| Version | Contents | Size |
|---|---|---|
| **Compact** | MolSketch only | ≈ 0.3 MB |
| **Expanded** | MolSketch + StickerLab (two separate apps) | ≈ 12 MB |

---

## Route A — no install at all (easiest)

Download **MolSketch-Compact** or **MolSketch-Expanded** (from the Releases page or from Actions → Artifacts) and unzip it.

- **Any computer:** double-click **`START HERE.html`** and click **Open MolSketch** or **Open StickerLab**.

- **Windows:** double-click **`Start MolSketch.bat`** (or **`Start StickerLab.bat`**). It opens in its own window using Microsoft Edge, which every Windows 10/11 PC already has. You need **no Node.js and no Python**.
- **Mac:** the first time, right-click **`Start MolSketch (Mac).command`** → *Open*.

## Route B — real .exe / .dmg apps, built in the cloud

1. Upload this folder to a GitHub repository and keep the `.github` folder. *Tip:* on a Mac the `.github` folder is hidden, so GitHub Desktop is the easiest way to upload.
2. Go to **Actions → Build MolSketch apps → Run workflow**.
3. About 8 minutes later, open the run and download from *Artifacts*:
   - **MolSketch-Compact** and **MolSketch-Expanded**: the no-install packages from Route A
   - **Apps-Windows**: `MolSketch-1.0.0-portable.exe`, `MolSketch-1.0.0-setup.exe`, `StickerLab-1.0.0-portable.exe`, `StickerLab-1.0.0-setup.exe`
   - **Apps-macOS**: `.dmg` files. **Apps-Linux**: `.AppImage` files.

For a permanent download page, create a release with a tag such as `v1.0.0` (Releases → *Draft a new release*). The workflow attaches everything to it.

## Route C — build the .exe on your own Windows PC

Double-click **`BUILD_WINDOWS.bat`**. **You don't need to install Node.js.** If Node.js is missing, the script downloads a private portable copy into a `.tools` folder (about 30 MB) and uses it only for this build. The `.exe` files appear in `dist`.

## Route D — as websites (GitHub Pages)

In **Settings → Pages → Source**, choose **GitHub Actions**, then run **Actions → Publish web version**. The site goes online with a start page that has a big button for each app:
- Start page: `https://maldamen.github.io/molsketch/`
- MolSketch: `https://maldamen.github.io/molsketch/molsketch/`
- StickerLab: `https://maldamen.github.io/molsketch/stickerlab/`

---

## Things that will happen

- **"Windows protected your PC".** This is expected, because the programs are not code-signed. Click *More info* → *Run anyway*.
- **Offline use.** Everything works offline. Only the PubChem/ChemSpider links, the NMR Suite link and the web fonts need internet.
- **Where your work is kept.** Saved work lives in that app window's storage on this computer. Use *File → Save* in MolSketch, or *Save project* in StickerLab, to keep a copy you can move.

## Folder contents

| Path | What it is |
|---|---|
| `apps/molsketch/index.html` | MolSketch (the whole program in one file) |
| `apps/stickerlab/index.html` | StickerLab (the whole program in one file) |
| `portable/` | the **START HERE** page (`portal.template.html`, `make_portal.py`), the no-install launchers (`.bat`, `.command`) and READ ME files for Compact and Expanded |
| `main.js`, `package.json`, `builder-*.json` | desktop wrapper (Electron) and build settings for each app |
| `build/icon.*` | app icon |
| `.github/workflows/` | cloud builds and GitHub Pages |
| `BUILD_WINDOWS.bat` | local Windows build (fetches its own Node.js) |
| `src/` | source of MolSketch's newest modules, and `build2.py` |
