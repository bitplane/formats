---
id: phantom-cine
name: "Phantom Cine"
also_known_as: ["CINE"]
kinds: ["video", "scientific or geospatial", "camera raw"]
extensions: ["cine", "cci"]
mime_types: []
platforms: ["Windows"]
developers: ["Vision Research"]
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

# Phantom Cine

The raw films of Vision Research's Phantom cameras, which take thousands of pictures in a second. All pictures stand alone and can be found by a list of places.

## How to recognise it

`CI` at the start and 44 (2 bytes, low byte first) at 2.

## Versions and variants

- Version 0 with places of 4 bytes, version 1 with 8 bytes
- Kinds of picture: 0 grey or finished colours, 1 packed by LEAD software, 2 raw values of the sensor

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts version 1, kinds 0 and 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`cinedec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/cinedec.c): reader
- PNGCrushCS, [notes on Cine](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Cine/SPEC.md): description

## Samples

- FFmpeg's sample collection, [`Phantom_Cine`](https://samples.ffmpeg.org/V-codecs/Phantom_Cine/)

## Original software

- Phantom Camera Control (PCC)

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | `CI` |
| 2 | 2 | size of this head, 44 |
| 4 | 2 | kind of picture, see above |
| 6 | 2 | version |
| 8 | 4 | number of the first picture of the recording, with sign |
| 12 | 4 | number of pictures of the recording |
| 16 | 4 | number of the first picture in the file, with sign |
| 20 | 4 | number of pictures in the file, n |
| 24 | 4 | place of the head of a bitmap |
| 28 | 4 | place of the settings |
| 32 | 4 | place of the list of pictures |
| 36 | 8 | time of the trigger |

**Head of a bitmap,** 40 bytes: 40 (4), width (4), height (4), 1 (2), bits for a pixel (2: 8, 16, 24 or 48), packing (4), size of a picture (4) and others. Packing 0 is plain, 0x100 has 10 bits for a value, 0x400 has 12 bits.

**Settings:** `ST` stands at 140, the size of the settings (2) at 142. At 0x300 is the number of pictures in a second (4), at 0x328 the pattern of the sensor (4), at 0x354 the factors for red and blue (4 each, floating point) and at 0x380 the true number of bits (4). Old files with shorter settings lack some of them, and the pictures in a second are at 0 (2).

**List:** n places (4 or 8 bytes each). At a place stand the size a of the remarks with this field (4, at least 8), a − 8 bytes of remarks, the size of the picture (4), then the picture. With the remarks counted like this, the picture starts at place + a.

**Pixels.** Plain ones go from the bottom row up unless the settings say something else, with 8 or 16 bits, or blue, green, red. Packed ones start with the top row, from the highest bit of a byte on. The values of 10 bits aren't in a straight line: a table in the maker's document turns them into 12 bits. Raw pictures have one colour for each pixel. Pattern 1 and 2 are for special sensors, 3 to 6 are the four ways to lay the square of green, red, blue and green.

## Open questions and notes

- The maker, Vision Research, has published a [description](https://phantomhighspeed.my.salesforce-sites.com/servlet/fileField?id=0BE1N000000kD2i) ("Cine File Format"). The site doesn't let programs in, so it wasn't opened for this page: the facts come from the sources below.
- How kind 1 is packed isn't known here.

## Sources

- Date: no source
- [`cinedec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/cinedec.c)
- [notes on Cine](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Cine/SPEC.md)
