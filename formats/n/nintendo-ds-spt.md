---
id: nintendo-ds-spt
name: "Nintendo DS texture SPT ( TPS)"
also_known_as: []
kinds: ["texture"]
extensions: ["spt"]
mime_types: []
platforms: ["Nintendo DS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "date", "original software", "samples", "second reader"]
---

# Nintendo DS texture SPT ( TPS)

A single texture for the Nintendo DS, with its colours.

## How to recognise it

The first four bytes are a space and `TPS`, so ` TPS`. That is `SPT ` backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/texture.c) (Windows, C) | opens and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds 1 to 7 of the console
- [SpeedTree tree](../s/speedtree-spt.md) shares the ending `.spt`

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0 | ` TPS` |
| 4 | kind of texture, see below |
| 8 | length of the pixels |
| 12 | offset of the colours |
| 16 | length of the colours |
| 20 | offset of the palette numbers |
| 24 | length of the palette numbers |
| 28 | length of the file: 32 and the three lengths |
| 32 | pixels |

The number at 4 has the texture kind in bits 0 to 3, the width in bits 4 to 7 and the height in bits 8 to 11 (both 8 << n), repeating in bits 12 and 13, mirroring in bits 14 and 15, and in bit 16 whether colour 0 is transparent. Only kind 5, blocks of 4×4 pixels, has palette numbers.

## Open questions and notes

- A comment in the source of NitroPaint calls it "SPL texture format". What `SPL` is, it doesn't say.
- Still to find: the games that used it

## Sources

- Date: no source
- [NitroPaint: `texture.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/texture.h)
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md): list of formats
