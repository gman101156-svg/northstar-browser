# Secure Browser — starter project

This project contains:
- `website/`: a responsive product landing page.
- `browser/`: an Electron desktop-browser MVP.

## Important
This is an original starter inspired by the feature set of Navibridge, not a copy of its branding, logo, or source code.

The browser MVP includes navigation, search, back/forward/reload, HTTPS upgrades, basic request blocking, and a simple optional domain blocklist. It is not yet a production-grade privacy browser. The sample filter list is intentionally small; add and maintain reputable lists before public release.

The browser does not extract, export, or reuse authentication cookies or session tokens.

## Requirements
- Node.js 20 or later
- npm
- Windows, macOS, or Linux for building/running the Electron app

An iPad can edit the files and manage the GitHub repository, but Electron desktop builds must be run on a supported desktop or CI runner.

## Run the website
Open `website/index.html` in a browser, or deploy the `website` folder to Cloudflare Pages.

## Run the desktop browser
```bash
cd browser
npm install
npm start
```

## Build installers
```bash
npm run dist
```
Builds are platform-dependent. For reliable Windows/macOS/Linux releases, use GitHub Actions runners for each target platform.

## First development milestones
1. Replace the product name, logo, email, and links.
2. Test normal navigation and HTTPS-only sites.
3. Expand and validate filter lists.
4. Add persistent settings, bookmarks, tabs, download controls, and private windows.
5. Add automated security tests and code signing before distributing installers.
