---
id: koei-tecmo-kslt
name: "KSLT texture atlas (Koei Tecmo)"
also_known_as: ["TLSK1100"]
kinds: ["texture"]
extensions: ["kslt"]
mime_types: []
platforms: ["PlayStation 4", "PlayStation Vita", "Windows"]
developers: ["Koei Tecmo"]
first_released: "<=2016"
date_basis: "sourced limit: the year of a game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# KSLT texture atlas (Koei Tecmo)

A file with one or more named pictures from games by Koei Tecmo, such as Dead or Alive Xtreme 3 and a Windows game for making scenarios of the Romance of the Three Kingdoms series.

## How to recognise it

Begins with the text `TLSK1100`, which is `KSLT` backwards and a version.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/KSLT.cs) (Windows) | converts to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scarlet, `KSLT.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/KSLT.cs): the reader this page follows
- [Notes](https://github.com/tzengyuxio/kaodata-re/blob/44c14728834d676c8d2228c1af3e976f52f44a8a/notes/santsukuru.md) and [code](https://github.com/tzengyuxio/kaodata-re/blob/44c14728834d676c8d2228c1af3e976f52f44a8a/dekoei/santsukuru_extras.py) from a project about portraits in Koei games: the same layout in a Windows game, in Chinese. Nearly all of its changes carry the mark of an AI helper, so it is weak support

## Samples

None recorded yet.

## Original software

- [Dead or Alive Xtreme 3: Venus](https://archive.org/details/hp-0106-pcsh-00250-00-doax-300000000000-bg-1-030aa-618e-875348b-346fd-5afb-7edc-7df-01c-12251) (Koei Tecmo and Team Ninja, 2016, PlayStation Vita)

It was not opened for this page.

## Related formats

- [G1T texture (Koei Tecmo)](../k/koei-tecmo-g1t.md): the usual texture file of the same maker

## Technical specification

Numbers have 4 bytes, low byte first, except where said.

| Offset | Meaning |
|---|---|
| 0x00 | `TLSK1100` (8 bytes) |
| 0x08 | number of pictures |
| 0x0C | size of the file |
| 0x10 | where the names begin, counted from 0x40 |
| 0x14 | size of the names |
| 0x18 | 40 bytes, maybe zero |
| 0x40 | for each picture: length of the name, and where the picture is, from the start of the file |
| then | the names, each with a zero at the end that its length doesn't count |

A picture:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | format: 0 is 32 bits (blue, green, red, alpha), 6 is DXT5 |
| 0x04 | 2 + 2 | width, height |
| 0x08 | 4 | maybe zero |
| 0x0C | 16 | four times 1 |
| 0x1C | 4 | size of the pixels |
| 0x20 | 4 | a number such as 0x800 or 0x1000. The second project takes it for the bytes in a row |
| 0x24 | 36 | maybe zero |
| 0x48 | | pixels |

On the PlayStation Vita the blocks of DXT5 are in the mixed order of the graphics chip.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Dead or Alive Xtreme 3](https://en.wikipedia.org/wiki/Dead_or_Alive_Xtreme_3): the game came out in 2016. The format may be older
- [Scarlet, `KSLT.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/KSLT.cs)
- [Notes](https://github.com/tzengyuxio/kaodata-re/blob/44c14728834d676c8d2228c1af3e976f52f44a8a/notes/santsukuru.md)
- [code](https://github.com/tzengyuxio/kaodata-re/blob/44c14728834d676c8d2228c1af3e976f52f44a8a/dekoei/santsukuru_extras.py)
