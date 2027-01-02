---
id: gfa-draft
name: "GFA Draft"
also_known_as: ["GFA-DRAFT plus", "GFA-Draft"]
kinds: ["vector"]
extensions: ["000", "sym"]
mime_types: []
platforms: ["Atari ST"]
developers: ["GFA"]
first_released: "<=1986"
date_basis: "sourced limit: the title box of version 2.0"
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

# GFA Draft

The drawings of GFA-Draft and GFA-Draft plus, 2D CAD programs for the Atari ST by Kress & Nagengast. A file only holds straight lines and single letters, in records of six bytes.

## How to recognise it

There is no real signature. The first word is `0060`, `0040` or `0000`, by the program that made it, and the next two are counts that have to agree with the length. In a symbol the first word is `0004`, and the group that it opens is the whole file.

The extension is a number: `.000` for the first level of a drawing, `.001` for the next, and so on. Version 2.0 has none for the first. A text file with the same name and the extension `.INF` holds the settings in the two plus versions.

## Versions and variants

| | 2.0, French, 1986 | plus 1.5E, 1987 | plus 3.13, 1988 |
|---|---|---|---|
| first word | `0000` | `0040` | `0060` |
| what the counts count | words | records | records |
| length | filled up to 512 bytes | filled up to 512 bytes | exact |
| the number for 0 mm | 0, and there are numbers below 0 | `8440` | 0, and there is nothing below 0 |
| circles | loose lines | a group | a group |
| dimensions | loose | the figure is a group | two groups |

3.13 converts a drawing from either of the others when it opens it. 1.5E converts one from 2.0, but puts one from 3.13 in the wrong place. 2.0 doesn't convert anything.

## What opens it

| Program | What it does |
|---|---|
| GFA-Draft plus 3.13, 1.5E and GFA-Draft 2.0 (closed) | the original programs. Each opens files made from this description, and saves them again with the same bytes. `DXFDRAFT.PRG` and `DRAFTDXF.PRG` came with 3.13, and convert from and to DXF ([manual](https://archive.org/details/gfa-draft-plus-manual-3.13-1990), appendix J) |
| [oldcad](https://github.com/bitplane/oldcad) | reads and writes all three |

## Documentation

- [GFA Draft plus manual 3.13](https://archive.org/details/gfa-draft-plus-manual-3.13-1990) (1990), archive.org. Appendix D has the layout of the drawings and of `.INF` files

## Samples

None found yet.

## Original software

- [GFA Draft 3.13](https://archive.org/details/gfa-draft-v3.13), archive.org
- [GFA Draft, MichTron](https://archive.org/details/microdeal-price-list) (1987), the edition for the United States: images of the program and data disks, archive.org

Neither was opened for this page.

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): the way in and out

## Technical specification

From the [manual](https://archive.org/details/gfa-draft-plus-manual-3.13-1990), and from about 300 files that were drawn in the three programs for this, where what was drawn is known. The pictures agree with the screen.

Every record is three 16-bit words with the high byte first: a code, x and y. There are 48 steps to a millimetre on the paper, and y goes up.

The first record of a drawing has the word for the version, and then two counts that include this record. The first count is for what is in the drawing. The second is at least as large in the older two, and says how far there are records that were deleted. In 3.13 they are the same. What comes after that in the last 512 bytes is rubbish.

### Lines, where bit 0 of the code is 1

| Bits | Contents |
|---|---|
| 1 | 0 moves the pen, 1 draws |
| 2, 3 | 0 solid, 3 dashes and dots. In 3.13 1 is long dashes and 2 short ones. In the older two it is the other way round |
| 4 to 7 | width, in steps of 0.3 mm. 0 is a hairline |
| 8 to 11 | 0 in nearly all files |
| 12 to 14 | line code, a number for the user |
| 15 | guide line |

On the screen the dashes are 10 dots and a gap of 6, 7 and 9, and 8, 3, 2, 3 for the one with dots, whatever the zoom.

### Letters, where bit 0 is 0

| Bits | Contents |
|---|---|
| 1 to 8 | the character, in the Atari's own set |
| 9 | the second set, which is a bold one |
| 10, 11 | 0 is level, 1 is turned by 270 degrees, 2 by 180 and 3 by 90 |
| 12 | mirrored |
| 13 to 15 | size |

The sizes in millimetres, from 0 to 7. In the plus versions they are settings, and these are the usual ones. In 3.13's `.INF` they are in quarters of a millimetre.

| Version | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| 3.13 | 1.5 | 2.5 | 3.5 | 5 | 7 | 10 | 14 | 20 |
| 1.5E | 1.25 | 1.75 | 2.5 | 3.5 | 5 | 7 | 10 | 14 |
| 2.0 | | 1.5 | 1 | 0.75 | 3 | 6 | 9 | 12 |

The place is where the letter starts, a sixth of its height below its baseline. In the older two each letter is as far from the next as it is high. In 3.13 each has its own width. Spaces aren't always there.

Some characters are marks: 4 is the start of a text in 3.13, 20 the end of one in 1.5E, and 28 the middle of a circle.

### Groups

`0004` and four bytes open a group, and `0000` and four more close it. They can be in each other. The first of those eight bytes says what it is:

| Byte | Group |
|---|---|
| 1 | the lines of a hatching, or of a dimension if the bytes are `01 00 "ngth"` |
| 2 | circle or arc, in chords. The first record is the middle |
| 3 | ellipse |
| 4 | the figure of a dimension, `04 "length"` |
| 5 | an entry in a list of parts |
| 6 | rectangle |
| 13 | curve |
| other | a symbol, with the first eight letters of its file's name |

A whole circle has 36 chords. A symbol file is one such group, with places from the corner of the window that it was cut out with. It is filled up to 512 bytes in the older two, and doesn't say which of them it is from.

### Limits

- 10 levels, each in a file of its own. The `.INF` says which files go together
- One colour for each level, which is not in the drawing
- The manual says 64 KB for each file. 3.13 opened one with 21,000 records and 126 KB, and so did the other two

## Open questions and notes

- Bits 8 to 11 of a line are 1 in many lines of some symbols that came with version 2.0
- The manual gives the same two names for the dashes as the older programs, but 3.13 shows the first one as the long one
- When a DXF file has several colours on one layer, they are lost, by the manual

## Sources

- [GFA Draft plus manual 3.13](https://archive.org/details/gfa-draft-plus-manual-3.13-1990)
- Date, as a limit: the title box of version 2.0 says 1986
- [GFA Draft, MichTron](https://archive.org/details/microdeal-price-list), dated 1987
- The example of an `.INF` file in the manual is dated 19 September 1988
