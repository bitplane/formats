---
id: introcad
name: "IntroCAD (Amiga)"
also_known_as: []
kinds: ["vector"]
extensions: ["cad"]
mime_types: []
platforms: ["Amiga"]
developers: ["Progressive Peripherals & Software"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["introCAD"]
opened_by: "original software"
status: researched
needs: []
---

# IntroCAD (Amiga)

IntroCAD is a drawing program for technical drawings on the Amiga, published by Progressive Peripherals & Software. It has its own vector format.

## How to recognise it

Files begin with `00 12 D6 44`, which is the number 1234500. Drawings often end in `.cad`. Parts, the program's symbols, have the same layout and often no extension.

Names other tools give it: `IntroCAD drawing`.

## Versions and variants

The layout is the same in all versions. They differ in two bytes of each record:

| Version | Byte 4 | Byte 5 |
|---|---|---|
| 1.9 (1987) | 0 | 0 |
| 2.0 (1988) | 1 for a thick line | 0 |
| 2.3.6, and IntroCAD Plus 3.07 | 1 for a thick line, 4 for a line that fills an area | layer |

The versions are the ones that the disks of the samples are named after. That 1.9 writes 0 there is also in the maker's description. dexvert's notes give 1990 for Plus and name a second form of it for the 68020 processor. That wasn't checked.

The oldest samples on [DiscMaster](https://discmaster.textfiles.com/search?format=introCAD) are dated December 1986.

## What opens it

| Program | What it does |
|---|---|
| IntroCAD (closed) | the original program. Version 2.0 also writes Aegis Draw drawings and HPGL plots |
| `icad_2_txt` and `txt_2_icad` (the maker's, Amiga) | turn a drawing into text and back. They are on the disk with version 2.0. The thickness of the lines is lost |
| vibe2svg (AI-written decoder in dexvert) | makes an SVG. Not tested here. By its notes it paints records with the 4 in byte 4 as filled polygons, which is wrong, see below |
| [UltraDesign](../u/ultradesign-drawing.md) (closed) | came with a converter that reads and writes these files, by the maker's announcement. Not tested |

## Documentation

- The maker's own description of the format, `Docs/IntroCAD_file_format.doc` on the disk below, packed with PowerPacker
- [IntroCAD owner's manual](https://archive.org/details/introcad) (1987), for version 1.9, archive.org

## Samples

- 371 files were listed on [DiscMaster](https://discmaster.textfiles.com/search?format=introCAD) in December 2026, many of them the same drawings on several disks
- [dexvert samples: introCAD](https://sembiance.com/fileFormatSamples/image/introCAD/)

## Original software

- Version 2.0 is on the [cover disk of Amiga Format 38](https://discmaster.textfiles.com/browse/2167/af038a.adf) (1992), with drawings, parts, the description of the format and the converters

## Related formats

- [UltraDesign](../u/ultradesign-drawing.md): the maker's larger CAD program

## Technical specification

Read from 100 samples of versions 1.9 to 3.07, and from 17 drawings and a part with known contents that were made in version 2.0 for this purpose. The drawings were compared with the program's own exports.

Numbers have the high byte first. After the 4-byte signature, one record follows another until the end of the file. There is no count and no end mark.

| Offset | Type | Meaning |
|---|---|---|
| 0 | u8 | number of points, at least 1 |
| 1 | u8 | colour, 0 to 15. 0 is the colour of the background and isn't plotted |
| 2 | u8 | type of line, 0 to 6 |
| 3 | u8 | 1 if the next record is in the same group. The last one of a group has 0 |
| 4 | u8 | 1 thick line, 4 line that fills an area. Both can be there |
| 5 | u8 | layer in later versions, otherwise 0 |
| 6 | 8 bytes each | the points, x and then y |

**Coordinates** are in inches on the paper at 1:1, and y goes up. Kitchen plans are among the samples whose numbers are much larger than any paper, so people also used the inches for other units.

Each is a 4-byte number in Motorola's fast floating-point form, not the usual IEEE one. The first three bytes are the mantissa. The fourth has the sign in its top bit, and the exponent plus 64 in the others:

    value = mantissa / 2^24 * 2^(exponent - 64)

The top bit of the mantissa is always set, except in the number 0.

### Objects

Every record is a line through its points, or a dot if it has only one. The records are in the order of drawing, which is also the order in which they cover each other. How the program stores its objects:

| Object | Record |
|---|---|
| closed shape | the first point is there again at the end |
| box | 5 points |
| circle | 37 points, one every 10 degrees |
| arc | a point every 10 degrees, then the end |
| text | a record for each letter, one line through its strokes. A few signs take two, joined as a group. The words, the font and the size aren't kept |
| group | only byte 3. A group can't hold another group. The largest seen has 2,791 records |
| part placed in a drawing | an ordinary group, without a name |

**Types of line** are 16 bits that repeat along the line, with a 1 for paint. The numbers are from the notes in dexvert, and the program's screen shows the same patterns:

| Type | Pattern |
|---|---|
| 0 | `ffff` |
| 1 | `cccc` |
| 2 | `f0f0` |
| 3 | `fff0` |
| 4 | `ffcc` |
| 5 | `ff3c` |
| 6 | `fccc` |

A thick line is 3 pixels wide on the screen, and a thin one 1.

**Colours** aren't in the drawing. They are in a file of the program, `IntroCAD.rgb`: 16 numbers as hexadecimal text, with one digit each for red, green and blue. `67` is short for `067`.

### Filled areas in later versions

A record with 4 in byte 4 isn't the outline of an area. It's the filling itself: one long line that goes to and fro over the area, close enough to cover it or with gaps like hatching. **So draw it as a line like any other.** Painted as a polygon it leaves holes and gives wrong shapes. In the one drawing that has them, 21 records are of this kind. The outline is a record of its own.

A filling with many points goes on in the next record. The full ones have 254 points.

### Layers in later versions

That byte 5 is a layer comes from the notes in dexvert, and the samples agree with it. In a drawing of a computer, the monitor, the case and each drive have their own number, and all 11 groups stay on one. The numbers 0 to 8 and 14 were seen. The file has no names for them and doesn't say which are hidden.

### Exports

The Aegis Draw file has the points, colour and thickness, with other numbers for the types of line, and loses the groups. In the HPGL plot the pen is the colour, and **thick lines and colour 0 are missing**.

### Checks

- All 118 files were read to the last byte. An older list also has a drawing that breaks off in the middle, `enterprise`, which was left out.
- 144 records of the 18 known files agree with the maker's text export in points, colour, type and groups, and 141 with the Aegis Draw export, which has the thickness too.
- In the HPGL plots all 130 thin and visible records are there to within 2.5 steps of 0.025 mm. The 10 thick ones and the one of colour 0 are missing.
- Byte 5 and the 4 in byte 4 are 0 in every file from the disks of 1.9 and 2.0. Byte 4 is 0 in all 8 drawings from the 1.9 disk.

## Open questions and notes

- The most points a record can have. The longest line drawn in 2.0 stopped at 253, and fillings of later versions are cut at 254
- Bytes 4 and 5 of later versions rest on a few sample drawings. No drawing with known contents was made in them

## Sources

- The maker's description, on the disk named above, read by way of notes on it
- [dexvert: `bin/vibe2svg/introCAD/introCAD.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/introCAD/introCAD.txt)
- Samples on DiscMaster, and drawings made in IntroCAD 2.0, looked at December 2026
- Date: [archive.org: IntroCAD manual](https://archive.org/details/introcad)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IntroCAD drawing)
