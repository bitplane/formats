---
id: atok-user-characters
name: "ATOK user characters"
also_known_as: ["GAIJ", "JFGAIJ.UFO", "ATOK gaiji"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ufo"]
mime_types: []
platforms: ["DOS", "NEC PC-98"]
developers: ["JustSystems"]
first_released: ""
date_basis: "no source"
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

# ATOK user characters

Characters that a user drew for ATOK, the program by JustSystems for typing Japanese under DOS. Such extra characters are called gaiji. They were often names or signs that the computer did not have.

## How to recognise it

Up to ATOK 6 the file is named `GAIJ` and has no ending. ATOK 7 and 8 use `JFGAIJ.UFO`. In a `.ufo` file the byte at offset 236 is 1.

## Versions and variants

| Version | File | Source |
|---|---|---|
| ATOK 5 and 6 | `GAIJ` | [Aufheben Software](http://software.aufheben.info/contents.html?contents_key=atok) |
| ATOK 7 and 8 | `JFGAIJ.UFO` | as above |

## What opens it

ATOK itself. For ATOK 6 there were small tools at [Vector](https://www.vector.co.jp/vpack/filearea/dos/writing/fonttool/): one sent the characters to a printer, and `jxw3gaij` came with a text that explains the file of ATOK 5 and 6.

## Documentation

- [Aufheben Software: ATOK](http://software.aufheben.info/contents.html?contents_key=atok) (in Japanese), with a part on `JFGAIJ.UFO`. Its author worked the layout out and says that it may have mistakes
- [Vector: font tools for DOS](https://www.vector.co.jp/vpack/filearea/dos/writing/fonttool/) (in Japanese), the list with `jxw3gaij`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

For `JFGAIJ.UFO`, from the page by Aufheben Software. Numbers have two bytes, the low one first. The older `GAIJ` is explained in the archive `jxw3gaij`, which was not opened for this page.

**Blocks.** The file is cut into blocks of 1,024 bytes. The first two are the head, and the data begins at 2,048. Block 1 of the data is the first one there.

**At offset 224:**

| Offset | Size | Meaning |
|---|---|---|
| 224 | 2 | where the table of blocks is |
| 226 | 2 | its length |
| 232 | 2 | where the list of fonts is, for example 1,024 |
| 236 | 1 | 1 |

**List of fonts.** Up to 16 entries of 64 bytes. An entry begins with `8000` hex if it is in use, or `FFFF`. The byte at 2 is the size of the characters, 16 or 24. At 8 are two bytes with the block that has the index of this font. From 32 on there are the dates when it was made and changed.

**Index of a font.** The byte at 88 is again the size, 16 or 24. At 170 is the number of characters and at 172 the number of deleted ones, two bytes each. From 176 on there are three bytes for each character, from Shift-JIS `F040` on. The first tells which place the character has in the font, counted from 1, or `FF` if there is none. The highest bit of the second is set if the character was deleted, which only ATOK 8 does. The third is not known.

**Characters.** They lie one after another in the order in which they were made, and can go on from one block to another. One of 24 × 24 pixels has 72 bytes: rows from the top, 3 bytes each, 8 pixels side by side in a byte.

**Table of blocks.** It tells which blocks a font takes. The first block of the font in slot 1 is at 26 in the table, that of slot 2 at 38. The second blocks are normally at 40 and 42. From 44 on there are the others: first those of the font of 24, in whichever slot it is, and after each `FFFF` those of the other size. The page explains a case where the second blocks change places.

## Open questions and notes

- The page does not give the size of a character of 16 × 16 pixels. It does not say plainly which bit is on the left, but its way to turn characters for a printer takes the highest bit first.

## Sources

- Date: no source
- [Aufheben Software: ATOK](http://software.aufheben.info/contents.html?contents_key=atok)
- [Vector: font tools for DOS](https://www.vector.co.jp/vpack/filearea/dos/writing/fonttool/)
