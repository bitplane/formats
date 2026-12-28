---
id: may-be-soft-hhp
name: "May-Be Soft HHP picture"
also_known_as: ["HHP"]
kinds: ["raster"]
extensions: ["hhp"]
mime_types: []
platforms: ["Windows"]
developers: ["May-Be Soft"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# May-Be Soft HHP picture

A full-screen picture of 640 × 400 pixels with 256 colours, from the visual novel maker May-Be Soft. It is stored as the outlines of its areas of one colour.

## How to recognise it

There is no signature and no size in the file. GARbro goes by the ending `.hhp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageHHP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/MayBeSoft/ImageHHP.cs): the packing

## Samples

None recorded yet.

## Original software

- [Blind Games](https://archive.org/details/blind-games) (May-Be Soft, September 1996, NEC PC-9801): images of the floppy disks

This is the edition for the PC-9801, a game for adults; whether it has the same files as the one for Windows isn't known. The Windows edition was not found on archive.org. It was not opened for this page.

## Related formats

None known.

## Technical specification

- Offset 0: 256 colours of red, green, blue, 3 bytes each.
- Offset 768: the outlines, as bits, read from the highest one of each byte.

The picture always has 640 × 400 pixels. The bottom row comes first.

**Step 1: marks.** Start with an empty picture (all 0) and the place −1. Repeat:

1. Read 2 bits. They give the length of the next number: 0 = 4 bits, 1 = 6 bits, 2 = 8 bits, 3 = 20 bits.
2. Read the number. 0 = the end. Otherwise add it to the place. The place counts pixels in rows of 640.
3. Read a colour (8 bits) and mark the pixel at the place with it.
4. From this pixel, follow the outline with codes of 3 bits. The place of step 2 stays where it is.

| Code | Meaning |
|---|---|
| 0 | the outline ends |
| 1 | mark the pixel in the next stored row, same column |
| 2 | next row, one to the right |
| 3 | next row, one to the left |
| 4 | next row, two to the right |
| 5 | next row, two to the left |
| 6 | a number as in points 1 and 2 follows: go on by that many rows without a mark |
| 7 | not used |

**Step 2: filling.** Go through all pixels in stored order, from the first to the last, without a new start at each row. The colour starts as 0.

- A pixel of 0 gets the current colour.
- A mark that is equal to the current colour becomes 0, and the current colour goes back to 0.
- Any other mark becomes the current colour.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageHHP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/MayBeSoft/ImageHHP.cs)
