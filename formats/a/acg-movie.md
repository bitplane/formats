---
id: acg-movie
name: "ACG Movie"
also_known_as: ["ACG_MOVIE", "ACG MOVIE TRUE24"]
kinds: ["animation"]
extensions: ["wdf", "m24"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "developer", "platform", "samples", "original software"]
---

# ACG Movie

Animations made to be laid over something else. There is an older kind with one byte for each pixel and no palette, and one with 24 bits.

## How to recognise it

The file starts with `ACG_MOVIE` or with `ACG MOVIE TRUE24- V2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts both kinds, the older one in grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), files `src/input/decoders/acg.rs` and `src/input/util/msrle.rs`: a reader

## Samples

None recorded yet.

## Original software

Not found. No source names the program or its maker. archive.org was searched for the name of the format.

## Related formats

- [BMP](../b/bmp.md) uses the same packing.

## Technical specification

Numbers have the low byte first. The tool draws both kinds on a field of 800 × 600 pixels, with the bottom row first.

**Older kind.** After `ACG_MOVIE` (9 bytes) comes something unknown. The frames start at offset 0x24C and follow one another up to the end of the file. Each has 4 bytes, perhaps its number and the mark 0x30, and then the packed picture. It changes the last one. The file has no palette that is known.

**24 bits:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 20 | `ACG MOVIE TRUE24- V2` |
| 20 | 2 | number of frames |
| 22 | 8 | unknown |
| 30 | 4 | width, up to 800 |
| 34 | 4 | height, up to 600 |
| 38 | 2 | height, probably rounded up |
| 40 | | frames |

A frame has 16 unknown bytes, the size of the data (4 bytes), probably the size again (4 bytes), 4 unknown bytes and the data. With size 0 nothing changes. The data are three packed pictures, one after another: blue, green, red. At the start all values are 255.

**Packing.** It is that of BMP pictures with 8 bits (RLE8). Two bytes a and b are read:

| a | b | Meaning |
|---|---|---|
| 1–255 | | a pixels get the value b |
| 0 | 0 | to the start of the next row |
| 0 | 1 | end of the picture |
| 0 | 2 | two more bytes: go so many pixels to the right, then so many rows on |
| 0 | 3–255 | b plain pixels follow, and one more byte if b is odd |

Pixels that are passed over stay as they were.

## Open questions and notes

- The file doesn't say how fast the film runs, as far as is known. The tool shows 10 frames in a second.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
