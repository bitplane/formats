---
id: flir-fpf
name: "FLIR FPF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["fpf"]
mime_types: []
platforms: []
developers: ["FLIR Systems"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["flirFPF"]
opened_by: "open tool"
status: researched
needs: ["date", "specification", "original software"]
---

# FLIR FPF

FPF (FLIR Public Format) is a format for pictures from heat cameras by FLIR Systems. Each pixel is a temperature or another measured value.

## How to recognise it

Extension `.fpf`. Files begin with `FPF Public Image Format` (TrID).

Names other tools give it: `FLIR Public Format bitmap`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| tkimg `img::flir` | reads whole and floating-point values and turns them into shades of grey; does not write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tkimg: img-flir](https://tkimg.sourceforge.net/RefMan/files/img-flir.html)

## Samples

- [dexvert samples: flirFPF](https://sembiance.com/fileFormatSamples/image/flirFPF/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://tkimg.sourceforge.net/RefMan/files/img-flir.html>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FLIR Public Format bitmap)
