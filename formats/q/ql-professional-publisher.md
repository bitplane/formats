---
id: ql-professional-publisher
name: "QL Professional Publisher page"
also_known_as: ["DTP3PAGE", "High Definition Font", "HDF font"]
kinds: []
extensions: ["_hdf"]
mime_types: []
platforms: ["Sinclair QL"]
developers: ["Digital Precision"]
first_released: "<=1988"
date_basis: "sourced limit: the program is advertised in Sinclair QL World, December 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["software that opens it", "samples"]
---

# QL Professional Publisher page

A page, or a part of one, of Professional Publisher, a desktop publishing program for the Sinclair QL. It is a black and white bitmap. The program's manual describes the file.

## How to recognise it

The file starts with the eight letters `DTP3PAGE`. Fonts have no signature: their name ends in `_hdf`, and the first four bytes are the length of the file.

## Versions and variants

Pages and fonts of the earlier Desktop Publisher and its Special Edition are different. Professional Publisher came with programs to convert them; their layout is not described.

## What opens it

No program for current systems was found.

## Documentation

- [Professional Publisher manual](https://www.sinclairql.net/djw/graphics/PP.html), sections 4.3 and 6.2.3: the page file and the font file
- [graphics.txt, in graphics.zip](https://www.sinclairql.net/djw/docs/formats/graphics.zip): short notes on the same files, by Dilwyn Jones

## Samples

None recorded yet.

## Original software

Professional Publisher by Digital Precision, for the Sinclair QL. It is now free to use and can be had from [Dilwyn Jones's QL pages](https://sinclairql.net/djw/graphics/index.html).

## Related formats

- [QL Page Designer page](../q/ql-page-designer.md): another QL program, which took over the `_hdf` fonts
- [Sinclair QL screen](../s/sinclair-ql-screen.md): the pictures the program can load

## Technical specification

**Page**: words are 16 bits, high byte first.

| Offset | Size | Content |
|---|---|---|
| 0 | 8 | `DTP3PAGE` |
| 8 | 2 | width in pixels |
| 10 | 2 | height in pixels |
| 12 | 2 | distance of this part from the left edge of the page |
| 14 | 2 | distance of this part from the top edge of the page |
| 16 | 2 | no meaning, written as 0 |
| 18 | | picture |

The picture is not packed. It has one bit per pixel, top row first, leftmost pixel in the highest bit. A set bit is white and a clear bit black. Each row is filled up with white to a whole number of bytes. A full page of the standard size is 960x800 pixels, which makes 96,018 bytes.

**Font** (`_hdf`): numbers of 4 bytes, high byte first.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | length of the file |
| 4 | 4 | bytes per character |
| 8 | 4 | width of a character in bytes |
| 12 | 4 | height of a character in pixels |
| 16 | 512 | two bytes for each code from 0 to 255: the width used, counted from the left, and the height of the base line above the bottom |
| 528 | | characters, one bit per pixel, row by row from the top left |

The first character is code 32, the space. The number of characters follows from the length of the file.

## Open questions and notes

- The manual says the words have their low byte first, but its worked example (`3, 192` for 960) has the high byte first.
- The notes by Dilwyn Jones give a header of 12 bytes, without the last three words. The manual has 18, and its file size agrees with that.

## Sources

- Date: [Sinclair QL World, December 1988](https://archive.org/download/qlworld-1988/QLWorld_1988-12_text.pdf)
- [Professional Publisher manual](https://www.sinclairql.net/djw/graphics/PP.html)
- [graphics.txt, in graphics.zip](https://www.sinclairql.net/djw/docs/formats/graphics.zip)
