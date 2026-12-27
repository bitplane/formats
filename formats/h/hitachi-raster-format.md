---
id: hitachi-raster-format
name: "Hitachi Raster Format"
also_known_as: []
kinds: ["raster"]
extensions: ["hrf"]
mime_types: []
platforms: []
developers: ["Hitachi Software Engineering"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hitachiRaster"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# Hitachi Raster Format

A picture format with the name of the Japanese maker Hitachi. It holds black-and-white scans for CADCore, a program that turns scanned drawings into CAD drawings. The user's manual of Image Alchemy names Hitachi Software Engineering Co., Ltd. as the maker of the format, and a second firm, Information and Graphics Systems, Inc. (IGS), as a user.

## How to recognise it

Extension `.hrf`. All 15 files that TrID saw begin with `CADC/KR RST`.

Names other tools give it: `Hitachi Raster Format bitmap`.

## Versions and variants

A file can hold more than one page. A pixel has one bit.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Image Alchemy (DOS) | reads and writes it, also files with several pages, says its manual. dexvert's author could not test it |
| dexvert | identifies only |

## Documentation

- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998, page 148: a short entry, without the layout

## Samples

dexvert's author found no working files.

## Original software

- CADCore, a family of programs for scanned drawings. No copy was found. Hitachi America released version 3.0 for the PC in 1991, says [Computer Graphics World, February 1991](https://archive.org/details/computer-graphics-world-february-1991)

## Related formats

- [ARF (XnView)](../a/arf-xnview.md): another manual gives "Arf" as the format of CADCore. It is not known whether that is the same ARF

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dexvert: `src/format/image/hitachiRaster.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hitachiRaster.js)
- <https://archive.org/details/alchemy.1.10.tar>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Hitachi Raster Format bitmap)
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998
