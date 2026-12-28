---
id: jack-orlando-avx
name: "AVX film (Jack Orlando)"
also_known_as: []
kinds: ["animation"]
extensions: ["avx"]
mime_types: []
platforms: ["Windows"]
developers: ["TopWare Interactive"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# AVX film (Jack Orlando)

Films with 256 colours from the adventure game Jack Orlando (1997). A film has several animations one after another, each made of changes to the frame before, and sound in stereo.

## How to recognise it

The letters `FLX` and a byte 0 stand at the start of each animation. The first one is at 0x2710C in files with sound of 8 bits and at 0x1AECC in files with sound of 16 bits.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/avx.rs`

## Samples

- [Jack Orlando](https://archive.org/details/Jack_Orlando_-_A_Cinematic_Adventure_1997_TopWare_NL_en): the folder `MOVIES` of the CD has the films, such as `INTRO.AVX`, `OUTRO.AVX` and `83JC.AVX`

## Original software

- [Jack Orlando](https://archive.org/details/Jack_Orlando_-_A_Cinematic_Adventure_1997_TopWare_NL_en), TopWare, edition for the Netherlands in English, for Windows; image of the CD, files up to February 1998
- [Jack Orlando](https://archive.org/details/msdos_Jack_Orlando_1997), 1997

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of animations |
| 2 | 1 | unknown |
| 3 | 1 | bits of a sample: 8 or 16. 0 means 8 |
| 4 | 160,000 or 110,272 | sound in advance, the longer one with 8 bits |
| | | the animations |

**Animation:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | size of the animation with this number |
| 0x04 | 4 | another size, not used |
| 0x08 | 4 | `FLX`, 0 |
| 0x0C | 2 | number of frames |
| 0x0E | 2 | width |
| 0x10 | 2 | height |
| 0x12 | 2 | frames in a second, below 25 |
| 0x14 | 8 | unknown |

At the start of an animation the picture is cleared to colour 0. After the header come blocks with a kind (2 bytes), the size with these 6 bytes (4 bytes) and data:

| Kind | Data |
|---|---|
| 0 | changes from the top left on |
| 1 | place of the first pixel (4 bytes, row × width + column), then changes |
| 2 | as kind 1, but packed |
| 4 | palette: 256 colours of 2 bytes (5 bits red on top, 6 bits green, 5 bits blue) if the size is 0x206, or 768 bytes with red, green, blue if it is 0x306 |

The kinds 0 to 2 can have no data. Then the frame is the same as the one before.

**Changes** are repeated steps of three parts: number of pixels to skip (1 byte), number of pixels n (1 byte), n pixels. A pixel with the value 0 leaves the old one in place. Counting goes on from the end of a row to the next row.

**Packed changes (kind 2)** start with the size after unpacking + 8 (4 bytes), then the place of the first pixel (4 bytes). In the rest, 0xFF stands for a run: the next byte is the value and the one after it the length. All other bytes are plain.

**Sound.** After each block of kind 0 to 2 there is a size that includes its own 4 bytes, the sound, and 4 bytes that aren't used if the animation goes on. Sound has 15,360 samples in a second and two channels.

- 8 bits: samples without sign, left and right in turn
- 16 bits: IMA ADPCM with 4 bits for a sample. After offset 4 there are 16 unknown bytes and then the start values for left and right: a sample (2 bytes) and a step number (2 bytes) each. 110,248 bytes of sound follow. Data come in groups of 8 bytes: 4 bytes with 8 samples for the left side, 4 bytes for the right side, the lower half of a byte first

## Open questions and notes

- The reader allows for frames that are cut off, which it found in the file INTRO.AVX. It also allows for a new `FLX` header in the middle of an animation.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Jack_Orlando>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
