---
id: arvis-hip-lop
name: "ArVis HIP and LOP sprites"
also_known_as: ["ArVis 15-bit picture"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["ArVis Multimedia"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# ArVis HIP and LOP sprites

A picture with 15 bits per pixel that is split over two ordinary RISC OS [sprites](../a/acorn-sprite.md) by the software of ArVis Multimedia. One sprite lies in a folder `HIP`, the other under the same name in a folder `LOP`.

## How to recognise it

Both files have the file type of sprites, &FF9. Only the folder names show that they belong together.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | joins the two sprites into one picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the folders, the size and the number of bits

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Acorn Sprite](../a/acorn-sprite.md)

## Technical specification

Each of the two files is a sprite file with 256 colours. The picture has 640 × 256 pixels, and a pixel is drawn half as wide as it is high. Red, green and blue have 5 bits each. The two bytes for one pixel, one from each sprite, together hold these 15 bits; the sixteenth has no use. The data is not packed.

Which bits lie in which sprite is not described. The names suggest a high and a low part.

## Open questions and notes

- The document doesn't say "256 colours" for the sprites; it follows from 16 bits per pixel in two sprites.

## Sources

- Date: no source
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
