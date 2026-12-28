---
id: sgi-movie
name: "Silicon Graphics movie (MV)"
also_known_as: ["SGI Movie", "IRIX movie", "Indigo Magic movie", "MVC1", "MVC2"]
kinds: ["video"]
extensions: ["mv", "movie", "sgi"]
mime_types: []
platforms: ["IRIX"]
developers: ["Silicon Graphics"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Silicon Graphics movie (MV)

The film format of the workstations by Silicon Graphics. It can hold plain pictures, two simple packings of its own (Motion Video Compressor 1 and 2), run lengths or JPEG pictures, together with sound.

## How to recognise it

The file begins with `MOVI` and a version below 3 as a number of 2 bytes.

## Versions and variants

- **2:** a head with fixed places
- **0:** a head with names and values. Here the two bytes after the version are 3

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mvdec.c): reader of the file
- FFmpeg, [`mvcdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mvcdec.c): the two packings

## Samples

None recorded yet.

## Original software

The maker's programs are Moviemaker and Movieplayer, which the [guide to the Indy](https://archive.org/details/sgi-indy-product-guide-94) of July 1994 names among its tools for digital media. They belong to the IRIX system. A disc whose list names them was not found; these are the nearest:

- [IRIX 6.5.16](https://archive.org/details/irix-6-5-16): the discs of the system
- [SGI Desktop Special Edition 1.1](https://archive.org/details/SGIDesktopSpecialEdition11), 1995, and [1.0](https://archive.org/details/SGIDesktopSpecialEdition10)
- [Hot Mix 4](https://archive.org/details/sgi_Hot_Mix_4), 1993: a disc of demos

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the high byte first.

### Version 2

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MOVI` |
| 4 | 2 | 2 |
| 6 | 10 | not known |
| 16 | 8 | pictures in a second, floating point |
| 24 | 2 | 1 with sound, 2 without |
| 26 | 2 | not known |
| 28 | 4 | number of pictures |
| 32 | 4 | packing: 1 MVC1, 2 plain |
| 36 | 4, 4 | width, height |
| 44 | 12 | not known |
| 56 | 4 | sound samples in a second |
| 60 | 4 | bytes of a sample |
| 64 | 4 | form of the samples, 401 means with sign |
| 68 | 4 | channels |
| 72 | 8 | not known |
| 80 | 128 | title |
| 208 | 256 | remark |
| 464 | 128 | not known |
| 592 | 20 for each picture | list |

Each entry of the list has the place in the file (4), the size of the sound (4), the size of the picture (4) and 8 bytes that aren't known. The picture stands right after its sound. Plain pictures have 4 bytes for a pixel: alpha, red, green, blue.

### Version 0

After `MOVI`, 0 (2) and 3 (2) there are 4 bytes that aren't known. Then come tables: first one for the whole film, then one for the sound, if there is any, and one for the pictures. Each table begins with 4 bytes that aren't known, the number of entries (4) and 4 more bytes. An entry has a name (16 bytes, filled with 0), the size of the value (4) and the value as **text**.

| Table | Names |
|---|---|
| film | `__NUM_I_TRACKS` (tracks with pictures), `__NUM_A_TRACKS` (tracks with sound), `TITLE`, `COMMENT`, `LOOP_MODE`, `NUM_LOOPS`, `OPTIMIZED` |
| sound | `__DIR_COUNT` (entries in the list), `AUDIO_FORMAT` (401: with sign), `COMPRESSION` (100: none), `NUM_CHANNELS`, `SAMPLE_RATE`, `SAMPLE_WIDTH` (bytes), `DEFAULT_VOL` |
| pictures | `__DIR_COUNT`, `COMPRESSION`, `FPS`, `WIDTH`, `HEIGHT`, `PIXEL_ASPECT`, `ORIENTATION` (1101: the bottom row comes first), `INTERLACING`, `PACKING`, `Q_SPATIAL`, `Q_TEMPORAL` |

| COMPRESSION | Meaning |
|---|---|
| `1` | MVC1 |
| `2` | plain: alpha, blue, green, red |
| `3` | run lengths of SGI |
| `10` | JPEG |
| `MVC2` | MVC2 |

After the tables come the lists, first for the sound, then for the pictures. Each entry has the place (4), the size (4) and 8 bytes that aren't known.

### MVC1

15 bits for a pixel: red in the highest bits, then green and blue, 5 bits each. The picture is made of squares of 4 × 4 pixels, from left to right and from the top down. A width or height that can't be divided by 4 is rounded up.

Each square has a mask (2) and two colours (2, 2). If the top bit of the first colour is set, six more colours (2 each) follow. The lowest bit of the mask is the top left pixel, and the bits go row by row.

- With two colours: bit 1 is the first colour, bit 0 the second
- With eight colours each quarter of 2 × 2 pixels has its own pair: top left the colours 0 and 1, top right 2 and 3, bottom left 4 and 5, bottom right 6 and 7. Bit 1 is the first of the pair

### MVC2

| Size | Meaning |
|---|---|
| 2, 2 | width, height |
| 1 | 0. Other values aren't read |
| 1 | number of colours |
| 3 for each | the colours: red, green, blue |

Then come the squares of 4 × 4 pixels. Width and height are rounded down to a multiple of 4. Only the first 128 colours can be used. The first byte *a* tells the kind:

| *a* | Meaning |
|---|---|
| 192–255 | a grey square. The lower 6 bits are the brightness |
| 128–191 | a square of any colour. The lower 6 bits are blue, then green (1) and red (1) follow with 8 bits |
| 0–127 | the number of a colour. Another byte *b* follows |

The 6 bits are made into 8 by adding the top 2 bits again at the bottom.

- *b* from 128 up: *b* − 128 is the second colour. If both are the same, the square has this one colour. Otherwise a mask of 2 bytes follows
- *b* below 128: it is the second colour, and six more follow (1 each), then a mask of 2 bytes. The pairs belong to the quarters as in MVC1

The mask has its **low** byte first. Its lowest bit is the top left pixel, and the bits go row by row. Here bit 0 is the first colour of the pair, bit 1 the second.

## Open questions and notes

- FFmpeg takes the order of the bytes in plain pictures differently in the two versions.
- FFmpeg turns the picture over for `ORIENTATION` 1101 only with MVC2 and in readers that look for this.

This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- FFmpeg, [`mvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mvdec.c): the maker
- [`mvcdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mvcdec.c)
- [SGI Indy Product Guide](https://archive.org/details/sgi-indy-product-guide-94), July 1994
