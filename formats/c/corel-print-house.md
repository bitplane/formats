---
id: corel-print-house
name: "Corel Print House project"
also_known_as: ["CPH"]
kinds: ["vector"]
extensions: ["cph"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
first_released: "<=1996"
date_basis: "sourced limit: Corel Print House 1.1"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# Corel Print House project

Print projects of Corel Print House, a program for homes that makes cards, banners, signs, certificates and calendars. It uses a small copy of the drawing engine of CorelDRAW 6. The project itself isn't understood, but the small picture inside it can be read.

## How to recognise it

The file is an OLE compound file (D0 CF 11 E0 A1 B1 1A E1) with the streams `Contents` and `Thumbnail`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Corel Print House (Windows, closed) | the program itself |

The small picture was read for this page with the layout below.

## Documentation

No description was found. The layout below comes from the files themselves.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cph.trid.xml), from 10 files
- [WinWorld](https://winworldpc.com/product/corel-print-house): what the program is

## Samples

- [Disc of Corel Print House](https://archive.org/details/CorelPrintHouse1996): 2,828 projects, in folders such as `PDINTL/3PANEL`

## Original software

- [Corel Print House 1.1](https://winworldpc.com/product/corel-print-house) (1996) at WinWorld
- [Corel Print House](https://archive.org/details/CorelPrintHouse1996) (1996), the disc, at the Internet Archive

Six projects of the disc were opened for this page. The program was not run.

## Related formats

- [Corel Photo House](../c/corel-photo-house.md): a photo program by the same maker
- [CorelDRAW](../c/coreldraw.md): the program with the same engine

## Technical specification

Tested on six projects. All numbers have the low byte first.

`Contents` starts with 01 01 00 00 06 01 00 (hexadecimal). Names of object classes stand in it as text, such as `WGraphicPage`, `WGraphicTextLG`, `WGeoText`, `WGeoCurveHM`, `WGraphicGroup`, `WFillHandle` and `WOutlineHandle`, and names of fonts. The rest isn't known.

`Thumbnail` was 10,042 bytes long in all six and holds a picture of 96 x 96 dots with 236 colours:

| Offset | Bits | What it is |
|---|---|---|
| 0x00 | 32 | size of what follows: 10,038 |
| 0x04 | | `UI`, then 10,006 as a 32-bit number |
| 0x24 | | `RI`, then 10,006 again |
| 0x2E | 32 | where the pixels start, counted from `RI`: 790 |
| 0x3A | 32 | width |
| 0x3E | 32 | height |
| 0x74 | 16 | number of colours |
| 0x76 | | colours, 3 bytes each: blue, green, red |
| after them | | pixels, 1 byte each, up to the end of the stream, the bottom row first |

The numbers fit to the last byte in all six. The order of the colours was settled with 14 projects of [Corel PrintOffice](../c/corel-printoffice.md), which have the same layout and show things of known colour.

## Open questions and notes

- The layout of `Contents`

## Sources

- Date: [WinWorld](https://winworldpc.com/product/corel-print-house), which dates version 1.1 to 1996
- The layout: six projects of the [disc](https://archive.org/details/CorelPrintHouse1996)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cph.trid.xml)
