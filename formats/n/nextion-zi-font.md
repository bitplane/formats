---
id: nextion-zi-font
name: "Nextion ZI font"
also_known_as: ["TJC font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["zi"]
mime_types: []
platforms: ["Nextion displays"]
developers: ["Nextion", "TJC"]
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
needs: ["date", "samples", "specification"]
---

# Nextion ZI font

Fonts for Nextion and TJC displays, small touch screens that hold their own user interface. The maker's program, Nextion Editor, makes them from the fonts of Windows.

## How to recognise it

Mostly `04 FF 00 0A`. Fonts with the Chinese code page Big5 begin with `04 7E 22 0A`.

## Versions and variants

| Version (offset 16) | What is different |
|---|---|
| 3 | all letters have the same size, black and white |
| 5 | letters of different width, with soft edges, packed |

## What opens it

| Program | What it does |
|---|---|
| Nextion Editor (Windows) | makes and uses them |
| [Nextion Font Editor](https://github.com/hagronnestad/nextion-font-editor) (C#, Windows) | shows, changes and makes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification of version 3](https://github.com/hagronnestad/nextion-font-editor/blob/917d1c380a911f8e93b35cf58aec333bd2037d23/Docs/Nextion%20Font%20Format%20Specification%20ZI%20version%203.md), worked out from files by hagronnestad
- [Specification of version 5](https://github.com/hagronnestad/nextion-font-editor/blob/917d1c380a911f8e93b35cf58aec333bd2037d23/Docs/Nextion%20Font%20Format%20Specification%20ZI%20version%205.md), by the same author, not complete

## Samples

None recorded yet.

## Original software

- [Nextion Font Editor](https://github.com/hagronnestad/nextion-font-editor)

## Related formats

None known.

## Technical specification

From these two papers. Numbers have the low byte first.

**Version 3**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `04 FF 00 0A` |
| 4 | 2 | code page |
| 6 | 1 | width in pixels |
| 7 | 1 | height |
| 8 | 2 | first and last value of the first byte, for code pages with two bytes |
| 10 | 2 | first and last character, or first and last value of the second byte |
| 12 | 4 | number of characters |
| 16 | 1 | version, 3 |
| 17 | 1 | length of the name |
| 18 | 1 | the same again |
| 19 | 1 | 0 |
| 20 | 4 | length of the name and the characters |
| 24 | 4 | 0 |
| 28 | | name, then the characters |

A character has width × height bits, rows from the top without gaps. The highest bit is the left pixel, and 1 is on.

**Code pages:** 1 ASCII, 2 GB2312, 3 to 9 ISO 8859-1 to 8859-7, 10 to 14 ISO 8859-8, -9, -13, -15 and -11, 15 KS C 5601, 17 to 21 Windows 1255, 1256, 1257, 1258 and 874, 22 KOI8-R, 1001 hex Big5.

**Version 5.** The header has 44 bytes. The width at 6 is 0 if letters have their own widths, and the place of the name is at 24. After the name comes a list with 10 bytes for each character:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | character |
| 2 | 1 | width |
| 3 | 2 | not known |
| 5 | 3 | place of the picture, from the start of the list |
| 8 | 2 | length of the picture |

The first byte of a picture tells how it is packed: 1 black and white, 3 with 8 shades. For shades, the two highest bits of each byte that follows choose the meaning:

| Bits | Meaning |
|---|---|
| `000nnnnn` | n empty pixels |
| `001nnnnn` | n full pixels |
| `010nnnnn` | n empty pixels, then 1 full one |
| `011nnnnn` | n empty pixels, then 2 full ones |
| `10nnnsss` | n empty pixels, then one with shade s |
| `11ssssss` | two pixels with 3 bits each |

## Open questions and notes

- The paper on version 5 marks some of these meanings as not yet checked, and does not describe the black and white form.

## Sources

- Date: no source
- [Specification of version 3](https://github.com/hagronnestad/nextion-font-editor/blob/917d1c380a911f8e93b35cf58aec333bd2037d23/Docs/Nextion%20Font%20Format%20Specification%20ZI%20version%203.md)
- [Specification of version 5](https://github.com/hagronnestad/nextion-font-editor/blob/917d1c380a911f8e93b35cf58aec333bd2037d23/Docs/Nextion%20Font%20Format%20Specification%20ZI%20version%205.md)
