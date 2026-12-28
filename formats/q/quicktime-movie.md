---
id: quicktime-movie
name: "QuickTime movie (MOV)"
also_known_as: ["MOV", "QTFF"]
kinds: ["video", "animation"]
extensions: ["mov", "qt"]
mime_types: ["video/quicktime"]
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Apple"]
first_released: "1991"
date_basis: "sourced: the year of QuickTime 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# QuickTime movie (MOV)

Apple's film format since 1991. A film is a tree of boxes, called atoms. One of them describes the tracks, another one holds the pictures and the sound. The newer MP4 was made from it.

## How to recognise it

No fixed signature. The letters at offset 4 are the name of the first box: `ftyp` with `qt  ` at 8, or `moov`, `mdat`, `wide`, `free`, `skip` or `pnot`.

## Versions and variants

- The description can be packed without loss: `moov` then holds only `cmov`, with the name of the packing in `dcom` (zlib) and in `cmvd` the full size (4) and the packed boxes
- [QuickTime VR panorama](../q/quicktime-vr-panorama.md) and [QuickTime VR object movie](../q/quicktime-vr-object.md) are special films
- MP4 is close to it, see [MP4 and the ISO base media format](../m/mp4-iso-media.md)
- The films of Grandia for the Sega Saturn (1997) name a packing that isn't theirs: `cvid` for Cinepak and 320 × 240 pixels, but the pictures have 352 × 144 pixels in squares of 8 × 8 of an unknown kind. The boxes don't mention the sound, which is CRI ADX

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it with most of the packings |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MultimediaWiki, [Apple Grandia Data](https://wiki.multimedia.cx/index.php?title=Apple_Grandia_Data): the films of Grandia
- Apple, [QuickTime File Format](https://developer.apple.com/documentation/quicktime-file-format), with the parts on [atoms](https://developer.apple.com/documentation/quicktime-file-format/atoms), [samples](https://developer.apple.com/documentation/quicktime-file-format/sample_atoms) and [picture data](https://developer.apple.com/documentation/quicktime-file-format/video_sample_data): official description
- FFmpeg, [`mov.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mov.c) and [`qtpalette.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/qtpalette.c): reader
- [QT.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQUICK%2FQT.TXT): Inside Macintosh: QuickTime, March 1993, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [MARBLES.QT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FQUICK%2FMARBLES.QT), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- QuickTime by Apple

## Related formats

- Codes of the pictures: [Cinepak](../c/cinepak.md), [Apple Video (RPZA)](../a/apple-video-rpza.md), [QuickTime Animation](../q/quicktime-animation.md), [Sorenson Video 1](../s/sorenson-video-1.md) and [3](../s/sorenson-video-3.md), [Motion JPEG](../m/mjpeg-video.md), [MPEG-4 Visual](../m/mpeg-4-visual.md), [H.264](../h/h264-video.md), [Apple ProRes](../p/prores-video.md), [Avid DNxHD](../d/dnxhd.md)
- [MP4 and the ISO base media format](../m/mp4-iso-media.md), which was made from it

## Technical specification

Numbers have the high byte first. A **box** is its size with this head (4), its name (4) and data. Size 1: the true size follows the name (8 bytes). Size 0: up to the end of the file. A box `wide` of 8 bytes keeps room for a longer size of the box after it.

```
moov
  mvhd              units of time in a second, length
  trak              once for each track
    tkhd            number, length, place, width and height
    edts / elst     parts of the track that are shown, and when
    mdia
      mdhd          units of time of this track
      hdlr          kind: 'vide', 'soun', 'text' and others
      minf
        dinf / dref files with the data
        stbl        the tables below
  udta              title and other facts
mdat                pictures and sound
```

**Tables in `stbl`.** Each starts with version (1), flags (3) and mostly a number of entries (4).

| Name | Meaning |
| --- | --- |
| `stsd` | description of the packing, see below |
| `stts` | pairs: number of pictures, length of each |
| `ctts` | pairs: number of pictures, time by which they are shown later |
| `stss` | numbers of the key pictures, from 1 on. If it is missing, all are key pictures |
| `stsz` | one size for all, or 0; number of pictures; the size of each, only if the first is 0 |
| `stsc` | three numbers: first chunk (from 1 on), pictures in a chunk, number of the description |
| `stco`, `co64` | place of each chunk in the file (4 or 8 bytes) |

To find a picture, take the chunk from `stsc`, its place from `stco`, and add the sizes of the pictures before it in this chunk.

**Description of pictures in `stsd`:** size (4), packing (4 letters), 6 bytes 0, number of the file in `dref` (2), version (2), revision (2), maker (4), two qualities (4, 4), width (2), height (2), two resolutions (4, 4, with 16 bits behind the point), size of the data (4), pictures in a sample (2), name of the packing (1 for the length, 31), bits of a pixel (2), number of a palette (2, −1 for none). Bits of 33 to 40 mean 1 to 8 bits in grey. If the number of the palette is 0, a palette follows: start (4), flags (2), last colour (2), and for each colour 4 × 2 bytes: number, red, green, blue. More boxes can follow, for example `avcC` or `pasp`.

The packing `raw ` has rows from the top, each filled to an even number of bytes. Up to 8 bits a pixel is a number in the palette. With 16 bits it has 0 (1), red, green, blue (5 each), with 24 bits red, green, blue, and with 32 bits transparency, red, green, blue.

## Open questions and notes

- Pictures can lie in other files, so a film can be useless alone.

## Sources

- Date: <https://en.wikipedia.org/wiki/QuickTime>
- [Apple Grandia Data](https://wiki.multimedia.cx/index.php?title=Apple_Grandia_Data)
- [QuickTime File Format](https://developer.apple.com/documentation/quicktime-file-format)
- [atoms](https://developer.apple.com/documentation/quicktime-file-format/atoms)
- [samples](https://developer.apple.com/documentation/quicktime-file-format/sample_atoms)
- [picture data](https://developer.apple.com/documentation/quicktime-file-format/video_sample_data)
- [`mov.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mov.c)
- [`qtpalette.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/qtpalette.c)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
