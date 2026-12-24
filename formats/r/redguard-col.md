---
id: redguard-col
name: "Redguard palette (COL)"
also_known_as: ["The Elder Scrolls Adventures: Redguard palette"]
kinds: ["raster"]
extensions: ["col"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Redguard palette (COL)

The 256 colours of a level in the game Redguard. Textures and models hold only colour numbers, so the same model looks different with another file.

## How to recognise it

776 bytes long. The first number is 776 (4 bytes), the second 0xB123 (2 bytes), both with the low byte first.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [redguard-preservation](https://github.com/michidk/redguard-preservation/blob/b1c4320a71a8ce021d78312de93f1445d7a2d9ac/src/import/palette.rs) (Rust, its folder has instructions for AI tools) | uses it for the colours when it turns models and textures of the game into usual formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Redguard Preservation Docs, [COL Palette File Format](https://michidk.github.io/redguard-preservation/formats/COL.html)
- openscrolls, [COL files](https://github.com/tamentis/openscrolls/blob/d26036e7947982d39c5143cc5096f15c45adea55/doc/andux/col.html), a description by Andux of the same file in Daggerfall

## Samples

None recorded yet.

## Original software

- The Elder Scrolls Adventures: Redguard

## Related formats

- [Daggerfall palettes (PAL, COL)](../d/daggerfall-palette.md), the same file in an earlier game
- [Bethesda BSI texture](../b/bethesda-bsi-texture.md), textures of the game
- [Redguard font (FNT)](../r/redguard-font.md) and [GXA (Bethesda Softworks)](../g/gxa-bethesda-softworks.md)

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size of the file, 776 |
| 4 | 2 | 0xB123 |
| 6 | 2 | version, 0 |
| 8 | 256 × 3 | the colours: red, green, blue, 0 to 255 |

This is the palette file of the paint program Autodesk Animator Pro.

The game changes the colours of a level before it uses them: it cuts each value to a multiple of 4 and makes colour 0 black.

## Open questions and notes

- One file of the game, `CLDTEST.COL`, is empty.
- The first description takes the signature and the version as one number of 4 bytes. The one by Andux splits them and names Animator Pro. The reader only skips the 8 bytes and is by the author of the first description.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_Adventures:_Redguard>
- redguard-preservation, [palette.rs](https://github.com/michidk/redguard-preservation/blob/b1c4320a71a8ce021d78312de93f1445d7a2d9ac/src/import/palette.rs)
- [COL files](https://github.com/tamentis/openscrolls/blob/d26036e7947982d39c5143cc5096f15c45adea55/doc/andux/col.html)
- [COL Palette File Format](https://michidk.github.io/redguard-preservation/formats/COL.html)
