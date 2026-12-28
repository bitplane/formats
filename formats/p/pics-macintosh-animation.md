---
id: pics-macintosh-animation
name: "PICS (Macintosh animation)"
also_known_as: ["PICS"]
kinds: ["animation"]
extensions: ["pics"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Visual Information", "MacroMind"]
first_released: "1988"
date_basis: "sourced: makers of animation programs agreed on the format at the Macintosh Developers Conference in spring 1988 (format description by MacroMind)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# PICS (Macintosh animation)

An exchange format for animations on the Macintosh. Visual Information had the idea. In spring 1988 Aegis, MacroMind, Silicon Beach and Visual Information agreed to support it. MacroMind Director, SuperCard, Super 3D and Swivel 3D could read and write it. A file is a row of [PICT](../p/pict.md) pictures.

## How to recognise it

The Macintosh marks the file with the type `PICS`. The pictures are in the resource fork, as resources of the type `PICT` with the numbers 128, 129, 130 and so on. On other computers the file is only complete if the resource fork was kept, for example in MacBinary.

## Versions and variants

Only version 0 is known.

## What opens it

| Program | What it does |
|---|---|
| [NIH Image](https://imagej.net/nih-image/) (Macintosh) | opens the file as a stack of pictures and saves stacks this way |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Erik Neumann and Daniel Sadowski, MacroMind: [PICS File Format](https://imagej.net/nih-image/download/documents/pics_format.txt)
- NIH Image: [`File1.p`](https://imagej.net/nih-image/download/source/File1.p.html), a reader and a writer
- [PICS<->QuickTime Stack](https://imagej.net/nih-image/download/programs/PICS%3C-%3EQuickTime%20Stack.html), a HyperCard stack that changes PICS to QuickTime and back; its scripts can be read as text
- [The Complete SuperCard Handbook](https://archive.org/details/completesupercar0000gook), 1989, a book on one of the first programs with PICS

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have no copy of the Macintosh programs of that time, such as Director or SuperCard.

## Related formats

- [PICT](../p/pict.md): the format of each picture

## Technical specification

**Pictures.** Resource `PICT` 128 is the first frame and must be complete. Its frame rectangle gives the size of the animation. The numbers of the others follow without a gap. Each of them is one of three:

- a complete frame with the same rectangle
- a change of a smaller part. Its rectangle says where it belongs, and lies inside that of the first frame. The rest stays as in the frame before
- a frame without any change: all four sides of the rectangle are 0

The number of `PICT` resources is the number of frames. The palettes are in the pictures.

**`INFO` 128** may be missing. The high byte comes first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 black and white, 1 colour |
| 2 | 2 | bits per pixel that suit best: 1, 2, 4, 8 or 16 |
| 4 | 2 | speed: 1 to 200 frames in a second. Less than 0: seconds for each frame, so −5 is 5 seconds |
| 6 | 2 | version, 0 |
| 8 | 4 | the letters of the program that made the file, such as `MMDR` for Director |
| 12 | 4 | bytes of the largest frame, or 0 |

The resource may be longer in later versions. Programs may add resources of their own, which others should leave in place.

## Open questions and notes

- NIH Image doesn't read `INFO`. It draws a small picture over a copy of the frame before.
- The stack takes 1 frame in a second if `INFO` is missing.
- The description says that Director also used Scrapbook files for short animations, up to 256 frames, each with the full size. MacroMind advised those for up to 50 frames, and PICS for more than 100.

## Sources

- Date: <https://imagej.net/nih-image/download/documents/pics_format.txt>
- [PICS File Format](https://imagej.net/nih-image/download/documents/pics_format.txt)
- [`File1.p`](https://imagej.net/nih-image/download/source/File1.p.html)
- [PICS<->QuickTime Stack](https://imagej.net/nih-image/download/programs/PICS%3C-%3EQuickTime%20Stack.html)
