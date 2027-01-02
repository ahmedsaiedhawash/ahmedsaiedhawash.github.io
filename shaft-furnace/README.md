# MIDREX Shaft Furnace

This folder contains the complete, independent Shaft Furnace illustration used in the Ezzsteel hero scene.

## Files

- `shaft-furnace.svg` — the editable vector drawing. Open this file directly in Inkscape to adjust the furnace body, feed bin, process pipes, gas headers, labels, and internal equipment.
- `shaft-furnace.css` — all furnace-specific styling, responsive sizing, particle effects, and CSS animations.
- `shaft-furnace.js` — a small loader that fetches the SVG and inserts it into the existing hero scene. It does not contain the drawing geometry.

## Editing the drawing in Inkscape

1. Open `shaft-furnace.svg` in Inkscape.
2. Use the Select tool to move or resize existing parts. Use the Bezier tool to edit or add paths and pipes.
3. Preserve the root `viewBox` and the CSS class names on elements (for example, `shaft-top-gas-collector` and `shaft-process-pipe`). These classes connect the drawing to its colors and animations.
4. Save as **Plain SVG** or regular SVG, keeping the same filename.
5. Preview the website in a browser. Inkscape does not preview all browser CSS/SMIL animations exactly as the website does.

## Editing dimensions and animation

- Change the vector geometry and SVG coordinates in `shaft-furnace.svg`.
- Change colors, line thickness, responsive sizes, timing, and CSS keyframes in `shaft-furnace.css`.
- Keep `shaft-furnace.js` as the loader unless the loading behavior itself needs to change.

## Local preview

Run the website through a local HTTP server (not by opening `index.html` as a `file://` URL), because the SVG is loaded with `fetch()`. From the repository root, for example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

Make changes on a separate Git branch and run the repository validation before merging.
