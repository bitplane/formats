---
id: dynacadd
name: "DynaCADD"
also_known_as: ["DynaCADD part", "DEF"]
kinds: ["vector", "3D model or scene"]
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
needs: ["date"]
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

No description was found. This was worked out from the 54 samples on DiscMaster, 48 of version 2.0 and 6 of version 1.5. All were read to the last byte, 67,000 objects in all. Nine of the 2D parts and both of the parts with 3D objects were drawn, and they look right. The program was not run.

Numbers have the high byte first. A float has 8 bytes in version 2.0, and in version 1.5 it has 10, the 80-bit kind: sign and exponent in 2 bytes, then 8 bytes with the leading 1 written out. Below, "float" means the kind of the version.

The records begin at 35 in version 2.0 and at 42 in version 1.5. They follow each other without gaps, at odd addresses too, until a kind of `FFFF`.

| In a record | Size | Contents |
|---|---|---|
| kind | 2 | see below |
| length | 2 | only in texts: the number of characters, with a zero at the end |
| links | 8 | two addresses from the memory of the program. Skip them |
| properties | 12 | see the next table |
| numbers | | by kind |

| Property | Meaning |
|---|---|
| 0 | the kind again |
| 1 | layer |
| 2 | colour, 1 to 15 |
| 3 | line style, 0 to 63 |
| 4 | weight, 0 to 2 |
| 5 to 7 | 80, then a u16: 1 in 2D objects, 2 or 30 in 3D objects |
| 8, 9 | junk |
| 10 | u16, number of the group, 0 for none |

Which of the bytes 1, 3 and 4 is the layer, the style and the weight comes from their ranges in the DEF format, and wasn't seen on a screen.

| Kind | Object | Floats |
|---|---|---|
| 1 | point | 2 |
| 2 | line | 4: both ends |
| 3, 4 | circle, arc | 7: centre, radius along x and y, turn, start and end angle |
| 6, 7 | ellipse, part of an ellipse | the same |
| 8 | text | see below |
| 11 | filled area | 8: four corners |
| 102 | 3D line | 6 for both ends, then 4 for each of four views |
| 103, 104 | 3D circle, arc | 11: centre, two radii, turn, start and end angle, three angles of its plane. Then 7 for each of four views |
| 108 | 3D text | see below |

Angles are in radians, anticlockwise.

A **text** has 6 floats: place, width and height of a letter, slant, turn. Then u16 0 or 1, one float, u16 0, and 10 bytes for the name of the font, such as `LEROY_R`. Then 8 floats for the corners of its box, the length again as u16, the characters, and as many bytes of junk. In all 678 texts the box has the height and the turn that the numbers say. A 3D text has 200 bytes in version 2.0 between the properties and the characters: 9 floats that begin with the place, 12 bytes, the font and the box, and ends in the same way.

**Four views.** A 3D object also keeps its picture as it looks in each of four views, as a flat object in the coordinates of the screen. For the lines of `TUTOR3D.PRT` one simple rule for each view turns the 3D ends into the flat ones without any difference: from above, from the front, from the side, and at an angle. A view that isn't used holds junk, as in `3D_SHOW.PRT`. A reader needs only the 3D numbers.

**Dimensions** are a group of lines, two filled areas for the arrows and a text, or the same without a group. Hatching is lines.

A 3D part is a `.prt` file, and has a folder with the same name for its drawings, which are `.dpt` files.

## Open questions and notes

- B-splines and Bézier curves, which DEF has, aren't in the samples. Kinds 5, 9, 10 and 12 were not seen
- The float after the first numbers of a text, 0 or 1/720
- `.dwg` drawings, which lie beside many of the parts on DiscMaster, were not looked at
- Many of the parts are dated 19 November 1985, which looks like an unset clock

## Sources

- Date limit: fonts from December 1989 on [DiscMaster](https://discmaster.textfiles.com/search?format=dynaCADDVectorFont)
- [DynaCADD manual](https://archive.org/details/DynaCADD_1992_Ditek_International)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `DynaCADD Drawing`, `Part`, `vector Font`
