---
id: postal-font
name: "Postal font"
also_known_as: ["RSPiX font"]
kinds: ["font", "game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "Linux"]
developers: ["RWS Inc"]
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
needs: ["date"]
---

# Postal font

Bitmap fonts of the game Postal. One file can have the letters in several sizes.

## How to recognise it

`FONTFILE` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Postal, source code](https://github.com/dfrezell/postal1) | the game itself; its library RSPiX reads and writes the fonts |

## Documentation

- [RSPiX, `CFNT.cpp`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/CFNT.cpp): reader and writer
- [RSPiX, `Cfnt.h`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/Cfnt.h)
- [RSPiX, `Fspr1.cpp`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/Fspr1.cpp): the pictures of the letters
- [TrID: Postal Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-postal.trid.xml): the first bytes, from 4 files

## Samples

- [`Times.fnt`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/Times.fnt), [`ComicB.fnt`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/ComicB.fnt), [`comic.fnt`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/comic.fnt), [`smash.fnt`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/smash.fnt) and [`system1.fnt`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/system1.fnt)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are little-endian. After the mark come the version, the greatest height, the greatest width and the number of sizes, with 2 bytes each. Then parts follow, each with a name that ends with a zero:

| Name | Contents |
|---|---|
| `FONTSET` | a new size: height and greatest width |
| `LETTER_` | the character, one byte, and its picture, which begins with `__FSPR1__` |
| `ENDFONT` | the end |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [RSPiX, `CFNT.cpp`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/CFNT.cpp)
- [RSPiX, `Cfnt.h`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/Cfnt.h)
- [RSPiX, `Fspr1.cpp`](https://github.com/dfrezell/postal1/blob/23e42fc767f08aa4c953b6c521765cc614acf217/RSPiX/Src/GREEN/BLiT/Fspr1.cpp)
- [TrID: Postal Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-postal.trid.xml)
- Platforms: [Wikipedia: Postal](https://en.wikipedia.org/wiki/Postal_%281997_video_game%29)
