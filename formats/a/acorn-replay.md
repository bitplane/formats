---
id: acorn-replay
name: "Acorn Replay (ARMovie, RPL)"
also_known_as: ["ARMovie", "RPL", "Replay movie", "Acorn Replay Video"]
kinds: ["video"]
extensions: ["rpl"]
mime_types: []
platforms: ["RISC OS", "DOS", "Windows"]
developers: ["Acorn Computers"]
first_released: "<=1992"
date_basis: "sourced limit: the films of June 1992 on the [demonstration disc](https://archive.org/details/cdrom-riscos-replay)"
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

# Acorn Replay (ARMovie, RPL)

The film format of the Acorn Archimedes and its followers. A head of 21 lines of text names the methods for picture and sound by number, so that programs could be added for new ones. Later the games of Eidos used the same file on the PC.

## How to recognise it

The first line of the file is `ARMovie`.

## Versions and variants

The file is the same for all; the number in line 5 tells the method of the pictures:

| Number | Method |
|---|---|
| 0 | only sound |
| 1 | [Moving Lines (Acorn Replay)](../a/acorn-moving-lines.md) |
| 2, 3, 5 | not packed, see below |
| 7, 17, 19 | [Moving Blocks (Acorn Replay)](../a/acorn-moving-blocks.md), HQ, Super |
| 100–130 | [Escape video (Eidos)](../e/eidos-escape.md) |
| 500 | [Ace Film](../a/ace-film.md) |
| 600, 601 | Microsoft Video 1 |
| 602 | Cinepak |
| 800 | [LinePack (Acorn Replay)](../a/acorn-linepack.md) |
| 802 | Movie 16:3 |

## What opens it

| Program | What it does |
|---|---|
| [NihAV](https://nihav.org/) | reads most methods, but not 100 and 802 |
| [FFmpeg](https://ffmpeg.org/) | reads the file with the methods 124 and 130 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- NihAV, [`armovie.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/demuxers/armovie.rs): a reader of the file
- NihAV, [`rawvideo.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/rawvideo.rs) and [`yuvtab.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/yuvtab.rs): pictures that aren't packed, and the colours
- FFmpeg, [`rpl.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/rpl.c): another reader of the file

## Samples

- [Acorn Replay demonstration disc](https://archive.org/details/cdrom-riscos-replay): films of June 1992 in the folder `MOVIES`, such as `ACCIDENT`, `DOCKS` and `FERRY`
- [Cineclips](https://archive.org/details/cdrom-riscos-cineclips): films under `VIDEO`, such as those in `VIDEO/BIRDS`

## Original software

- [Acorn Replay demonstration disc](https://archive.org/details/cdrom-riscos-replay), Acorn, 1992, for RISC OS
- [Cineclips](https://archive.org/details/cdrom-riscos-cineclips), Oregan, 1995, for RISC OS: films, and players for the methods 2 to 9 and 800 to 803
- [RISC Disc 2](https://archive.org/details/cdrom-riscos-risc-disc-2), for RISC OS: the folder `_ARMOVIE` with players and with documents on the file and on the programs
- [Acorn User CD 7](https://archive.org/details/cdrom-riscos-au-cd7), 2000, for RISC OS: later versions of these

None of them was opened for this page.

## Related formats

- [Ace Film](../a/ace-film.md) can be put into such a file.

## Technical specification

### Head

The head is text. Each line ends with a line feed (0x0A). A number may have spaces in front, and what comes after it is a remark for people, with a few exceptions.

| Line | Meaning |
|---|---|
| 1 | `ARMovie` |
| 2 | name of the film |
| 3 | date and owner |
| 4 | author and other things |
| 5 | method of the pictures, see above |
| 6 | width |
| 7 | height |
| 8 | bits of a pixel. If the letters `YUV` stand in this line, the colours are YUV, otherwise RGB |
| 9 | pictures in a second, can have a decimal point |
| 10 | method of the sound: 0 none, 1 plain, 2 ADPCM, 101 plain or ADPCM of Eidos |
| 11 | samples in a second. Numbers below 1000 are probably the length of a sample in millionths of a second |
| 12 | number of channels |
| 13 | bits of a sample. The words `linear` and `unsigned` in this line matter with 8 bits; without them the samples are logarithmic (VIDC) |
| 14 | pictures in each chunk |
| 15 | number of the **last** chunk. There is one more, as the first is 0 |
| 16 | size of the chunks 0, 2, 4 and so on, for the memory |
| 17 | size of the chunks 1, 3, 5 and so on |
| 18 | offset of the list of chunks |
| 19 | offset of a sprite that stands for the film |
| 20 | size of this sprite |
| 21 | offset of the list of whole pictures, can be missing in older files |

With several sound tracks the lines 10 to 13 have a part for each. Between two parts stand `|` and the number of the next track, starting with 2.

### Chunks

The list of chunks is text too, with a line for each chunk:

`offset , size of the pictures ; size of the sound`

More sound tracks follow in the same form as above, `|2` and a size and so on. At the offset lie first the pictures of the chunk and right after them the sound of each track. Pictures don't have a common head. Where one ends has to be found with the method itself.

Sound of the method 101 has plain samples without a sign if it has 8 bits. With 4 bits it is IMA ADPCM. NihAV takes ADPCM for everything but 8 bits, and also for 8 bits together with the pictures of method 122.

### Pictures that aren't packed

| Method | Pixels | Data |
|---|---|---|
| 2 | 1 | 2 bytes, low byte first. RGB: the lowest 5 bits are red, then green, then blue. YUV: Y, U, V in the same places |
| 3 | 2 side by side | 20 bits: Y of the left one, Y of the right one, U, V |
| 5 | 2 × 2 | 32 bits: Y of the four (top left, top right, bottom left, bottom right), U, V, and 2 bits that aren't used |

The methods 3 and 5 are known with YUV only. Each value has 5 bits. The values are read as one row of bits, the lowest bit of a byte first. The top row comes first.

### Colours in YUV

Y goes from 0 to 31. U and V are numbers with a sign: 0 to 15 are positive, for 16 to 31 take 31 away. So 0 and 31 both mean 0. The colours on a scale from 0 to 31:

- red = Y + 0.701 × V
- green = Y − 0.172 × U − 0.357 × V
- blue = Y + 0.886 × U

Values outside are limited, and the fraction is cut off.

## Open questions and notes

- The makers' own documents were not read for this page. They are on [RISC Disc 2](https://archive.org/details/cdrom-riscos-risc-disc-2) in `_ARMOVIE/DOCUMENTS` (`AE7DOC`, `CODECIF`, `PROGIF` and others) and, in later versions, on [Acorn User CD 7](https://archive.org/details/cdrom-riscos-au-cd7) in `_MOVIES/_ARMOVIE/DOCUMENTS`.
- FFmpeg takes only the first sound track.
- FFmpeg reads the lines 6 to 8 without a look at the letters `YUV`, because the two methods it knows don't need them.
- NihAV reads the methods 3 and 5 as 8-bit YUV and spreads U and V in a slightly different way: 0 to 15 become 128 to 255, and 16 to 31 become 0 to 127.

## Sources

- Date: no source
- [`armovie.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/demuxers/armovie.rs)
- [`rawvideo.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/rawvideo.rs)
- [`yuvtab.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/yuvtab.rs)
- [`rpl.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/rpl.c)
