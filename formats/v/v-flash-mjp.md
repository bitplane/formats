---
id: v-flash-mjp
name: "V.Flash MJP film"
also_known_as: ["MIAV", "MJP"]
kinds: ["video"]
extensions: ["ptx"]
mime_types: []
platforms: ["VTech V.Flash"]
developers: ["VTech"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the console"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "none known"
status: researched
needs: ["date", "software that opens it", "reverse engineering"]
---

# V.Flash MJP film

Films on the discs of the V.Flash, a console for children by VTech. The file is a row of blocks for pictures and sound, named as in AVI. The pictures are close to JPEG, but usual readers can't open them.

## How to recognise it

`MIAV` at the start.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- MultimediaWiki, [MJP](https://wiki.multimedia.cx/index.php?title=MJP): description

## Samples

- <http://samples.mplayerhq.hu/game-formats/vdisc/>

## Original software

- The Amazing Spider-Man: Countdown To Doom, for the V.Flash

## Related formats

- [V.Flash PTX](../v/v-flash-ptx.md) is the picture file of the same discs, with the same extension

## Technical specification

**Head** (64 bytes):

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `MIAV` |
| 4 | 4 | size of this head, 64 |
| 8 | 8 | size of all that follows the head |
| 16 | 4 | number of pictures |
| 20 | 2 | pictures in a second |
| 22 | 2 | unknown, always 5 |
| 24 | 2 | width |
| 26 | 2 | height |
| 28 | 36 | 0 |

**Block:** name (4), time counted in pictures (4), size of the data without these 12 bytes (4), data.

| Name | Data |
| --- | --- |
| `00dc` | a picture |
| `01wb`, `02wb` | sound, one of two tracks |

The head doesn't tell how many tracks there are. The known files have these three. A block of sound has 1470 bytes there, at 15 pictures in a second. It seems to be 11,025 samples in a second with one channel, low byte first.

**Pictures.** They seem to be JPEG files (JFIF 1.01) with bytes swapped and something else changed. What exactly isn't known.

## Open questions and notes

- The description doesn't state the byte order of the numbers. For the sound it says low byte first.
- This rests on one description. No reader was found in na_game_tool, FFmpeg, ScummVM, dexvert or PNGCrushCS.

## Sources

- Date: <https://en.wikipedia.org/wiki/V.Flash>
- [MJP](https://wiki.multimedia.cx/index.php?title=MJP)
