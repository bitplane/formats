---
id: airnav-anv
name: "AirNav ANV"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["anv"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# AirNav ANV

A 256-colour picture that XnView lists as AirNav, with the extension `.anv`. By PNGCrushCS's account it is a Windows bitmap with a changed signature. The name fits AirNav, a Windows program by AirNav Systems that shows aircraft on a map. No source ties the file to it.

## How to recognise it

The first two bytes are `AN`, where a Windows bitmap has `BM`, according to PNGCrushCS.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; a Windows bitmap with AN in place of BM; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Perhaps, not proven, AirNav by AirNav Systems, for Windows:

- [AirNav 3.1](https://archive.org/details/an31_full_zip), 1999, and [a later build of 3.1](https://archive.org/details/an31h3_zip), 2000
- [AirNav Internet Lite 1.0](https://archive.org/details/anil32b_zip), 2000

None of them was opened for this page. No `.anv` file was seen in their lists.

## Related formats

- [Windows BMP](../b/bmp.md): the same layout except for the first two bytes

## Technical specification

The only source is PNGCrushCS, which worked it out by giving XnView changed bitmaps. Width is at offset 18 and height at 22, as in a Windows bitmap. The 256 colours are at 54 and the pixels at 1078, one byte each, from the bottom row up, with each row filled out to a multiple of four bytes.

## Open questions and notes

- Searched TrID's definitions and the web; nothing else was found.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AirNav`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AirNav)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 34
