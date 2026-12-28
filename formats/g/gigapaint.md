---
id: gigapaint
name: "GigaPaint (C64)"
also_known_as: []
kinds: ["raster"]
extensions: ["gih", "gig"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Wolfgang Oppacher", "Klaus Oppacher", "Martin Wenzel"]
first_released: "<=1988"
date_basis: "sourced limit: the book on the program, 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# GigaPaint (C64)

GigaPaint is a paint program for the Commodore 64.

## How to recognise it

| Extension | Kind | Size | Source |
|---|---|---|---|
| `.gih` | two colours | 8,002 bytes | RECOIL |
| `.gig` | more colours | 9,002 bytes, or as a Koala picture | RECOIL |

There is no signature.

## Versions and variants

See the table above.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: both kinds; read only |
| PNGCrushCS (C#) | reads and writes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Giga Paint, C 64/C 128](https://archive.org/details/giga-paint-c-64-c-128), book by Wolfgang Oppacher, Klaus Oppacher and Martin Wenzel, Markt & Technik, 1988, in German; not read for this page

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 and has only the publisher's book, no disk.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a 2-byte load address and the plain bitmap. In 9,002-byte files, 1,000 bytes with two colours for each block follow. RECOIL also reads `.gig` files with the layout of Koala pictures.

## Open questions and notes

None recorded yet.

## Sources

- Date, makers: [Giga Paint, C 64/C 128](https://archive.org/details/giga-paint-c-64-c-128), the book of 1988
- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- [recoil: `formats.xml` line 630](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/formats.xml#L630)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/GigaPaint`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/GigaPaint)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 172
- [RECOIL: `recoil.fu` line 22082](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L22082)
