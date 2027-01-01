# Experience Card Image Specifications

This guide defines the image dimensions for the three career background images. The existing images remain unchanged for this update.

## Required image sizes

Create two WebP versions for each experience background:

| Experience | Desktop image | Mobile image |
|---|---|---|
| Ezzsteel / DRI | 2400 × 900 px | 1200 × 1200 px |
| Abu Qir Petroleum / Offshore | 2400 × 900 px | 1200 × 1200 px |
| IICP / Chemical Processing | 2400 × 900 px | 1200 × 1200 px |

- Desktop aspect ratio: 8:3 (2.67:1), designed for the approximately 1000 × 370 px experience card.
- Mobile aspect ratio: 1:1, designed for the same-height card at narrow screen widths.
- Preferred format: WebP.
- Suggested quality: 80–85.
- Suggested file size: up to 350 KB per desktop image and 250 KB per mobile image.

## File naming

Keep the current desktop filenames and use a `-mobile` suffix for mobile variants:

- `Ahmed-Saied-Hawash_ezz-bg.webp`
- `Ahmed-Saied-Hawash_ezz-bg-mobile.webp`
- `Ahmed-Saied-Hawash_abuqir-bg.webp`
- `Ahmed-Saied-Hawash_abuqir-bg-mobile.webp`
- `Ahmed-Saied-Hawash_iicp-bg.webp`
- `Ahmed-Saied-Hawash_iicp-bg-mobile.webp`

When the mobile files are ready, add the corresponding `bg_mobile` value to the matching experience item in both `data-en.json` and `data-ar.json`. The renderer already falls back to the desktop image when `bg_mobile` is absent.

## Composition and responsive cropping

- Keep the main subject near the centre of the frame so it remains visible after responsive cropping.
- Leave the outer 10% of each image free of important details.
- Do not bake text, labels, logos, or borders into the image; the website renders text and company logos separately.
- Use a clear industrial subject with enough visual space behind the card text.
- Export both versions from the same source photograph and keep the subject/focal point consistent.

The desktop and mobile variants are selected by a CSS breakpoint at 768 px, so the two formats do not compete or distort each other on tablets and phones.
