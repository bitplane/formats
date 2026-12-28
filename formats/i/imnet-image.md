---
id: imnet-image
name: "IMNET image"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["imt"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software", "developer"]
---

# IMNET image

A format for scanned black-and-white documents, probably from IMNET Corporation, whose systems stored and sent scanned documents over a network. Its customers included Citibank and the Social Security Administration.

## How to recognise it

Extension `.imt`. Files begin with `27 43 31 00` (PNGCrushCS).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | reads and writes; layout taken from XnView's reader and checked against XnView |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026. The site imnet.com was already for sale in 2006.

## Related formats

None recorded yet.

## Technical specification

From PNGCrushCS, which is the only source: a 22-byte header with the height and the bytes per line, and then one page packed as in Group 4 fax. Most of the numbers are little-endian.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ImnetImage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ImnetImage)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 198
- [Annual report of Communications & Cable Inc., 1988](https://archive.org/details/micro_IA41159608_0743), which bought IMNET in December 1988
