---
id: pearl-soft-pl4
name: "Pearl Soft PL4 picture"
also_known_as: ["PL4"]
kinds: ["raster"]
extensions: ["pl4"]
mime_types: []
platforms: ["Windows"]
developers: ["Pearl Soft"]
first_released: "<=1998"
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

# Pearl Soft PL4 picture

A picture with 16 colours from the visual novel maker Pearl Soft. It has two ways of packing, both of which work in columns.

## How to recognise it

The file starts with `PL4` and a space, then the number 1 in 2 bytes.

## Versions and variants

The number at offset 6 gives the packing, 0 or 1.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePL4.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Pearl/ImagePL4.cs): header and both ways of packing

## Samples

None recorded yet.

## Original software

- [Watashi, floppy disks](https://archive.org/details/watashi-pc9801) (Pearl Soft, 10 January 1997, NEC PC-98)
- [Watashi, CD](https://archive.org/details/watashi-pc98) (Pearl Soft, 1997, NEC PC-98)

The Windows version of 1998, which the date above comes from, was not found on archive.org. Whether they have files of this kind isn't known.

## Related formats

- [PL4](../p/pl4.md): another format with this ending, for the Atari ST
- [Miamisoft MIA picture](../m/miamisoft-mia.md): a format that also uses columns and moving lists

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `PL4` and a space |
| 0x04 | 2 | 1 |
| 0x06 | 2 | packing, 0 or 1 |
| 0x08 | 4 | not known |
| 0x0C | 2 | width ÷ 8 |
| 0x0E | 2 | height |
| 0x10 | 48 | 16 colours, one byte each for red, green and blue, 0 to 15 |
| 0x40 | | packed pixels |

Plane 0 gives the lowest bit of a colour number. In each plane the highest bit is the pixel on the left.

### Packing 0

A unit is 4 pixels side by side. The units fill a column from top to bottom, then the next one to the right. A unit has two bytes:

- first byte: upper half = plane 2, lower half = plane 3;
- second byte: upper half = plane 0, lower half = plane 1.

If the first byte is 98 hex, it is a control byte:

- The second byte is 0: the next two bytes are a plain unit.
- Otherwise a third byte follows. Together they make a number: third byte × 256 + second byte. Bits 1 to 5 plus 2 are the length and bits 6 to 15 plus 1 the distance back, both in units. The distance counts in the order of storing, so it goes on at the bottom of the column before.

### Packing 1

A unit is 8 pixels side by side, in columns as above. The bits are read from the highest one of each byte.

*Bit 1: a copy.* 2 bits give the source: 0 = 2 units up, 1 = 1 unit up, 2 = 4 units up, 3 = the column to the left. Above the top of a column lies the end of the column before. Then the length follows: count the 0 bits before the next 1 bit; read that many further bits. The length is 2 to the power of the count, plus these bits.

*Bit 0: a new unit.* For each of the planes 0 to 3 follow two half bytes, the left one first. A half byte is given by its place in a list. There is one list for each value of the half byte before it, which means the last one coded as new in the same plane; copies don't count. At the start of the file this is 0. The four planes share the 16 lists.

| Code | Place |
|---|---|
| 1 and 1 bit | 0, 1 |
| 01 and 1 bit | 2, 3 |
| 001 and 2 bits | 4 to 7 |
| 000 and 3 bits | 8 to 15 |

The list for value a starts as a, a + 1, a + 2 and so on, going on with 0 after 15. The half byte found moves to the front of its list.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImagePL4.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Pearl/ImagePL4.cs)
