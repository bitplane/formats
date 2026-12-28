---
id: kscript-ksl
name: "KScript KSL mask"
also_known_as: ["KSL", "KSLM"]
kinds: ["raster"]
extensions: ["ksl"]
mime_types: []
platforms: ["Windows"]
developers: ["KScript"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# KScript KSL mask

A scrambled picture in 256 greys from the Japanese KScript engine.

## How to recognise it

The file starts with `KSLM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKSL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/KScript/ImageKSL.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found: GARbro's list of games names Inumimi Berserk for this engine. archive.org was searched for it, and so was the web, once. The maker of the engine isn't known, so no site of the maker could be looked at.

## Related formats

- [KScript KGP picture](../k/kscript-kgp.md): the pictures of the engine

## Technical specification

Numbers have four bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `KSLM` |
| 0x04 | 2 | two bytes; XORed with each other they give the key |
| 0x08 | 4 | size of the data |
| 0x0C | 4 | width |
| 0x10 | 4 | height |
| 0x14 | | pixels, one byte each, top row first; all are XORed with the key |

## Open questions and notes

- The letters KSLM look like "KScript mask", but GARbro only says "grayscale image".

## Sources

- Date: no source
- [GARbro, `ImageKSL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/KScript/ImageKSL.cs)
