---
id: ark-of-time-an
name: "AN animation (Ark of Time)"
also_known_as: []
kinds: ["animation"]
extensions: ["an"]
mime_types: []
platforms: ["DOS"]
developers: ["Trecision"]
first_released: "1997"
date_basis: "sourced: the game came out in March 1997"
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

# AN animation (Ark of Time)

Animations with 320 × 200 pixels and 256 colours from the adventure game Ark of Time. Only changed pixels are stored. The palettes of all frames stand together at the start.

## How to recognise it

There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the animation into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ark_an.rs`

## Samples

None recorded yet.

## Original software

- [Ark of Time](https://archive.org/details/Ark_of_Time_1997_Dice_NL_M4), Trecision, 1997, DOS, disc image
- [Ark of Time](https://archive.org/details/msdos_Ark_of_Time_1997), 1997, DOS, as a ZIP file

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file has these parts:

1. size of the list of frames (4 bytes)
2. the list of frames
3. 5120 bytes that the reader skips
4. the frames

**List.** An entry has no fixed size. It starts with a byte of flags and 2 unknown bytes. Then follow, in this order:

| Flag | Data |
|---|---|
| 0x20 | 5 unknown bytes |
| 0x40 | 1 unknown byte |
| 0x80 | 1 unknown byte |
| 0x10 | a palette of 768 bytes, red, green, blue up to 63. It is used from this frame on |

The number of entries is the number of frames. The first one must have a palette.

**Frame:** the size of the data (4 bytes), then steps, from the top left on. The low 7 bits of a byte are a number of pixels. If they are 0, the number stands in the next 2 bytes. If the highest bit is set, that many plain pixels follow, otherwise they are skipped and stay as they were.

The reader shows 10 frames in a second.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: [Wikipedia, "Ark of Time"](https://en.wikipedia.org/wiki/Ark_of_Time)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
