# Experience Card Image Specifications

This guide defines one consistent square background image for each career experience. The mobile card design remains unchanged; on desktop and tablet, the same image is displayed as a square visual panel beside the experience information.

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
- Use one image per experience across desktop, tablet, and mobile. Do not create separate device-specific crops unless a future design review specifically requires them.

## File names

Keep the existing filenames:

- `Ahmed-Saied-Hawash_ezz-bg.webp`
- `Ahmed-Saied-Hawash_abuqir-bg.webp`
- `Ahmed-Saied-Hawash_iicp-bg.webp`

The renderer continues to support optional `bg_tablet` and `bg_mobile` values for backward compatibility, but they are not required for this design.

## Composition

- Prepare a true square crop (1:1), not a wide image placed inside a square frame.
- Keep the main industrial subject near the centre, with a little breathing room around it.
- Keep the outer 10% free of essential details because the desktop card uses a subtle border and the mobile layout crops the image to fill the existing card background.
- Avoid text, logos, watermarks, labels, and borders baked into the photograph; the site adds company logos and text separately.
- Prefer genuine industrial photography: DRI/steelmaking for Ezzsteel, offshore production facilities for Abu Qir, and chemical processing equipment for IICP.

## On-screen presentation

- Desktop and tablet (769 px and wider): square image panel beside the information and technical visual effects. Its displayed size scales with the card width while preserving a 1:1 ratio.
- Mobile (768 px and below): keep the current full-card background treatment and existing text placement. No mobile layout or interaction change is included in this update.
- Keep all experience cards at the same 370 px height and preserve the existing details dialog.

