---
id: nextdaad-nxv
name: "NextDAAD video (NXV 2)"
also_known_as: ["NXV", "NXVID"]
kinds: ["video"]
extensions: ["vid"]
mime_types: []
platforms: ["ZX Spectrum Next"]
developers: ["NextDAAD"]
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

# NextDAAD video (NXV 2)

Films for text adventures on the ZX Spectrum Next. The pictures have 256 colours and up to 320 × 256 pixels. All parts fill whole sectors of 512 bytes, so that the memory card can be read fast.

## How to recognise it

`NXVID` and the byte 2 at the start.

## Versions and variants

- Raw (flags 0x13) and sparse (flags 0x73), described here
- Older layouts with other flags, only named by the description

## What opens it

| Program | What it does |
|---|---|
| [NextDAAD](https://github.com/absent42/NextDAAD) | writes and plays it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- NextDAAD, [Video format](https://github.com/absent42/NextDAAD/blob/1f1d48c8dcd14b76442d95f32d2f1836e773f583/manual/reference/video-format.md): official description

## Samples

None recorded yet.

## Original software

- `videnc.py` and `videnc.exe` of NextDAAD

## Related formats

- [Adragon NXV (MP4 watch video)](../n/nxv-watch-video.md) has a similar name but is something else

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 5 | `NXVID` |
| 5 | 1 | version, 2 |
| 6 | 1 | 0: 256 wide, row by row; 1: column by column |
| 7 | 1 | height, 0 for 256 |
| 8 | 1 | pictures in a second × 10, only for information |
| 9 | 1 | channels of sound, 1 or 2 |
| 10 | 2 | samples in a second, 15625 |
| 12 | 1 | flags |
| 13 | 1 | not read |
| 14 | 3 | number of pictures. In sparse files the first part doesn't count |
| 17 | 2 | bytes of sound s for a picture |
| 19 | 2 | the same as at 21 |
| 21 | 2 | most sectors for a picture: width × height / 512, rounded up, + 1 |
| 23 | 2 | width, a multiple of 4 |
| 25 | 487 | 0 |

**Each picture:**

1. Sound: s bytes without sign, 0x80 as filling up to (s / 512 + 1) × 512 bytes. The last byte is the kind. In sparse files the byte before it is the number of sectors that follow.
2. Kind 1: a palette of 512 bytes, 2 for each colour: 3 bits red, 3 bits green, 2 bits blue (highest first), then the lowest bit of blue in bit 0.
3. Kinds 0 and 1: width × height pixels, filled with 0 to whole sectors. Kind 2: changes. Kind 3: no picture.

In sparse files the first part has only sound.

**Changes** build on the picture **three pictures before**, not counting parts of kind 3, since the player uses three screens in turn. They are blocks: a sector with commands, then sectors with the pixels for them. A command has 2 bytes (a, b):

| b | Meaning |
| --- | --- |
| not 0 | go on by a, then write n = (256 − b) / 2 pixels |
| 0 | a = 0 end of the picture, 1 next sector of pixels, 2 end of the block, 3 next page, 4 and up go on by (a − 3) × 256 |

The place counts in the screen of 320 × 256, column by column: page × 8192 + place in the page. It starts at 0 and stays from block to block. "Next page" adds 1 to the page and takes 8192 from the place in the page. The film stands in the middle: from column (320 − width) / 2 and row 0 on.

## Open questions and notes

- An odd b other than 0 isn't named in the description. For n from 1 to 127 b is always even.

## Sources

- Date: no source
- [Video format](https://github.com/absent42/NextDAAD/blob/1f1d48c8dcd14b76442d95f32d2f1836e773f583/manual/reference/video-format.md)
