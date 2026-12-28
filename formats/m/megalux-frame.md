---
id: megalux-frame
name: "Megalux Frame"
also_known_as: []
kinds: ["raster"]
extensions: ["frm"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "documentation"]
---

# Megalux Frame

One frame of video, saved as a plain picture. According to PNGCrushCS, Megalux was a video capture product; nothing else was found about it.

## How to recognise it

Begins with `FRM` and a number from 1 to 5. The extension is `.frm`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | reads five kinds of pixels |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/tree/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/MegaluxFrame) (C#) | reads and writes kind 4 only |
| XnView | reads kind 4 only, according to PNGCrushCS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From FFmpeg's source. Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `FRM` |
| 3 | 1 | kind of pixels |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | pixels, not packed |

| Kind | Pixels |
|---|---|
| 1 | 16 bits, low byte first, five for each colour, with red in the highest |
| 2 | red, green, blue, unused |
| 3 | red, green, blue |
| 4 | blue, green, red, unused |
| 5 | blue, green, red, transparency (0 is solid; 255 minus the value gives the usual form) |

## Open questions and notes

- PNGCrushCS says that XnView expects the pixels at offset 24 and not at 8. Which is right was not found, since no real file is at hand. PNGCrushCS follows XnView.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [ffmpeg: `libavformat/frmdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/frmdec.c)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/MegaluxFrame`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MegaluxFrame)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 272
