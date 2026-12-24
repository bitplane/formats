---
id: fli-flc
name: "FLI / FLC (Autodesk Animator)"
also_known_as: []
kinds: ["animation"]
extensions: ["fli", "flc", "cel"]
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

- [The FLIC file format](https://www.compuphase.com/flic.htm), CompuPhase: all chunks, with the additions of other programs
- ScummVM, [`cel_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/pink/cel_decoder.cpp): the `.cel` files of the Pink Panther games

## Samples

None recorded yet.

## Original software

- Autodesk Animator and Animator Pro, DOS; AAPlay was Autodesk's free player

## Related formats

None recorded yet.

## Technical specification

Little-endian. A 128-byte header: file size, signature, number of frames, width, height, bits per pixel and speed. Each frame is a set of parts: palette changes, a whole picture packed in runs, or only the pixels that changed since the last frame. The last frame leads back to the first, so that the film can repeat.

### Cel files (CEL)

Animator Pro also saves a cut-out picture or a short moving one as a `.CEL` file. It is an FLC file. What it adds is a place on the screen, in an optional part before the first frame. The offset of the first frame is in 4 bytes at 80 and that of the second at 84, so a reader can jump over the part. The older Animator had [CEL files of its own](../a/animator-pic-cel.md), which start with `19 91`.

| Offset | Size | Meaning |
|---|---|---|
| 128 | 4 | size of the part, with everything in it |
| 132 | 2 | 0xF100 |
| 134 | 2 | number of pieces in it |
| 136 | 8 | zero |
| 144 | 4 | size of the first piece |
| 148 | 2 | its type: 3 for the place of a cel, 2 for settings of the program |

A piece of type 3 has 64 bytes. After size and type come x and y of the origin or centre, two values for stretching, three for turning, the current frame, 2 unused bytes, the see-through colour (2 bytes each) and values that only the program EGI uses.

## Open questions and notes

- The two Pink Panther adventures that ScummVM plays also have `.cel` files, with the FLC mark. ScummVM reads the extra part in another way: the first piece comes right after the 6 bytes of size and 0xF100, and 2 more bytes stand before x and y. It takes the first pixel of the first frame as the see-through colour.

## Sources

- Date: <https://en.wikipedia.org/wiki/FLIC_(file_format)>
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [The FLIC file format](https://www.compuphase.com/flic.htm)
- [`cel_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/pink/cel_decoder.cpp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 56
- [Autodesk Animator Pro file formats](http://www.textfiles.com/programming/FORMATS/autodesk.txt)
- [Wikipedia: FLIC (file format)](https://en.wikipedia.org/wiki/FLIC_%28file_format%29)
