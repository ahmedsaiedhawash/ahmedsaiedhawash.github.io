# Experience Card Image Specifications

Each experience uses exactly one square image file across desktop, tablet, and mobile. Upload one image per experience only; the website automatically adapts its presentation to the current screen size.

## Required image size

Create one WebP image for each experience:

| Experience | Required image size | Aspect ratio |
|---|---:|---:|
| Ezzsteel / DRI | 1600 × 1600 px | 1:1 |
| Abu Qir Petroleum / Offshore | 1600 × 1600 px | 1:1 |
| IICP / Chemical Processing | 1600 × 1600 px | 1:1 |

- Format: WebP.
- Quality: 80–85.
- Recommended maximum file size: 350 KB per image.
- Do not prepare separate desktop, tablet, or mobile versions.

## Exact file names

Upload only these three files into the repository's `images/` folder:

- `Ahmed-Saied-Hawash_ezz-bg.webp`
- `Ahmed-Saied-Hawash_abuqir-bg.webp`
- `Ahmed-Saied-Hawash_iicp-bg.webp`

The same filename is used by both the English and Arabic pages through the shared career data. Each experience item uses only its `bg` field as the single image source.

## How the website displays the image

- Desktop and tablet (769 px and wider): the square image is displayed in a dedicated square panel beside the experience details.
- Mobile (768 px and below): the existing mobile card layout is preserved and uses the exact same image as its card background.
- Responsive CSS changes only the image's display size, placement, and crop. It does not request or require another image file.
- The image is never stretched out of its proportions; `background-size: cover` fills its assigned image area while maintaining the source aspect ratio.

## Composition

- Prepare a true square crop (1:1), not a wide image placed inside a square canvas with empty margins.
- Keep the main industrial subject near the centre, with a little breathing room around it.
- Leave the outer 10% free of essential details because the mobile layout crops the square image to fill the card background.
- Avoid text, logos, watermarks, labels, and borders baked into the photograph; the site renders the company logo and text separately.
- Prefer genuine industrial photography: DRI/steelmaking for Ezzsteel, offshore production facilities for Abu Qir, and chemical processing equipment for IICP.


## Company logo placement

Company marks are separate files referenced by the experience records in `data-en.json` and `data-ar.json`; they must not be baked into the square background photographs. The shared `.company-logo` style keeps each mark visually separated from the card's inline edge with a 12 px logical-end inset. The inset follows the page direction automatically: left-to-right on the English page and right-to-left on the Arabic page. This spacing is a layout rule, so do not add extra image versions for different languages or screen sizes.
