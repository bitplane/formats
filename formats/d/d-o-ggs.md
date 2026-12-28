---
id: d-o-ggs
name: "D.O. GGS and GGA pictures"
also_known_as: ["GGS", "GGA"]
kinds: ["raster"]
extensions: ["ggs", "gga"]
mime_types: []
platforms: ["Windows"]
developers: ["D.O."]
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
needs: ["date", "samples", "documentation"]
---

# D.O. GGS and GGA pictures

Two packed picture formats with 24 bits per pixel from games of the Japanese maker D.O. They start with the same fields and differ in the packing.

## How to recognise it

There is no signature; GARbro goes by the ending. In a `.gga` file the four bytes at offset 8 are three times the width times the height.

## Versions and variants

| Ending | Packing |
|---|---|
| `.ggs` | each colour by itself, with run and copy codes |
| `.gga` | LZSS over whole pixels |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGGS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageGGS.cs) and [`ImageGGA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageGGA.cs). A search of public code found no other reader

## Samples

None recorded yet.

## Original software

- [Zatsuon Ryouiki](https://archive.org/details/zathuonryoiki-win), D.O., January 1996, the CD for Windows 95. Whether it holds pictures of this kind was not checked

It was not opened for this page.

## Related formats

- [D.O. TAN animation](../d/d-o-tan.md): an animation with the same packing as `.ggs`
- [Ikura GDL GGA picture](../i/ikura-gdl-gga.md): a different format that starts with `GGA00000`

## Technical specification

Both start with four numbers of two bytes, low byte first: the place on the screen, x and y, then width and height. Pixels are blue, green, red, top row first.

**`.gga`.** The unpacked size follows in four bytes, and the packed data start at 12.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**`.ggs`.** The packed data start at 8. First come all blue values, then all green, then all red ones. A step in the table is one value of the same colour:

| Code | Then follow | Meaning |
|---|---|---|
| 0 | count, value | repeat the value |
| 1 | count, distance | copy; the distance counts bytes of the finished picture, not steps |
| 2 | count, distance in 2 bytes | the same |
| 3 | count | skip; the count is in bytes of the finished picture |
| 4 | count in 2 bytes | the same |
| 5 to 255 | (code - 4) values | plain values |

## Open questions and notes

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm) names "GGA 24 bits" with the ending `.gga`. That is probably this format, as it has 24 bits per pixel too, but the list says no more.

## Sources

- Date: no source
- [GARbro, `ImageGGS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageGGS.cs)
- [`ImageGGA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageGGA.cs)
