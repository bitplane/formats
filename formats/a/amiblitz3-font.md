---
id: amiblitz3-font
name: "AmiBlitz3 font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fns"]
mime_types: []
platforms: ["Amiga"]
developers: ["Reflective Images", "Red When Excited"]
first_released: "<=1994"
date_basis: "sourced limit: the copyright line of an example for the library is of 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# AmiBlitz3 font

A font for programs written in AmiBlitz3, a free programming system for the Amiga. AmiBlitz3 goes back to Blitz Basic 2 by Acid Software and Red When Excited, which was very popular in the 1990s.

## How to recognise it

The file starts with `FNS.` and a zero byte, according to the TrID definition, which was made from 21 files. The extension is `.fns`.

The format belongs to the RI FNS library, which prints these fonts in programs written in Blitz Basic 2 and AmiBlitz3.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [AmiBlitz3](https://www.amiblitz.de/) | the programming system itself, for AmigaOS 3 |

## Documentation

- [AmiBlitz3](https://www.amiblitz.de/): the system and its history, with links to its manuals
- [TrID: AmiBlitz3 Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fns-ab3.trid.xml): the first bytes
- [RI FNS library, manual](https://github.com/AmiBlitz/AmiBlitz3/blob/43c6ed110372f6b520eb7bf43cc8e6abf3a22e0c/Docs/Blitzlibs/RIFNSLib.guide): the commands of the library, and the layout of the file at the end of the overview

## Samples

From the package of AmiBlitz3 at GitHub:

- [`6_HIGH.FNS`](https://github.com/AmiBlitz/AmiBlitz3/raw/43c6ed110372f6b520eb7bf43cc8e6abf3a22e0c/Docs/Blitzlibs/examples/fns/fonts/6_HIGH.FNS) (1,348 bytes)
- [`7_HIGH.FNS`](https://github.com/AmiBlitz/AmiBlitz3/raw/43c6ed110372f6b520eb7bf43cc8e6abf3a22e0c/Docs/Blitzlibs/examples/fns/fonts/7_HIGH.FNS) (1,530 bytes)
- [`TOPAZ.FNS`](https://github.com/AmiBlitz/AmiBlitz3/raw/43c6ed110372f6b520eb7bf43cc8e6abf3a22e0c/Docs/Blitzlibs/examples/fns/fonts/TOPAZ.FNS) (1,712 bytes)
- [`CALIG.FNS`](https://github.com/AmiBlitz/AmiBlitz3/raw/43c6ed110372f6b520eb7bf43cc8e6abf3a22e0c/Docs/Blitzlibs/examples/fns/fonts/CALIG.FNS) (2,076 bytes)
- [`HELVETIC.FNS`](https://github.com/AmiBlitz/AmiBlitz3/raw/43c6ed110372f6b520eb7bf43cc8e6abf3a22e0c/Docs/Blitzlibs/examples/fns/fonts/HELVETIC.FNS) (2,258 bytes)

## Original software

- [AmiBlitz3, complete package with its sources](https://github.com/AmiBlitz/AmiBlitz3/tree/43c6ed110372f6b520eb7bf43cc8e6abf3a22e0c)

## Related formats

None known.

## Technical specification

The manual of the library gives the layout. Numbers are 16-bit big-endian.

| Offset | Content |
|---|---|
| 0 | `FNS.` |
| 4 | Height of the font |
| 6 | Width of the font, a multiple of 16, at most 64 |
| 8 | Place of the underline, counted from the top |
| 10 | Bytes for each character: width / 8 × height |
| 32 to 255 | One byte for each character: how far to move to the right for the next one |
| 256 to the end | The characters as one-bit pictures, starting with the space (ASCII 32) |

The 1,348 bytes of `6_HIGH.FNS` fit this: a height of 6, a width of 16 and 12 bytes for each of 91 characters.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RI FNS library, manual](https://github.com/AmiBlitz/AmiBlitz3/blob/43c6ed110372f6b520eb7bf43cc8e6abf3a22e0c/Docs/Blitzlibs/RIFNSLib.guide), whose example 1 says "(C)1994 Reflective Images"
- [AmiBlitz3](https://www.amiblitz.de/)
- [TrID: AmiBlitz3 Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fns-ab3.trid.xml)
