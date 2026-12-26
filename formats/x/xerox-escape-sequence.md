---
id: xerox-escape-sequence
name: "XES (Xerox Escape Sequence)"
also_known_as: ["UDK"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Xerox"]
first_released: "1982"
date_basis: "the Xerox 2700"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples"]
---

# XES (Xerox Escape Sequence)

The language of Xerox's small laser printers. Text is mixed with commands that move the print position, choose fonts, draw lines and place bitmaps, which are called graphic windows.

## How to recognise it

Commands that start with the byte 1B (hex), such as `ESC +X` for a reset and `ESC gw1;` for a bitmap

## Versions and variants

- The start byte can be changed with `=UDK=` and the new sign.
- The 4045 has two ways to count positions, the 2700 mode and the 630 mode. They use `gw` and `vw` for a bitmap.

## What opens it

| Program | What it does |
|---|---|
| Xerox printers of this family | print the data |
| [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevxes.c) (C) | writes bitmaps (device `xes`); does not read them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Xerox: 4045 Laser CP Reference Manual](https://bitsavers.org/pdf/xerox/4045/600P87279_4045_Laser_CP_Reference_Manual_198508.pdf), 1985 (PDF, scan): the data formats, with bitmaps from page 2-29 on
- [Wikipedia: Xerox Escape Sequence](https://en.wikipedia.org/wiki/Xerox_Escape_Sequence): history and an overview of the commands
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevxes.c): `contrib/gdevxes.c`, source of a writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sixel](../s/sixel.md): a similar way to write a bitmap, by DEC
- [Xerox LCDS and Metacode](../x/xerox-lcds-metacode.md): the language of Xerox's large printers

## Technical specification

From the 4045 manual.

**Bitmap**: `ESC gw` M `;` X `,` Y `,` W `,` H, the end of the line, then the data.

- M is the enlargement: 1, 2 or 4. Anything else counts as 1.
- X and Y are the place of the top left corner in dots. When one is left out, the current position is used; the commas must stay. With `gw` they count from the bottom left of the page, and Y goes up.
- W is the width in dots, a multiple of 8. H is the number of rows.
- At size 1 a bitmap can be at most 2048 dots wide along the short side of the page.

**Data**: 1 bit per dot. A 1 is printed and a 0 is not. Rows run from top to bottom and dots from left to right. Each row is filled with zeros to a multiple of 8 dots. The whole stream of bits is cut into groups of 6, with the first bit as the highest. 3F (hex) is added to each group, so the bytes are 3F–7E.

**Repeats**: a number in ASCII digits before a byte says how often it is written, at most 32767. For example, `100E` stands for one hundred bytes 45.

## Open questions and notes

- That Y goes up from the bottom of the page is seen from the figures of the manual and from the Ghostscript writer, which counts from 3300 dots down.
- The Ghostscript writer makes every row a multiple of 24 dots, so that a row fills whole groups.
- Made for: Xerox 2700, 3700, 4045 and other laser printers

## Sources

- [Xerox: 4045 Laser CP Reference Manual](https://bitsavers.org/pdf/xerox/4045/600P87279_4045_Laser_CP_Reference_Manual_198508.pdf)
- [Wikipedia: Xerox Escape Sequence](https://en.wikipedia.org/wiki/Xerox_Escape_Sequence)
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevxes.c)
