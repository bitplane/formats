---
id: campus-cad-drawing
name: "Campus CAD drawing"
also_known_as: ["Campus Draft", "ZZ-Draft"]
kinds: ["vector"]
extensions: ["cad", "dra", "sym"]
mime_types: []
platforms: ["Atari ST"]
developers: ["digital workshop"]
first_released: ""
date_basis: "unknown"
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

# Campus CAD drawing

Technical drawings from Campus CAD, a 2D program for the Atari ST from Bochum in Germany.

## How to recognise it

- No text at the start. In the 6 drawings from Campus CAD and 15 from Campus Draft and ZZ-Draft the first 8 bytes are `00 00 00 00 00 00 00 10` and byte 12 on is `80 00 00 41`.

## Versions and variants

| Program | Date | Extension | What is different |
|---|---|---|---|
| Campus CAD 1.1 | 1987 | `.cad` | drawings have layers, records of kind 30 |
| [Campus Draft](https://stcarchiv.de/st-computer/1988/07/campus-draft), Technobox, German | by July 1988 | `.dra` | the same head and records; no layers after the first in any sample |
| ZZ-Draft 1.0, Human Technologies, the French edition of Campus Draft | 1988 | `.dra` | none; two of its drawings are also in Campus Draft with other captions |

## What opens it

| Program | What it does |
|---|---|
| Campus CAD (Atari ST) | makes and opens them; not tried |
| Campus Draft, ZZ-Draft (Atari ST) | make and open `.dra`; not tried |
| Technobox Drafter (Atari ST) | reads drawings from both, says its own text file; not tried |

## Documentation

None found.

## Samples

- 6 drawings and a file of symbols, with the demo on [a Floppyshop disc](https://discmaster.textfiles.com/browse/21221). A title block in one of them has the date 20 April 1987
- 8 `.dra` drawings with Campus Draft and 7 with ZZ-Draft, see below

## Original software

- The Campus CAD demo is on the same disc.
- Campus Draft, two disks: [1](https://archive.org/download/atarist-super-gau/SuperGAU.iso/ST_USER1%2FUSER_029.LZH) and [2](https://archive.org/download/atarist-super-gau/SuperGAU.iso/ST_USER1%2FUSER_030.LZH), from the [SuperGAU CD](https://archive.org/details/atarist-super-gau) on archive.org
- ZZ-Draft 1.0 is in the [TOSEC set for the Atari ST](https://archive.org/details/Atari_ST_TOSEC_2012_04_23) of 2012 on archive.org, under Applications and again under Compilations

## Related formats

None recorded yet.

## Technical specification

Worked out from the samples. Every record of the 6 `.cad` drawings is read, to the last byte, and all look right when drawn. The 15 `.dra` drawings can be read to the last byte with the same head and records, which are of kinds 2, 3, 10 and 12 only. Those were not drawn. The symbol file has another head, and its last part wasn't read.

Numbers have the high byte first. A real number has 4 bytes in the Motorola fast format: 24 bits of mantissa, then a byte with the sign in bit 7 and the exponent plus 64 in the rest. `94 00 00 48` is 148. Lengths are in millimetres on the sheet.

### Head, 64 bytes

| Offset | Contents |
|---|---|
| 12 | 1.0 |
| 16, 20 | width and height of the sheet |
| 24 | not worked out |
| 28 | the head of the first layer, from its size on, as in kind 30 below |

### Records

Each begins with four bytes: kind, a number that is 1 or 2 (not worked out), size of the record, and pen or line type.

| Kind | Object | Its own data, from byte 4 |
|---|---|---|
| 2 | line | x, y, x, y |
| 3 | circle or arc | centre, the point where it starts, two numbers that are 0, sweep in degrees, counter-clockwise |
| 10 | group, probably hatching | u32 size of what follows byte 4 of this record, then the box |
| 12 | text | x, y, angle, height, u16 slant (90 is upright), u16, then the text, ended by 0 |
| 13 | dimension | place, angle and height of the number as in a text; from 26 three lines; two more numbers in some; then its text, ended by 0, and tolerances such as `+0.1` |
| 17 | dimension with one line, for diameters and notes | the same, with one line |
| 20 | placed symbol | u16, u32 size of its members, which follow; box; name of up to 7 characters |
| 30 | a layer | u32 size of its members, u32 number, origin x and y, four more numbers, scale: 0.02 for 1:50 |

The objects of a layer follow its head, and the next layer comes after them. In all 6 drawings the chain of layers ends with the last byte. Each layer has its own origin and scale, so a detail in 1:50 and a frame in 1:1 can be on one sheet; coordinates are those of the sheet.

Checks: all 61 groups and 105 symbols end where another record begins or at the end of the file.

## Open questions and notes

- The second byte of a record, the numbers for pens and line types, and the head of the symbol file.

## Sources

- [ST-Computer 7/1988: Campus Draft](https://stcarchiv.de/st-computer/1988/07/campus-draft)
- [SuperGAU CD](https://archive.org/details/atarist-super-gau) and [TOSEC: Atari ST](https://archive.org/details/Atari_ST_TOSEC_2012_04_23) on archive.org
- [DiscMaster](https://discmaster.textfiles.com/browse/21221)
