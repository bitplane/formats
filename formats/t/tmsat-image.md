---
id: tmsat-image
name: "TMSat image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["imi"]
mime_types: []
platforms: []
developers: ["Surrey Satellite Technology"]
first_released: ">=1998"
date_basis: "sourced limit: the satellite was launched in July 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples"]
---

# TMSat image

A picture from TMSat 1, the first Thai microsatellite, later called Thai-Paht 1. It was launched on 10 July 1998.

## How to recognise it

No signature. The file has 1,040,400 bytes, and the name says which camera and which colour band it came from.

## Versions and variants

There was also a packed kind, `.imc`. No description of it was found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: published spec; headerless 8-bit rows; the size comes from the file name, following the help text of Colin Hurst's CCD Display; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TMSat, with its cameras](https://www.fplib.org/partners/mwade/details/tmsat.htm)

PNGCrushCS names the help text of the program CCD Display by Colin Hurst as its source. That text was not found. [AMSAT News Service, 6 July 1997](https://archive.org/details/amsat-news-service-1997-07-06-ans-187) tells that CCD Display was already used in 1997 to look at the raw pictures of other satellites with the same kind of radio link, such as UO-22 and KO-23.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Only the pixels: 1020 lines of 1020 pixels, one byte each, from the top. This comes from PNGCrushCS, and the size fits the camera described on the TMSat page. That page says that three pictures, taken through different filters, can be put together in one colour picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://space.skyrocket.de/doc_sdat/tmsat-1.htm>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/TmSat`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/TmSat)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 439
- <https://www.fplib.org/partners/mwade/details/tmsat.htm>
- [AMSAT News Service, 6 July 1997](https://archive.org/details/amsat-news-service-1997-07-06-ans-187)
