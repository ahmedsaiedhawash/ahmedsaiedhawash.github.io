# Experience Card Image Specifications

This guide defines the image dimensions for the three career background images. The existing images remain unchanged for this update.

## Required image sizes

Create three WebP versions for each experience background:

| Experience | Desktop image | Tablet image | Mobile image |
|---|---|---|---|
| Ezzsteel / DRI | 2400 × 900 px | 1600 × 1000 px | 1200 × 1200 px |
| Abu Qir Petroleum / Offshore | 2400 × 900 px | 1600 × 1000 px | 1200 × 1200 px |
| IICP / Chemical Processing | 2400 × 900 px | 1600 × 1000 px | 1200 × 1200 px |

- Desktop aspect ratio: 8:3 (2.67:1), designed for the approximately 1000 × 370 px experience card.
- Tablet aspect ratio: 8:5 (1.6:1), designed for medium-width layouts.
- Mobile aspect ratio: 1:1, designed for the same-height card at narrow phone widths.
- Preferred format: WebP.
- Suggested quality: 80–85.
- Suggested file size: up to 350 KB per desktop image, 300 KB per tablet image, and 250 KB per mobile image.

## File naming

Keep the current desktop filenames and add `-tablet` and `-mobile` suffixes for the alternate variants:

- `Ahmed-Saied-Hawash_ezz-bg.webp`
- `Ahmed-Saied-Hawash_ezz-bg-tablet.webp`
- `Ahmed-Saied-Hawash_ezz-bg-mobile.webp`
- `Ahmed-Saied-Hawash_abuqir-bg.webp`
- `Ahmed-Saied-Hawash_abuqir-bg-tablet.webp`
- `Ahmed-Saied-Hawash_abuqir-bg-mobile.webp`
- `Ahmed-Saied-Hawash_iicp-bg.webp`
- `Ahmed-Saied-Hawash_iicp-bg-tablet.webp`
- `Ahmed-Saied-Hawash_iicp-bg-mobile.webp`

When the alternate files are ready, add the corresponding `bg_tablet` and `bg_mobile` values to the matching experience item in both `data-en.json` and `data-ar.json`. The renderer falls back to the desktop image when either optional value is absent.

## Composition and responsive cropping

- Keep the main subject near the centre of the frame so it remains visible after responsive cropping.
- Leave the outer 10% of each image free of important details.
- Do not bake text, labels, logos, or borders into the image; the website renders text and company logos separately.
- Use a clear industrial subject with enough visual space behind the card text.
- Export all three versions from the same source photograph and keep the subject/focal point consistent.

The desktop image is used from 900 px upward, the tablet crop from 541–899 px, and the mobile crop at 540 px and below. This keeps the composition suited to each card shape without stretching images or forcing one crop onto every device.
