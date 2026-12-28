---
id: coreldraw-pattern-list
name: "CorelDRAW two-colour patterns (BPT)"
also_known_as: ["BPT"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["bpt"]
mime_types: []
platforms: ["Windows", "OS/2"]
developers: ["Corel"]
first_released: "<=1992"
date_basis: "sourced limit: a file of August 1992 on the disc of CorelDRAW 2.5 for OS/2"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# CorelDRAW two-colour patterns (BPT)

The list of small black and white patterns with which CorelDRAW and CorelCHART can fill a shape. It is a table of offsets and then ordinary Windows bitmaps. The layout was worked out for this page.

## How to recognise it

There is no mark. A 16-bit number gives the count of patterns. The next number, 32 bits long, is 802 (22 03 00 00, hexadecimal), and at that place a Windows bitmap head starts with 28 00 00 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| CorelDRAW, CorelCHART (Windows, closed) | the programs themselves |

## Documentation

No description was found. The layout below comes from the files themselves.

## Samples

- [CorelDRAW 5](https://archive.org/details/CorelDraw5), first disc, folder `CUSTOM`: `CORELDRW.BPT` (51 patterns) and `CORELCHT.BPT` (6 patterns)
- [CORELDRW.BPT](https://archive.org/download/coreldraw2.5foros2-cdrom/DRAW_OS2_CD.ISO/CORELDRW%2FCORELDRW.BPT) of 24 August 1992, from [CorelDRAW 2.5 for OS/2](https://archive.org/details/coreldraw2.5foros2-cdrom); 191,826 bytes, not opened
- [coreldrw.bpt](https://archive.org/download/cd10_pgrm/cd10_pgrm.iso/Corel%2FGraphics10%2FCustom%2Fcoreldrw.bpt) from [CorelDRAW 10](https://archive.org/details/cd10_pgrm); 137,074 bytes, not opened. CorelDRAW 11 has a file of the same size

## Original software

- [CorelDRAW 5](https://archive.org/details/CorelDraw5) (1994) at the Internet Archive
- [CorelDRAW](https://winworldpc.com/product/corel-draw), several versions, at WinWorld

Only the two lists of patterns were opened for this page.

## Related formats

- [CorelDRAW](../c/coreldraw.md): the drawings that use the patterns
- [Ulead pattern](../u/ulead-pattern.md): patterns of another program
- [BMP](../b/bmp.md): the bitmaps inside, without their file head

## Technical specification

Tested on both files of CorelDRAW 5, which it describes to the last byte. All numbers have the low byte first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 2 bytes | number of patterns |
| 2 | 200 x 4 bytes | offset of each pattern from the start of the file; 0 for a place that isn't used |
| 802 | | the patterns, one after another |

Each pattern is a Windows bitmap without the file head:

1. The usual head of 40 bytes, with 1 bit in a pixel
2. Two colours of 4 bytes each: black (00 00 00 00) and white (FF FF FF 00)
3. The pixels

| Size of the pattern | Bytes |
|---|---|
| 16 x 16 | 80 |
| 32 x 32 | 176 |
| 64 x 64 | 560 |
| 128 x 128 | 2,096 |
| 256 x 256 | 8,240 |

Rows of the 16 x 16 patterns take 2 bytes each. An ordinary Windows bitmap would fill them up to 4. The other sizes come out the same either way.

There is room for 200 patterns.

## Open questions and notes

None recorded yet.

## Sources

- Date: the disc of [CorelDRAW 2.5 for OS/2](https://archive.org/details/coreldraw2.5foros2-cdrom)
- The layout: the two files on the first disc of [CorelDRAW 5](https://archive.org/details/CorelDraw5)
