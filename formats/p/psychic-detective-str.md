---
id: psychic-detective-str
name: "STR film (Psychic Detective)"
also_known_as: []
kinds: ["animation"]
extensions: ["str"]
mime_types: []
platforms: ["DOS"]
developers: ["Colossal Pictures", "Electronic Arts"]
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

# STR film (Psychic Detective)

The films of the interactive movie Psychic Detective in its DOS version. Each frame brings its own tables of small tiles, three with 256 entries at most, and then one byte for each square of 4 × 4 or 2 × 2 pixels.

## How to recognise it

There is no signature for the whole file. It is a row of parts, and pictures have the name `MRFI`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/psy_str.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Psychic Detective](https://archive.org/details/msdos_Psychic_Detective_1995), DOS, 1995, images of the three CDs
- [Psychic Detective, disc 3](https://archive.org/details/Nova_PsychicDetective-Disc3_USA), North America, image of the CD

## Related formats

None known.

## Technical specification

Numbers have the low byte first. A part has a name (4 bytes), its size with these 8 bytes (4), and data. The tool shows 15 frames in a second.

| Name | Data |
|---|---|
| `MRFI` | frame |
| F8 F8 F7 F7 | sound, IMA ADPCM with 22,050 samples in a second. Each part starts afresh. The lower half of a byte comes first. A part of less than 0xF00 bytes has one channel. In larger ones the samples go in turn to the left and the right, but both are worked out with the same running state |

**Frame:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | 5 or 6 |
| 2 | 2 | number a of small tiles for the upper part |
| 4 | 2 | number b of small tiles for the lower part |
| 6 | 2 | number c of large tiles |
| 8 | 2 | size of the bits: 152 = 160 × 120 pixels, 600 = 320 × 240 |
| 10 | 2 | size p of a palette in bytes |
| 12 | 2 | row where the lower part begins |
| 14 | 2 | 0 |
| 16 | p | palette |
| | 4 (a + b + c) | the same tiles for 256 colours |
| | 6a | small tiles for the upper part |
| | 6b | small tiles for the lower part |
| | 6c | large tiles |
| | 152 or 600 | bits |
| | | numbers of tiles |

The palette and the first tables are for a screen with 256 colours, and the reader leaves them out.

**Tile:** four values for brightness, top left, top right, bottom left, bottom right, then two for colour, u and v, both with a sign. The colour has 16 bits:

- red = (y + u + 14) / 8, up to 31
- green = (y − u / 2 − v / 4 + 18) / 4, up to 63
- blue = (y + v + 14) / 8, up to 31

All divisions round down, and results are cut to the allowed numbers.

**Picture.** There is one bit for each square of 4 × 4, from left to right and from top to bottom. The bits stand in numbers of 4 bytes, the highest bit first.

- 0: one byte, the number of a large tile. Each of its four pixels is drawn as 2 × 2.
- 1: four bytes, the numbers of small tiles for the four quarters, top left, top right, bottom left, bottom right.

At the row given at offset 12 the small tiles of the lower part take the place of those of the upper part.

## Open questions and notes

- The reader reads as many large tiles as there are small ones for the upper part (a instead of c). That looks like a slip.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Psychic_Detective_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
