---
id: egs-rw24-picture
name: "EGS RW24 picture (boot logo)"
also_known_as: ["RW24"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: []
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
needs: ["developer", "extension", "reverse engineering"]
---

# EGS RW24 picture (boot logo)

The picture that some graphics cards of the Amiga showed while the machine started. The cards worked with EGS, a graphics system of its own. The picture has 24-bit colour.

## How to recognise it

No mark is known. The file is simply called `bootlogo`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Drivers of the Piccolo and Piccolo SD64 cards, up to version 7.1 | load the picture and show it |
| QRT2RW24 (Amiga) | writes the file from pictures of the ray tracers QRT and DKB |

## Documentation

No description was found.

- [QRT2RW24](https://aminet.net/package/gfx/conv/QRT2RW24) at Aminet: what the file is for
- [EGS_R3Logo](https://aminet.net/package/driver/video/EGS_R3Logo) at Aminet: a ready logo, and the list of files

## Samples

- [EGS_R3Logo](https://aminet.net/package/driver/video/EGS_R3Logo) (1995): a logo that was made with a ray tracer, with a small JPEG of the same picture

## Original software

- [QRT2RW24 1.0](https://aminet.net/package/gfx/conv/QRT2RW24) (1995) at Aminet

The packages were not unpacked for this page.

## Related formats

- [QRT Ray Tracer bitmap](../q/qrt-ray-tracer-bitmap.md): the pictures from which QRT2RW24 starts
- [EGS-SpectraPaint stencil and palette](../s/spectrapaint-stencil.md): another file of the same graphics system

## Technical specification

The logo in EGS_R3Logo is 1,228,808 bytes long. That is 640 x 480 x 4 + 8. So the file is most likely a head of 8 bytes, perhaps with width and height, and then 4 bytes for each pixel without packing. This comes from the size alone and wasn't checked in the file.

## Open questions and notes

- Check the head of 8 bytes and the order of the colours in the logo of EGS_R3Logo

## Sources

- Date: [QRT2RW24](https://aminet.net/package/gfx/conv/QRT2RW24), whose files are dated April 1995
- [EGS_R3Logo](https://aminet.net/package/driver/video/EGS_R3Logo)
