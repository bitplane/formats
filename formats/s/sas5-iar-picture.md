---
id: sas5-iar-picture
name: "SAS5 IAR picture"
also_known_as: []
kinds: ["raster"]
extensions: ["iar"]
mime_types: []
platforms: ["Windows"]
developers: ["Solfa"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest game in the list below, 25 May 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# SAS5 IAR picture

The pictures inside the `.iar` archives of the Japanese visual novel engine SAS5, the Solfa Standard Novel System. They have no file of their own. A picture can be whole, a set of changed rows, or a list of other pictures to be laid over each other.

## How to recognise it

The archive starts with `iar ` (with a space). The pictures inside have no signature.

## Versions and variants

| Version of the archive | Length of a picture's header |
|---|---|
| 1 | 0x30 |
| 2 and 3 | 0x40 |
| 4 | 0x48 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | opens the archives and shows all three kinds of picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives of the versions 1 to 3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ArcIAR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sas5/ArcIAR.cs): archive, packing and all kinds of picture
- [Crass, `sas5.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/sas5/sas5.cpp): from July 2008; names the engine

## Samples

None recorded yet.

## Original software

- [Games of Studio Ryokucha](https://archive.org/details/studio-ryokucha_20231223) (Windows). GARbro lists these three for the engine: Katakoi no Tsuki (片恋いの月, 25 May 2007), Magica Ride (マジカライド, 4 July 2008) and Katakoi no Tsuki Extra (片恋いの月えくすとら, 31 October 2008). Shukufuku no Kane (祝福の鐘の音は、桜色の風と共に) is there too, as a disc image

The maker's titles are for adults. None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Archive**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `iar ` |
| 0x04 | 2 | version, 1 to 4 |
| 0x08 | 4 | length of this header |
| 0x0C | 4 | length of the second header |
| 0x10 | 4 | time it was made |
| 0x14 | 4 | number of folders |
| 0x18 | 4 | number of files |
| 0x1C | 4 | number of entries in all |
| 0x20 | | start of each file: 4 bytes each before version 3, 8 bytes from version 3 |

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | flags |
| 0x03 | 1 | not 0 = packed |
| 0x08 | 4 | length after unpacking |
| 0x0C | 4 | length of the palette |
| 0x10 | 4 | packed length |
| 0x18 | 4 | place across, signed |
| 0x1C | 4 | place down, signed |
| 0x20 | 4 | width |
| 0x24 | 4 | height |
| 0x28 | 4 | length of a row in bytes |

The place is that of the picture's origin, so its sign is the opposite of what one expects: Crass notes that a box drawn 10 pixels to the left and above the text has 10, not -10. The palette and the data follow the header.

| Flags | Meaning |
|---|---|
| bits 0x3E = 0x02 | 8 bits per pixel |
| bits 0x3E = 0x1C | 24 bits: blue, green, red |
| bits 0x3E = 0x3C | 32 bits: blue, green, red, alpha |
| 0x800 | changes to another picture |
| 0x1000 | list of layers |

A palette of 1,024 bytes has blue, green, red and an unused byte for each colour.

**Packing.** Control bits come from two-byte words, lowest bit first. Bytes are read in between, from the same stream, so it matters when a new word is read: only when the next bit is needed, not at once after the sixteenth bit.

- Bit 1: one plain byte.
- Bits 0, 1: a long copy. First comes the distance. One bit starts a number *t*; the bits after it give the base and can add more bits (*x*) to the lower end of *t*:

| Bits after the first bit of *t* | Bits of *t* in all | Base |
|---|---|---|
| 1 | 1 | 1 |
| 0, 1 | 1 | 0x201 |
| 0, 0, *x*, 1 | 2 | 0x401 |
| 0, 0, *x*, 0, *x*, 1 | 3 | 0x801 |
| 0, 0, *x*, 0, *x*, 0, *x* | 4 | 0x1001 |

  The distance is the base plus 256 times *t* plus the next byte. Then the length:

| Bits | Length |
|---|---|
| 1 | 3 |
| 01 | 4 |
| 001 | 5 |
| 0001 | 6 |
| 00001 | 7 plus one bit |
| 000001 | 17 plus the next byte |
| 000000 | 9 plus three bits, high one first |

- Bits 0, 0: two bytes are copied. If the next bit is 1, the distance is 256 plus 256 times a number of three bits (high one first) plus the next byte. If it is 0, the distance is 1 plus the next byte, and 256 there means the end of the data.

A distance of 1 is the byte just before. There is no window with a start value.

**Changes (0x800).** The unpacked data starts with the number of the other picture in the archive, the first changed row and the number of rows, four bytes each. Each row then has a count of parts (2 bytes). A part has the number of pixels to skip (2), the number of new pixels (2) and these pixels.

**Layers (0x1000).** The data is a series of commands:

| Command | Meaning |
|---|---|
| 0x21 | move the place by two signed numbers of two bytes, across and down |
| 0x00 | draw the picture with this number (4 bytes) |
| 0x20 | use the picture with this number (4 bytes) as a mask |

## Open questions and notes

- GARbro's own list also has a picture format "IAR". That one isn't a file: the program uses it inside to hand on these pictures.

## Sources

- [GARbro, `ArcIAR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sas5/ArcIAR.cs)
- [Crass, `sas5.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/sas5/sas5.cpp)
- [Games of Studio Ryokucha on archive.org](https://archive.org/details/studio-ryokucha_20231223): dates of the games
