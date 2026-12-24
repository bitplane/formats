---
id: brother-kh930-pattern-disk
name: "Brother KH-930 and KH-940 pattern disk"
also_known_as: ["Brother FB100 disk", "KH-940 disk"]
kinds: ["raster"]
extensions: ["dat", "img"]
mime_types: []
platforms: []
developers: ["Brother"]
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

# Brother KH-930 and KH-940 pattern disk

What a Brother electronic knitting machine writes to its floppy drive: a copy of its pattern memory. Each pattern is a picture in two colours, one bit for each stitch. The machines are the KH-930, KH-940 and KH-950.

## How to recognise it

There is no signature. The size says most:

| Size | What it is |
|---|---|
| 2048 | the memory of a KH-930: two sectors of 1024 |
| 32,768 | the memory of a KH-940: 32 sectors |
| 82,880 | knittington's image of a whole disk |

A list of patterns starts at byte 0. The last three half-bytes of each entry are a pattern number, 901 or more, one digit in each.

## Versions and variants

- **KH-930 and KH-940:** the same lists and patterns, with a memory of another size. A KH-930 disk holds two such memories, one after the other.
- **Whole disk:** knittington saves 80 sectors of 1024 bytes and then the 80 labels, 12 bytes each.
- **Folder of sectors:** the open drive emulator keeps a disk as 80 pairs of files, `00.dat` and `00.id` and on. The `.dat` holds the sector's 1024 bytes and the `.id` its 12-byte label.

## What opens it

