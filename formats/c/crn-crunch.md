---
id: crn-crunch
name: "CRN (crunch)"
also_known_as: ["crunch"]
kinds: ["texture"]
extensions: ["crn", "res"]
mime_types: []
platforms: []
developers: ["Rich Geldreich", "Binomial"]
first_released: "~2011"
date_basis: "estimate, with a sourced limit of <=2016"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dxtCrunchedTexture"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# CRN (crunch)

Pictures for the surfaces of 3D objects, packed very small by the open source tool crunch. A game can turn them into the [DXT](../d/directdraw-surface.md) form for graphics cards without unpacking them fully.

## How to recognise it

The files start with `48 78` (`Hx`).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Binomial's crunch 1.04 | <=2016 | DXT1, DXT5 and similar kinds | [crunch](https://github.com/BinomialLLC/crunch) |
| Unity's kind | not found | Same header, but the data are packed in another way | [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Crunch) |

## What opens it

| Program | What it does |
|---|---|
| crunchDXT | decodes the picture: open source; unpacks to DXT textures or plain pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [crunch: README](https://github.com/BinomialLLC/crunch/blob/36479bc697be19168daafbf15f47f3c60ccec004/README.md)
- [`crn_decomp.h`](https://github.com/BinomialLLC/crunch/blob/36479bc697be19168daafbf15f47f3c60ccec004/inc/crn_decomp.h), the reader, with the layout of the header

## Samples

- [dexvert samples: dxtCrunchedTexture](https://sembiance.com/fileFormatSamples/image/dxtCrunchedTexture/)

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): what it is unpacked to

## Technical specification

From `crn_decomp.h`. All numbers have the high byte first. The header has the signature, its own length, two checksums with the length of the file between them, the width and the height (2 bytes each), then one byte each for the number of sizes, the number of sides (6 for a cube) and the kind of pixels. After some flags and free fields come the places of four shared tables, from offset 33: two for the colours and two for the transparent parts. Each has its place (3 bytes), its size (3) and the number of entries (2). At 65 are the size (2) and the place (3) of the code tables, and from 70 the place of each size of the picture (4 each). The blocks of each size only point into these tables.

## Open questions and notes

None recorded yet.

## Sources

- Date: [crunch on GitHub](https://github.com/BinomialLLC/crunch) (put there on 16 June 2016)
- [crunch](https://github.com/BinomialLLC/crunch)
