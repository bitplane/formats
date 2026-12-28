---
id: ratvid
name: "RATVID video"
also_known_as: ["VIDPAK", "Ratvideo"]
kinds: ["animation"]
extensions: ["vdo", "vdx"]
mime_types: []
platforms: ["DOS"]
developers: ["Toys for Bob", "Electronic Arts"]
first_released: "<=1994"
date_basis: "sourced limit: the year of The Horde"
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

# RATVID video

Films with 256 colours from several games published by Electronic Arts and from The Horde. A bit for each pixel tells whether it changes, and the new pixels follow. In a second form each row is first copied from the row above it.

## How to recognise it

The file starts with the letters `RATVID` and the number 1.

## Versions and variants

In The Horde files with the ending `.vdx` hold several films one after another, which make one long one. Such a file starts with their number (2 bytes). Each film is complete with its own head.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it and takes the films out of `.vdx` files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/ratvid.rs` and `src/input/archives/horde.rs`: a reader

## Samples

None recorded yet.

## Original software

The Horde, published by Crystal Dynamics:

- [The Horde, demo](https://archive.org/details/HORDEDEM), DOS, 1994
- [The Horde](https://archive.org/details/msdos_The_Horde_1994), DOS, 1994
- [The Horde](https://archive.org/details/the-horde-crystal-dynamics-1994disk-1), DOS, 1994, images of the six floppy disks
- [The Horde, shareware](https://archive.org/details/the-horde), DOS, image of the floppy disk
- [The Horde](https://archive.org/details/panasonic-3do-the-horde-usa-longbox), 3DO, 1994, North America, image of the CD; its films may be of another kind

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `RATVID` |
| 6 | 2 | version, 1 |
| 8 | 1 | frames in a second |
| 9 | 1 | sound: 0 none, 1 plain, 2 packed |
| 10 | 2 | unknown |
| 12 | 2 | number s of samples for a frame |
| 14 | 1 | unknown |
| 15 | 1 | clear colour |
| 16 | 2 | number of frames |
| 18 | 2 | width, up to 320 |
| 20 | 2 | height, up to 240 |
| 22 | 2 | number of colours n |
| 24 | 3n | colours, red, green, blue up to 255 |

For each frame a picture follows, then its sound.

**Picture.** It starts with a number t of 2 bytes:

| t | Meaning |
|---|---|
| 0 | the picture stays as it was |
| 1 | a whole picture: size (2 bytes) and packed data |
| 2 | another t follows. The change is made with rows from above, see below |
| others | the bits for the pixels. With bit 15 the low 15 bits are the size of packed data. Otherwise t is the size of the plain data, (width × height + 7) / 8 |

After the bits come the new pixels. They start with a number of 2 bytes: 0 = there are none, 0xFFFF = a second number of 2 bytes gives the size of packed data, other numbers = so many plain pixels.

The bits go through the picture row by row without gaps, the highest of a byte first. 1 means that the pixel gets the next new value. With t = 2 each row except the first is first made the same as the new row above it, and then its bits are used.

**Packed data:** size after unpacking (2 bytes), size of the rest (2), then:

| Byte | Meaning |
|---|---|
| 0x00–0x7F | this many plain bytes follow |
| 0x80–0xFE | byte − 0x80 + 1 times the value that follows |
| 0xFF | a number of 2 bytes, then a value: number + 1 times the value |

**Sound.** The tool takes 11,000 samples in a second, 8 bits without a sign, one channel. Plain sound has s bytes for each frame. Packed sound starts with its size (2 bytes). The first byte is a sample, then:

| Byte | Meaning |
|---|---|
| 0x80–0xFF | a sample with the value (byte − 0x80) × 2 |
| 0x40–0x7F | the last sample is repeated byte − 0x40 times |
| 0x10–0x1F | 32 samples from 4 bytes, one bit each, the highest first: 1 = + f, 0 = − f |
| 0x20–0x2F | 32 samples from 8 bytes, two bits each: −2 f, −f, + f, + 2 f |
| 0x30–0x3F | 32 samples from 16 bytes, half bytes, the upper one first: 0 to 7 = −8 f to −f, 8 to 15 = + f to + 8 f |

f is the lower half of the byte plus 1. The steps are added to the last sample, and the result is cut to 0 to 255.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Maker of The Horde: [Wikipedia: The Horde](https://en.wikipedia.org/wiki/The_Horde_%28video_game%29)
- Date: <https://en.wikipedia.org/wiki/The_Horde_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
