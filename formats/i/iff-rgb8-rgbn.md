---
id: iff-rgb8-rgbn
name: "IFF RGB8 / RGBN (Turbo Silver)"
also_known_as: []
kinds: ["raster"]
extensions: ["rgb8", "rgbn"]
mime_types: []
platforms: ["Amiga"]
developers: ["Impulse"]
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# IFF RGB8 / RGBN (Turbo Silver)

True colour pictures from Turbo Silver and Imagine, Amiga programs for 3D pictures by Impulse.

## How to recognise it

Files begin with `FORM`, with `RGB8` or `RGBN` at offset 8. TrID also knows files that begin with `LIST` and `RGB4`.

## Versions and variants

| Type | Colours | Source |
|---|---|---|
| `RGBN` | 12 bits | AmigaOS wiki |
| `RGB8` | 24 bits | AmigaOS wiki |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: both types; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AmigaOS wiki: RGBN and RGB8](https://wiki.amigaos.net/wiki/RGBN_and_RGB8_IFF_Image_Data)
- [FORM RGBN and FORM RGB8](http://cd.textfiles.com/graphics16000/FORMATS/TURBOSLR/TRBSLVRR.FRM): the description for Turbo Silver, posted by Helge Egelund Rasmussen on 18 July 1990, with a piece of C code that reads the pixels
- [TDDDR.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTDDD%2FTDDDR.TXT): description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

- [Turbo Silver 3.0](https://archive.org/details/Turbo_Silver_3.0_1988_Impulse), the manual (Impulse, 1988), at the Internet Archive
- [Turbo Silver Pro 3.0A](https://archive.org/details/Turbo_Silver_Pro_v3.0A_1988_Impulse) (1988), at the Internet Archive

## Related formats

- [ILBM](../i/ilbm.md): the family

## Technical specification

From the AmigaOS wiki: the header gives 13 or 25 bitplanes and packing 4. Each colour is written once, with one bit for transparency and a count that tells how many pixels have it. `RGBN` uses 2 bytes for this and `RGB8` uses 4. If the count is too big for its bits, it follows in extra bytes.

The description for Turbo Silver adds that a `CAMG` chunk must be there, and tells what the extra bit is for. Silver writes colour zero there, so that video shows through. Diamond, a paint program by Impulse, ignores the bit in a picture, and in a brush it marks the pixels that are not part of it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- [AmigaOS wiki: RGBN and RGB8](https://wiki.amigaos.net/wiki/RGBN_and_RGB8_IFF_Image_Data)
- [FORM RGBN and FORM RGB8](http://cd.textfiles.com/graphics16000/FORMATS/TURBOSLR/TRBSLVRR.FRM)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
