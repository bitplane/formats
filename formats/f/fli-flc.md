---
id: fli-flc
name: "FLI / FLC (Autodesk Animator)"
also_known_as: []
kinds: ["animation"]
extensions: ["fli", "flc", "cel"]
mime_types: []
platforms: ["DOS"]
developers: ["Autodesk"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# FLI / FLC (Autodesk Animator)

FLI is the animation format of Autodesk Animator, a paint and animation program for DOS from 1989. FLC is the extended form of Animator Pro, which allows larger pictures. Many programs and games of the 1990s used them.

## How to recognise it

FLI files have `11 AF` at offset 4, and FLC files `12 AF`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| FLI | 1989 | 320 by 200, 256 colours, at most 4,000 frames | Autodesk, [Wikipedia: FLIC (file format)](https://en.wikipedia.org/wiki/FLIC_%28file_format%29) |
| FLC | not found | any size; better packing; small preview picture | Autodesk |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads both |
| ffmpeg | reads both |
| Aseprite FLIC Library (C++) | small library that reads and writes |
| LibFLIC (Rust) | library that reads and writes |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts both, and the forms of several games |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Autodesk Animator Pro file formats](http://www.textfiles.com/programming/FORMATS/autodesk.txt), Autodesk's own description
- [The Flic File Format](https://jacobfilipp.com/DrDobbs/articles/DDJ/1993/9303/9303a/9303a.htm), Jim Kent, Dr. Dobb's Journal, March 1993: by the author of Animator, with a reader in C
- [FLI files](https://steve.hollasch.net/cgindex/formats/fli.html), Mike Haaland: only the older FLI, with its five kinds of pieces

- [The FLIC file format](https://www.compuphase.com/flic.htm), CompuPhase: all chunks, with the additions of other programs
- FFmpeg: [`flicvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/flicvideo.c) and [`flic.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/flic.c): a reader
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fli.rs`: a reader
- ScummVM, [`cel_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/pink/cel_decoder.cpp): the `.cel` files of the Pink Panther games
- [FLI.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FFLI%2FFLI.TXT): file formats of Animator Pro, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [EMCONJ1.FLI](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FFLI%2FEMCONJ1.FLI), [GASPRA.FLI](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FFLI%2FGASPRA.FLI), [EMCONJ.FLC](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FFLI%2FEMCONJ.FLC), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- Autodesk Animator and Animator Pro, DOS; AAPlay was Autodesk's free player

## Related formats

None recorded yet.

## Technical specification

Numbers have the low byte first. A film is a head of 128 bytes, then one part for each frame. After the last frame often comes one more, the ring frame, which leads back to the first, so that the film can repeat.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the file |
| 4 | 2 | 0xAF11 for FLI, 0xAF12 for FLC, 0xAF44 for other numbers of bits |
| 6 | 2 | number of frames, without the ring frame |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | bits of a pixel, mostly 8 |
| 14 | 2 | flags, 0 or 3 |
| 16 | 4 | time of a frame, in FLI in units of 1/70 of a second, in FLC in thousandths of a second |
| 20 | 2 | 0 |
| 22 | 16 | FLC: date (4 bytes) and maker (4) at the start, the same of the last change |
| 38 | 4 | FLC: width and height of a square, 2 bytes each |
| 42 | 38 | used by the program EGI |
| 80 | 4 | FLC: offset of the first frame |
| 84 | 4 | FLC: offset of the second frame |
| 88 | 40 | 0 |

### Parts

Each part has its size with this head (4 bytes) and its kind (2 bytes). A frame has the kind 0xF1FA:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size with everything in it |
| 4 | 2 | 0xF1FA |
| 6 | 2 | number of pieces; 0 repeats the last picture |
| 8 | 2 | time of this frame in thousandths of a second, or 0 (an addition of the program Pro Motion) |
| 10 | 2 | 0 |
| 12 | 4 | width and height, if they differ from the head, or 0 (an addition of EGI) |

Kinds that a reader doesn't know can be left out, such as 0xF100 (settings and cels). The pieces in a frame have the same head of size and kind. Each changes the picture or the palette:

| Kind | Data |
|---|---|
| 4 | palette, red, green, blue up to 255 |
| 7 | changes by pairs of pixels (FLC) |
| 11 | palette, red, green, blue up to 63 |
| 12 | changes by pixels (FLI) |
| 13 | none; all pixels get colour 0 |
| 15 | whole picture in runs |
| 16 | whole picture, plain, the top row first |
| 18 | small preview picture |
| 25, 26, 27 | as 15, 16 and 7, for 15, 16 or 24 bits |

**Palette.** Number of packets (2 bytes). Each has the number of colours to skip (1 byte), the number of colours that follow (1 byte, 0 means 256) and these colours.

**Kind 15.** The rows come from the top. Each starts with a byte that is ignored, and goes on until it is full:

| Byte | Meaning |
|---|---|
| 0x01–0x7F | this many pixels get the colour that follows |
| 0x80–0xFF | 256 − byte plain pixels follow |

**Kind 12.** Number of the first row that changes (2 bytes) and number of rows (2 bytes). Each row has the number of packets (1 byte). A packet is a number of pixels to skip (1 byte) and a byte n. Here the sign is the other way round:

| Byte n | Meaning |
|---|---|
| 0x00–0x7F | n plain pixels follow |
| 0x80–0xFF | 256 − n pixels get the colour that follows |

A skip of 255 with n = 0 is used for longer ways.

**Kind 7.** Number of rows with changes (2 bytes). In front of each row stand one or more numbers of 2 bytes:

| Highest 2 bits | Meaning |
|---|---|
| 11 | 65,536 − number rows stay as they were; they aren't counted |
| 10 | the last pixel of this row gets the low byte. Another number follows for the same row |
| 00 | number of packets in this row, can be 0. With this the row is counted |
| 01 | not used |

A packet is a number of pixels to skip (1 byte) and a byte n. 0x00 to 0x7F: n pairs of pixels follow. 0x80 to 0xFF: one pair follows and is written 256 − n times.

**15, 16 and 24 bits.** In kinds 25 and 27 all counts mean pixels and not bytes. In 16 bits the highest 5 bits are red, the next 6 green, the lowest 5 blue; in 15 bits each has 5. In 24 bits the bytes are blue, green, red. Kind 27 has no "last pixel": a negative number skips rows, any other is a number of packets, and n counts single pixels.

FLX files, by Tempra Pro and by 3D Studio MAX, have 15 bits for a pixel too, but the signature of FLC, 0xAF12, and the packings meant for 8 bits. CompuPhase describes how the two programs differ.

### Relatives

| Kind | What is different |
|---|---|
| Magic Carpet (game) | the first number is 12, and so is the length of the head: it ends after the height. A palette of kind 4 has colours up to 63 only |
| X-COM: Terror from the Deep (game) | parts of the kind 0xAAAA hold sound with 22,050 samples of 8 bits in a second. Their size counts only the samples; between the 6 bytes of size and kind and the samples stand 10 more bytes. A frame lasts as long as the sound of one part, so the time in the head isn't used |
| Alien Virus (game) | the signature is 0x3333. Sizes in a frame can be wrong by 1 or 2 |
| [Compedia](../c/compedia-flic.md) | the signature is 0xAF66, other packing |
| [Conquest Earth](../c/conquest-earth-flh.md) | the signature is 0x1234 or 0xAF43, with sound |
| [Ultima VII](../u/ultima-7-flic.md) | FLI films in an outer file |
| [Chewy: Esc from F5](../c/chewy-cfo.md) | other head, and commands for the sound |
| [Bureau 13](../b/bureau-13-video.md) | cut into parts with sound between them |
| [Under a Killing Moon](../u/under-a-killing-moon-ptf.md) | other head, a packing of its own |
| [Stargunner](../s/stargunner-flc.md), [Hammer of the Gods](../h/hammer-of-the-gods-c13.md) | an ordinary FLI or FLC film, packed as a whole |

### Cel files (CEL)

Animator Pro also saves a cut-out picture or a short moving one as a `.CEL` file. It is an FLC file. What it adds is a place on the screen, in an optional part before the first frame. The offset of the first frame is in 4 bytes at 80 and that of the second at 84, so a reader can jump over the part. The older Animator had [CEL files of its own](../a/animator-pic-cel.md), which start with `19 91`.

| Offset | Size | Meaning |
|---|---|---|
| 128 | 4 | size of the part, with everything in it |
| 132 | 2 | 0xF100 |
| 134 | 2 | number of pieces in it |
| 136 | 8 | zero |
| 144 | 4 | size of the first piece |
| 148 | 2 | its type: 3 for the place of a cel, 2 for settings of the program |

A piece of type 3 has 64 bytes. After size and type come x and y of the origin or centre, two values for stretching, three for turning, the current frame, 2 unused bytes, the see-through colour (2 bytes each) and values that only the program EGI uses.

## Open questions and notes

- In kind 7 the Rust tool takes a number with the highest bits 10 as a whole row and goes on with the next one. CompuPhase and FFmpeg say that another number follows for the same row. The reader for IBM films in the same tool does it that way too.
- The Rust tool shows Magic Carpet films with 66 thousandths of a second for a frame, FFmpeg with 5/70 of a second.
- CompuPhase names two more signatures, both of the program EGI: 0xAF30 for films packed with Huffman codes or BWT, and 0xAF31 for a packing called "frame shift". They aren't described here.
- The two Pink Panther adventures that ScummVM plays also have `.cel` files, with the FLC mark. ScummVM reads the extra part in another way: the first piece comes right after the 6 bytes of size and 0xF100, and 2 more bytes stand before x and y. It takes the first pixel of the first frame as the see-through colour.

## Sources

- [`flicvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/flicvideo.c)
- [`flic.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/flic.c)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- Date: <https://en.wikipedia.org/wiki/FLIC_(file_format)>
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [The FLIC file format](https://www.compuphase.com/flic.htm)
- [`cel_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/pink/cel_decoder.cpp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 56
- [Autodesk Animator Pro file formats](http://www.textfiles.com/programming/FORMATS/autodesk.txt)
- [Wikipedia: FLIC (file format)](https://en.wikipedia.org/wiki/FLIC_%28file_format%29)
- [The Flic File Format](https://jacobfilipp.com/DrDobbs/articles/DDJ/1993/9303/9303a/9303a.htm)
- [FLI files](https://steve.hollasch.net/cgindex/formats/fli.html)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
