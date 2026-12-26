---
id: nxv-watch-video
name: "Adragon NXV (MP4 watch video)"
also_known_as: ["NXV"]
kinds: ["video"]
extensions: ["nxv"]
mime_types: []
platforms: ["smartwatches"]
developers: ["Shenzhen Adragon Digitek"]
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

# Adragon NXV (MP4 watch video)

The video format of cheap wrist watches with a screen that were sold as MP4 watches. Plain pictures of small size take turns with pieces of an MP3 stream.

## How to recognise it

The text `NXV File` at the start and a version such as `1.0.0` at 12.

## Versions and variants

- 1.0.0: pictures in full size
- 3.0.1: pictures in half the width and height
- 3.0.2 and 4.0.0: the pictures aren't described

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | library in C# that reads versions 1.0.0 and 3.0.1 and writes 1.0.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [notes on NXV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Nxv/FORMAT.md): description, with a reader beside it
- [Reverse engineering an MP4 watch](https://www.improwis.com/projects/reveng_MP4_watch/): a report about such a watch, without the layout
- MultimediaWiki, [NXV](https://wiki.multimedia.cx/index.php?title=NXV): description

## Samples

- FFmpeg's sample collection, [`internets/nxv`](https://samples.ffmpeg.org/internets/nxv/): `Bear.nxv`, version 1.0.0

## Original software

- NxvConverter 4.10 and 4.20, for Windows
- [NXVBuilder](https://mobilehackerz.jp/archive/wearable/video.html), a program by a user

## Related formats

None known.

## Technical specification

**Head**, 512 bytes:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 12 | `NXV File`, filled with 0 |
| 12 | 8 | version as text |
| 20 | 1 | width |
| 21 | 1 | height |
| 22 | 1 | not used |
| 23 | 1 | place in this head of the number n: a picture comes after every n pieces of sound. n is 1, 2 or 4 |
| 24 | | mostly unknown |

**Piece of sound**, 512 bytes:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 500 | sound, a part of an MP3 stream |
| 500 | 4 | unknown |
| 504 | 4 | number of the picture that follows, from 0 on, **high** byte first |
| 508 | 2 | size of the picture in bytes, low byte first |
| 510 | 2 | half of this size (as one program writes it) |

If the last 8 bytes aren't all 0, a picture follows at once, without filling. In pieces without a picture they are 0.

**Picture:** 2 bytes for a pixel, **high** byte first: red in the upper 5 bits, then green (6) and blue (5). The rows go from top to bottom. In version 3.0.1 the picture has half the width and half the height, and each pixel is shown as 2 × 2.

## Open questions and notes

- This rests on one description. No search for a second one was made.
- There is no field for the speed. It can be worked out from the bytes that the sound needs in a second: that number divided by 500 × n.
- The head of the first picture has the number 0 in the bytes 504 to 507. Only the size shows then that a picture follows.

## Sources

- Date: no source
- [notes on NXV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Nxv/FORMAT.md)
- [Reverse engineering an MP4 watch](https://www.improwis.com/projects/reveng_MP4_watch/)
- [NXV](https://wiki.multimedia.cx/index.php?title=NXV)
