# Development

The site is served by GitHub Pages as a single static `index.html`, built from
separate modular HTML files under `src/`.

## Project Structure

```text
arikizui-lab/
├── .nojekyll                      # Disables Jekyll on GitHub Pages
├── README.md                      # Repository overview
├── DEVELOPMENT.md                 # This guide
├── build.py                       # Stitches src/ -> index.html (+ validation)
├── index.html                     # Generated output served by GitHub Pages
├── style.css                      # Site stylesheet
├── projects.js                    # Project status data and renderer
├── script.js                      # Routing, search, theme, animations
├── images/                        # Media assets (including images/Arc/)
└── src/
    ├── index.template.html        # Master assembly skeleton (@include / @pages)
    ├── manifest.json              # Ordered registry of all page modules
    ├── layout/                    # Separated reusable shell HTML partials
    │   ├── head.html              # <!DOCTYPE>, <head>, meta/OG tags, CSS, <body>
    │   ├── overlays.html          # Scroll progress bar & ant-colony canvas
    │   ├── header.html            # Top nav bar, dropdowns, search, toggles
    │   ├── sidebar.html           # Left collapsible sidebar navigation
    │   ├── back-to-top.html       # Floating back-to-top button
    │   ├── footer.html            # Site footer
    │   └── scripts.html           # Vendor + local scripts, </body></html>
    └── pages/                     # Every page section as its own HTML file
        ├── core/                  # landing, home, quickstart, projects, demos, about
        ├── ecosystem/             # sightrag, sonarwise, docqwise, wavqwise,
        │                          # adaptive, llmevalkit, antguard
        ├── runtime/               # antstudio, arikizu
<<<<<<< HEAD
        ├── spatial/               # spatial, atlas, wildfire, ahifa3d, materialpbr, lidar
=======
<<<<<<< HEAD
        ├── spatial/               # spatial, atlas, wildfire, ahifa3d, materialpbr, lidar
=======
        ├── spatial/               # spatial, atlas, wildfire, ahifa3d, materialpbr
>>>>>>> 31f698906e6061e598e4a5df12f1f939f578db91
>>>>>>> f6b37e3724bf1a66d18c0e36ea0a543055751e98
        └── research/              # publications, ideatopoc
```

## Workflow

1. Edit the matching HTML file under `src/layout/` or `src/pages/<group>/`.
2. Rebuild `index.html`:

   ```bash
   python build.py
   ```

3. Verify everything is in sync:

   ```bash
   python build.py --check
   ```

4. Commit the updated `src/` files and the rebuilt `index.html`.

`index.html` is generated. Always edit the matching file under `src/` and
rebuild, or your changes will be overwritten on the next build.

## Useful Commands

```bash
python build.py          # Validate src/ and rebuild index.html
python build.py --check  # Fail if index.html is out of sync with src/
python build.py --list   # Show all registered pages grouped by domain
```

## Add a New Page

1. Create `src/pages/<group>/<id>.html` containing `<div class="pg" id="pg-<id>" data-lib="...">...</div>`.
2. Register it in `src/manifest.json` where it should appear in `<main>`.
3. Add navigation links in `src/layout/header.html` and/or `src/layout/sidebar.html` calling `go('<id>')`.
4. Add a search entry in `script.js` (`SI` array) if it should appear in search.
5. Run `python build.py`.
