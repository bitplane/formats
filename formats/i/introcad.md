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

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: its notes say 276 of its samples parse with every byte accounted for and that header bytes were checked against the 68000 code of IntroCAD and IntroCAD Plus; no picture comparison is claimed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IntroCAD owner's manual](https://archive.org/details/introcad) (1987), archive.org

## Samples

- [dexvert samples: introCAD](https://sembiance.com/fileFormatSamples/image/introCAD/)

## Original software

The manual is on archive.org, but no copy of the program was found by title.

## Related formats

None recorded yet.

## Technical specification

Only from the AI-written notes in dexvert, with no other source to check them: big-endian. After the 4-byte signature, one record follows another until the end of the file. Each record is one line, circle or other object.

## Open questions and notes

None recorded yet.

## Sources

- [dexvert: `bin/vibe2svg/introCAD/introCAD.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/introCAD/introCAD.txt)
- <https://archive.org/advancedsearch.php>
- Date: [archive.org: IntroCAD manual](https://archive.org/details/introcad)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IntroCAD drawing)
