---
id: pray-for-death-cda
name: "CDA film (Pray for Death)"
also_known_as: ["LSANM"]
kinds: ["animation"]
extensions: ["cda"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Light Shock Software"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# CDA film (Pray for Death)

Films with up to 320 × 240 pixels and 256 colours from the fighting game Pray for Death. A frame can copy parts of itself, also backwards. The film can fade in and out through a table of frames at the start.

## How to recognise it

The file starts with the letters `LSANM`, a byte 1 and the version, 1 or 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns films of version 2 into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/cda.rs`

## Samples

- In `pfddemo.zip` of [the demo](https://archive.org/details/pfddemo), 16 May 1996: `ANCH.CDA`, `ANVS.CDA`, `ANWI.CDA`, `PBCH.CDA`, `PBVS.CDA` and `PBWI.CDA`
- In `Pray_for_Death_1996.zip` of [the game](https://archive.org/details/msdos_Pray_for_Death_1996), folder `PrayforD/PRAY`: nine files, `CHEAT.CDA`, `CLOSEUP.CDA`, `HAND1.CDA`, `HAND1R.CDA`, `HAND1T.CDA`, `HAND2.CDA`, `HAND2R.CDA`, `HAND2T.CDA` and `TALK.CDA`

## Original software

- [Pray for Death, demo](https://archive.org/details/pfddemo), DOS, 1996
- [Pray for Death](https://archive.org/details/msdos_Pray_for_Death_1996), DOS, 1996, with an image of the CD
- [Pray for Death](https://archive.org/details/pray-for-deaht), 1996

## Related formats

None known.

## Technical specification

Numbers have the low byte first. This is version 2.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | `LSANM` |
| 5 | 1 | 1 |
| 6 | 1 | version |
| 7 | 1 | sound channels, 0 to 2 |
| 8 | 2 | samples in a second |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 2 | unknown. The reader only takes 17 |
| 16 | 2 | number of palettes |
| 18 | 4 | offset of the first frame |
| 22 | 4 | number of frames |
| 26 | 4 | bytes of sound for a frame |
| 30 | 14 each | table of frames |

**Table of frames:** size of the picture (4), size of the sound (4), unknown (3), how many times the frame is shown again (1), kind (1), step for fading (1).

| Kind | Meaning |
|---|---|
| 1 | takes the next palette |
| 2 | fades out. It is shown 64 / step times more |
| 3 | takes the next palette and fades out |
| 5 | takes the next palette and fades in |
| 6 | fades in |
| others | nothing special |

For fading, a value starts at 64 and goes down by the step with each picture that is shown. The colours are multiplied by value / 64 when fading out and by (64 − value) / 64 when fading in.

**Palettes** stand after the table: number of colours − 1 (1 byte), a byte, the colours (red, green, blue up to 63). If the byte isn't 0, 16 more bytes for each colour follow, a table for fading that the tool doesn't use.

**Frame:** first the picture, then the sound. The picture starts with a kind (1 byte; the reader doesn't know what is different if it is 1), the first pixel (1 byte) and the number of steps (4 bytes). The steps begin with the second pixel and write over the old frame:

| Byte | Meaning |
|---|---|
| 0 | skip n + 45 pixels, n has 1 byte |
| 1 | skip n + 45 pixels, n has 2 bytes |
| 2 | skip n + 301 pixels, n has 1 byte |
| 3 | skip n + 557 pixels, n has 1 byte |
| 4 | a colour (1 byte), then how many pixels get it (2 bytes) |
| 5 | a colour (1 byte), then how many pixels get it (1 byte) |
| 6–59 | byte − 6 pixels get the colour that follows |
| 60–129 | byte − 60 plain pixels follow |
| 130–169 | copy byte − 124 pixels. The place in this frame follows (2 bytes, counted from the first pixel) and goes up |
| 170–209 | copy byte − 164 pixels. The place follows and goes **down** with each pixel |
| 210–255 | skip byte − 210 pixels |

A copy can take pixels that are already new as well as old ones.

**Sound:** number of samples (4 bytes), then bits, the highest of a byte first. The first sample of each channel has 8 bits. For the others:

| Bits | Sample |
|---|---|
| 0 and 4 bits | the last sample of the channel + a number with sign, −8 to 7 |
| 1 0 and 5 bits n | + (n + 8) if n is below 16, otherwise + (n − 40), which is −24 to −9 |
| 1 1 and 8 bits | the sample itself |

Samples have no sign. With two channels, left and right come in turn. One frame lasts 3/50 of a second in the tool.

## Open questions and notes

- The tool doesn't read version 1.
- This rests on one reader. No search for a second one was made.

## Sources

- Date, maker: [the demo at archive.org](https://archive.org/details/pfddemo)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
