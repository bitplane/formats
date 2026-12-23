---
id: geoworks-geos-background
name: "GeoWorks GEOS background"
also_known_as: []
kinds: ["raster"]
extensions: ["000", "geo"]
mime_types: []
platforms: ["PC/GEOS"]
developers: ["GeoWorks"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["geoWorksGEOSBackground"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GeoWorks GEOS background

A picture for the desktop background of GeoWorks Ensemble, a graphical system for DOS, also called PC/GEOS.

## How to recognise it

Extension `.000` or `.geo`. Files begin with `C7 45 C1 53`, with `BKGD` at offset 56 (TrID, from 23 files).

Names other tools give it: `GeoWorks GEOS background`.

## Versions and variants

There are two kinds: a list of drawing commands, and a bitmap in slices (PC/GEOS source).

## What opens it

| Program | What it does |
|---|---|
| PC/GEOS (original system, open source, Apache-2.0) | decodes the picture: opens the file, checks its BKGD token and draws the stored graphics string; runs only as PC/GEOS and no human-written standalone converter was found |
| vibe2png (AI-written decoder in dexvert) | decodes the picture: its notes say text cannot be drawn without GEOS fonts; no accuracy figure |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PC/GEOS: `backgrnd.def`](https://github.com/bluewaysw/pcgeos/blob/master/Include/backgrnd.def)
- [Layout notes](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/geoWorksGEOSBackground/geoWorksGEOSBackground.txt) in dexvert, AI-written

## Samples

- [dexvert samples: geoWorksGEOSBackground](https://sembiance.com/fileFormatSamples/image/geoWorksGEOSBackground/)
- more in the PC/GEOS source tree

## Original software

- [PC/GEOS](https://github.com/bluewaysw/pcgeos), source code

## Related formats

- [GeoWorks GeoDraw drawing](../g/geoworks-geodraw-drawing.md)

## Technical specification

From the source of PC/GEOS: the file is a database of blocks. The first block has the width, height, the place to draw at and the kind. Then come the drawing commands, which are described in `gstring.def`, or the slices of the bitmap.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GEOS_(16-bit_operating_system)>
- <https://github.com/bluewaysw/pcgeos/blob/master/Library/SpecUI/CommonUI/CWin/cwinFieldOther.asm>
- [dexvert: `bin/vibe2png/geoWorksGEOSBackground/geoWorksGEOSBackground.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/geoWorksGEOSBackground/geoWorksGEOSBackground.txt)
- <https://github.com/bluewaysw/pcgeos/blob/master/Include/backgrnd.def>
