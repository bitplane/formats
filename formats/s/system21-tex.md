---
id: system21-tex
name: "System21 TEX texture"
also_known_as: ["TEX", "TEX/SZDD"]
kinds: ["texture"]
extensions: ["tex"]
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

# System21 TEX texture

A DDS texture packed with Microsoft's `COMPRESS`, from Windows visual novels made with the System21 engine.

## How to recognise it

The file starts with `SZDD`. After unpacking, `DDS ` (with a space) stands at offset 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTEX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System21/ImageTEX.cs): packing and the place of the texture
- [GARbro, `ArcPAK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System21/ArcPAK.cs): the archive of this engine, with the date

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Thanksgiving Special, Oyako Donburi, May Club DX and the makers System21, Beenyan and Haoh. It has only older versions of May Club. No address of a site of the maker was found.

## Related formats

- [System21 BET picture](../s/system21-bet.md): another picture of this engine

## Technical specification

A header of 14 bytes that starts with `SZDD` stands in front of the packed data. LZSS uses a window of 4,096 bytes, filled with spaces (20 hex), with writing started at 0xFF0. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

The unpacked data are 4 bytes whose meaning isn't known, and then a whole [DDS](../d/directdraw-surface.md) file.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageTEX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System21/ImageTEX.cs)
- [GARbro, `ArcPAK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System21/ArcPAK.cs)
