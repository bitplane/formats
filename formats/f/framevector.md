---
id: framevector
name: "FrameVector (FrameMaker)"
also_known_as: ["FMV", "MakerVector"]
kinds: ["vector"]
extensions: ["fmv"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "Unix"]
developers: ["Frame Technology", "Adobe"]
first_released: "<=1997"
date_basis: "sourced limit: Adobe says that it came with version 5; a disc of version 5.5 is of 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# FrameVector (FrameMaker)

FrameMaker's own format for line drawings. It can be a file of its own or lie inside a FrameMaker document as a copy of an imported drawing, which the program then shows and prints. Adobe describes it in the manual for MIF, the text form of FrameMaker documents.

## How to recognise it

A separate file begins with ASCII `<MakerVector`, three characters for the version, and `>`, such as `<MakerVector6.0>`. After it comes the record `01 00 00 00 01`.

## Versions and variants

Inside a MIF file the data are text: the line `=FrameVector`, the line `&%v`, then `&<MakerVector6.0>` and lines that begin with `&`. The bytes are written as hexadecimal digits. `\x` turns this on and off.

It was new in FrameMaker 5. A copy of an imported drawing inside a document is marked with the code `FRMV`, one of pixels with `FRMI`.

FrameImage is the sister format for pixels. It is a [Sun raster](../s/sun-raster.md) picture in the same text form, after a line `=FrameImage`.

## What opens it

| Program | What it does |
|---|---|
| FrameMaker | makes and shows the drawings |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MIF Reference](https://help.adobe.com/de_DE/framemaker/2020/pdfs/mifref.pdf), Adobe: chapter 14 on FrameVector and chapter 13 on FrameImage
- [TrID's list](https://mark0.net/soft-trid-deflist-f.html)
- [MIF Reference Online Manual](https://archive.org/details/manualzilla-id-5770795), Adobe, 2002: an older form of the same manual, with a list of what changed in each version

## Samples

None recorded yet.

## Original software

- [FrameMaker+SGML 5.5](https://archive.org/details/Adobe_FrameMaker_Plus_SGML_5.5_Adobe_90008105_08-1997_Macintosh) (August 1997) for the Macintosh, a disc. It was not opened for this page.

## Related formats

None known.

## Technical specification

From Adobe's MIF Reference. After the header the file is a list of records:

| Size | Contents |
|---|---|
| 1 | code |
| 4 | length of the data |
| | data |

All numbers are big-endian.

| Type | Meaning |
|---|---|
| metric | signed 32 bits, 16.16 fixed point |
| point | two metrics: x, y |
| rectangle | four metrics: x, y, width, height |
| string | 16-bit length, characters in UTF-8, a zero byte. The length counts the zero byte. This is taken from the examples in the manual |

Places and sizes are in points. x goes right and y goes down from the upper left corner of the drawing. Angles are in degrees, clockwise.

**General records**

| Code (hex) | Data |
|---|---|
| 01 | version: high 4 bits main number, low 4 bits second number. Must be the first record |
| 02 | rectangle: place and size of the drawing. Must be the second record |
| 03 | colour: string with its name, then cyan, magenta, yellow, black in per cent (4 metrics) |
| 04 | colour: string with its name, then red, green, blue in per cent (3 metrics) |
| FF | end; length 0 |

If the document has a colour of the same name, FrameMaker uses that one.

**Style records.** Each stays in force until the next one of its kind.

| Code (hex) | Data | Without it |
|---|---|---|
| 06 | dashes: 16-bit count, then the lengths of line and gap in turn (metrics) | none |
| 07 | arrow: tip angle (1 byte, 5–85), base angle (1 byte, 10–175), kind (1 byte: 0 lines, 1 hollow, 2 filled), scaled with the line (1 byte), length (metric), scale factor (metric) | FrameMaker's own |
| 20 | angle of rotation (metric) | 0 |
| 21 | pen pattern (1 byte): 0 solid, 15 none | 0 |
| 22 | fill pattern (1 byte): 0 solid, 7 white, 15 none | 7 |
| 23 | line width (metric) | 1 |
| 24 | colour name (string) | Black |
| 25 | overprint (1 byte): 0 no, 1 yes | 0 |
| 26 | dashed line (1 byte): 0 no, 1 yes | 0 |
| 27, 28 | start and end of lines (1 byte each): 0 arrow, 1 butt, 2 round, 3 square | 3 |
| 29 | smoothed (1 byte): 0 no, 1 yes | 0 |
| 2A | font: 1 byte, then the family name (string). If the byte is 1 or 3 the PostScript name follows, if 2 or 3 the name on this system | FrameMaker's own |
| 2B | font size (metric) | FrameMaker's own |
| 2C | font style (32 bits), see below | FrameMaker's own |
| 2D | font colour name (string) | Black |
| 2E, 2F, 30 | names of the weight, angle and variation (strings) | FrameMaker's own |
| 31, 32 | shift of the characters right and down (metrics), as parts of an em | FrameMaker's own |
| 33 | word spread (metric), 1.0 = 100 per cent | FrameMaker's own |

Bits of the font style: 0 bold, 1 italic, 2 to 4 underline (0 none, 1 single, 2 double, 3 numeric), 5 line above, 6 struck through, 7 superscript, 8 subscript, 9 outline, 10 shadow, 11 pair kerning, 12 and 13 letters (0 as they are, 1 small capitals, 2 lower case, 3 upper case).

Patterns 0 to 15 are part of FrameMaker, not of the file. The manual shows them only as a picture.

**Object records**, drawn in their order:

| Code (hex) | Object | Data |
|---|---|---|
| 80 | ellipse | rectangle |
| 81 | polygon | 32-bit count, points |
| 82 | line of several points | 32-bit count, points |
| 83 | rectangle | rectangle |
| 84 | rounded rectangle | corner radius (metric), rectangle |
| 85 | arc | rectangle of the ellipse, start angle, length of the arc in degrees (metrics). A negative length goes counterclockwise |
| 86 | FrameImage picture | rectangle, mirrored left to right (1 byte), Sun raster data. The picture is scaled to the rectangle |
| 87 | start of a line of text | point on the baseline, alignment (1 byte: 0 left, 1 centre, 2 right) |
| 88 | text | string |
| 89 | end of a line of text | length 0 |
| 8A | start of clipping | rectangle |
| 8B | end of clipping | length 0 |
| 8C | another FrameVector drawing | rectangle, mirrored (1 byte), the drawing |

A smoothed polygon or line is a Bézier curve. The manual does not say how the points are used. Font records may stand between 87 and 89.

Some lengths in the manual's examples do not match their data. For the text "text" it gives a length of 5 for 7 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [MIF Reference Online Manual](https://archive.org/details/manualzilla-id-5770795) and the disc of FrameMaker 5.5
- [MIF Reference](https://help.adobe.com/de_DE/framemaker/2020/pdfs/mifref.pdf)
- [TrID's list](https://mark0.net/soft-trid-deflist-f.html)
