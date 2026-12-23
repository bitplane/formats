---
id: electric-image
name: "Electric Image"
also_known_as: []
kinds: ["raster"]
extensions: ["ei", "eidi"]
mime_types: []
platforms: ["Macintosh", "Windows"]
developers: ["Electric Image"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["electricImage"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Electric Image

The picture and animation format of ElectricImage, a 3D animation program for the Macintosh and later Windows. One file can hold many frames.

## How to recognise it

Extension `.ei` or `.eidi`. NihAV looks for `EIDI` at offset 65, which is where a MacBinary file has the type of the Macintosh file inside. The program relied on that type, so a plain copy may have no signature.

Names other tools give it: `Electric Image :eidi:`.

## Versions and variants

NihAV reads only files with version number 5.

## What opens it

| Program | What it does |
|---|---|
| NihAV `na_eofdec` (Rust) | decodes every frame: 1, 8, 16, 24 and 32 bits per pixel; MacBinary files, version 5 only |
| PNGCrushCS (C#) | decodes the picture: checked by its author on 18 real files; follows NihAV's layout |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: electricImage](https://sembiance.com/fileFormatSamples/image/electricImage/)

## Original software

- ElectricImage Animation System, Macintosh and Windows, commercial

## Related formats

None recorded yet.

## Technical specification

From NihAV: big-endian. Version (2 bytes), number of frames (4 bytes), then the frames. Each has a time as a floating-point number, height, width, bits per pixel, the size of its data and, for up to 256 colours, a palette. Pixels are packed in runs: a byte below 128 repeats the next pixel, and a larger one is followed by pixels as they are.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ElectricImage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ElectricImage)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 136
- [NihAV: `na_eofdec`](https://nihav.org/)
- [Wikipedia: Electric Image Animation System](https://en.wikipedia.org/wiki/Electric_Image_Animation_System)
