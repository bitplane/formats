---
id: orgplus-chart
name: "Org Plus and Microsoft Organization Chart"
also_known_as: ["OPX", "Microsoft Organization Chart 2.0", "OrgPlus"]
kinds: ["vector"]
extensions: ["opx", "ops", "opw", "org"]
mime_types: []
platforms: ["Windows", "DOS"]
developers: ["Banner Blue Software", "HumanConcepts"]
first_released: "<=1994"
date_basis: "sourced limit: Org Plus for Windows 3.0, which writes the format, is dated 16 December 1994"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1457"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "second reader"]
---

# Org Plus and Microsoft Organization Chart

Organisation charts made with Org Plus by Banner Blue Software and with Microsoft Organization Chart, which was cut from it and came with Microsoft Office. A file is a tree of groups and boxes with their texts and styles; the places of the boxes are not stored.

## How to recognise it

`.opx` and `.ops` files start with the four letters `UOCF` (`55 4F 43 46`) and end with a 14-byte footer record whose number is 0x0FFF. An older `.opw` file starts with `02 00 FF FF 00 00 00 00`. An `.org` file of the DOS program starts with `ORG` and a zero byte, then the version as text (`300`, `400` or `499`).

Charts are often found inside Word, Excel and PowerPoint documents, as an embedded object with a stream `CONTENTS`: a 4-byte length, then a whole chart file. OrgPlus 5 names the stream `Contents` and leaves out the length.

## Versions and variants

| File | Written by |
|---|---|
| `.opx` | Org Plus for Windows 3.0 (1994), Microsoft Organization Chart 2.0 (1995), OrgPlus 4 by HumanConcepts (2002), which adds records of its own |
| `.opx` of OrgPlus 5 (HumanConcepts, 2004) | the same frame, but the real chart is in a compressed format of its own inside section 0x4023; older programs see only a preview |
| `.ops` | template of OrgPlus 4 |
| `.opw` | Org Plus for Windows before 3.0: a copy of the program's own object store |
| `.org` | Org Plus for DOS: a list of texts |

Microsoft's edition keeps at most four texts in a box: name, title and two comments. The full programs have more fields, sums and formulas.

## What opens it

