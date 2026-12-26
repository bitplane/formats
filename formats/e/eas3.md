---
id: eas3
name: "EAS3"
also_known_as: ["Ein-Ausgabe-System 3"]
kinds: ["scientific or geospatial"]
extensions: ["eas"]
mime_types: []
platforms: ["Unix"]
developers: ["Institut für Aerodynamik und Gasdynamik, Universität Stuttgart"]
first_released: "1999"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/EAS3)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["documentation", "specification", "samples"]
---

# EAS3

Results of flow simulations: blocks of numbers in one, two or three dimensions, for several quantities and many points in time. EAS stands for "Ein-Ausgabe-System", German for input and output system.

## How to recognise it

The file begins with the text `EAS3_I8R8`, filled with spaces to 20 characters.

## Versions and variants

- EAS and EAS2, from the end of the 1980s on: older formats. BigWhoop names EAS2 but doesn't read it.
- EAS3, 1999, with numbers of 32 or 64 bits. Wikipedia also names 128 bits.

## What opens it

| Program | What it does |
|---|---|
| EAS3 | The makers' own library and command-line program in Fortran and C. Turns it into ASCII, Covise and Tecplot files |
| [BigWhoop](https://github.com/ptvogler/BigWhoop/blob/51ac2d120b88e1a7f0d133e21e322d707b4fcbfa/src/interfaces/reader/eas3.c) | Reads and writes it, to compress the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Wikipedia, [EAS3](https://en.wikipedia.org/wiki/EAS3)
- BigWhoop, [eas3.h](https://github.com/ptvogler/BigWhoop/blob/51ac2d120b88e1a7f0d133e21e322d707b4fcbfa/include/interfaces/reader/eas3.h) and [eas3.c](https://github.com/ptvogler/BigWhoop/blob/51ac2d120b88e1a7f0d133e21e322d707b4fcbfa/src/interfaces/reader/eas3.c)

## Samples

None recorded yet.

## Original software

- EAS3, version 1.6.7 of April 2009, MIT licence

## Related formats

- [Tecplot text file](../t/tecplot-ascii.md): one of the formats into which EAS3 converts.

## Technical specification

From the source of BigWhoop. All numbers are high byte first.

| Offset | Bytes | Content |
|---|---|---|
| 0 | 20 | `EAS3_I8R8` and spaces |
| 20 | 176 | 22 whole numbers of 64 bits |

The 22 numbers:

| Number | Content |
|---|---|
| 1 | file type: 1 = EAS2, 2 = EAS3 |
| 2 | size of the values: 1 = 32 bits, 2 = 64 bits |
| 3 | points in time |
| 4 | quantities |
| 5–7 | size in the first, second and third direction |
| 8 | names: 1 = none, 2 = all |
| 9–13 | kind of scale for time, quantity and the three directions |
| 14–18 | number of values in these five scales |
| 19 | user's own data: 1 = none, 2 = all, 3 = only whole numbers |
| 20–22 | how many texts, whole numbers and floats the user's data has |

Kinds of scale: 1 = none, 2 = start and step, 3 = set by the user, 4 = one value for each place, 5 = values for every dimension.

Then follow, without gaps:

1. The number of each point in time, 8 bytes each.
2. If there are names: one of 10 characters for each point in time, each quantity and each of the three directions.
3. The scales whose kind is not 1, in the order above, 8 bytes for each value.
4. If the user's data is of kind 2: texts of 20 characters, whole numbers and floats of 8 bytes.
5. The values, as floats: size 1 × size 2 × size 3 × quantities × points in time.

## Open questions and notes

- The order in which the directions, quantities and times follow each other in the values was not found in what was read.
- When it reads, BigWhoop checks the length of the file with 8 bytes for each value, also for files with 32-bit values.
- The makers' wiki is gone. The archive has its main page, but the page with the file format wasn't found in it.
- Still to find: order of the axes in the data
- Still to find: the older EAS2

## Sources

- [EAS3](https://en.wikipedia.org/wiki/EAS3)
- [BigWhoop, eas3.c](https://github.com/ptvogler/BigWhoop/blob/51ac2d120b88e1a7f0d133e21e322d707b4fcbfa/src/interfaces/reader/eas3.c)
- [eas3.h](https://github.com/ptvogler/BigWhoop/blob/51ac2d120b88e1a7f0d133e21e322d707b4fcbfa/include/interfaces/reader/eas3.h)
