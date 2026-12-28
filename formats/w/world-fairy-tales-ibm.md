---
id: world-fairy-tales-ibm
name: "IBM film (World Fairy Tales)"
also_known_as: ["World Fairy Tales video"]
kinds: ["animation"]
extensions: ["tj", "tj_"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "developer", "platform", "samples", "original software"]
---

# IBM film (World Fairy Tales)

Cartoons of a CD-ROM series with fairy tales. The file starts with the letters `IBM`, which has probably nothing to do with the company. Inside there is a bitmap for the first frame and FLC data without their heads for the others.

## How to recognise it

The file starts with the letters `IBM` and a space, then a 0 of 4 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ibm.rs`: a reader

## Samples

None recorded yet.

## Original software

Not found. The name was looked for in the titles and the full text of archive.org. A disc called Fractured Fairy Tales is there, but it is a different program. No site of the maker is known.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The picture has 512 × 384 pixels, and the tool shows 10 frames in a second.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `IBM` and a space |
| 4 | 4 | 0 |
| 8 | 2 | 24 |
| 10 | 2 | number of frames n |
| 12 | 4 | offset of the tables |

Directly before the tables, at that offset less 197,632, stands the first frame like in a BMP file: 256 colours of 4 bytes (blue, green, red, unused), then 512 × 384 bytes with the **bottom row first**.

**Tables:**

1. n records of 50 unknown bytes
2. n records of 18 unknown bytes
3. the heads of the FLC frames: size (4 bytes), 0xF1FA (2), number of parts, 0 or 1 (2). With one part its head follows: size (4) and kind (2), always 7. The list ends where the number at the place of 0xF1FA is another one

**Changes.** After the tables come the data of the frames without any head, one after another. The size of each is that of its part less 6. A frame without a part has no data and repeats the last picture. The data are the word deltas (kind 7) of FLC, see [FLI / FLC (Autodesk Animator)](../f/fli-flc.md).

**Sound.** After the last frame 16 bytes are skipped. Then come blocks, each with its size (4 bytes) and samples of 8 bits without a sign, one channel, 22,050 in a second. If the size is 0x10001 and the next number is 22,050, a head of 16 bytes stands there and the size comes after it.

## Open questions and notes

- The 16 bytes that are skipped seem to be such a head as well: 0x10001, 22,050 and 8 more bytes. The source doesn't say so.
- The reader's colours aren't changed during the film.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
