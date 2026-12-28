---
id: cd-graphics
name: "CD Graphics (CD+G)"
also_known_as: ["CDG", "CD+Graphics", "karaoke CD graphics"]
kinds: ["video"]
extensions: ["cdg"]
mime_types: []
platforms: ["audio CD players"]
developers: ["Philips", "Sony"]
first_released: "<=1995"
date_basis: "sourced limit: the date of a description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# CD Graphics (CD+G)

Pictures on an audio CD, known above all from karaoke. The commands for drawing are kept in parts of the disc that a normal player ignores. Files with the ending `.cdg` hold only these commands, and usually lie beside a file with the music.

## How to recognise it

The file has no head. It consists of packets of 24 bytes. The lower 6 bits of the first byte of each packet are 9 (a drawing command) or 0 (nothing).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CD+G Revealed](https://jbum.com/cdg_revealed.html), Jim Bumgardner, 1995: a description made while writing a player
- FFmpeg, [`cdg.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/cdg.c) and [`cdgraphics.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cdgraphics.c): a reader

## Samples

None recorded yet.

## Original software

- [Karaoke Builder 2.0](https://archive.org/details/tucows_241589_Karaoke_Builder), April 2002, for Windows, makes such discs
- [Karaoke Builder Studio](https://archive.org/details/tucows_296970_Karaoke_Builder_Studio), October 2004, for Windows
- [Karaoke Builder Player 2.2.29](https://archive.org/details/karaokebuilder-2.2.29), a player

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From "CD+G Revealed" and the source of FFmpeg. The standard itself is an addition to the "Red Book" for audio CDs by Philips and Sony and has to be bought.

The field has 300 × 216 pixels. The middle part of 288 × 192 pixels is for the picture, a border of 6 pixels at the left and right and 12 at the top and bottom has one colour. There are 16 colours, chosen out of 4096.

### Packets

There are 300 packets in a second: 4 in each of the 75 sectors. So the place in the file gives the time. The field starts out with colour 0.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 9 for a drawing command |
| 1 | 1 | the command |
| 2 | 2 | check bytes |
| 4 | 16 | data |
| 20 | 4 | check bytes |

Only the lower 6 bits of each byte count. The upper two belong to other uses on the disc and have to be cleared.

| Command | Meaning |
|---|---|
| 1 | fill the field |
| 2 | fill the border |
| 6 | draw a tile |
| 20 | scroll, and fill what becomes free with a colour |
| 24 | scroll, and bring in at one side what leaves at the other |
| 28 | see-through colours |
| 30 | set colours 0 to 7 |
| 31 | set colours 8 to 15 |
| 38 | draw a tile with exclusive or |

**Fill the field (1).** Byte 0: colour (lower 4 bits). Byte 1: number of the repeat (lower 4 bits). Discs send this command several times to be safe. Those with a number other than 0 can be ignored.

**Fill the border (2).** Byte 0: colour (lower 4 bits).

**Tile (6 and 38).** A tile is 6 pixels wide and 12 high.

| Byte | Meaning |
|---|---|
| 0 | colour for bits with 0 (lower 4 bits) |
| 1 | colour for bits with 1 (lower 4 bits) |
| 2 | row (lower 5 bits), in units of 12 pixels |
| 3 | column (6 bits), in units of 6 pixels |
| 4–15 | the 12 rows. Bit 5 is the left pixel, bit 0 the right one |

With command 38 the colour number is combined with the number already in the field by exclusive or.

**Scroll (20 and 24).** Byte 0: colour for the free part, only for command 20 (lower 4 bits). Byte 1 is for left and right, byte 2 for up and down. Bits 4 and 5 are the direction:

| Value | Byte 1 | Byte 2 |
|---|---|---|
| 0 | don't scroll | don't scroll |
| 1 | 6 pixels to the right | 12 pixels down |
| 2 | 6 pixels to the left | 12 pixels up |

The low bits of the two bytes (3 bits in byte 1, from 0 to 5, and 4 bits in byte 2, from 0 to 11) move the view by single pixels without changing the field. With both together the picture can move smoothly.

**Colours (30 and 31).** 8 colours of 2 bytes. With the upper 2 bits of each byte removed, the first byte has 4 bits of red and the upper 2 bits of green, the second the lower 2 bits of green and 4 bits of blue. FFmpeg multiplies the values by 17 to get 0 to 255.

**See-through colours (28).** Used to lay the picture over another film. FFmpeg takes one byte for each of the 16 colours: 0 can't be seen through, 63 almost fully.

## Open questions and notes

- The description gives the inner part as (6, 12, 294, 204), which are the corners, not the size. In another place it calls the middle part 294 × 204.
- FFmpeg fills the border only if the lower 4 bits of byte 1 are 0, as with command 1. The description knows no repeat number there.
- FFmpeg applies the small moves of the scroll command to the field itself and shifts later tiles by the same amount.
- The description mentions an extended form with more colours, and one with MIDI, without giving details.

## Sources

- Date: <https://jbum.com/cdg_revealed.html>
- [CD+G Revealed](https://jbum.com/cdg_revealed.html)
- [`cdg.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/cdg.c)
- [`cdgraphics.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cdgraphics.c)
