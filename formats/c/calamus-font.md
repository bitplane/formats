---
id: calamus-font
name: "Calamus font (CFN)"
also_known_as: ["CFN", "Calamus Font Norm"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: ["cfn"]
mime_types: []
platforms: ["Atari ST"]
developers: ["DMC"]
first_released: "<=1992"
date_basis: "sourced limit: a description was posted in May 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Calamus font (CFN)

The outline fonts of Calamus, a program for page layout on the Atari ST. The letters are straight lines and Bézier curves. The file also has a small picture that shows the font, guide lines for the font's designer, and values for setting letters closer together. [invers Software](http://www.calamus.net/fonts/cfn.php) still sells fonts in this format.

## How to recognise it

The first ten bytes are `CALAMUSCFN`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Peter Hibbs' font routines](https://github.com/ggnkua/Atari_ST_Sources/blob/63e0a458f522f4cd47e7941d02e693ad776fe0af/ASM/Various/Peter%20D.%20Hibbs/CALAMUS.CFN/SOURCE/CFN_CODE.S) | program code for the Atari ST that draws the letters, with [a long description](https://github.com/ggnkua/Atari_ST_Sources/blob/63e0a458f522f4cd47e7941d02e693ad776fe0af/ASM/Various/Peter%20D.%20Hibbs/CALAMUS.CFN/CFN_CODE.DOC) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Peter Hibbs: Calamus font description and font routines](https://github.com/ggnkua/Atari_ST_Sources/blob/63e0a458f522f4cd47e7941d02e693ad776fe0af/ASM/Various/Peter%20D.%20Hibbs/CALAMUS.CFN/CFN_CODE.DOC), based on a text by Chris McArlan
- [Jeroen Hellingman: Calamus font format](https://groups.google.com/g/comp.fonts/c/Naa4Ur-u7CA/m/wiQpu6auW_QJ), 1992, in Dutch
- [Kristian Köhntopp: Calamus font trouble](https://groups.google.com/g/comp.fonts/c/VM9ZlMk1G2Q/m/OdQqm0yITfwJ), 1992, on the serial number

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Calamus Vector Graphic](../c/calamus-vector-graphic.md)
- [Calamus Raster Graphic](../c/calamus-raster-graphic.md)

## Technical specification

Numbers have 2 bytes and the high byte first, unless the table says otherwise. The offsets are those of a font with the usual sizes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 10 | `CALAMUSCFN` |
| 10 | 2 | version, usually 1001 |
| 12 | 4 | not known. Fonts from the program Didot have `DID` and a zero byte |
| 16 | 4 | serial number, or 0 |
| 20 | 2 | not known |
| 22 | 2 | number of letters, usually 224 |
| 24 | 2 | code of the first letter, usually 32 |
| 26 | 2 | extra space between letters |

Then come seven parts. Each begins with its number, and `FFFF` ends the file.

| Part | Offset | Content |
|---|---|---|
| 1 | 28 | four texts: name, maker, and two about the company. Each is a length (2 bytes) and 26 bytes |
| 2 | 142 | width and height of a picture, usually 160 × 16, then the picture with 1 bit for each pixel, from the top left |
| 3 | 468 | guide lines, see below |
| 4 | 688 | a count, then 16 bytes for each letter: the left edge at 8 heights and then the right edge at the same heights |
| 5 | varies | a mask (4 bytes), a count, then for each letter an offset of 4 bytes. `FFFFFFFE` marks a missing letter |
| 6 | varies | size of the outlines (4 bytes), then the outlines |
| 7 | varies | a count, then for each letter the smallest and the largest x, 1 byte each |

The offsets in part 5 count from the first outline, just after the size in part 6. Hellingman also lists a part 8 with kerning pairs, without an explanation of its values.

**Outlines.** The grid is 16,320 units wide and high, though some fonts go up to 16,384. Zero is at the top left, and y grows downwards. Each command is a number of 2 bytes, followed by its points, x before y:

| Command | Points | Meaning |
|---|---|---|
| 0 | 1 | start a new outline here |
| 1 | 1 | straight line to this point |
| 2 | 3 | Bézier curve: two control points, then the end |
| 15 | none | end of the letter |

Each outline ends where it began. The inside is filled by direction: in every row, edges that go up are paired with edges that go down, both sorted from left to right, and the space between is filled. So a hole runs the other way round than the shape around it.

**Edges and widths.** The bytes in parts 4 and 7 are x positions divided by 64. To set two letters close together, a program takes the right edges of the first and the left edges of the second, and finds the height where the difference is largest. There the two letters should touch, apart from the extra space.

**Guide lines (part 3).** After the part number: the distance from top to bottom line, the distance from left to right line, then the places of the top line, ascender, middle line, baseline, descender, bottom line, and the left, middle and right upright line. Then a count of 12 and room for 12 lines of the designer, 8 bytes each, and the same for 12 ellipses. `FFFF` ends a list early. The first distance is the height that Calamus takes as the size of the font.

**Serial number.** Fonts that were sold could be tied to one copy of Calamus. The number of that copy then stands at offset 16, and the offsets in part 5 are scrambled with it and with the mask.

## Open questions and notes

- The two descriptions of the scrambling differ. Hellingman mixes each offset with the one before it, Köhntopp with the mask times the place in the list, and both add the serial number.
- Hellingman gives the size in part 6 in units of 2 bytes, Hibbs in bytes. Hibbs' code does not use it. Hellingman also gives 4 bytes each to the width and height of the picture. Hibbs' 2 bytes fit the offset of the next part.
- Hibbs found fonts with wrong values in part 7, so the program works them out from the outlines.

## Sources

- Date: [Jeroen Hellingman, 11 May 1992](https://groups.google.com/g/comp.fonts/c/Naa4Ur-u7CA/m/wiQpu6auW_QJ)
- [Peter Hibbs: `CFN_CODE.DOC`](https://github.com/ggnkua/Atari_ST_Sources/blob/63e0a458f522f4cd47e7941d02e693ad776fe0af/ASM/Various/Peter%20D.%20Hibbs/CALAMUS.CFN/CFN_CODE.DOC), [`CFN_CODE.S`](https://github.com/ggnkua/Atari_ST_Sources/blob/63e0a458f522f4cd47e7941d02e693ad776fe0af/ASM/Various/Peter%20D.%20Hibbs/CALAMUS.CFN/SOURCE/CFN_CODE.S)
- [Kristian Köhntopp, 26 July 1992](https://groups.google.com/g/comp.fonts/c/VM9ZlMk1G2Q/m/OdQqm0yITfwJ)
- [invers Software: Calamus fonts](http://www.calamus.net/fonts/cfn.php)
