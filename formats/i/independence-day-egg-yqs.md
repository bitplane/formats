---
id: independence-day-egg-yqs
name: "EGG and YQS video (Independence Day)"
also_known_as: ["YQS", "EGG"]
kinds: ["animation"]
extensions: ["yqs", "egg"]
mime_types: []
platforms: ["Windows", "Sega Saturn"]
developers: ["Radical Entertainment"]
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
needs: ["date", "samples"]
---

# EGG and YQS video (Independence Day)

Two closely related film formats of the flight game Independence Day (1997): `.yqs` on the PC and `.egg` on the Sega Saturn. A frame is divided into smaller and smaller squares, with separate brightness and colour.

## How to recognise it

An EGG film starts with the letters `EGG` and a byte 0. A YQS film has no signature. In both the frames start at 2048.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/yqs.rs` and `egg.rs`: readers

## Samples

None recorded yet.

## Original software

- [Independence Day 1.1](https://archive.org/details/IndependenceDayTheGameCd), Windows 95, 1997, image of the disc
- [Independence Day](https://archive.org/details/independence-day_202406), Windows, image of the disc, published by Fox Interactive
- [Día de la Independencia](https://archive.org/details/caras_pc_games_2000_dia_de_la_independencia_dump), Windows, Spanish, given away with a magazine in 2000

Of the version for the Sega Saturn only [the manual](https://archive.org/details/Independence_Day_The_Game_1997_Fox_US) was found.

None of them was opened for this page.

## Related formats

- [HotHouse EGG](../h/hothouse-egg.md): another format with the same ending and the same first letters

## Technical specification

The picture has 320 × 200 pixels and 15 frames in a second. YQS has the low byte first in all numbers, EGG the high byte. The frames start at offset 2048 and follow without gaps.

| | YQS | EGG |
|---|---|---|
| Head | number of frames (2 bytes), samples in a second or 0 (2) | `EGG`, 0; unknown (4); number of frames (4) |
| Size of a frame | first 4 bytes of the frame, a multiple of 2048 up to 0x20000 | always 0x5000 |
| Sound | in the frames | none known |

**Head of a frame.** All offsets have 4 bytes and count from the start of the frame:

| YQS | EGG | Meaning |
|---|---|---|
| 0 | | size of the frame |
| 4 | 0 | offset of the brightness values |
| 8 | 4 | offset of the brightness bits |
| 12 | 8 | offset of the values of colour u |
| 16 | 12 | offset of its bits |
| 20 | 16 | offset of the values of colour v |
| 24 | 20 | offset of its bits |
| 28 | | offset of the sound |
| 32 | | size of the sound |
| 36 | 24 | 32 patterns of 4 brightness values, one byte each |

**Values** have 5 bits. Three of them are packed in a number of 2 bytes: the first in the lowest 5 bits, the next above it, then the third. The highest bit isn't used.

**Bits.** In YQS they are read from the lowest bit of a byte up. In EGG they are read from numbers of 4 bytes, high byte first, also from the lowest bit up.

**Brightness.** The squares of 8 × 8 pixels go from left to right and from top to bottom. The four quarters of a square come in the order top left, top right, bottom left, bottom right.

1. One bit: 0 means that the 8 × 8 square stays as it was.
2. After a 1, one more bit: 0 means that the square gets one value.
3. After another 1, each quarter of 4 × 4 has one bit. 0 means that it stays as it was. After a 1 comes a bit: 0 gives it one value, 1 divides it into four squares of 2 × 2.
4. A square of 2 × 2 is coded in different ways:

| Bits in YQS, in the order they are read | Square of 2 × 2 |
|---|---|
| 0 | stays as it was |
| 1 0 0 | one value |
| 1 0 1 | four values: top left, top right, bottom left, bottom right |
| 1 1 0 | one value, which is the number of a pattern; its four values are used in the same order |
| 1 1 1 | the same, but the upper and lower row of the pattern change places |

| Bits in EGG | Square of 2 × 2 |
|---|---|
| 0 0 | stays as it was |
| 0 1 | one value |
| 1 0 | four values |
| 1 1 a b | a pattern as above. If a is 1, its rows change places. If b is 1, its columns do |

**Colour.** The planes u and v have 160 × 100 values. They work the same way with squares of 4 × 4: one bit for "changed", one bit for "divided", then a "changed" bit for each quarter of 2 × 2, and after that a bit: 0 means one value, 1 means four. There are no patterns here. Both planes start with 15 everywhere, the brightness with 0.

**Colours of the pixels.** With u and v less 15, each result is rounded and cut to 0 to 31:

- red = 1.00309 y + 0.964849 u + 0.61786 v
- green = 0.996776 y − 0.270706 u − 0.644788 v
- blue = 1.0085 y − 1.11049 u + 1.69957 v

This is the YIQ of American television, with u for I and v for Q.

**Sound** in YQS is IMA ADPCM with one channel, the upper half of a byte first. The state goes on from frame to frame and starts with 0.

## Open questions and notes

- The tool shows 15 frames in a second. The files have no value for it.
- The source doesn't name YIQ. That was found by comparing the factors.
- This rests on one tool with a reader for each kind. No search for a second one was made.

## Sources

- Maker: [the game at archive.org](https://archive.org/details/IndependenceDayTheGameCd)
- Date: <https://en.wikipedia.org/wiki/Independence_Day_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
