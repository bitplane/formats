---
id: dynacadd
name: "DynaCADD"
also_known_as: ["DynaCADD part", "DEF"]
kinds: ["vector"]
extensions: ["dpt", "prt", "def", "fnt"]
mime_types: []
platforms: ["Atari ST", "Amiga", "DOS"]
developers: ["Ditek International"]
first_released: "~1989"
date_basis: "estimate, with a sourced limit of <=1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dynaCADDPart", "dynaCADDVectorFont"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# DynaCADD

The drawing files, called parts, of DynaCADD, a 2D and 3D CAD program by Ditek International for the Atari ST and TT, the Amiga and DOS. The program also has a text format for exchanging drawings, DEF, which its manual describes in full.

## How to recognise it

| Kind | Extension | How it starts |
|---|---|---|
| Part | `.dpt`, `.prt` | `DYNACADD` and a version, such as `DYNACADD2.0` |
| Font | `.fnt` | `DYNAVECTFNT` and a zero byte |
| DEF | `.def` | text |

TrID also knows drawings by the names `DynaCADD Drawing` (`.dwg`, versions 1.8 and 2.0), which are not AutoCAD files, and a newer kind for Windows (`.prw`).

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1.5 | numbers take 10 bytes | samples |
| 2.0 | numbers take 8 bytes | samples |

DEF is at version 3.0 in the manual of 1992.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| DynaCADD (Atari, Amiga, DOS; closed) | the original program. Imports and exports DXF and DEF ([manual](https://archive.org/details/DynaCADD_1992_Ditek_International), appendix A) |

The program was not run for this page.

## Documentation

- [DynaCADD manual](https://archive.org/details/DynaCADD_1992_Ditek_International) (1992), archive.org. Appendix A has the whole of DEF 3.0 and says what happens to each kind of object in DXF. It does not describe parts or fonts

## Samples

- Parts: 54 files on [DiscMaster](https://discmaster.textfiles.com/search?format=dynaCADDPart)
- Fonts: 48 files on [DiscMaster](https://discmaster.textfiles.com/search?format=dynaCADDVectorFont), dated 1989 to 1995

## Original software

- Demo of version 2.04 for the Amiga, on Fred Fish's library disks 603 to 605. It does everything but save and export ([catalogue entry](https://discmaster.textfiles.com/view/12730/GoldFishApril1994_CD1.img/bbs/d6xx/d604/dynacadd.lha.pi)). Version 1.84 is on disks 434 and 435

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): a way in and out

## Technical specification

### DEF 3.0

From the [manual](https://archive.org/details/DynaCADD_1992_Ditek_International). A text file with one value on each line. It starts with a header: version (300), scale, units, page size, line scale and origin. Tables follow for layers, line styles, planes, views, saved windows and colours, and then the objects.

`Layer`, `Color`, `Weight` and `Style` set the values for the objects after them. `Group` and `Groupend` put objects into a group; groups cannot be inside each other. Every object is its name, its numbers and `End`. Angles are in degrees, counted anticlockwise from the right.

| Object | In 2D | In 3D |
|---|---|---|
| point, line, circle, arc, ellipse, part of an ellipse | yes | yes |
| text: size, slant, turn, spacing, font name | yes | yes |
| B-spline, up to 49 points | yes | yes |
| Bézier curve, up to 12 points | yes | yes |
| filled area with 4 corners | `2D_Solid` | `3D_Face` |

Flat objects in 3D also have the angles of the plane they lie in.

| What | Limit |
|---|---|
| Layers | 256, numbered from 0; names up to 17 characters |
| Colours | 1 to 15; 16 in the table, with 0 to 1000 for red, green and blue |
| Line styles, weights | 0 to 63, 0 to 2 |
| Planes, views, saved windows | 16, 4, 16 |
| Characters in a text | 800 |

There is nothing for dimensions, hatching or symbols. The manual says that hatching is stored as a group of lines.

### Parts

Seen in five samples; no description was found. Numbers have the high byte first. After a short header the file is a chain of records. Each starts with 22 bytes: a 16-bit kind, two 32-bit numbers that link it to the records before and after (they are memory addresses, saved as they were), and 12 bytes for its properties. Its floating-point numbers follow: 8 bytes each in version 2.0, 10 bytes in version 1.5.

| Kind | Object | Numbers |
|---|---|---|
| 1 | point | 2 |
| 2 | line | x and y of both ends |
| 3, 4 | circle, arc | centre, radius in x and y, turn, start and end angle in radians |
| 6 to 10, 12 | probably text and dimensions; they hold a position, a size and a font name | |
| 11 | filled area | 4 points |

The samples were all 2D.

## Open questions and notes

- The meaning of the 12 bytes of properties, and the kinds for text, dimensions and 3D objects, were not worked out
- Many of the parts are dated 19 November 1985, which looks like an unset clock

## Sources

- Date limit: fonts from December 1989 on [DiscMaster](https://discmaster.textfiles.com/search?format=dynaCADDVectorFont)
- [DynaCADD manual](https://archive.org/details/DynaCADD_1992_Ditek_International)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `DynaCADD Drawing`, `Part`, `vector Font`
