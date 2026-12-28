---
id: linkway-font
name: "IBM LinkWay font"
also_known_as: ["FMF", "LFN"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fmf", "lfn"]
mime_types: []
platforms: ["DOS"]
developers: ["Larry Kheriaty", "IBM"]
first_released: "<=1989"
date_basis: "sourced limit: a magazine of September 1989 that names the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# IBM LinkWay font

Bitmap fonts of LinkWay, IBM's DOS program for pages with text, pictures and buttons, much used in schools. The icons of its pages are kept as a font of this kind too.

## How to recognise it

- `.lfn`: `6B 62` (`kb`) at the start and 25 bytes `FF` from offset 7 on. Four files of LinkWay Live were opened
- `.fmf`: `66 74` (`ft`) at the start and the same 25 bytes `FF` from offset 7 on, in TrID's list from 13 files. None was at hand to check this

## Versions and variants

- `.fmf` is in TrID's list with the older LinkWay. `.lfn` comes with LinkWay Live. The long row of `FF` at the same place makes it likely that they are close relatives
- The other files of LinkWay start with `LWF` and end in `.lwc`, `.lwe`, `.lwh` or `.lwm`, by TrID's list. They are pages and not fonts

## What opens it

| Program | What it does |
|---|---|
| IBM LinkWay 1.0 and 2.01 (DOS, closed) | the program itself, with editors for text, icons and pictures |
| IBM LinkWay Live 1.0 and 1.1 (DOS, closed) | the later program |

## Documentation

No description by the maker was found.

- [TrID's definition of the font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fmf-linkway.trid.xml) and [of the other files](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lw-linkway.trid.xml)

## Samples

- `ICONS.LFN`, `ROM14.LFN`, `ROM24.LFN` and `XGABIOS.LFN` on the first disk of [LinkWay Live 1.1](https://archive.org/details/ibm_linkway_live_pe_1.1). More are packed in `FONTS.ZIP` on the same disk

## Original software

- [IBM LinkWay](https://archive.org/details/IBM-LinkWay) at the Internet Archive: 1.0, a French 2.01 and LinkWay Live 1.0
- [IBM LinkWay Live 1.1](https://archive.org/details/ibm_linkway_live_pe_1.1) (1993) at the Internet Archive. By its readme, the fonts have to be installed from `FONTS.ZIP`. The disks also have a converter from [PCX](../p/pcx.md)

The programs were not run for this page.

## Related formats

- [PCX](../p/pcx.md): pictures that a tool on the disks turns into LinkWay pictures

## Technical specification

No description was found. This was worked out from the four `.lfn` files. The sizes fit exactly, and three of them were drawn and show the right letters and icons.

A header of 32 bytes comes first:

| Offset | Type | Meaning |
|---|---|---|
| 0 | 2 bytes | `kb` |
| 2 | u8 | 8, 16 or 24. Probably the usual width; the W of `ROM14.LFN` is wider |
| 3 | u8 | 15, 16 or 25. Probably the height of a line |
| 4 | u8 | bytes in a row: 1 or 3 |
| 5 | u8 | rows that are stored: 14, 16 or 24 |
| 6 | u8 | `4C` in `XGABIOS.LFN`, otherwise `FF`. Not known |
| 7 | 25 bytes | `FF` |

Then the characters follow, beginning with the space. Each has one byte for its own width and then the rows, from the top, with the first pixel in the highest bit. A set bit is ink. The number of characters comes from the file size: 224 in `XGABIOS.LFN`, 96 in the others.

| File | Bytes in a row | Rows | Characters | Size |
|---|---|---|---|---|
| `XGABIOS.LFN` | 1 | 16 | 224 | 3,840 |
| `ROM14.LFN` | 3 | 14 | 96 | 4,160 |
| `ROM24.LFN`, `ICONS.LFN` | 3 | 24 | 96 | 7,040 |

## Open questions and notes

- Whether `.fmf` has the same layout after its header
- The byte at 6

## Sources

- Date: [HyperLink Magazine, September/October 1989](https://archive.org/details/hyperlink_198909)
- [IBM LinkWay at the Internet Archive](https://archive.org/details/IBM-LinkWay)
- [TrID's definition of the font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fmf-linkway.trid.xml)
- [of the other files](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lw-linkway.trid.xml)
