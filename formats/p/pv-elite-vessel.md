---
id: pv-elite-vessel
name: "PV Elite vessel (DOS)"
also_known_as: ["PVElite input file"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["pvi"]
mime_types: []
platforms: ["DOS"]
developers: ["COADE"]
first_released: "<=1995"
date_basis: "sourced limit: version 1.0 of the demo"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# PV Elite vessel (DOS)

Pressure vessels, towers and tanks from PV Elite, a program that calculates their walls. A vessel is a row of parts, such as a skirt, heads, shells and cones, and the things fixed to them, such as nozzles and trays.

## How to recognise it

Bytes 0 to 13 are `B1 04 00 00`, the text `vesbld` and `0A D7 A3 3C`. The length is a multiple of 384.

## Versions and variants

Only files from a demo of version 1.0, 1995, were seen: 13 of the maker's and 33 that were drawn in it for this page.

## What opens it

No open reader was found. PV Elite (closed) opens them.

## Documentation

None was found.

## Samples

- 13 vessels in [`pvdemo.exe`](https://discmaster.textfiles.com/browse/5610/ASME%27s%20Mechanical%20Engineering%20Toolkit%201997%20December.iso/fea_str/pvdemo.exe)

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
| 22 | 3 in all files |
| 30 | number of blocks of heading text |

Record 2 begins with 22 floating point numbers of 32 bits, the factors from the program's own units to those on the author's screen. The name of the author's units follows at byte 88 of the record: `ENGLISH`, `MILLIMTR` or `SI`. **The vessel itself is always in feet, inches, pounds, psi and degrees Fahrenheit**, so a reader needs the factors only to show the numbers as the author saw them. In files saved with other units a number can be slightly off, such as `48.000001`.

The heading text starts at record 4, in blocks of 64 bytes. Every two records hold five blocks in their first 320 bytes, and the rest is unused. The first three blocks are the heading lines, and the others are the text of the title page, cut into pieces with its line ends included. With *n* the number at byte 30:

- pairs of records = *n* / 5, rounded up
- the settings start at record 4 + 2 × pairs
- the parts start at record 10 + 2 × pairs

So the parts start at record 12 in most files, at 16 with *n* = 12 and at 22 with *n* = 26.

From the settings on, a record has 24 texts of 16 bytes each, with numbers as text too. The details follow directly after the parts. An empty record may stand at the end.

Bytes after the end of a text, and whole unused records, can hold leftovers from the program's memory.

### Parts

Each has two records, from the bottom to the top, or from left to right. Only the length is stored, not the place: a part starts where the one before it ends. Zero is the first joint. If the vessel begins with a head, the head's curve lies below zero, and if it begins with a skirt, zero is the underside of the base ring. The first head after a skirt hangs down into it.

| Text | Meaning |
|---|---|
| 1, 2 | number of the lower and the upper joint. The upper joint is the lower one of the next part |
| 3 | sort |
| 4 | direction: 1 up, 2 down, 3 left, 4 right |
| 5 | length, in feet |
| 6 | inside diameter, in inches. For a cone the one at the lower or left end, for a skirt the one at the top |
| 7 | thickness of the wall, in inches |
| 8 | corrosion allowance, in inches |
| 9 to 12 | inside pressure and its temperature, outside pressure and its temperature |
| 13 | multiplier for the wind load |
| 14 | material |
| 15, 16 | efficiency of the long and the round seams |
| 17 to 24 | data of the material, such as allowed stresses and density |

1 and 2 mean a vessel that stands, 3 and 4 one that lies. Within each pair the number says which way a head curves, or at which end of a flange the ring is: at the lower end with 1, at the upper end with 2. It changes nothing for a shell, and the shape of a cone follows from its two diameters.

| Sort | Part | Texts of the second record |
|---|---|---|
| 1 | shell | none |
| 2 | elliptical head | 1: ratio of the half axes, mostly 2 |
| 3 | torispherical head | 2: crown radius; 3: knuckle radius |
| 4 | half sphere | none |
| 5 | cone | 4: diameter at the upper or right end; 5: length of the cone in inches, can be 0; 6: half of the angle at its tip; 7 and 8: radius and thickness of the large knuckle; 9 and 10: of the small one; 13: `Y` if it has knuckles |
| 6 | flat head | 11: small diameter if it isn't round; 12: a factor for how it is attached |
| 7 | flange | 1: outside diameter; 2: thickness; 3 and 4: small and large hub |
| 8 | skirt | 1 to 3: inside diameter, outside diameter and thickness of the base ring; 4: `Y` if there is a top ring; 5: inside diameter of the skirt at the foot; 6: `Y` if there are gussets; 7 to 9: inside diameter, outside diameter and thickness of the top ring; 10: its height above the base ring; 11: number of gussets; 12: `Y` for two at each bolt; 13 and 14: their thickness and height |

All sizes in the second record are in inches.

**The length of a head is that of its straight edge only.** The curve comes on top of it and isn't in the file. Its depth, with *D* the inside diameter:

| Head | Depth of the curve |
|---|---|
| elliptical | *D* / (2 × ratio) |
| torispherical, crown *C* and knuckle *K* | *C* − √((*C* − *K*)² − (*D* / 2 − *K*)²) |
| half sphere | *D* / 2 |
| flat | 0 |

The program works with the same depths for elliptical and torispherical heads: its form for a liquid has a button that fills a head, and the numbers it puts in agree to the last digit. Its picture draws some of these heads up to 0.4 inches flatter, so go by the formulas and not by the picture.

### Details

One record each. Text 1 is the lower or left joint of the part it is fixed to, text 2 the sort, text 3 a name, and text 4 the distance from that joint in feet. It isn't counted from zero. For a nozzle on a head text 4 is something else, see below. In a head at the lower end the distance can be negative, for liquid or insulation that begins in the curve.

| Sort | Detail | Texts from 5 on |
|---|---|---|
| 1 | saddle | width, height below the vessel, contact angle, thickness of the plate; width, thickness and angle of the wear plate |
| 2 | platform | start angle, end angle, area for the wind in square inches, weight |
| 3 | packing | height in feet, density |
| 4 | liquid | height in feet, density |
| 5 | insulation | height in feet, thickness, density |
| 6 | lining | height in feet, thickness, density |
| 7 | stiffening ring | inside diameter, thickness, outside diameter, material |
| 8 | nozzle | nominal size, wall such as `SCH 40`, pressure class, angle, `Y` for a blind flange, weight if typed by hand, grade of the flange |
| 9 | trays | spacing, how many, weight for a square foot, height and density of the liquid on them |
| 10 | legs | diameter of the circle on which they stand, a number for how they are turned, how many, steel profile such as `W18X119`, length in feet |
| 11 | lugs | how many, diameter at their middle, height, width, weight of one |
| 12 | weight | weight |
| 13 | force | force in X, Y and Z, moment in X, Y and Z |

Sizes are in inches unless the table says otherwise. The first tray is at the distance in text 4. Legs go down from there, and a lug has its lower edge there.

**The angle of a nozzle** is in degrees around the vessel. In the program's picture of a standing vessel 0 is at the right and 180 at the left, and in one that lies 0 is on top and 180 underneath. The picture has only three places for them, right, left and front, and draws 90 and 270 alike.

**For a nozzle on a head, text 4 is the distance from the middle of the head, in inches.** The nozzle points along the axis of the vessel and starts on the curve at that place. In a standing vessel the picture moves it to the right at 0 degrees and to the left at 180, and draws it in the middle at 90.

A nozzle's size is the nominal one: a 4 inch nozzle is 4.5 inches wide outside. That number is not in the file, and neither are the measures of a steel profile or how far a nozzle sticks out. A reader needs the tables of the standards. The program's own picture does without: it draws the pipe as wide and as long as the nominal size, with a flange twice as wide and a quarter as thick.

## Open questions and notes

- All 13 samples of the maker and the 33 made for this page were read. The rule for the start of the parts holds in all 46, and the parts form an unbroken row in each
- The 33 were made in the demo with known contents, and each kind of part and detail in the tables is in at least one of them. The parts and details agree with what was typed
- 31 of them were drawn from their files alone and laid over the program's own picture. The outlines agree within 2 pixels almost everywhere, at 2 to 7 pixels for an inch. The flatter heads are off by 1 to 3 pixels. Half spheres have the depth that the formula gives
- The diameter is the inside one by its label in the program and by a report: for a shell of 40 inches and 5 feet the program gives a volume of 75398.2 cubic inches, which is that of a cylinder 40 inches wide, and the weight of a wall outside of it
- Nozzles on heads were measured in the picture of one vessel: 18, 12, 6 and 20 in the file came out at 18.0, 12.1, 5.9 and 20.0 inches. Such a nozzle on a vessel that lies wasn't tried
- Whether 90 or 270 degrees is the front
- The number at byte 22, perhaps the number of heading lines
- Whether the full program writes the same file
- `VESIN1.DAT` in the same package is another kind of file and was not looked at closely

## Sources

- `NOTES.TXT` in the package named above
- Layout: worked out for this page from the samples on DiscMaster and from vessels drawn in the demo, December 2026
