---
id: lzanim-lza
name: "LZANIM animation"
also_known_as: ["LZA", "Lempel-Ziv-Oberhumer Compressed Animation"]
kinds: ["animation"]
extensions: ["lza"]
mime_types: []
platforms: ["DOS"]
developers: ["Brian Strack Jensen"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples", "date"]
---

# LZANIM animation

A free animation format with 256 colours for DOS, made as a smaller replacement for FLI and FLC. Its author, a member of the group Purple, gave out a player and a converter from FLI and FLC.

## How to recognise it

The file starts with the letters `LZANIM`. The next byte is the version, 1 or 2.

## Versions and variants

| Version | Difference |
|---|---|
| 1 | All blocks of pixels are packed with LZO. The block header has no byte for the kind |
| 2 | A second kind of block stores only the changed pixels |

## What opens it

| Program | What it does |
|---|---|
| PLAYLZA (MS-DOS) | the original player |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Lza/SPEC.md) (C#, mostly AI-written) | reads and writes both versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`LZA.TXT`](https://files.mpoli.fi/unpacked/software/programm/general/lzanim2.zip/lza.txt) by the author, for version 2, with the changes from version 1
- [PNGCrushCS: `SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Lza/SPEC.md): checked with the author's sample file

## Samples

- [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Lza/SPEC.md) names `CAR01.LZA` in the original archive `lzanim2.zip`. It was not opened for this page.

## Original software

- PLAYLZA: the player
- FLI2LZA: the converter

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the format it was meant to replace

## Technical specification

Numbers have the low byte first.

**File header, 17 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `LZANIM` |
| 6 | 1 | version |
| 7 | 2 | number of frames |
| 9 | 2 | width |
| 11 | 2 | height |
| 13 | 4 | pause between frames in milliseconds |

**Frame**: one byte for the kind (1 pixels, 2 palette) and 2 bytes for the number of blocks.

- A palette frame has one block of 768 bytes, not packed, with red, green and blue for 256 colours. PNGCrushCS says that the values go from 0 to 63.
- The blocks of a pixel frame have a header.

| Size | Meaning |
|---|---|
| 2 | lines to skip |
| 1 | kind: 1 LZO, 2 skip. Not present in version 1 |
| 4 | length of the packed data |

The screen is cleared at the start and is kept from frame to frame. A frame writes from the top left pixel on. Each block first skips its lines, which keep their old content, and then goes on from the place where the block before it ended.

- **LZO block**: pixels packed with LZO1C-9, one byte for each pixel. The lines are not packed one by one, so a block unpacks to a run of whole lines.
- **Skip block**: packets with one byte for the number of pixels to skip, one byte for the number of new pixels, and the new pixels. They go on until the packed data ends.

## Open questions and notes

- The author's text names LZO 0.13 of 20 June 1996, so the text for version 2 is not older than that.
- By the author's text the frame count seems to count all frames. PNGCrushCS found that the sample file counts only the pixel frames: it says 72 and has 72 pixel frames and one palette.
- The packing LZO1C is not described here. PNGCrushCS's notes describe its codes.
- Still to find: the date of version 1

## Sources

- Date: no source
- [`LZA.TXT`](https://files.mpoli.fi/unpacked/software/programm/general/lzanim2.zip/lza.txt)
- [PNGCrushCS: `SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Lza/SPEC.md)
