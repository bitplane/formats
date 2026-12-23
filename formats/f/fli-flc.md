---
id: fli-flc
name: "FLI / FLC (Autodesk Animator)"
also_known_as: []
kinds: ["animation"]
extensions: ["fli", "flc"]
mime_types: []
platforms: ["DOS"]
developers: ["Autodesk"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# FLI / FLC (Autodesk Animator)

FLI is the animation format of Autodesk Animator, a paint and animation program for DOS from 1989. FLC is the extended form of Animator Pro, which allows larger pictures. Many programs and games of the 1990s used them.

## How to recognise it

FLI files have `11 AF` at offset 4, and FLC files `12 AF`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| FLI | 1989 | 320 by 200, 256 colours, at most 4,000 frames | Autodesk, [Wikipedia: FLIC (file format)](https://en.wikipedia.org/wiki/FLIC_%28file_format%29) |
| FLC | not found | any size; better packing; small preview picture | Autodesk |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads both |
| ffmpeg | reads both |
| Aseprite FLIC Library (C++) | small library that reads and writes |
| LibFLIC (Rust) | library that reads and writes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Autodesk Animator Pro file formats](http://www.textfiles.com/programming/FORMATS/autodesk.txt), Autodesk's own description
- [The Flic File Format](https://en.wikipedia.org/wiki/FLIC_(file_format)#References), Jim Kent, Dr. Dobb's Journal, March 1993 (linked from Wikipedia)

## Samples

None recorded yet.

## Original software

- Autodesk Animator and Animator Pro, DOS; AAPlay was Autodesk's free player

## Related formats

None recorded yet.

## Technical specification

Little-endian. A 128-byte header: file size, signature, number of frames, width, height, bits per pixel and speed. Each frame is a set of parts: palette changes, a whole picture packed in runs, or only the pixels that changed since the last frame. The last frame leads back to the first, so that the film can repeat.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/FLIC_(file_format)>
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 56
- [Autodesk Animator Pro file formats](http://www.textfiles.com/programming/FORMATS/autodesk.txt)
- [Wikipedia: FLIC (file format)](https://en.wikipedia.org/wiki/FLIC_%28file_format%29)
