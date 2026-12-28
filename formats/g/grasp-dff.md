---
id: grasp-dff
name: "GRASP difference file (DFF)"
also_known_as: ["DFF", "GRASP DFF"]
kinds: ["animation"]
extensions: ["dff"]
mime_types: []
platforms: ["DOS"]
developers: ["Paul Mace Software"]
first_released: "<=1994"
date_basis: "sourced limit: the description is on a CD of 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# GRASP difference file (DFF)

DFF files belong to GRASP, a program for animations on the IBM PC. A file holds the differences from one picture to the next, so that a film can be played fast.

## How to recognise it

There is no signature. The file begins with the number of frames, the bits per pixel and the number of planes. The position of the first frame, at byte 4, is usually 0.

[RenderWare models](../r/renderware-dff.md) have the same ending.

## Versions and variants

- The film can be made for one page of the screen or for two. With two pages, each frame is the difference from the frame before the last one. The maker says that this is only for pictures with 16 colours.

## What opens it

| Program | What it does |
|---|---|
| GRASP | the original program; plays the films |

This comes from the maker's description. No files have been opened to test it.

## Documentation

- [DFF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FGRASP%2FDFF.TXT): a letter by Paul Mace Software, the publisher of GRASP, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

- [GRASP editor](http://cd.textfiles.com/californiacollect/his030/graspedt.zip): for DOS, 503,969 bytes, dated 20 July 1991 in the list of the disc, which calls it "GRASP animation editor". Not checked that it writes this kind of file

## Related formats

- [GRASP GL](../g/grasp-gl.md): the collection of pictures and script that GRASP plays
- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): another film format made of differences

## Technical specification

Numbers are those of a DOS program in C: 16-bit `int` and 32-bit `long`, low byte first.

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 2 | number of frames |
| 2 | 1 | bits per pixel |
| 3 | 1 | number of planes |
| 4 | 16 for each frame | list of frames |

Each entry of the list:

| Size | Meaning |
|---:|---|
| 4 | position of the frame, counted from the end of the list |
| 4 | `dfflen`, by its name the length of the data |
| 2, 2 | width and height of the part that changes |
| 2, 2 | its place on the screen, x and y |

The part that changes can differ from frame to frame. The data go row by row, and nothing runs on from one row into the next. Each piece begins with a byte:

| Byte | Meaning |
|---|---|
| `00` to `3F` | leave out this number of bytes |
| `40` to `7F` | repeat: the low 6 bits are the count |
| `80` to `FF` | copy: the low 7 bits are the count |

If the count is 0 (`00`, `40` or `80`), the 16-bit word after it is the count.

The file has no palette. The first picture is usually a GIF, PIC or PCX file with the same name as the DFF, and has the colours. The first frame can also be in the DFF itself, as the difference from nothing.

## Open questions and notes

- In the text, the remark for `dfflen` is "width and height of frame", which seems to be a slip.
- The letter does not say whether the copied bytes replace the old ones or are combined with them, nor how several planes are stored.
- The writer says that he made the format four or five years before the letter. The letter has no date.

## Sources

- [DFF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FGRASP%2FDFF.TXT)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
- Date: [the same collection on a CD of 1994](https://archive.org/details/EncyclopediaOfGraphicsFileFormatsCompanionCd-rom), file `FORMATS/GRASP/SPEC/DFF.TXT`
