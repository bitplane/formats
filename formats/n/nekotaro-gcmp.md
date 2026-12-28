---
id: nekotaro-gcmp
name: "Nekotaro GCmp picture"
also_known_as: ["GCmp", "AIG"]
kinds: ["raster"]
extensions: ["gcmp", "aig"]
mime_types: []
platforms: ["Windows"]
developers: ["Nekotaro"]
first_released: "<=1999"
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

# Nekotaro GCmp picture

A picture with 24, 8 or 1 bits per pixel from Windows games made with the Nekotaro engine. Whole colours are packed with a moving list of 128 colours.

## How to recognise it

The file starts with `GCmp`. In the files that arc_conv knows, `SH0` and a zero follow.

## Versions and variants

The byte at offset 12 gives the depth: 24, 8 or 1. With a minus sign the pixels aren't packed.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three depths |
| [arc_conv](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_nscf.asm) | turns 24-bit pictures into TGA pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGCmp.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nekotaro/ImageGCmp.cs): all depths, and where the palette comes from
- [arc_conv, `arc_nscf.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_nscf.asm): the packing of 24-bit pictures, in assembly language
- [GARbro, `ArcNSC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nekotaro/ArcNSC.cs): the archive around these pictures, with the date

## Samples

None recorded yet.

## Original software

Not found. The titles of the known games were searched on archive.org without success. The web archive's list of the maker's site could not be read.

## Related formats

- [Nekotaro NCG picture](../n/nekotaro-ncg.md): the picture format of the older engine for the PC-98

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GCmp` |
| 0x04 | 4 | not known; `SH0`, 0 in the files arc_conv knows |
| 0x08 | 2 | width |
| 0x0A | 2 | height |
| 0x0C | 1 | bits per pixel with a sign: 24, 8, 1 = packed; −8, −1 = plain |
| 0x0D | 3 | not known; arc_conv expects zeroes |
| 0x10 | | pixels |

The bottom row comes first, without padding. With 1 bit per pixel a row has (width + 7) ÷ 8 bytes, and 1 is white.

**24 bits.** There is a list of 128 colours, all black at first. A colour that is used moves to the front. A new one goes to the front and pushes out the last. A control byte comes first in each step:

- Bit 7 set, bits 5 and 6 not both 0: bits 5 and 6 are the count, 1 to 3; bits 0 to 4 are the place in the list, from 0.
- Bit 7 set, bits 5 and 6 both 0: another byte follows. The count is 2 × (bits 0 to 4 of the first byte) + bit 7 of the second. The place is bits 0 to 6 of the second. If the count is 0, the true count follows in 4 bytes.
- Bit 7 clear, value 2 to 127: the value is the count of a new colour, which follows as blue, green, red.
- Value 0: the count follows in 4 bytes, then the new colour.
- Value 1: a byte follows that says how many new colours come next, each for one pixel. All of them go into the list, one by one.

**8 bits and 1 bit** use another packing, which works on bytes. The list has 15 bytes and starts as 0 to 13, 255. It changes in the same way as above. Let h be the upper half of the control byte and l the lower one.

| h | l | Meaning |
|---|---|---|
| 0 | 0 to 9 | new byte, count l + 1 |
| 0 | 10 | a byte n follows; new byte, count n + 11 |
| 0 | 11 | n in 2 bytes; new byte, count n + 267 |
| 0 | 12 | n in 4 bytes; new byte, count n + 65,803 |
| 0 | 13, 14, 15 | c follows in 1, 2 or 4 bytes, then a byte p. The place is (upper half of p) − 1. The count is 16 × c + (lower half of p) + 17, 289 or 65,841 |
| 1 to 15 | any | place h − 1, count l + 1 |

A new byte stands after the count n.

**Palette.** 8-bit pictures have no palette of their own. GARbro looks for a file `SYSTEM.LZS` beside the archive or one folder up. Unpacked, it is a text. A line `P:name,number,number` names the file with the palette. If the first number is 0, the palette is that file itself; otherwise the file is an archive and the number is the place of the palette in it, counted from 1. A palette has red, green, blue, 3 bytes for each colour.

`SYSTEM.LZS` starts with the length of the text in 2 bytes and 2 more bytes. In a packed palette file these hold the length of the packed data, that is the file length less 4. Then come bytes of eight flags, from the highest bit down: 0 = a plain byte; 1 = a copy with a number of 2 bytes, whose low 4 bits plus 3 are the length and whose upper 12 bits plus 1 are the distance back in bytes.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- The two readers agree on the 24-bit packing.
- GARbro always unpacks 24-bit pictures, also if the sign says that they are plain.

## Sources

- [GARbro, `ImageGCmp.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nekotaro/ImageGCmp.cs)
- [arc_conv, `arc_nscf.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_nscf.asm)
- [GARbro, `ArcNSC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nekotaro/ArcNSC.cs)
