---
id: ldraw
name: "LDraw model and part"
also_known_as: ["LDR", "Multi-Part Document", "MPD"]
kinds: ["3D model or scene"]
extensions: ["ldr", "dat", "mpd"]
mime_types: []
platforms: ["DOS", "Windows", "Linux", "macOS"]
developers: ["James Jessiman", "LDraw.org"]
first_released: "1995"
date_basis: "sourced: the year that the specification gives for LDraw and its file format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# LDraw model and part

LDraw is a system for building models of LEGO bricks on the computer. James Jessiman made the program and its files in 1995. A free library of parts has grown up around it, and many programs use both. Parts and models have the same simple text format: a model calls for parts, a part calls for smaller pieces, and the smallest consist of lines and polygons.

## How to recognise it

Text in which every line that is not empty begins with a digit from 0 to 5. The first line usually is a 0 followed by a title.

## Versions and variants

| Ending | Use |
|---|---|
| `.ldr` | model |
| `.dat` | part; models may have it too |
| `.mpd` | several files in one |

## What opens it

| Program | What it does |
|---|---|
| LeoCAD | builds and shows models |
| LDView | shows models |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LDraw File Format Specification](https://www.ldraw.org/article/218.html) by LDraw.org
- [Multi-Part Document and image embedding](https://www.ldraw.org/article/47.html) by LDraw.org

## Samples

LDraw.org offers the whole library of parts at [library.ldraw.org](https://library.ldraw.org/).

## Original software

- [Power Tools CD-ROM](https://archive.org/details/lego_power_tools_cd), Syngress, 2002, for Windows: a disc to a book, with LDraw, MLCad, LPub and other programs
- [LDraw.org](https://www.ldraw.org/), the present parts and an installer for Windows

None of them was opened for this page.

## Related formats

- [Mecabricks model (ZMBX)](../m/mecabricks-zmbx.md): another format for building bricks
- [BrickLink Studio model](../b/bricklink-studio-io.md): a ZIP archive with an LDraw model in it
- [LEGO Digital Designer model](../l/lego-digital-designer.md): models of the maker's own program
- [SR 3D Builder model](../s/sr-3d-builder-l3b.md): an LDraw model with some information added

## Technical specification

The text is UTF-8 without a mark at the start; older files use a code page of Windows. Each line is one command, and its first number gives the kind.

| Kind | Line | Meaning |
|---|---|---|
| 0 | `0 text` | title, comment or special command such as `0 !COLOUR` |
| 1 | `1 colour x y z a b c d e f g h i file` | places another file |
| 2 | `2 colour`, 2 points | line |
| 3 | `3 colour`, 3 points | triangle |
| 4 | `4 colour`, 4 points | polygon with four corners, in order around the edge |
| 5 | `5 colour`, 4 points | line that is shown only if points 3 and 4 lie on the same side of it on the screen. This gives the outline of round parts |

In kind 1, x y z is the place and a to i are a matrix. A point (u, v, w) of the called file goes to

- u' = a·u + b·v + c·w + x
- v' = d·u + e·v + f·w + y
- w' = g·u + h·v + i·w + z

The axes are right-handed, and **−Y is up**. The unit is about 0.4 mm. A brick with one stud is 20 units wide and 24 high without the stud.

**Colours** are numbers in a table that comes with the library (`LDConfig.ldr`). Two are special: 16 is the colour given by the line that called the file, and 24 is the edge colour that belongs to it. `0x2RRGGBB` gives a colour directly.

**MPD.** The line `0 FILE name` begins a file inside the file, `0 NOFILE` ends one. The first is the model that is shown. `0 !DATA name` begins a picture or other binary file, in lines `0 !:` with base64 text.

## Open questions and notes

- A triangle can have its corners in either order. Special commands (`0 BFC`) can fix which side is the front.
- Only the texts of LDraw.org were read. No reader was compared.

## Sources

- Date: <https://www.ldraw.org/article/218.html>
- [LDraw File Format Specification](https://www.ldraw.org/article/218.html)
- [Multi-Part Document and image embedding](https://www.ldraw.org/article/47.html)
