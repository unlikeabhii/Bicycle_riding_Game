Memory Maze — Browser Build (Phaser 3)
======================================

What's included
- index.html        -> Landing page with tutorial and Play button
- game.html         -> Phaser 3 game page (mobile-friendly)
- css/style.css     -> Styling
- js/game.js        -> Game logic (Phaser)
- netlify.toml      -> Basic Netlify configuration
- README.md         -> This file

Deploy to Netlify (recommended)
-------------------------------
Two simple ways:

A) Drag & Drop (fastest)
1. Go to https://app.netlify.com/drop
2. Drag the contents of this package (index.html, game.html, css/, js/, netlify.toml)
3. Netlify will deploy and give you a URL you can share.

B) Connect a Git repository
1. Create a new GitHub repo and push these files.
2. Connect the repo from Netlify -> New site from Git.
3. Netlify will build and publish automatically.

Using Netlify CLI (optional)
1. npm install -g netlify-cli
2. netlify deploy --prod --dir=.   (from the project root)

Notes
-----
- The game uses Phaser 3 from CDN; no build step required.
- The game is mobile-first: touch D-Pad plus keyboard arrows supported.
- You can rename the site on Netlify dashboard to a cleaner URL.

If you'd like, I can also provide a step-by-step GIF or specific commit-ready GitHub repo structure.
