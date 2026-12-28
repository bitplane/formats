---
id: elf-hiz
name: "elf HIZ and HIP"
also_known_as: ["HIZ", "HIP"]
kinds: ["raster"]
extensions: ["hiz", "hip"]
mime_types: []
platforms: ["Windows"]
developers: ["elf"]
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
needs: ["date", "samples", "documentation"]
---

# elf HIZ and HIP

Pictures with 32 bits a pixel from visual novels by the Japanese maker elf. A HIP file holds several HIZ pictures.

## How to recognise it

Starts with `hiz` or `hip` and a zero byte. In a `hiz` file the number at offset 4 is 100.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows HIZ and the first picture of a HIP file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageHIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageHIZ.cs): both formats. A search of public code found only ports of this reader, and libai5 has none.

## Samples

None recorded yet.

## Original software

- [Elf in Wonderland](https://archive.org/details/elf-in-wonderland), elf, August 2011, a game that the maker gave away, for Windows. Whether it holds files of this kind was not checked
- [Kawarazaki-ke no Ichizoku](https://archive.org/details/Kawarazaki-ke_no_Ichizoku_Japan), elf, 1997, the CD-ROM for Windows 95. Whether it holds files of this kind was not checked

## Related formats

- [elf AI6WIN AKB](../e/elf-akb.md) and [elf AI6WIN RMT](../e/elf-rmt.md): other formats of this maker with 32 bits a pixel

## Technical specification

Numbers are little-endian, 4 bytes each.

### HIZ

| Offset | Meaning |
|---|---|
| 0 | `hiz`, 0 |
| 4 | 100 |
| 8 | width |
| 12 | height |
| 16 | not known. GARbro doesn't read files with one certain value here |
| 20 | unpacked size: width x height x 4 |
| 76 | packed data |

Width, height and unpacked size are each hidden by XOR with a fixed number. The three numbers are the same for all files and stand in the source.

The data is one LZSS stream with four planes: all blue bytes, then all green, red and alpha bytes. The top row comes first.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

### HIP

| Offset | Meaning |
|---|---|
| 0 | `hip`, 0 |
| 4 | not known |
| 12 | places of the pictures in the file; 0 stands for none |

Each picture is a whole HIZ file.

## Open questions and notes

- How many places a HIP file can have isn't said. GARbro uses the first one that isn't 0 and expects its picture at offset 24, so there may be three.

## Sources

- Date: no source
- [GARbro, `ImageHIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageHIZ.cs)
