---
id: system21-bet
name: "System21 BET picture"
also_known_as: ["BET", "BET/SZDD"]
kinds: ["raster"]
extensions: ["bet"]
mime_types: []
platforms: ["Windows"]
developers: ["System21"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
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

# System21 BET picture

A picture with 24 or 8 bits per pixel and inverted values, from Windows visual novels made with the System21 engine. It can be packed with Microsoft's `COMPRESS`.

## How to recognise it

Plain files have no signature. GARbro goes by the ending `.bet` and the sizes. Packed files start with `SZDD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBET.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System21/ImageBET.cs): both kinds
- [GARbro, `ArcPAK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System21/ArcPAK.cs): the archive of this engine, with the date

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Thanksgiving Special, Oyako Donburi, May Club DX and the makers System21, Beenyan and Haoh. It has only older versions of May Club. No address of a site of the maker was found.

## Related formats

- [System21 TEX texture](../s/system21-tex.md): another picture of this engine

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | width |
| 0x04 | 4 | height |
| 0x08 | 2 | bits per pixel: 24 or 8 |
| 0x0A | 1024 | only with 8 bits: 256 colours, blue, green, red, one unused byte |
| then | | pixels |

All bits of the pixel bytes are turned over: combine each byte with FF hex by exclusive or. The palette is plain. Pixels of 24 bits are blue, green, red. The bottom row comes first, without padding.

**Packed files.** The whole picture is packed as by the Microsoft program `COMPRESS`. A header of 14 bytes that starts with `SZDD` stands in front. LZSS uses a window of 4,096 bytes, filled with spaces (20 hex), with writing started at 0xFF0. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageBET.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System21/ImageBET.cs)
- [GARbro, `ArcPAK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System21/ArcPAK.cs)
