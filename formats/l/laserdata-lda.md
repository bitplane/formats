---
id: laserdata-lda
name: "LaserData LDA"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["lda"]
mime_types: []
platforms: ["DOS"]
developers: ["LaserData"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "documentation"]
---

# LaserData LDA

A scanned black-and-white page in a file called LaserData in XnView's format list. It is probably from LaserData Inc. of Massachusetts, which made systems for storing scanned documents.

## How to recognise it

PNGCrushCS takes files that begin with `DC DC`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: uncompressed, Group 3 and Group 4; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the file was found.

- [The National Agricultural Text Digitizing Project](https://archive.org/details/micro_IA41153625_0040), 1992: its better workstation was "based upon the LaserData proprietary formats". It used LaserData's program LaserView under MS-DOS

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The layout is from the source of PNGCrushCS, a recent program that says it checked its files against XnView. A 512-byte header, little-endian:

| Offset | Size | Field |
|---|---|---|
| 0 | 2 | `DC DC` |
| 6 | 2 | height |
| 8 | 2 | width |
| 12 | 1 | compression: 0 none, 2 Group 3, 5 Group 4 |
| 13 | 1 | bit order; not 0 means the highest bit comes first |
| 16 | 2 + 2 | vertical and horizontal resolution |
| 512 | | pixels; rows are filled up to a whole byte |

In uncompressed files a set bit is white.

## Open questions and notes

- Maker and platform rest on the name: no source says that this file is the one of LaserData's program LaserView.
- The layout needs a second source.
- TrID has no definition for it.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/LaserData`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/LaserData)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 248
- [The National Agricultural Text Digitizing Project](https://archive.org/details/micro_IA41153625_0040), a report of 1992
- [Computerworld, 5 April 1993](https://archive.org/details/computerworld2714unse): an advertisement of LaserData
