---
id: infogrames-mux
name: "MUX video (Infogrames)"
also_known_as: ["Infogrames MUX"]
kinds: ["animation"]
extensions: ["mux"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Infogrames"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game Chaos Control"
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

# MUX video (Infogrames)

Films with 256 colours from several games of Infogrames, among them Chaos Control (1995). Runs of pixels are described by single bits, and the data can be packed once more in one of two ways.

## How to recognise it

The file starts with the bytes 07 AA 00 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it. Some films of Chaos Control use a kind of frame that it doesn't know |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/mux.rs`: a reader

## Samples

- [samples.mplayerhq.hu, `game-formats/chaoscontrol-mux`](https://samples.mplayerhq.hu/game-formats/chaoscontrol-mux/): seven films of the game, such as `intro1.mux` and `credits.mux`

## Original software

- [Chaos Control](https://archive.org/details/chaos-control), 1995, for DOS; image of the CD
- [Chaos Control](https://archive.org/details/macpcChaosControl), for DOS and Macintosh; image of the CD, with files of 1995 and 1996
- [Chaos Control, German edition](https://archive.org/details/chaos-control-dos-german), 1995, for DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0xAA07 |
| 4 | 2 | size of the head |
| 6 | 2 | number of entries n in the table |
| 8 | 4 | unknown |
| 12 | 2 | time of a frame. The unit is 12 ticks of the PC's timer, which has 1,193,182 in a second |
| 14 | 2 | samples in a second |
| 16 | 4 | size of the picture buffer |
| 20 | 2 | size of the sound buffer |
| 22 | 4 | size of the load buffer |
| 26 | 2 | sound buffers |
| 28 | 2 | width, up to 800 |
| 30 | 2 | height, up to 600 |
| 32 | 4n | offsets of the frames. The last entry is 0xFFFFFFFF |

The highest two bits of an offset don't belong to it. At each offset stands a row of parts: kind (1 byte), another kind (1), size of the data (4), data.

| Kind | Data |
|---|---|
| 5 | number of the frame (2 bytes). It ends the frame, and the next one is at the next offset |
| 6, 7 | sound, 8 bits without a sign, one channel |
| 0x64, 0x6F | picture |
| 0x65, 0x70 | palette, 768 bytes, red, green, blue up to 255 |

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | packing t |
| 1 | 4 | place of the first pixel that changes, row × width + column. If it is width × height, nothing changes |
| 5 | 4 | size of the steps a |
| 9 | 4 | size of the colours b |
| 13 | | steps and colours |

| t | Data from 13 on |
|---|---|
| 0, 2 | a bytes of steps, then b bytes of colours |
| 1, 3 | the colours, packed with the first method, b bytes when unpacked. The steps follow where these data end |
| 4, 6 | steps and colours together, packed with the second method, a + b bytes when unpacked |
| 8 | not known. It occurs with pictures of up to 320 × 240 |

**Steps.** They are bits, half bytes and bytes in one stream. For bits a number of 4 bytes is read when none is left, and its highest bit comes first. For half bytes a byte is read, and its upper half comes first; the lower half is kept for the next time.

| Bits | Meaning |
|---|---|
| 0 | one pixel |
| 1 0 and a half byte n | n + 4 pixels. If n is 0, a byte follows, and it is byte + 20 pixels |
| 1 1 0 | 2 pixels |
| 1 1 1 0 | 3 pixels |
| 1 1 1 1 with t = 0, 1, 4 | 4 pixels |
| 1 1 1 1 0 with t = 2, 3, 6 | 4 pixels |
| 1 1 1 1 1 with t = 2, 3, 6 | a byte follows: so many pixels stay as they were |

Each of these steps but the last takes one byte from the colours and gives it to all its pixels. It goes on to the end of the picture.

**First method** (only for bytes below 128): a byte below 128 is itself. A higher one is a copy with the distance 256 − byte and a length of half byte + 2.

**Second method:** a number of 4 bytes holds the flags, the highest bit first. The lowest bit that is 1 only marks the end of the flags, so there are at most 31 of them, and then the next number is read. A flag 1 means that half byte + 1 plain bytes follow. A flag 0 is a copy: distance (1 byte), then length less 2 (half byte). Half bytes work as above, one byte for two of them, upper half first.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Chaos_Control_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
