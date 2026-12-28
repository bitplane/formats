---
id: bureau-13-video
name: "Films of Bureau 13"
also_known_as: ["b13_fli", "b13_gl", "Bureau 13 video"]
kinds: ["animation"]
extensions: ["gl"]
mime_types: []
platforms: ["DOS"]
developers: ["Take-Two Interactive"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Films of Bureau 13

Films of the adventure game Bureau 13. The parts of a FLIC film stand between pieces of plain sound. Many films lie together in a file with a list of names.

## How to recognise it

There is no signature. A film starts with a 0 of 2 bytes, and at offset 30 a row of parts begins.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | takes the films out of the GL file and converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/fli.rs`, function `open_b13`, and `src/input/archives/b13gl.rs`: a reader

## Samples

- [Bureau 13](https://archive.org/details/msdos_Bureau_13_1995): `DATA.GL` (12 MB), `SETUP.GL` and `TEXT.GL` in `Bureau13/B13` of the ZIP file. They were not opened, so it is not known which of them holds films

## Original software

- [Bureau 13](https://archive.org/details/b13cdr), Take-Two Interactive, 1995, for DOS
- [Bureau 13, demo](https://archive.org/details/B13DEMO), 1995
- [Bureau 13, Chinese edition](https://archive.org/details/bureau-13-tw-1995-dos), 1995

None of them was opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) describes the frames.

## Technical specification

Numbers have the low byte first.

**GL file.** Number of files (2 bytes) and offset of the list (4 bytes). The list has 12 bytes for each file: offset (4) and name (8 bytes, filled up with 0). A file goes up to the offset of the next one, the last up to the list.

**Film:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 |
| 2 | 8 | unknown |
| 10 | 4 | samples in a second |
| 14 | 12 | unknown |
| 26 | 4 | size g of the first group |
| 30 | g | first group of parts |

After each group stand 8 bytes, probably the size of the sound in the next group (4) and the size of the next group (4), and then that group.

A part has its kind (1 byte), an unknown byte, the size of its data (4 bytes) and the data:

| Kind | Data |
|---|---|
| 2 | sound, 8 bits without a sign, one channel. Without a part of this kind, or with an empty one, at the start the film is silent |
| 3 | head of a FLIC film, at least 128 bytes |
| 4 | parts of a FLIC film, that is frames |
| other | skipped |

Head and frames are described in [FLI / FLC (Autodesk Animator)](../f/fli-flc.md). A new head can come in the middle of the film. Its picture must not be larger than the first one. With a new head the whole field is cleared to colour 0. A smaller picture is drawn at its top left.

The tool shows 10 frames in a second and doesn't use the time in the head.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Bureau_13_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
