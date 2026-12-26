---
id: egs-rw24-picture
name: "EGS RW24 picture (boot logo)"
also_known_as: ["RW24"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: ["Viona Development"]
first_released: "<=1995"
date_basis: "sourced limit: the converter QRT2RW24"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# EGS RW24 picture (boot logo)

The picture that some graphics cards of the Amiga showed while the machine started. The cards worked with EGS (Enhanced Graphics System), a graphics system by Viona Development. The picture has 24-bit colour.

## How to recognise it

The file begins with the four letters `RW24`. It has no ending: it is simply called `bootlogo` and lies in the folder `EGS:Monitors`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Drivers of the Piccolo and Piccolo SD64 cards, up to version 7.1 | load the picture and show it |
| EGS (Amiga), versions 6.2 and 7 | shows the picture at the start. The size of the screen for it is set in EGS-DisplayAdjust or EGS-Tweaker |
| QRT2RW24 (Amiga) | writes the file from pictures of the ray tracers QRT and DKB |

## Documentation

No description was found.

- [QRT2RW24](https://aminet.net/package/gfx/conv/QRT2RW24) at Aminet: what the file is for
- [EGS_R3Logo](https://aminet.net/package/driver/video/EGS_R3Logo) at Aminet: a ready logo, with a readme that says how large it is and how to install it

## Samples

- [EGS_R3Logo](https://aminet.net/package/driver/video/EGS_R3Logo) (1995): the logo `BOOTLOGO` (640 x 480, 1,228,808 bytes), drawn with the ray tracer Real 3D, and `Thumbnail.jpg`, a JPEG of it with 160 x 120 pixels
- [EGSBootLogo](https://aminet.net/package/pix/boot/EGSBootLogo) (1995): another logo (`bootlogo`, 1,101,108 bytes) for EGS 6.2 or 7, with a guide. This package was not unpacked

## Original software

- EGS 7.1 (1995) at Aminet, without the drivers for the cards: [disk 1](https://aminet.net/package/driver/video/egs71-disk1), [disk 2](https://aminet.net/package/driver/video/egs71-disk2), [disk 3](https://aminet.net/package/driver/video/egs71-disk3), [disk 4](https://aminet.net/package/driver/video/egs71-disk4)
- [EGS II demo](https://aminet.net/package/driver/video/egsdemo) (1993) at Aminet, which runs on the ordinary Amiga screen
- [QRT2RW24 1.0](https://aminet.net/package/gfx/conv/QRT2RW24) (1995) at Aminet

Of these, nothing was unpacked for this page. Only the package EGS_R3Logo was.

## Related formats

- [QRT Ray Tracer bitmap](../q/qrt-ray-tracer-bitmap.md): the pictures from which QRT2RW24 starts
- [EGS-SpectraPaint stencil and palette](../s/spectrapaint-stencil.md): another file of the same graphics system

## Technical specification

No description was found. The logo in EGS_R3Logo shows this start:

| Offset | Bytes | What it is |
|---|---|---|
| 0 | `52 57 32 34` | the letters `RW24` |
| 4 | `02 80` | 640, the width that the readme gives, high byte first |
| 6 | `01 E0` | 480, the height |
| 8 | `56 58 54 00` ... | the picture |

The rest of the file is 640 x 480 x 4 bytes long, so a pixel takes 4 bytes and nothing is packed.

## Open questions and notes

- Which of the 4 bytes of a pixel is red, green and blue isn't told. The small JPEG in the package shows the same picture and can settle it

## Sources

- Date: [QRT2RW24](https://aminet.net/package/gfx/conv/QRT2RW24), whose files are dated April 1995
- Developer of EGS: [EGS 7.1, disk 1](https://aminet.net/package/driver/video/egs71-disk1)
- [EGS_R3Logo](https://aminet.net/package/driver/video/EGS_R3Logo)
