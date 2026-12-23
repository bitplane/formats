---
id: geoworks-geos-background
name: "GeoWorks GEOS background"
also_known_as: []
kinds: ["raster"]
extensions: ["000", "geo"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["geoWorksGEOSBackground"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# GeoWorks GEOS background

No description yet.

## How to recognise it

Names other tools give it: `GeoWorks GEOS background`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PC/GEOS (original system, open source, Apache-2.0) | decodes the picture: opens the file, checks its BKGD token and draws the stored graphics string; runs only as PC/GEOS and no human-written standalone converter was found |
| vibe2png (AI-written decoder in dexvert) | decodes the picture: its notes say text cannot be drawn without GEOS fonts; no accuracy figure |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>
- Notes: Include/backgrnd.def gives the header (size, offset, type); the picture is a graphics string, defined in Include/gstring.def

## Samples

- [dexvert samples: geoWorksGEOSBackground](https://sembiance.com/fileFormatSamples/image/geoWorksGEOSBackground/)
- more in the PC/GEOS source tree

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GEOS_(16-bit_operating_system)>
- <https://github.com/bluewaysw/pcgeos/blob/master/Library/SpecUI/CommonUI/CWin/cwinFieldOther.asm>
- [dexvert: `bin/vibe2png/geoWorksGEOSBackground/geoWorksGEOSBackground.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/geoWorksGEOSBackground/geoWorksGEOSBackground.txt)
- <https://github.com/bluewaysw/pcgeos/blob/master/Include/backgrnd.def> samples/geoWorksGEOSBackground
