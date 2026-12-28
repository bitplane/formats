---
id: clickn-design-3d
name: "Click'N Design 3D label"
also_known_as: ["CD Stomper", "CDN", "CD2"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["cd2", "cdn", "tpl"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Stomp Inc"]
first_released: "<=2001"
date_basis: "sourced limit: the program file on the disc at the Internet Archive, 18 December 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering"]
---

# Click'N Design 3D label

Labels for CDs and their boxes, made with Click'N Design 3D. The program came with the CD Stomper, a tool that presses labels onto discs.

## How to recognise it

The endings `.cd2` and `.cdn` for the finished design come from lists of endings, and the first bytes are not known. On the Macintosh the ready designs are called `.layout`.

The list of label sheets, `CDStomper.tpl`, starts with the bytes 90 9D 95 9A 9C 8B 8C C5, which is `objects:` with every bit turned round.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Click'N Design 3D (Windows and Mac OS, closed) | the program itself |

## Documentation

No description was found.

## Samples

- [`CDStomper.tpl`](https://archive.org/download/clickndesign3dsilver/MAC.zip/MAC%2F%20Click%27N%20Design%203D.app%2FContents%2FInstall%20Items%2FClick%27N%20Design%203D%2FClickNDesign3D.app%2FContents%2FResources%2FEnglish.lproj%2FTemplates%2FCDStomper.tpl) (44,824 bytes) in `MAC.zip` of [Click 'N Design 3D Silver Edition](https://archive.org/details/clickndesign3dsilver)

## Original software

- [Click 'N Design 3D Silver Edition](https://archive.org/details/clickndesign3dsilver) (2001) at the Internet Archive, for both systems
- [CD Stomper with Click'N Design 3D 5.1](https://archive.org/details/cd-stomper-clickn-design-3d-1291000400) (2004, Avery Dennison) at the Internet Archive
- [Click'N Design 3D](https://archive.org/details/ClickNDesign3D) (2002)
- [Version 5](https://archive.org/details/clickn-design-3d-v5) (2004)
- [Version 5.1.4](https://archive.org/details/clickn-design-3d-5.1.4) for Windows, with 3.4.2 for the Macintosh (2004)

## Related formats

- [Neato MediaFACE label](../m/mediaface-label.md), [Discus CD label](../d/discus-cd-label.md) and [Easy CD Creator label](../e/easy-cd-creator-label.md): labels of other programs

## Technical specification

Nothing is known about the design itself. The list of label sheets was worked out from one file and read to the end.

**Letters.** Take each byte from 255, and the file is text. 0A then ends a line, and C8 stands between the fields. C7 stands between the numbers of a point, and C9 between the name of the paper, its width and its height.

**Shapes.** The first line has `objects:` and a number. Then come the shapes a label can have, 61 in this file. A shape starts with a line `O`: number, name, how many lines follow, width and height in millimetres, and the same in 1/1440 inch. The lines that follow are:

| Letter | Shape | Fields |
|---|---|---|
| `E` | ellipse | 3 times True or False; left, right, top, bottom in millimetres; the same in 1/1440 inch |
| `R` | rectangle | 3 times True or False; left, top, right, bottom; the same again |
| `L` | line | once True or False; both ends; the same again |
| `P` | polygon | 3 times True or False; number of points; the points in millimetres |

**Sheets.** After them comes a line with `templates:` and their number, 98. A sheet starts with a line `T`: group, name, paper, how many labels it has. Each label is a line `Ob`: number of the shape, and x and y in millimetres.

## Open questions and notes

- What the True and False of the shapes mean. Probably some are holes and some only help lines
- The number behind `objects:` is not the number of shapes

## Sources

- Date: [Click 'N Design 3D Silver Edition](https://archive.org/details/clickndesign3dsilver), whose program for Windows is of 18 December 2001
- [Click 'N Design 3D Silver Edition](https://archive.org/details/clickndesign3dsilver): `CDStomper.tpl`