| Program | What it does |
|---|---|
| [OrgPlusChartReader](https://github.com/hughbe/OrgPlusChartReader) | C# library that reads, writes and draws `.opx` files (MIT licence). Made with AI tools. It doesn't read `.opw` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The .opx container](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/container.md), [structure](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/structure.md) and [conventions](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/conventions.md), from the documentation of OrgPlusChartReader. Its author says that nothing was ever published by the makers, and that the description was worked out from sample files and from the 1995 program itself
- [Writers and versions](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/versions.md), [charts in Office documents](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/embedding.md), [pictures](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/pictures.md)
- [The .org format](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/org.md) and [the .opw format](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/opw.md) in the same place
- [OrgPlus](http://fileformats.archiveteam.org/wiki/OrgPlus) in the File Formats Wiki

## Samples

None recorded yet.

## Original software

Org Plus by Banner Blue Software. [WinWorld](https://winworldpc.com/product/org-plus/10-win) dates the first Windows version to 1991 and says that the very first versions, of about 1985, were called "Org".

## Related formats

None known.

## Technical specification

This section follows one description, the documentation of OrgPlusChartReader. All numbers are little-endian.

## The .opx file

After `UOCF` come items one after the other. Each starts with a 2-byte number, which also tells its kind:

| Number | Kind | What follows |
|---|---|---|
| 0x0000–0x3FFF | record | 2-byte length, then that many bytes. A length of 0xFFFF means that the real length follows in 4 bytes |
| 0x4000–0x5FFF | start of a section | nothing, the content comes directly |
| 0x6000–0x7FFF | end of a section | nothing. The number is that of the start plus 0x2000 |

The footer, record 0x0FFF:

| Size | Meaning |
|---|---|
| 2 | 0x0FFF |
| 2 | length, 10 |
| 2 | 10 |
| 2 | sum of all bytes before the footer, modulo 65536 |
| 2 | second check value, made by XOR and by turning one bit to the left for each byte |
| 4 | offset of the footer in the file |

The original program refuses a file whose check values are wrong. There may be unused bytes between the end of the outer section and the footer.

## Units, texts and colours

Lengths are in units of 1/144 inch, with the origin at the top left and y going down. Texts end with a zero byte. A field in record 0x0020 says whether they are in the Windows (1) or the DOS character set (0).

Most colours are four bytes in the unusual order red, **blue, green**, flag; a flag of 1 means the default colour. Text colours have the normal order red, green, blue.

## Structure

| Section or record | Content |
|---|---|
| 0x0D0A | line of text of the program, not in all files |
| 0x0001 | password |
| 0x0002, 0x0003 | versions |
| 0x4001 | the outer section |
| 0x4002 | the document |
| 0x4005 | general information, with the definitions of the fields |
| 0x4003 | the canvas: units, palette (0x0090), page (0x0020, 0x0022), box templates, fonts (0x0025), text styles (0x0061), title, and the default border, shadow and line |
| 0x4006 | one group of boxes: 0x0041, layout 0x0042, the boxes in 0x4007 and the lines in 0x400C |
| 0x4012 | extra connecting lines (0x0055) |
| 0x400E | drawn shapes (0x0083) |

**Group, 0x0041** (17 bytes), after a 2-byte count of its own size:

| Offset | Size | Meaning |
|---|---|---|
| 2 | 2 | number of the group |
| 6 | 2 | number of the parent group, signed; -1 for the first |
| 8 | 2 | number of the parent box |
| 10 | 2 | number of boxes |
| 12 | 2 | number of assistants among them |
| 16 | 1 | 1 for a group of co-managers |

**Box, 0x0051** (36 bytes): the kind is at offset 2 (0 normal, 1 co-manager, 2 assistant, 3 hidden, 4 an invisible place without text), the fill colour at offset 28 and the number of the box template at offset 32. A border, a shadow and the texts follow as records of their own. A missing border or shadow means the default of the canvas.

**Border, 0x0053** (16 bytes): thickness code at offset 2, shape at 4 (0 rectangle, 1 rounded, 2 octagon), line style at 8 (1 solid, 3 dotted, 4 dashed), colour at 10.

**Line, 0x0056** (14 bytes): style at offset 2, thickness at 4, number of the line within its group at 6, colour at 8.

**Drawn shape, 0x0083** (22 bytes): kind at offset 2, then top, left, right and bottom in 4 bytes each, and a flag. Kinds: 1 rectangle, 2 text box, 3 horizontal line, 4 vertical line, 5 free line, 6 and 8 picture. For a free line the flag tells which diagonal of the rectangle is drawn (0 from the top left, 1 from the bottom left).

The places and sizes of the boxes are not in the file. A reader has to work them out from the tree, the layout of each group and the size of the texts, as the program does.

## The .org file of the DOS program

Everything is a text that ends with a zero byte, in code page 437: `ORG`, the version, a long list of settings and an empty text. Then 39 texts follow for each box. The first is the number of the box, the second the number of its manager, the fifth the kind (0 ordinary, 1 hidden, 2 assistant), and the 22nd to 33rd are the lines written in the box.

## The .opw file

A header of 202 bytes, then blocks at multiples of 64 bytes, each with a 16-byte header. The blocks are internal structures of the program, copied as they were in memory. Their content is not described.

## Open questions and notes

- The author of the description had no original `.org` file; that part was read from the program that imports them.
- A copy of a chart inside an Office document may also have a normal picture beside it, which can be shown without the program.
- The compressed format of OrgPlus 5 is not described here.

## Sources

- Date, writers: [versions.md](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/versions.md)
- Records: [group](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/records/0x0041-group.md), [box](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/records/0x0051-box.md), [border](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/records/0x0053-border.md), [line](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/records/0x0056-line.md), [shape](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/records/0x0083-shape.md)
- [The .opx container](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/container.md)
- [structure](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/structure.md)
- [conventions](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/conventions.md)
- [charts in Office documents](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/embedding.md)
- [pictures](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/pictures.md)
- [The .org format](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/org.md)
- [the .opw format](https://github.com/hughbe/OrgPlusChartReader/blob/c1f6acd58b8c8ab9b49d11a93b710b59aaf4b8b9/docs/format/opw.md)
- [OrgPlus](http://fileformats.archiveteam.org/wiki/OrgPlus)
