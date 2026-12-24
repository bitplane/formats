---
id: argonaut-brp
name: "Argonaut BRP"
also_known_as: ["BRP", "BVID", "BRender movie"]
kinds: ["animation", "video"]
extensions: ["brp"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Argonaut Games"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the games"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "official document"]
---

# Argonaut BRP

Films in games by Argonaut, for example FX Fighter, Alien Odyssey and Croc. They have 256 colours or 24 bits and are packed in several simple ways.

## How to recognise it

`BRPP` at the start.

## Versions and variants

- Pictures with 8 or 24 bits

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`argo_brp.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/argo_brp.c) and [`argo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/argo.c): reader

## Samples

None recorded yet.

## Original software

- FX Fighter (1995), Alien Odyssey (1995), Croc: Legend of the Gobbos (1997)

## Related formats

- [Argonaut AVS (Creature Shock)](../a/argonaut-avs.md)

## Technical specification

Numbers have the low byte first where nothing else is said.

**Head:** `BRPP`, number of tracks (4), bytes in a second (4). Then for each track: kind (4 letters), number (4), length in milliseconds (4), bytes in a second (4), size of the further data (4), further data.

| Kind | Further data |
| --- | --- |
| `BVID` | pictures: number (4), width (4), height (4), bits of a pixel (4) |
| `BASF` | sound: the head of an ASF file by Argonaut (24 bytes) |
| `MASK` | masks: number, width, height (4 each) |

**Packets:** number of the track (4), −1 is the end; time in milliseconds (4); size (4); data. Sound starts with 20 bytes: number of blocks (4), samples in a block (4), unknown (4), samples in a second (2), unknown (2), flags (4: bit 0 16 bits, bit 1 two channels).

**Pictures** start with a name (4 letters):

| Name | Data |
| --- | --- |
| `PAL8` | palette: first colour (2), number (2), red, green, blue. The picture is cleared |
| `AVCF` | whole picture from a table |
| `ALCD` | changes from a table |
| `RLEF`, `RLED` | runs. `RLEF` is a key picture |
| `MAD1` | steps, see below |

All but `MAD1` are only for 256 colours. The pictures build on the last one.

*Table:* 256 squares of 2 × 2 pixels (top left, top right, bottom left, bottom right). `AVCF`: a byte with the number for each square, row by row. `ALCD`: first a bit for each square, highest first, in one row over the whole picture and filled to a whole byte. Then a byte for each bit that is 1.

*Runs:* n (1), c (1). n not 0: n pixels with the colour c. n 0: skip c pixels. Both go on in the next row.

**`MAD1` with 256 colours.** A row of steps, each with a byte for its kind. 0xFF is the end.

| Kind | Meaning |
| --- | --- |
| 8 | a colour for each square of 8 × 8 |
| 7 | moves, see below |
| 6 | a byte for each pixel |
| 5 | a colour for each square of 2 × 2 |
| 2 | changes, see below |

*Moves:* size s of the squares (1), 0 is the end; number (2, **high byte first**); then for each: x / s, y / s (1 each), a, b (1 each). With c = (a & 63) × 256 + b the square is copied from the same picture, from x + (c & 127) − 64 and y + (c >> 7) − 64. Overlapping parts are treated as if they were copied through a buffer within a row, and the rows start from the bottom if the source is above.

*Changes:* a byte with k in the upper 2 bits and s in the lower 6 bits. If s is 63, skip 62 pixels and read the next byte. Otherwise skip s pixels and read k + 1 bytes. Each has four pixels, lowest bits first: 0 stays, 1 as the pixel on the left (in the first column the last pixel of the row above), 2 as the pixel above, 3 a new byte. It ends with the last row.

**`MAD1` with 24 bits** has the kinds 7 (the same), 8 (squares of 12 × 12, 3 bytes each: red, green, blue) and 12. In kind 12 comes first a bit for each square of 4 × 4, lowest bit first, **column by column**, (n + 7) / 8 bytes for n squares. For each square with 1 a byte is read with 2 bits for each of its four rows, lowest first:

| Row | Meaning |
| --- | --- |
| 0 | stays |
| 1 | read a byte p and remember it |
| 2 | use the last remembered p |
| 3 | read a byte p that isn't remembered. New pixels are in the short form |

p has 2 bits for each pixel, lowest first: 0 stays, 1 as the one on the left, 2 as the one above, 3 a new pixel. In the short form a new pixel is 4 bits (lower half of a byte first, starting anew for each square): v tells a pixel of the same picture at x − 5 + 2 × (v & 3) and y − 5 + 2 × (v >> 2). In the long form it is a byte v. Below 128 it is a pixel of the same picture at x − 14 + (v & 15), y − 4 + (v >> 4). Otherwise two more bytes follow, high byte first, and the colour is (v & 127) × 131072 + these two bytes.

## Open questions and notes

- FFmpeg names a kind 3 for 256 colours but doesn't read it.
- The colour of the long form is as the code has it: the two bytes give 16 bits, but v is moved by 17. This looks like a slip, or bit 16 isn't used.
- FFmpeg refuses sizes that aren't even.

## Sources

- Date: <https://en.wikipedia.org/wiki/FX_Fighter>
- [`argo_brp.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/argo_brp.c)
- [`argo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/argo.c)
