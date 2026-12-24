#!/usr/bin/env node
/*
  Builds a ready-to-use folder of the apps, with a START HERE page and double-click launchers.

  usage: node portable/make_package.js <compact|expanded> <output folder> [package|site|artifact]

    compact   MolSketch only
    expanded  MolSketch, CIF Figure Studio, Molecule Studio, Molecular Studio and StickerLab

    package   (default) a folder to unzip and use: START HERE.html, launchers, READ ME, one folder per app
    site      a website for GitHub Pages: index.html start page + one folder per app
    artifact  only START HERE.html, whose buttons open the apps' claude.ai artifacts
*/
const fs = require('fs'), path = require('path');
const [edition = 'expanded', out = 'out', mode = 'package'] = process.argv.slice(2);
const root = path.join(__dirname, '..');
const all = JSON.parse(fs.readFileSync(path.join(__dirname, 'apps.json'), 'utf8'));
const apps = edition === 'compact' ? all.filter(a => a.compact) : all;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const CREDIT = 'Prof. Dr. Murad A. AlDamen - Department of Chemistry, School of Science, The University of Jordan, Amman, Jordan';

fs.mkdirSync(out, { recursive: true });
const write = (rel, text, opts = {}) => {
  const p = path.join(out, rel); fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, opts.crlf ? text.replace(/\r?\n/g, '\r\n') : text);
  if (opts.exec) fs.chmodSync(p, 0o755);
};

/* ---- start page ---- */
const link = a => mode === 'artifact' ? a.url : mode === 'site' ? a.id + '/' : a.id + '/index.html';
const card = a => `
    <a class="cv-app" href="${esc(link(a))}" style="--c:${a.c};--c2:${a.c2}"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${a.icon}</svg></i><b>${esc(a.name)}</b><span>${esc(a.desc)}</span><span class="cv-btn">Enter ${esc(a.name)} →</span></a>`;
const many = apps.length > 1;
let page = fs.readFileSync(path.join(__dirname, 'portal.template.html'), 'utf8')
  .replace('{TITLE}', many ? 'MolSketch Chemistry Suite' : 'MolSketch')
  .replace('{AMP}', many ? `Chemistry Suite · ${apps.length} apps` : '')
  .replace('{SUB}', many
    ? 'Draw structures, make crystal-structure figures, render molecules in 3D and turn chemistry into stickers. Every app runs in the browser.'
    : 'Draw a structure, see it in 3D, set up the bench and read your lab images. One chemistry workbench in the browser.')
  .replace('{APPS}', apps.map(card).join('') + '\n  ');
if (!many) page = page.replace('<span class="cv-amp"></span>', '');
write(mode === 'site' ? 'index.html' : 'START HERE.html', page);
if (mode === 'artifact') { console.log('start page for artifacts written'); process.exit(0); }

/* ---- the apps themselves ---- */
for (const a of apps) {
  const src = path.join(root, 'apps', a.id, 'index.html');
  fs.mkdirSync(path.join(out, a.id), { recursive: true });
  fs.copyFileSync(src, path.join(out, a.id, 'index.html'));
}
if (mode === 'site') { console.log(`website with ${apps.length} app(s) written to ${out}`); process.exit(0); }

/* ---- launchers: open in an app window with Edge (built into Windows) or Chrome ---- */
const bat = (target, name, prof) => `@echo off
rem Opens ${name} in its own app window. Nothing to install: uses Microsoft Edge (built into Windows) or Chrome.
set "APP=%~dp0${target.replace(/\//g, '\\')}"
set "URL=file:///%APP:\\=/%"
set "PROFILE=%LOCALAPPDATA%\\${prof}"
for %%E in ("%ProgramFiles(x86)%\\Microsoft\\Edge\\Application\\msedge.exe" "%ProgramFiles%\\Microsoft\\Edge\\Application\\msedge.exe" "%ProgramFiles%\\Google\\Chrome\\Application\\chrome.exe" "%ProgramFiles(x86)%\\Google\\Chrome\\Application\\chrome.exe" "%LOCALAPPDATA%\\Google\\Chrome\\Application\\chrome.exe") do (
    if exist %%E (
        start "" %%E --app="%URL%" --user-data-dir="%PROFILE%" --window-size=1500,950 --no-first-run --no-default-browser-check
        exit /b 0
    )
)
start "" "%APP%"
`;
const cmd = (target, name, prof) => `#!/bin/bash
# Opens ${name} in its own app window (Chrome or Edge); otherwise in your default browser.
cd "$(dirname "$0")"
APP="$PWD/${target}"
PROFILE="$HOME/Library/Application Support/${prof}"
if [ -d "/Applications/Google Chrome.app" ]; then
  open -na "Google Chrome" --args --app="file://$APP" --user-data-dir="$PROFILE" --no-first-run
elif [ -d "/Applications/Microsoft Edge.app" ]; then
  open -na "Microsoft Edge" --args --app="file://$APP" --user-data-dir="$PROFILE" --no-first-run
else
  open "$APP"
fi
`;
// one shared browser profile, so every app keeps its saved work between launches
const prof = 'MolSketch-Suite';
if (many) {
  write('Start (all apps).bat', bat('START HERE.html', 'the start page', prof), { crlf: true });
  write('Start (all apps) - Mac.command', cmd('START HERE.html', 'the start page', prof), { exec: true });
}
for (const a of apps) {
  write(`Start ${a.name}.bat`, bat(`${a.id}/index.html`, a.name, prof), { crlf: true });
  write(`Start ${a.name} - Mac.command`, cmd(`${a.id}/index.html`, a.name, prof), { exec: true });
}

/* ---- READ ME ---- */
const list = apps.map(a => `  ${a.name.padEnd(18)} ${a.desc}`).join('\n');
write('READ ME.txt', `MolSketch ${edition === 'compact' ? 'Compact' : 'Expanded (Chemistry Suite)'}
${CREDIT}

WHAT IS INSIDE
${list}

HOW TO START  (nothing to install - no Node.js, no Python)
  Easiest: unzip, then double-click "START HERE.html" and click the app you want.
  Windows: double-click "Start <app>.bat"${many ? ' or "Start (all apps).bat"' : ''} to open it in its own window
           (uses Microsoft Edge, which every Windows 10/11 PC has).
  Mac:     the first time, right-click "Start <app> - Mac.command" -> Open.

NOTES
  - Unzip before starting. Running from inside the zip will not work.
  - Your work is kept in the app window's own storage on this computer. Use each app's
    Save or Export to keep a copy you can move to another computer.
  - MolSketch and StickerLab work offline. The other studios load their 3D/chemistry
    libraries from the internet the first time you open them.
  - If Windows shows "Windows protected your PC", click More info -> Run anyway.
`, { crlf: true });
console.log(`${edition} package with ${apps.length} app(s) written to ${out}`);
