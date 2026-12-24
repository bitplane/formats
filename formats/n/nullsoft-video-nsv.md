---
id: nullsoft-video-nsv
name: "Nullsoft Streaming Video (NSV)"
also_known_as: ["NSV"]
kinds: ["video"]
extensions: ["nsv"]
mime_types: []
platforms: ["Windows"]
developers: ["Nullsoft"]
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
needs: ["date", "samples"]
---

# Nullsoft Streaming Video (NSV)

A format by the makers of Winamp for sending video over the internet. A listener can start in the middle of a stream, because marks to start from are repeated all the time. The pictures are mostly in VP3, VP5 or VP6 and the sound in MP3 or AAC.

## How to recognise it

`NSVf` or `NSVs` at the start.

## Versions and variants

- With a head for the file (`NSVf`), or only the stream

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`nsvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/nsvdec.c): reader
- PNGCrushCS, [notes on NSV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Nsv/SPEC.md): description after the maker's own text, *NSV Format Specification* 2.1 of 2003

## Samples

None recorded yet.

## Original software

- Winamp

## Related formats

- [On2 VP3](../v/vp3-video.md), [On2 VP6](../v/vp6-video.md) (with VP5) and [VP8](../v/vp8-video.md), codes of the pictures

## Technical specification

Numbers have the low byte first.

**Head of the file** (can be missing):

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `NSVf` |
| 4 | 4 | size of this head with everything in it. The stream starts there |
| 8 | 4 | size of the file, 0xFFFFFFFF unknown |
| 12 | 4 | length in milliseconds, 0xFFFFFFFF unknown |
| 16 | 4 | size of the text |
| 20 | 4 | entries the list has room for |
| 24 | 4 | entries in use, n |
| 28 | | text, then the list |

The text has pairs such as `TITLE='name'`. The sign after `=` is any one that doesn't appear in the value, and the value ends with it. The list has n places (4 each), counted from the end of the head. If there is room, `TOC2` (4) can follow and then the numbers of the pictures (4 each).

**Frame** of the stream. It starts in one of two ways:

- `NSVs`: packing of the pictures (4), packing of the sound (4), width (2), height (2), speed (1), time in milliseconds by which the sound is ahead of the pictures (2, signed)
- 0xEF 0xBE: nothing else, the facts of the last `NSVs` still count

Then follow 5 bytes. Read as one number, the lowest 4 bits are the count of extra parts, the next 20 bits the size of the pictures with these extra parts, and the last 16 bits the size of the sound. After that come:

- the extra parts: size (2), kind (4, for example `SUBT` for subtitles), data
- the picture
- the sound. Plain sound (`PCM `) starts with bits of a sample (1), channels (1) and samples in a second (2)

**Speed:** below 128 it is the number of pictures in a second. Otherwise t is made of bits 2 to 6. For t below 16 take 1 / (t + 1), else t − 15. If bit 0 is 1, multiply by 1000 / 1001. Then multiply by 24, 25 or 30 if the lowest two bits are 3, 2 or something else.

**Packings:** `VP3 `, `VP31`, `VP5 `, `VP50`, `VP6 `, `VP61`, `VP62`, `VP80`, `H264`, `XVID`, `RGB3` (plain) for pictures, `MP3 `, `AAC `, `AACP`, `VLB `, `SPX ` (Speex), `PCM ` for sound. `NONE` means that there is none.

A frame that starts with `NSVs` holds a key picture. To begin in the middle, a reader looks for `NSVs`.

## Open questions and notes

- One known file has 2 more bytes between the list and the end of the head, so the size at 4 has to be used.

## Sources

- Date: no source
- [`nsvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/nsvdec.c)
- [notes on NSV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Nsv/SPEC.md)
