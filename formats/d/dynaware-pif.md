---
id: dynaware-pif
name: "Dynaware picture (PIF, PIF/II)"
also_known_as: ["PIF/II"]
kinds: ["raster"]
extensions: ["pif"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Dynaware"]
first_released: "<=1995"
date_basis: "sourced limit: JPIFV at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering", "original software"]
---

# Dynaware picture (PIF, PIF/II)

Pictures with 8 colours from Dynapix and other programs of the Japanese company Dynaware. The scan program of the Sharp JX-100, a colour scanner, writes the same format under the name "Dynaware".

## How to recognise it

Only the ending `.pif` is known. Windows uses it for settings of DOS programs, which are something else.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [JPIFV](https://www.vector.co.jp/soft/dos/art/se029531.html) by 渋田 厚 (PC-98, closed) | shows PIF and PIF/II |
| [PIF2BMP](https://www.vector.co.jp/soft/dos/art/se029529.html) by the same author (PC-98, closed) | turns PIF/II into BMP with 16 colours, several files at a time |

## Documentation

No description was found.

- [JPIFV at Vector](https://www.vector.co.jp/soft/dos/art/se029531.html), in Japanese, with a few words about the format
- [PIF2BMP at Vector](https://www.vector.co.jp/soft/dos/art/se029529.html), in Japanese
- [Verbum, 1988](https://archive.org/details/verbum202unse): names DynaPix, by Dynaware of Japan, as a paint program for pixel pictures

## Samples

None recorded yet.

## Original software

No copy of Dynapix was found, by the names of the program and its maker, at the Internet Archive or on the web.

## Related formats

None known.

## Technical specification

By the page of JPIFV: 8 digital colours in planes, packed with run lengths. The rest is not known.

## Open questions and notes

- Which version of Dynapix wrote the format first. The program itself is older than the date above: [Hacker no. 1, September 1986](https://archive.org/details/hacker-no.-1-sepember-4th-1986), a Japanese magazine, has a Dynapix V system in a list, with the date 1 February 1986
- In November 1991 Dynaware sold Dynacolor256, a board for 256 colours, only in sets with DYNAPERS 3, DYNAPIX 3 and DynaCAD2. Whether that Dynapix has a format of its own for 256 colours isn't known

## Sources

- Date: [JPIFV 0.14 at Vector](https://www.vector.co.jp/soft/dl/dos/art/se029531.html), whose file `jpifv014.lzh` is of 23 December 1995
- [JPIFV at Vector](https://www.vector.co.jp/soft/dos/art/se029531.html)
- [PIF2BMP at Vector](https://www.vector.co.jp/soft/dos/art/se029529.html)
- [Verbum, 1988](https://archive.org/details/verbum202unse)
- [Hacker no. 1, September 1986](https://archive.org/details/hacker-no.-1-sepember-4th-1986)
- [micomBASIC, November 1991](https://archive.org/details/micomBASIC_1991-11)