| Program | What it does |
|---|---|
| [knitting_machine](https://github.com/sconklin/knitting_machine) (Python, GPL) | shows and adds patterns, and acts as the drive |
| [knittington](https://github.com/stg/knittington) (C) | makes disk images from pictures, reads them, and acts as the drive. KH-930, KH-940 and KH-950 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [knittington: `kh940_format.txt`](https://github.com/stg/knittington/blob/b6512ad99edbc483610fe489f6973f0113d1bcf2/doc/kh940_format.txt), the memory of the KH-940 in full
- [knittington: `m_kh930.c`](https://github.com/stg/knittington/blob/b6512ad99edbc483610fe489f6973f0113d1bcf2/lib/src/m_kh930.c), which reads and writes the memory of the KH-930
- [knittington: `diskimage_format.txt`](https://github.com/stg/knittington/blob/b6512ad99edbc483610fe489f6973f0113d1bcf2/doc/diskimage_format.txt)
- [knitting_machine: `brother.py`](https://github.com/sconklin/knitting_machine/blob/cedbe2644feccca0f3e7120dc8fd8fa3c3821758/brother.py), a reader for both machines

## Samples

- [knittington, `ptn`](https://github.com/stg/knittington/tree/b6512ad99edbc483610fe489f6973f0113d1bcf2/ptn): pictures to put on a disk, as BMP. No disk images

## Original software

None. The machine itself writes the disks. The drive is Brother's FB100, which speaks as the Tandy Portable Disk Drive does. Its disks can't be read in a PC's drive.

## Related formats

- [DesignaKnit STP and PAT](../d/designaknit-stitch-pattern.md): patterns of a program that works with such machines

## Technical specification

The layout is counted from both ends. A place written *end − n* is n bytes before the last byte of the memory copy. Numbers of 2 bytes have their high byte first.

### List of patterns

From byte 0, up to 98 entries of 7 bytes (`brother.py` says 99).

| Half-bytes | Meaning |
|---|---|
| 4 | place of the pattern: *end − n*, a number of 2 bytes |
| 3 | rows, as three decimal digits |
| 3 | stitches, as three decimal digits |
| 1 | 0 |
| 3 | pattern number, from 901 |

After the last pattern comes an entry with only a number in it, the next free one. Its place is 0 on a disk that knittington made, and both readers stop at a zero in the first byte. A real KH-940 fills unused entries with 55, by `kh940_format.txt`, so test the size and number of an entry too. The patterns need not be in order.

### One pattern

A pattern is read backwards, from its place to lower addresses. It has two parts.

1. **Notes for the rows:** one half-byte for each row, filled up to a whole byte. The machine shows this number beside the row; it doesn't change the picture. 0 and F are off, 1 to 9 are themselves, and A to E are 0 to 4, blinking.
2. **The picture:** each row takes one bit for each stitch, filled up with zeros to a whole half-byte. A row can start in the middle of a byte. The whole is filled up to a byte.

Going backwards, each byte gives its low half first, and each half-byte gives its lowest bit first. A set bit is a stitch in the second colour.

The size in bytes, rounding up each time, is rows / 2 for the notes and (stitches / 4) × rows / 2 for the picture.

The two sources turn the picture different ways. `kh940_format.txt` reads the same bytes forwards and says the first row in memory is the top one, with left and right swapped against the finished piece.

### Where things are

| | KH-930 | KH-940 |
|---|---|---|
| list of patterns | 0 | 0 |
| first pattern ends at | 6DFh | 7EDFh |
| data of the machine | from 700h | from 7F00h |
| chosen pattern, three digits | 7EAh | 7FEAh |

New patterns go in front of the older ones, so the space fills from the end. There can be gaps, so the place in the list is the only sure guide. Unused memory is 55 or AA.

### Data of the machine

From 700h or 7F00h, 2 bytes each unless told otherwise:

| Offset | Meaning |
|---|---|
| 0 | place for the next pattern |
| 2 | 1 if there are patterns |
| 4 | same as at 0, or 0 if there are none |
| 6 | end of the last pattern |
| 10 | start of the last pattern |
| 12 | 4 bytes: 00 00 81 00 if there are patterns |
| 16 | place of the end of the list |

For the KH-930, `brother.py` finds the present row at 702h, the state of the carriage at 70Fh, the next row to knit at 72Fh, and six motifs of 3 bytes, going down from 7FBh: a place, with a bit for the right side, and a number of copies. That doesn't fit the table above, which knittington uses for both machines: at 702h it has the "1 if there are patterns".

### Colours

A machine knits two colours in a row, so a picture has one bit for each stitch. knittington takes the number beside the row as the row's second colour.

## Open questions and notes

- knittington's author marks KH-930 as beta, and part of its code as not tried on a machine.
- `brother.py` calls the older KH-930 way of finding patterns limited. It worked their places out by adding sizes. Its newer way follows the place in the list.
- What the machines do with the 12-byte label of a sector isn't told here. [`PDDemulate.py`](https://github.com/sconklin/knitting_machine/blob/cedbe2644feccca0f3e7120dc8fd8fa3c3821758/PDDemulate.py) has the details.
- [myriaCross](https://web.archive.org/web/20161225020521/http://myriacross.com/ChangesEdt-en.pdf) can load "Brother .bpt knitting files". No other source for that ending was found, and nothing says how it relates to these disks.

## Sources

- Date: not found.
- [knitting_machine: `brother.py`](https://github.com/sconklin/knitting_machine/blob/cedbe2644feccca0f3e7120dc8fd8fa3c3821758/brother.py), [`PDDemulate.py`](https://github.com/sconklin/knitting_machine/blob/cedbe2644feccca0f3e7120dc8fd8fa3c3821758/PDDemulate.py) and [README](https://github.com/sconklin/knitting_machine/blob/cedbe2644feccca0f3e7120dc8fd8fa3c3821758/README)
- [knittington: `kh940_format.txt`](https://github.com/stg/knittington/blob/b6512ad99edbc483610fe489f6973f0113d1bcf2/doc/kh940_format.txt), [`m_kh930.c`](https://github.com/stg/knittington/blob/b6512ad99edbc483610fe489f6973f0113d1bcf2/lib/src/m_kh930.c), [`diskimage_format.txt`](https://github.com/stg/knittington/blob/b6512ad99edbc483610fe489f6973f0113d1bcf2/doc/diskimage_format.txt) and [README](https://github.com/stg/knittington/blob/b6512ad99edbc483610fe489f6973f0113d1bcf2/README)
