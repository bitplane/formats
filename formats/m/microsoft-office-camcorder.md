---
id: microsoft-office-camcorder
name: "Microsoft Camcorder Video (CGDI)"
also_known_as: ["CGDI", "Microsoft Office Camcorder"]
kinds: ["video", "vector"]
extensions: ["avi"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1997"
date_basis: "sourced: the drivers are from Office 97"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["official document"]
---

# Microsoft Camcorder Video (CGDI)

Recordings of the screen by the Camcorder of Office 97. They don't hold pixels but the drawing commands that Windows carried out, much like a Windows Metafile with times.

## How to recognise it

The packing `CGDI` in an AVI file.

## Versions and variants

- The Camcorder can also write programs that play themselves

## What opens it

| Program | What it does |
|---|---|
| Windows with the driver of Office 97 | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [Microsoft Office Camcorder Video (CGDI) — record inspection](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Cgdi/SPEC.md): description of a part of the commands

## Samples

- FFmpeg's sample collection, [`CGDI`](https://samples.ffmpeg.org/V-codecs/CGDI/)

## Original software

- Microsoft Camcorder, on the disc of Office 97

## Related formats

- [Windows Metafile](../w/windows-metafile.md) has similar commands
- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) is the file around it

## Technical specification

Numbers have the low byte first and mostly 2 bytes, with sign. A picture is a row of commands without filling:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size with this head |
| 4 | 2 | command |
| 6 | 4 | time in milliseconds since the start |
| 10 | | data |

| Command | Data |
| --- | --- |
| 0x05 | line to: x, y, number of the pen |
| 0x06 | move to: x, y |
| 0x0A | frame of dots: left, top, right, bottom |
| 0x12 | rectangle: left, top, right, bottom, number of the brush, number of the pen |
| 0x13 | rectangle with round corners: the same with width and height of the round part before the brush |
| 0x1A | bitmap: x, y, width, height, x and y in the source, first row, number of rows, use of the colours, then the bitmap with its head (40), palette and pixels |
| 0x1B | bitmap in another size: x, y, width, height, x, y, width and height in the source, way of mixing (4), use of the colours, then the bitmap |
| 0x3E | way of filling polygons |
| 0x3F | new brush: number, style, colour (4), hatch |
| 0x42 | new pen: number, style, width x, width y, colour (4) |
| 0x49 | end, everything is thrown away |

A pen or a brush is named by the number that it got when it was made.

## Open questions and notes

- The description has seen 37 kinds of commands in one file. Only those above are explained.

## Sources

- Date: the description names Office 97
- [Microsoft Office Camcorder Video (CGDI) — record inspection](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Cgdi/SPEC.md)
