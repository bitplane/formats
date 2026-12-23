---
id: dwg-autocad-drawing
name: "DWG (AutoCAD Drawing)"
also_known_as: []
kinds: ["vector"]
extensions: ["dwg", "dwt"]
mime_types: []
platforms: []
developers: []
first_released: "1982"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dwg"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# DWG (AutoCAD Drawing)

No description yet.

## How to recognise it

Names other tools give it: `Archive: AutoCAD Drawing`, `DWG AutoDesk AutoCAD`, `DWG preview :dwg:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture |
| dwg2SVG | separate converter |
| dwg2bmp | separate converter |
| uniconvertor | separate converter |
| XnView | needs a closed or Windows-only part |
| irfanView (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/.dwg>

## Samples

- [dexvert samples: dwg](https://sembiance.com/fileFormatSamples/image/dwg/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- rechecked: GDAL's DWG driver needs the closed Teigha library, but its CAD driver has its own reader (libopencad) and two open converters exist

## Sources

- Date: <https://en.wikipedia.org/wiki/.dwg>
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [dexvert: `src/format/image/dwg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dwg.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 53
- [gdal: `doc/source/drivers/vector/dwg.rst` line 8](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/vector/dwg.rst#L8)
