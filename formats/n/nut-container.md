---
id: nut-container
name: "NUT container"
also_known_as: ["NUT Open Container Format"]
kinds: ["video", "document, catalogue or container"]
extensions: ["nut"]
mime_types: []
platforms: ["any"]
developers: ["developers of MPlayer and FFmpeg"]
first_released: "2003"
date_basis: "sourced: [FFmpeg: `nut.texi`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/doc/nut.texi)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["specification", "samples"]
---

# NUT container

A free container for video, sound, subtitles and other data in one file. The developers of MPlayer and FFmpeg started it in 2003 and called it finished in 2008. It is made to lose little space to its own bookkeeping, and to stay readable when parts of the file are damaged.

## How to recognise it

The file starts with the text `nut/multimedia container` and a zero byte.

After it, large parts start with a mark of 8 bytes. All five begin with the letter `N`.

| Mark (hexadecimal) | Part |
|---|---|
| 4E 4D 7A 56 1F 5F 04 AD | main header |
| 4E 53 11 40 5B F2 F9 DB | stream header |
| 4E 4B E4 AD EE CA 45 69 | synchronisation point |
| 4E 58 DD 67 2F 23 E6 4E | index |
| 4E 49 AB 68 B5 96 BA 78 | information |

## Versions and variants

FFmpeg reads the versions 2 to 4 and calls 3 the stable one. Version 4 adds a minor version number, flags for broadcasting and for pipes, and extra data beside the pictures.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/nutdec.c) (C) | reads and writes the container |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Nut/SPEC.md) (C#, mostly AI-written) | reads and writes the container |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FFmpeg: `nut.texi`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/doc/nut.texi): history and the list of codec names
- [FFmpeg: `nutdec.c`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/nutdec.c), [`nut.c`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/nut.c) and [`nut.h`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/nut.h): the reader
- [PNGCrushCS: `SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Nut/SPEC.md): short notes by a second reader
- The specification `nut.txt` is at git.ffmpeg.org. That site doesn't allow visits by programs, so it was not opened for this page.

## Samples

None recorded yet.

## Original software

- FFmpeg
- MPlayer

## Related formats

- [Matroska and WebM](../m/matroska.md): another free container

## Technical specification

Numbers with a fixed size have the high byte first. This is the layout FFmpeg reads.

**Numbers of variable length**

| Name here | Coding |
|---|---|
| v | 7 bits in each byte, highest group first. The top bit says that another byte follows |
| s | read v and add 1. If the result is odd, the value is minus half of it, else half of it. So 0, 1, 2, 3 mean 0, 1, −1, 2 |
| t | a v that holds a time and a time base: time base is the remainder of the division by the number of time bases, time is the quotient |
| text | v for the length, then the bytes |

**Every part with a mark**: the mark, a v with the number of bytes that follow, 4 bytes of checksum of the head if that number is above 4096, the content, and a checksum of 4 bytes, which the number includes. The checksum is a CRC-32 with the polynomial 04C11DB7, highest bit first, starting from 0 and not inverted.

**Main header**, all numbers are v if nothing else is said:

1. version. If it is above 3, a minor version follows
2. number of streams
3. largest distance between two synchronisation points. FFmpeg limits it to 65536
4. number of time bases, then numerator and denominator of each
5. table of 256 frame codes, see below
6. number of extra stored headers, then each as text. Each is shorter than 256 bytes, and all together have at most 1024 bytes. Number 0 is the empty one
7. flags if the version is above 3: 1 for broadcast, 2 for a pipe without synchronisation points

**Table of frame codes**: it is filled in runs. A run has flags, a count of fields, and then as many of these fields as the count says: step in time (s), multiplier of the size, stream, low part of the size, number of reserved values, length of the run, match time (s), number of the stored header. If the step, the multiplier, the stream or the number of the stored header is missing, it keeps its value from the run before; at the start of the table they are 0, 1, 0 and 0. A missing low part of the size or number of reserved values is 0 in each run, and a missing length of the run is the multiplier minus the low part of the size. Within the run the low part of the size goes up by 1 from code to code. The code 78 (`N`) is always invalid and is stepped over, because marks start with it.

**Stream header**: number of the stream, class (0 video, 1 sound, 2 subtitles, 3 data), codec name (text of 2 or 4 bytes), time base, number of low bits of a short time (below 16), largest step in time, delay of the decoder, flags, and the private data of the codec (text). Video adds width, height, two numbers for the shape of a pixel (both 0 if not known) and a colour kind. Sound adds two numbers for the sampling rate (a fraction) and the number of channels.

**Synchronisation point**: the time (t), and the distance back to an earlier point in units of 16 bytes. With the broadcast flag the time of the clock (t) follows. All streams take the time as their last time.

**Frame**: a byte with the frame code, then only the fields that the table marks with these flags.

| Flag | Meaning |
|---|---|
| 1 | key frame |
| 2 | end of relevance: the stream shows nothing until its next frame |
| 8 | the time is stored |
| 16 | the stream number is stored |
| 32 | the high part of the size is stored. Size is this value × multiplier + low part |
| 64 | 4 bytes of checksum follow the header |
| 128 | a count of reserved values (v) is stored. Else the count of the table is valid. That many values follow |
| 256 | extra data stands at the start of the frame (version 4) |
| 1024 | the number of the stored header is stored |
| 2048 | the match time (s) is stored |
| 4096 | flags are stored first. They are combined with those of the table by exclusive or |

- The order in the file is: flags, stream, time, high part of the size, match time, stored header, reserved values, checksum.
- With no stored time, it is the last time of the stream plus the step of the table. A stored value below 2^n (n is the number of low bits in the stream header) gives only the low bits, and the full time is the one next to the last time. For a larger value, 2^n is taken off, and the rest is the full time.
- The bytes of the stored header belong at the start of the frame and are not in the file. The size includes them. Frames with more than 4096 bytes don't use a stored header.

**Information**: stream number plus 1 (0 for the whole file), chapter number (s), start (t), length (v), and a count of entries. An entry has a name (text) and a kind (s): −1 is followed by a text, −2 by a type name and data, −3 by a number s, −4 by a time t. A kind below −4 is the denominator of a fraction, and the numerator (s) follows. Any other value is itself the number.

**Index**, at the end of the file: it lists the synchronisation points and which streams have a key frame there, packed as runs and bits. 8 bytes that start 12 bytes before the end of the file say how far back the index starts.

## Open questions and notes

- Codec names in NUT are mostly those of AVI. `nut.texi` has its own scheme for unpacked pictures, with letters for the order of the colours and numbers for the bits.
- The packing of the index is not described here in full.
- Still to find: the specification itself, which was not opened

## Sources

- [FFmpeg: `nut.texi`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/doc/nut.texi): makers and years
- [FFmpeg: `nutdec.c`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/nutdec.c)
- [`nut.c`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/nut.c)
- [`nut.h`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/nut.h)
- [PNGCrushCS: `SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Nut/SPEC.md)
