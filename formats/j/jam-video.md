---
id: jam-video
name: "JAM video"
also_known_as: []
kinds: ["animation"]
extensions: ["jam"]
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

# JAM video

A video format with 256 colours that turns up in various games, says the reader's list of formats. A frame is stored plain, packed on its own, or packed with pieces of the frame before. It has no sound that the reader knows of.

## How to recognise it

The file starts with the letters `JAM` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/jam.rs` and `FORMATS.md`

## Samples

None recorded yet.

## Original software

Not found. The list of the reader says only that the format turns up in various games, and names none.

## Related formats

Other formats with the ending `.jam`: [JAM (compressed image)](../j/jam-compressed-image.md), [JAM (Disney's Aladdin)](../j/jam-disney-s-aladdin.md).

## Technical specification

Numbers have 4 bytes, low byte first. After the 4 letters come the width, the height and the number of frames. Then follow parts with a header of 16 bytes:

| Offset | Meaning |
|---|---|
| 0 | kind: 0 a frame, 2 the palette. Others are skipped |
| 4 | packing |
| 8 | size of the part, with these 16 bytes |
| 12 | size after unpacking |

**Palette:** red, green and blue, with values up to 255. If there are fewer than 256 colours, they are the last ones of the palette.

**Frame:** one byte for each pixel, top row first. The packing is:

- **2:** plain
- **1:** packed on its own. 4 bytes give 32 flags, which are used from the lowest bit up. A flag 1 means one plain byte. A flag 0 means a copy, a number of 2 bytes with the low byte first. The upper 5 bits + 3 are the length. The distance back is 0x821 − the lower 11 bits, so between 34 and 2081 bytes.
- **0:** the same flags and plain bytes, but a copy is always taken from the frame before. It starts at the current place + the lower 11 bits − 0x400, and has the upper 5 bits + 3 bytes.

After 32 flags are used up, the next 4 bytes with flags follow.

## Open questions and notes

- The reader shows 10 frames a second. The file has no field for the speed that the reader knows of.
- The source names no game. No search for a second reader was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
