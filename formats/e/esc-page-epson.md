---
id: esc-page-epson
name: "ESC/Page (Epson)"
also_known_as: ["ESC/Page-Color"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Epson"]
first_released: "<=1999"
date_basis: "sourced limit: the year in the older writer in Ghostscript"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "documentation", "samples"]
---

# ESC/Page (Epson)

The language of Epson's laser printers, mostly those sold in Japan. It has commands for text, shapes and bitmaps. It is not the same as ESC/P, Epson's language for dot matrix and ink printers.

## How to recognise it

The text line `@EJL EN LA=ESC/PAGE` or `@EJL ENTER LANGUAGE=ESC/PAGE`, then commands that start with the byte 1D (hex)

## Versions and variants

- **ESC/Page**: black and white.
- **ESC/Page-Color**: colour. The name in the first lines is `ESC/PAGE-COLOR`.

## What opens it

| Program | What it does |
|---|---|
| Epson laser printers | print the data |
| [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/eplaser/gdevescv.c) (C), with a driver by Epson | writes it, as shapes and bitmaps; does not read it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Epson, apart from its driver.

- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/eplaser/gdevescv.c): `contrib/eplaser/gdevescv.c`, source of a writer by Epson
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevespg.c): `contrib/japanese/gdevespg.c`, source of an older writer for bitmaps
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/lips4/gdevlips.c): `contrib/lips4/gdevlips.c`, the packing that the older writer uses
- [Wikipedia: Page description language](https://en.wikipedia.org/wiki/Page_description_language): how it differs from ESC/P

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Epson Printer Bitmaps](../e/epson-printer-bitmaps.md): the bitmaps of ESC/P
- [CaPSL and LIPS (Canon printer languages)](../c/capsl-lips.md): Canon's language; its method 9 is the same packing

## Technical specification

From the two Ghostscript writers. `GS` is the byte 1D (hex). A command is `GS`, numbers in ASCII with `;` between them, and two to four letters of which the last is a capital. When data follows, `{` stands before the last letter and the first number is the count of its bytes.

A job starts with 1B 01, `@EJL` and lines of settings.

| Command | Meaning |
|---|---|
| `GS rhE` | reset |
| `GS 0;x;ydrE` | dots per inch |
| `GS 0;nmuE` | the unit, in points |
| `GS npsE` | paper: 13 A3, 14 A4, 15 A5, 24 B4, 25 B5, 30 Letter, 32 Legal; −1 with width and height for others |
| `GS npoE` | 0 upright, 1 sideways |
| `GS xX`, `GS yY` | position |
| `GS 0;x;ymvpG`, `GS 0;1;x;ylnpG` | start a path at a point, a line to a point |
| `GS 0;3;x1;y1;x2;y2;x3;y3bzpG` | a Bézier curve |
| `GS clpG` | close the path |
| 0C (hex) | end of the page |

**Bitmap, older writer**: `GS 3bcI` sets the packing at the start of the job. Then `GS length;width;height;0bi{I` and the data, with 1 bit per dot. A byte stands for itself; when the same byte comes twice, a third byte says how many more of it follow.

**Bitmap that is scaled**, by Epson's writer, not packed:

- Black and white: `GS 5;w;h;W;H;asrI`, where w × h is the size of the bitmap, W × H its size on the page and a the turn. Then `GS length;rowsu{I` with data, as often as needed, then `GS erI`.
- Grey: `GS 1;1;1;0;10;w;h;W;H;ascrI`, then `GS length;rowscu{I` with one byte per dot, then `GS ecrI`.
- Colour: `GS 2;102;0;0;w;h;W;H;ascrI` and the same data commands, with three bytes per dot: red, green, blue.
- Colour with a table: `2;201;1` for 1 bit, `2;203;2` for 4 bits and `2;204;4` for 8 bits in place of `2;102;0`. The tables are sent before with `GS length;number;2;colours;coloursplr{E` and 4 bytes for each colour.

## Open questions and notes

- The meaning of the fourth byte in the colour tables is not explained in the writer.

## Sources

- Date: [`gdevespg.c` in Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevespg.c)
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/eplaser/gdevescv.c)
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevespg.c)
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/lips4/gdevlips.c)
- [Wikipedia: Page description language](https://en.wikipedia.org/wiki/Page_description_language)
