# JOMolStudio — MolSketch Chemistry Suite

**Author:** Prof. Dr. Murad A. AlDamen, Department of Chemistry, School of Science, The University of Jordan, Amman, Jordan

Six chemistry and data apps that run in the browser. Each one is a single HTML file, so nothing needs to be installed.

| App | What it does |
|---|---|
| **MolSketch** | Chemical drawing: structures, reactions, apparatus, Schlenk line, 3D, spectra, orbitals and MO diagrams. Includes a simple sticker tool with 10,000 stickers in 13 languages. |
| **Figuring Crystal Studio** | Beautiful crystal structures from CIF, SHELX, MOL, PDB or ChemDraw files, with CrystalMaker-style models and Mercury-grade tools: packing, contacts, H-bonds, π···π, planes, hkl, voids and powder XRD. It also has 54 creative themes and a graphical-abstract composer.
| **Molecule Studio** | Cinematic 3D molecules from XYZ, CIF, PDB, MOL or cube files, with a model builder, styles, themes, a morpher, analysis and showcase movies. |
| **Molecular Studio** | A simple, quick tool: turns a picture of a structure, a name or a SMILES into a model with its properties, in 2D and 3D. |
| **Plot Studio** | Origin-style data analysis and graphing in seven linked parts: Sheets, Lab fitting, Notebook, Studio figures, Math, a calculator and the Classic view, all working on one shared project. It opens Origin `.opj`/`.opju`, Excel, CSV, HDF5, netCDF and FITS files. |
| **StickerLab** | A science sticker studio with 635 designs, holo and neon finishes, shapes, text, motion and sticker packs. |

The suite comes in two versions:

| Version | Contents |
|---|---|
| **Compact** | MolSketch only (≈ 0.3 MB) |
| **Expanded** | all six apps, with a **START HERE** page to choose between them (≈ 19 MB) |

---

## Route A — no install at all (easiest)

Download **MolSketch-Compact** or **MolSketch-Expanded** (from *Releases*, or *Actions → latest run → Artifacts*) and unzip it.

- **Any computer:** double-click **`START HERE.html`** and click the app you want.
- **Windows:** double-click **`Start <app>.bat`**, or **`Start (all apps).bat`**. The app opens in its own window using Microsoft Edge, which every Windows 10/11 PC has. **You need no Node.js and no Python.**
- **Mac:** the first time, right-click **`Start <app> - Mac.command`** → *Open*.

## Route B — real desktop apps, built in the cloud

Go to **Actions → Build MolSketch apps → Run workflow**. About 8 minutes later, open the run and download from *Artifacts*:
- **Apps-Windows** contains `MolSketch` (Compact) and `MolSketch Chemistry Suite` (Expanded), each as a `-portable.exe` (runs without installing) and a `-setup.exe` (installer).
  - The Suite opens on the start page. Use **Go → Start page** (Ctrl+Shift+H) or **Back** (Alt+←) to switch apps.
- **Apps-macOS** contains `.dmg` files, and **Apps-Linux** contains `.AppImage` files.
- **MolSketch-Compact** and **MolSketch-Expanded** are the no-install packages from Route A.

For a permanent download page, go to *Releases → Draft a new release* and create a tag such as `v1.0.0`. The workflow attaches everything to that release.

## Route C — build the .exe on your own Windows PC

Double-click **`BUILD_WINDOWS.bat`**. **You don't need to install Node.js.** If it's missing, the script downloads a private portable copy into `.tools` (about 30 MB) and uses it only for this build. The finished `.exe` files are in `dist`.

## Route D — the website

The site is live at **https://maldamen.github.io/molsketch/**, with the start page and every app under it (`…/molsketch/`, `…/figuring-crystal-studio/`, `…/molecule-studio/`, `…/molecular-studio/`, `…/plot-studio/`, `…/stickerlab/`).

It updates by itself: any change to `apps/` or `portable/` rebuilds it and pushes it to the `gh-pages` branch. To refresh it by hand, run **Actions → Publish web version**.

---

## Things that will happen

- **"Windows protected your PC".** The programs are not code-signed. Click *More info* → *Run anyway*.
- **Offline.** MolSketch and StickerLab work completely offline. Figuring Crystal Studio, Molecule Studio, Molecular Studio and Plot Studio may load some libraries from the internet the first time they open.
- **Saving your work.** Work is kept in the app window's storage on that computer. Use each app's Save or Export to keep a copy you can move to another computer.

## Adding or updating an app

1. Put the app's HTML at `apps/<id>/index.html`. An app can have several files (like Plot Studio); the whole folder is copied.
2. Add an entry to `portable/apps.json` with its id, name, description, colours and icon. Set `"compact": true` to include it in the Compact version as well.
3. Push the change. The start page, packages, desktop apps and website are rebuilt from these two places.

## Folder contents

| Path | What it is |
|---|---|
| `apps/<id>/index.html` | the apps, one file each |
| `portable/apps.json` | the list of apps shown on the start page and included in each version |
| `portable/make_package.js` | builds the Compact and Expanded folders, the website and the start page |
| `portable/portal.template.html` | the START HERE page design (MolSketch cover style) |
| `main.js`, `package.json`, `builder-compact.json`, `builder-suite.json` | desktop wrapper (Electron) and its build settings |
| `build/icon.*` | app icon |
| `.github/workflows/` | cloud builds and GitHub Pages |
| `BUILD_WINDOWS.bat` | local Windows build (fetches its own Node.js) |
| `src/` | source of MolSketch's newest modules, and `build2.py` |
