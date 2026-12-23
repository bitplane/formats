---
id: sbig-st-4-st-6-camera-image
name: "SBIG ST-4 / ST-6 camera image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["st4", "st6"]
mime_types: []
platforms: []
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["st6CompressedAstrocameraBitmap"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# SBIG ST-4 / ST-6 camera image

No description yet.

## How to recognise it

Names other tools give it: `ST-6 compressed astrocamera bitmap`, `SBIG CCD ST-6/Standard Image :stx:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm st4topgm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: st6CompressedAstrocameraBitmap](https://sembiance.com/fileFormatSamples/image/st6CompressedAstrocameraBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the plugin takes .st4 only

## Sources

- Date: no source
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 394
- `sources/p3/plug/pillow-netpbm` (survey file; public link needed) (format.py)
