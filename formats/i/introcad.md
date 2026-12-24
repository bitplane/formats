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
opened_by: "AI-written decoder only"
status: researched
needs: ["specification", "original software"]
---

# IntroCAD (Amiga)

IntroCAD is a drawing program for technical drawings on the Amiga, published by Progressive Peripherals & Software. It has its own vector format.

## How to recognise it

Files begin with `00 12 D6 44` (TrID, from 5 files).

Names other tools give it: `IntroCAD drawing`.

## Versions and variants

dexvert's notes name three programs with one file format: 1.9 (1987), and IntroCAD Plus 3.0.7 (1990) in two forms.

The oldest samples on [DiscMaster](https://discmaster.textfiles.com/search?format=introCAD) are dated December 1986.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: its notes say 276 of its samples parse with every byte accounted for and that header bytes were checked against the 68000 code of IntroCAD and IntroCAD Plus; no picture comparison is claimed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IntroCAD owner's manual](https://archive.org/details/introcad) (1987), archive.org

## Samples

- [dexvert samples: introCAD](https://sembiance.com/fileFormatSamples/image/introCAD/)
- At least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=introCAD); its search stops at 200

## Original software

The manual is on archive.org, but no copy of the program was found by title.

## Related formats

- [UltraDesign](../u/ultradesign-drawing.md): the maker's larger CAD program, which can read and write these files

## Technical specification

The records come only from the AI-written notes in dexvert, with no other source to check them. Numbers have the high byte first. After the 4-byte signature, one record follows another until the end of the file:

| Size | Contents |
|---|---|
| 1 | number of points, 1 to 255 |
| 5 | colour from 0 to 15, line type, group and fill flags, and layer, by the notes |
| 8 each | the points: x and y as 4-byte floating-point numbers in Motorola's own form, not the usual IEEE one |

There are no records for circles, curves or text, only their points. The colours themselves are in a file of the program, `IntroCAD.rgb`.

The [manual](https://archive.org/details/introcad) says that groups are kept in the file and that one group cannot be inside another. Groups can have any number of members.

## Open questions and notes

None recorded yet.

## Sources

- [dexvert: `bin/vibe2svg/introCAD/introCAD.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/introCAD/introCAD.txt)
- <https://archive.org/advancedsearch.php>
- Date: [archive.org: IntroCAD manual](https://archive.org/details/introcad)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IntroCAD drawing)
