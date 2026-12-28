---
id: beat-down-stx
name: "Beat Down STX texture (RenderWare image)"
also_known_as: ["STX"]
kinds: ["raster", "texture"]
extensions: ["stx", "bin"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2005"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Beat Down STX texture (RenderWare image)

Textures of the PlayStation 2 game Beat Down: Fists of Vengeance. The block numbers are those of the plain image that Criterion's RenderWare library writes.

## How to recognise it

The file starts with the number 24 (`18 00 00 00`). The number at offset 12 is 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows all pixel sizes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XeNTaX wiki backup, page "Beat Down: Fists of Vengeance STX"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml): a table of the header
- [Game Extractor, `Viewer_XAF_XAF_STX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_XAF_XAF_STX.java): header, pixels and palettes
- [librw, `rwbase.h`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/rwbase.h): the list of RenderWare's block numbers, with 0x18 for an image and 0x01 for a struct; a few commits of this repository (3 of 300) are marked as written with Claude

## Samples

None recorded yet.

## Original software

- [Beat Down: Fists of Vengeance, test version of 11 May 2005](https://archive.org/details/BeatDownFistsofVengeanceMay112005prototype) (PlayStation 2): the version for the E3 fair, by the note on the item

## Related formats

- [RenderWare TXD](../r/renderware-txd.md): RenderWare's format for finished textures
- [Data Stitch STX embroidery](../d/data-stitch-stx-embroidery.md): another format with this ending

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | 0x18, the block "image" |
| 4 | length of the block, without these 12 bytes |
| 8 | version stamp of the library |
| 12 | 1, the block "struct" |
| 16 | 16, its length |
| 20 | version stamp |
| 24 | width |
| 28 | height |
| 32 | bits per pixel: 4, 8 or 32 |
| 36 | bytes per row |
| 40 | pixels, top row first |

- 32 bits: red, green, blue, opacity
- 8 bits: one byte per pixel; 256 colours of four bytes (red, green, blue, opacity) follow the pixels
- 4 bits: also one byte per pixel; 16 colours follow the pixels

## Open questions and notes

- The version stamp is `FF FF 03 18` in Game Extractor's notes and `FF FF 03 08` on the wiki. Files may have either.
- The wiki calls the number at 32 "bytes per pixel". Its values are bits.
- Neither source mentions RenderWare. The link is made here from the block numbers, their order and the stamp.

## Sources

- Date, as a limit: [Wikipedia](https://en.wikipedia.org/wiki/Beat_Down:_Fists_of_Vengeance), the game came out in August 2005
- [XeNTaX wiki backup, page "Beat Down: Fists of Vengeance STX"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml)
- [Game Extractor, `Viewer_XAF_XAF_STX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_XAF_XAF_STX.java)
- [librw, `rwbase.h`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/rwbase.h)
