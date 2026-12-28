---
id: video-toaster-rtv
name: "RTV video (Video Toaster)"
also_known_as: ["NewTek RTV", "Video Toaster video"]
kinds: ["video"]
extensions: ["rtv"]
mime_types: []
platforms: ["Amiga", "Windows"]
developers: ["NewTek"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# RTV video (Video Toaster)

Video in full quality for the editing system Video Toaster by NewTek. The pictures aren't packed. Each has two fields, one after the other.

## How to recognise it

The file starts with the letters `FMTR`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/vtoaster.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Video Toaster NT](https://archive.org/details/video-toaster-software-nt), NewTek, 1999, Windows NT 4 and 2000: images of the program disc and the discs with content. It works only with the first Video Toaster card for the PC
- [Video Toaster 4.2](https://archive.org/details/video-toaster-v4.2), 1997, Amiga, disc image
- [Video Toaster 4.0](https://archive.org/details/video-toaster-v4.0), 1995, Amiga, disc image

Not checked which of them writes this format.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FMTR` |
| 4 | 4 | version, 1 |
| 8 | 4 | offset of the first frame, at least 0x200 |
| 12 | 28 | unknown |
| 40 | 4 | bytes in a row, twice the width of the picture |
| 44 | 4 | rows in a field, half the height of the picture |

The frames follow without a gap. Each has first the field with the rows 0, 2, 4 and so on, and then that with the rows 1, 3, 5. Two pixels side by side have 4 bytes: U, Y of the left one, V, Y of the right one.

## Open questions and notes

- The tool takes 29,000 / 1001 frames in a second. The American television has 30,000 / 1001, so this looks like a slip.
- Whether files can hold sound isn't told.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
