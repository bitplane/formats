---
id: pv-elite-vessel
name: "PV Elite vessel (DOS)"
also_known_as: ["PVElite input file"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["pvi"]
mime_types: []
platforms: ["DOS"]
developers: ["COADE"]
first_released: ""
date_basis: ""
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

# PV Elite vessel (DOS)

Pressure vessels, towers and tanks from PV Elite, a program that calculates their walls. A vessel is a row of parts, such as a skirt, heads, shells and cones, and the things fixed to them, such as nozzles and trays.

## How to recognise it

Bytes 0 to 13 are `B1 04 00 00`, the text `vesbld` and `0A D7 A3 3C`. The length is a multiple of 384.

## Versions and variants

Only files from a demo of 1995 were seen. In three of the 14 the parts start later than in the others.

## What opens it

No open reader was found. PV Elite (closed) opens them.

## Documentation

None was found.

## Samples

- 14 vessels in [`pvdemo.exe`](https://discmaster.textfiles.com/browse/5610/ASME%27s%20Mechanical%20Engineering%20Toolkit%201997%20December.iso/fea_str/pvdemo.exe)

## Original software

- The demo is in the same package

## Related formats

- None known

## Technical specification

The file is a row of records of 384 bytes. Whole numbers are 32 bits, low byte first.

| Offset | Meaning |
|---|---|
| 14 | number of parts |
| 18 | number of details |
| 30 | 3 or 5; 26 in the files where the parts start later |

Record 2 has names and factors for the units, in the samples `ENGLISH`. The records from 6 on have 24 texts of 16 bytes each, with numbers as text too. They begin with loads and settings for the calculation. The parts start at record 12, or at record 22 if the number at byte 30 is 26. The details follow directly after the parts. An empty record may stand at the end.

Bytes after the end of a text, and whole unused records, can hold leftovers from the program's memory.

### Parts

Each has two records, from the bottom to the top, or from left to right.

| Text | Meaning |
|---|---|
| 1, 2 | number of the lower and the upper joint. The upper joint is the lower one of the next part |
| 3 | sort |
| 4 | 1 or 2 in vessels that stand, 3 or 4 in those that lie |
| 5 | length, in feet |
| 6 | diameter, in inches |
| 7 | thickness of the wall, in inches |
| 8 | corrosion allowance, in inches |
| 9 to 12 | pressure and temperature, inside and outside |
| 14 | material |

| Sort | Part | Second record |
|---|---|---|
| 1 | shell | empty |
| 2 | elliptical head | ratio of the half axes, 2 in all samples |
| 3 | dished head, a guess, not seen | |
| 4 | half sphere | empty |
| 5 | cone | text 4: diameter at the far end; text 5: perhaps its length |
| 7 | flange | text 1: outer diameter; text 2: thickness |
| 8 | skirt | text 1: diameter at the foot; texts 2 and 3: base ring |

The length of a head is that of its straight edge only. The curved part comes on top: a quarter of the diameter for an elliptical head with ratio 2.

### Details

One record each. Text 1 is the lower joint of the part it is fixed to, text 2 the sort, text 3 a name, and text 4 the distance from that joint in feet.

| Sort | Detail | Texts from 5 on |
|---|---|---|
| 1 | saddle | width, and more |
| 2 | platform | start and end angle, and more |
| 3 | packing | height, density |
| 4 | liquid | height, density |
| 5 | insulation | height, thickness, density |
| 6 | lining | height, thickness, density |
| 7 | stiffening ring | inner diameter, thickness, outer diameter, material |
| 8 | nozzle | nominal size, wall such as `SCH 40`, pressure class, angle |
| 9 | trays | how many, spacing, and more |
| 10 | legs | diameter, and more; text 9 is the steel profile, such as `W18X119` |
| 12 | weight | weight |
| 13 | force | forces |

A nozzle's size is the nominal one: a 4 inch nozzle is 4.5 inches wide outside. That number is not in the file, and neither are the measures of a steel profile. A reader needs the tables of the standards.

## Open questions and notes

- All 14 samples were read, and the parts form an unbroken row in each. All were drawn from the side, and the diameters of neighbouring parts fit together
- The number for standing and lying agrees with the saddles: the three vessels with 3 and 4 are the only ones that have them. The difference between 1 and 2, and between 3 and 4, was not worked out
- Whether the diameter is measured inside or outside
- `VESIN1.DAT` in the same package is another kind of file and was not looked at closely

## Sources

- `NOTES.TXT` in the package named above
- Layout: worked out for this page from the samples on DiscMaster, December 2026
