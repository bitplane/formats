---
id: lview-pro-lvp
name: "LView Pro LVP"
also_known_as: []
kinds: ["raster"]
extensions: ["lvp"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1998"
date_basis: "estimate, with a sourced limit of >=1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lViewProImage"]
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "specification"]
---

# LView Pro LVP

A picture file of LView Pro, an image viewer for Windows. The one file that has been described holds a short header and an ordinary JPEG.

## How to recognise it

Begins with `FE CA`. The text `LView Pro Image File` starts at offset 4. The extension is `.lvp`.

Names other tools give it: `LView Pro Image :lvp:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/LViewPro) (C#) | takes the JPEG out |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found for the file format.

- [LView on Wikipedia](https://en.wikipedia.org/wiki/LView): about the program

## Samples

- [dexvert samples: lViewProImage](https://sembiance.com/fileFormatSamples/image/lViewProImage/)

## Original software

- [LView Pro 1.9](https://archive.org/details/LVIEWP19_ZIP) (November 1994) and [1.B](https://archive.org/details/LViewPro_1020) (May 1995), for Windows. Whether they already have `.lvp` isn't known

None of them was opened for this page.

## Related formats

- [JPEG](../j/jpeg.md): the picture inside

## Technical specification

The only source is PNGCrushCS, whose author worked it out from a single file. Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `FE CA` |
| 4 | 21 | `LView Pro Image File` and a zero |
| 25 | | colour depth |
| 29 | 4 | width |
| 33 | 4 | height |
| 101 in that file | | the JPEG |

## Open questions and notes

- Wikipedia dates the first LView to early 1993. When LView Pro began to write `.lvp` files was not found.

## Sources

- Date: <https://en.wikipedia.org/wiki/LView>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/LViewPro`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/LViewPro)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 247
