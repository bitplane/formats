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
needs: ["developer", "date", "samples", "second reader"]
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

- [Nitro SDK](https://archive.org/details/nitro-sdk), 2006: the development kit that Nintendo gave to makers of games for the DS. Nintendo did not publish it. `NitroSDK.zip` holds version 3.0 of January 2006 and the NITRO programming manual of August 2006
- [Nintendo DS SDK](https://archive.org/details/NintendoDSSDK), later kits of the same kind, among them TwlSDK 5.5 of July 2010 and TwlSystem 2.2.0 of August 2009; not published by Nintendo either
- The file list of TwlSystem 2.2.0 has no file with the ending `.spt`. Which tool of the kits writes this texture is not known

None of them was opened for this page.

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
