---
id: imagination-pilots-matte
name: "Imagination Pilots Matte Animation"
also_known_as: ["IPMA", "Ip20"]
kinds: ["video", "game graphics, sprite or bitmap font"]
extensions: ["avi"]
mime_types: []
platforms: ["Windows"]
developers: ["Imagination Pilots"]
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
needs: ["date"]
---

# Imagination Pilots Matte Animation

Two packings for moving figures in games by Imagination Pilots, such as Panic in the Park. The films are normal AVI files. The pixels are packed with LZW, and two colours have a special meaning, so that a figure can stand in front of a picture.

## How to recognise it

An AVI file with the letters `ipma` or `ip20` (in small or capital letters) as the driver of the pictures, and `Ipma` or `Ip20` as the packing.

## Versions and variants

- `Ipma`: moving parts on the first picture
- `Ip20`: figures without a background

## What opens it

| Program | What it does |
|---|---|
| [ipe_artfile_utils](https://github.com/danielmarschall/ipe_artfile_utils) | the program `ipma_frame_extractor` writes each picture as BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ipe_artfile_utils, [`ipma_frame_extractor.c`](https://github.com/danielmarschall/ipe_artfile_utils/blob/99e42aece1a2690be511d76089baba6e5c3643a6/ipma_frame_extractor.c): reader
- PNGCrushCS, [notes on IPMA](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Ipma.md): description

## Samples

- [Page on the IPMA codec](https://misc.daniel-marschall.de/spiele/panic_in_the_park/ipma_codec/) by Daniel Marschall

## Original software

- Drivers for Video for Windows that came with the games

## Related formats

None known.

## Technical specification

The frame around it is that of [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) with 8 bits for a pixel and a palette of 256 colours in the head of the film.

Each packet is one picture, packed with LZW. The codes start with the lowest bit of a byte:

- 9 bits at the start, up to 12. The width grows as in GIF: with the code after entry 511, 1023 and 2047 was added
- 256 clears the table, 257 is the end, the first new entry is 258
- when the table is full, it stays as it is until 256 comes
- there is no byte with the first width and no division into blocks as in GIF

The result is width × height bytes without filling at the end of a row. The bottom row comes first. A packet without data repeats the last picture.

| Colour | Meaning |
| --- | --- |
| 0 | the pixel stays as it is |
| 1 | `Ipma`: the pixel of the first picture comes back. `Ip20`: the pixel is empty again |
| 2 to 255 | colour from the palette |

In `Ipma` the first picture is the background. In `Ip20` the first one starts on an empty ground.

## Open questions and notes

- The size of the picture in the head is too small in two known files. The reader takes it from the size of the film.
- The meaning of the colours 0 and 1 comes from the notes of PNGCrushCS. The reader writes them as they are.
- The other picture files of these games (ART) are described in the same project.

## Sources

- Date: no source
- [`ipma_frame_extractor.c`](https://github.com/danielmarschall/ipe_artfile_utils/blob/99e42aece1a2690be511d76089baba6e5c3643a6/ipma_frame_extractor.c)
- [notes on IPMA](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Ipma.md)
