---
id: fenix-bennugd-map
name: "Fenix / BennuGD map"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["map", "fpg"]
mime_types: []
platforms: []
developers: []
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fenixMap"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Fenix / BennuGD map

No description yet.

## How to recognise it

Names other tools give it: `Fenix Map :map:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| BennuGD engine (C, open source) | decodes the picture: its load_map and save_map read and write the format, 1 to 32 bits a pixel; the engine source was not read |
| XnView | named in its format list, depth unknown |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | partial: layout from: not stated; first picture of a DIV .fpg set; no outside check claimed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: fenixMap](https://sembiance.com/fileFormatSamples/image/fenixMap/)
- compressed with gzip

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://wiki.bennugd.org/index.php?title=MAP>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 153
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/DivGameMap`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/DivGameMap)
