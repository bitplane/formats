---
id: magix-video-mxv
name: "MAGIX Video (MXV)"
also_known_as: ["MXVideo", "MXRIFF64"]
kinds: ["video"]
extensions: ["mxv"]
mime_types: []
platforms: ["Windows"]
developers: ["MAGIX"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "specification"]
---

# MAGIX Video (MXV)

The recording format of the video editors by MAGIX, such as Video deluxe and Video Pro X. A film is a row of JPEG pictures and plain sound in a container much like RIFF, but with names and sizes of 8 bytes.

## How to recognise it

The file begins with `MXRIFF64`, and has `MXJVID64` at offset 16.

## Versions and variants

- Old head `MXJVHD64` and new head `MXJVH264`. A file can have both. The "264" has nothing to do with the H.264 codec

## What opens it

| Program | What it does |
|---|---|
| [mxv-demuxer](https://github.com/Dadido3/mxv-demuxer/blob/46750846b673cfc09f2ddbf5c81cbd2d05018158/README.md) (Go) | takes out the JPEG pictures and the sound without a loss; also a library |
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts the pictures, without the sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- David Vogel, [Reverse engineering](https://github.com/Dadido3/mxv-demuxer/blob/46750846b673cfc09f2ddbf5c81cbd2d05018158/documentation/REVERSE-ENGINEERING.md) and the [pattern file for ImHex](https://github.com/Dadido3/mxv-demuxer/blob/46750846b673cfc09f2ddbf5c81cbd2d05018158/documentation/mxv-container.hexpat): description of all chunks
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/mxv.rs`: a reader

## Samples

None recorded yet.

## Original software

- MAGIX Video deluxe and Video Pro X

## Related formats

- [JPEG](../j/jpeg.md): the pictures
- [MXV video (Yo Matías)](../y/yo-matias-mxv.md): another format with the same ending

## Technical specification

Numbers have the low byte first. Everything is in chunks: a name of 8 letters, the size of the content (8) and the content.

The outer chunk `MXRIFF64` and the lists `MXLIST64` and `MXLIST32` have 8 more letters between the size and the content, which tell what is inside. The size doesn't count these letters. For the outer chunk they are `MXJVID64`.

| Chunk | Content |
|---|---|
| `MXJVH264` | head |
| `MXJVHD64` | older head, the first 72 bytes of the new one |
| `MXWFMT64` | form of the sound, as in a WAV file: kind (2), channels (2), samples per second (4), bytes per second (4), bytes per sample of all channels (2), bits (4) |
| `MXLIST64`, `MXJVFL64` | the chunks with the pictures and the sound |
| `MXJVVF64` | one JPEG picture |
| `MXJVAF64` | sound: bits (4), number of the first sample (8), number of samples (4), samples |
| `MXJVFT64` | offset (8) of the chunk of each picture, and one more at the end |
| `MXLIST32`, `MXJVTL32` | chunks with names and sizes of only 4 bytes, see below |
| `MXJVCO64`, `MXJVPD64` | 24 and 20 bytes, unknown |

**Head** (`MXJVH264`):

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 112, the size of this head |
| 4 | 4 | perhaps a version |
| 8 | 8 | offset of `MXJVFT64` in the file |
| 16 | 8 | number of pictures |
| 24 | 16 | largest amount to read at once (4), then unknown |
| 40 | 8 | pictures per second, a double |
| 48 | 4 | width |
| 52 | 4 | height |
| 56 | 8 | width and height once more |
| 64 | 4 | flags: 4 has sound, 8 perhaps interlaced, 16 perhaps the order of the fields |
| 68 | 4 | size of the largest JPEG picture |
| 72 | 8 | number of sound chunks |
| 80 | 8 | size of the largest sound chunk |
| 88 | 8 | width to height of the picture on the screen, a double |
| 96 | 4 | colour format, four letters such as `YUY2`, or a small number |
| 100 | 4 | unknown |
| 104 | 8 | number of samples |

**List `MXJVTL32`.** `VFTE` stands for a picture: offset of its chunk (8) and size of that chunk (4). `AFTE` stands for sound: offset (8), size (4), number of the first sample (8) and number of samples (4).

**Order of the pictures.** A picture that is shown several times is stored once. The order comes from `MXJVFT64` or `MXJVTL32`, where several entries can point to the same chunk. Whoever reads the chunks in `MXJVFL64` one after the other gets too few pictures, and the sound no longer fits.

## Open questions and notes

- NihAV EOFDEC reads the chunks one after the other and always gives 10 pictures per second.
- A comment in NihAV EOFDEC says that the size in the list can be off by 16 bytes. It takes the 8 letters after the size as part of it; mxv-demuxer doesn't. That may explain half of the difference.
- The author of mxv-demuxer tested files from Video deluxe 2007/2008, Video Pro X5 and Video deluxe 2025.
- Still to find: a file with interlaced pictures
- Still to find: the chunks MXJVCO64 and MXJVPD64

## Sources

- Date: no source
- [mxv-demuxer, `README.md`](https://github.com/Dadido3/mxv-demuxer/blob/46750846b673cfc09f2ddbf5c81cbd2d05018158/README.md)
- [mxv-demuxer, Reverse engineering](https://github.com/Dadido3/mxv-demuxer/blob/46750846b673cfc09f2ddbf5c81cbd2d05018158/documentation/REVERSE-ENGINEERING.md)
- [mxv-demuxer, `mxv-container.hexpat`](https://github.com/Dadido3/mxv-demuxer/blob/46750846b673cfc09f2ddbf5c81cbd2d05018158/documentation/mxv-container.hexpat)
- [NihAV EOFDEC](https://nihav.org/eofdec.html)
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
