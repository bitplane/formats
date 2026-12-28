---
id: thunder-in-paradise-drl
name: "DRL film (Thunder in Paradise)"
also_known_as: []
kinds: ["animation"]
extensions: ["drl"]
mime_types: []
platforms: ["DOS"]
developers: ["Philips POV Entertainment"]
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
needs: ["date"]
---

# DRL film (Thunder in Paradise)

Films with 320 × 200 pixels and 256 colours from the DOS version of the game Thunder in Paradise (1995). A frame changes one rectangle with a run length packing for colours below 224.

## How to recognise it

There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/drl.rs`

## Samples

The discs linked below have about 200 of these films in the folder `VRL`: on the first `CREDITS.DRL` (4,236,153 bytes) and `CV011010.DRL` (2,266,162 bytes), on the second `N1014010.DRL`.

## Original software

- [Thunder in Paradise, for DOS](https://archive.org/details/thunder-in-paradise-For-DOS): 1995, images of both discs

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, low byte first, unless something else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version |
| 2 | 2 | number of frames n |
| 4 | 6 | unknown |
| 10 | 2 | size of the pictures in sectors |
| 12 | 2 | unknown |
| 14 | 2 | number of sound blocks in advance |
| 16 | 2 | number of colours |
| 18 | 2 | not 0: frames can change the palette |
| 20 | 2 | size of a sound block |
| 22 | 40 | unknown |
| 62 | 2 | kind of sound |
| 64 | 2 | unknown |
| 66 | 2 | first colour |
| 68 | 2 | last colour |
| 70 | 3 each | palette, red, green, blue up to 63. The reader fills it in from colour 0 on |
| | 4n | offsets of the frames |
| | 2n | running length of the sound at each frame. Only the low 2 bytes are kept |

Then, from the next multiple of 2048 on, comes the sound in advance, and from the next multiple of 2048 after it the frames.

**Frame:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size with these 13 bytes |
| 2 | 2 | size of the sound |
| 4 | 2 | left column of the rectangle |
| 6 | 2 | top row |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 1 | mode |

If frames can change the palette, the first colour (1 byte), the number of colours (1 byte) and the colours follow. After them come the packed pixels up to the size less the sound, then the sound: 8 bits with a sign, one channel, 11,025 samples in a second.

The first byte of the packed pixels isn't used by the reader. The others fill the rectangle row by row:

| Byte | Meaning |
|---|---|
| 0x00–0xDF | one pixel with this colour |
| 0xE0–0xEF | byte − 0xE0 + 2 pixels stay as they were |
| 0xF0–0xFE | byte − 0xF0 + 3 pixels get the colour that follows |
| 0xFF | the next byte + 18 pixels stay as they were |

A run can go on in the next row. If the left column is 0 and the width is 160, each pixel is drawn twice, so that the picture has the full width.

The film has no value for its speed. The tool divides the length of all sound by the number of frames.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Thunder_in_Paradise_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- Date and maker: <https://en.wikipedia.org/wiki/Thunder_in_Paradise_(video_game)>
