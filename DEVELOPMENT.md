# Development

The site is one static page. For editing, the page is split into sections.
GitHub Pages still serves the single built `index.html`.

## Layout

    src/head.html        Shell: <head>, top nav, sidebar, opening <main>
    src/pages/<id>.html  One file per page section (landing, atlas, ...)
    src/foot.html        Footer, scripts, closing tags
    src/order.txt        Section order used when building
    build.py             Stitches src/ into index.html
    index.html           Built output. This is what GitHub Pages serves.
    style.css, script.js Unchanged, edited directly.

## Workflow

1. Edit a file under `src/` (e.g. `src/pages/atlas.html`).
2. Run the build:

       python3 build.py

3. Commit the changed `src/` files AND the rebuilt `index.html`, then push.

`index.html` is generated. Do not hand-edit it; edit the matching `src/`
file and rebuild, or your change is overwritten on the next build.

## Add a new section

1. Create `src/pages/<id>.html` with a `<div class="pg" id="pg-<id>">...</div>`.
2. Add `<id>` to `src/order.txt` where it should appear.
3. Add a nav/sidebar link in `src/head.html` calling `go('<id>')`.
4. Run `python3 build.py`.
