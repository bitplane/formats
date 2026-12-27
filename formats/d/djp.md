---
id: djp
name: "DJP picture"
also_known_as: ["DJP"]
kinds: ["raster"]
extensions: ["djp"]
mime_types: []
platforms: ["DOS", "NEC PC-98"]
developers: []
first_released: "<=1995"
date_basis: "sourced limit: PICsv at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering"]
---

# DJP picture

Pictures with 256 colours or full colour for the "DJP plug-in", made up by a Japanese author who signed as 戦うクラリス (fighting Clarisse).

## How to recognise it

Only the ending `.djp` is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PictureFan](https://iooiau.net/picturefan/help/formats.html) (Windows, closed) | reads and writes 8 and 24 bits |
| [mg](https://www.vector.co.jp/soft/dos/art/se002524.html) by Masafumi Kitamura (DOS, closed) | reads 256 colours, writes 256 colours and 24 bits |
| [MKIP100](https://www.vector.co.jp/soft/dos/art/se023766.html) by the same author (DOS, closed) | writes it from MKI, KTY, VHP and BLK |
| [PICsv](https://www.vector.co.jp/soft/dos/art/se016848.html) by the same author (DOS, closed) | reads the plain kind and writes PIC |

## Documentation

No description was found.

- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html), in Japanese
- [mg at Vector](https://www.vector.co.jp/soft/dos/art/se002524.html), in Japanese
- [MKIP100 at Vector](https://www.vector.co.jp/soft/dos/art/se023766.html), in Japanese
- [PICsv at Vector](https://www.vector.co.jp/soft/dos/art/se016848.html), in Japanese

## Samples

None recorded yet.

## Original software

The plug-in system for which the format was made up was not found. These programs write the format:

- [PictureFan](https://iooiau.net/picturefan.html): for Windows, free. The author still works on it (version 0.64.0 of October 2026)
- [mg](https://www.vector.co.jp/soft/dos/art/se002524.html) at Vector: for DOS, freeware
- [MKIP100](https://www.vector.co.jp/soft/dos/art/se023766.html) at Vector: for DOS, freeware. It is itself a set of DJP plug-ins

None of them was opened for this page.

## Related formats

- [VHP picture](../v/vhp-picture.md): one of the formats that MKIP100 turns into DJP
- [NEC PC-88 Kitty](../n/nec-pc-88-kitty.md): KTY, another one
- [PMT picture](../p/pmt-picture.md): read by the same converter

## Technical specification

8 or 24 bits for each pixel, by PictureFan's list. With 8 bits there is a palette. PICsv's page counts it among formats stored without packing.

## Open questions and notes

- PictureFan runs today and writes the format. A few pictures saved with it would settle the layout

## Sources

- Date: [PICsv 0.80 at Vector](https://www.vector.co.jp/soft/dl/dos/art/se016848.html), whose file `picsv080.lzh` is of 20 March 1995
- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html)
- [mg at Vector](https://www.vector.co.jp/soft/dos/art/se002524.html)
- [MKIP100 at Vector](https://www.vector.co.jp/soft/dos/art/se023766.html)
- [PICsv at Vector](https://www.vector.co.jp/soft/dos/art/se016848.html)
