---
id: kscript-kgp
name: "KScript KGP picture"
also_known_as: ["KGP"]
kinds: ["raster"]
extensions: ["kgp"]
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

# KScript KGP picture

A scrambled [PNG](../p/png.md) file with a place on the screen, from the Japanese KScript engine.

## How to recognise it

The file starts with `GRPH`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/KScript/ImageKGP.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found: GARbro's list of games names Inumimi Berserk for this engine. archive.org was searched for it, and so was the web, once. The maker of the engine isn't known, so no site of the maker could be looked at.

## Related formats

- [KScript KSL mask](../k/kscript-ksl.md): the masks of the engine

## Technical specification

Numbers have four bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GRPH` |
| 0x04 | 2 | two bytes; XORed with each other they give the key |
| 0x08 | 4 | size of the data |
| 0x0C | 1 | not 0 = a list follows |
| 0x10 | 4 | size of the list, in units of which 16 make one entry |
| 0x14 | | the list, if there is one, with 24 bytes for each entry; else the PNG file |

The first two numbers of the list are the place on the screen, x and y. The meaning of the rest isn't known. The PNG file comes behind the list; all its bytes are XORed with the key.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageKGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/KScript/ImageKGP.cs)
