---
id: ultradesign-drawing
name: "UltraDesign drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["uvw", "ulb"]
mime_types: []
platforms: ["Amiga"]
developers: ["Progressive Peripherals & Software"]
first_released: "~1989"
date_basis: "estimate, with a sourced limit of <=1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ultraDesignDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "original software", "reverse engineering"]
---

# UltraDesign drawing

Drawings from UltraDesign, a CAD program for the Amiga sold by [Progressive Peripherals & Software](https://discmaster.textfiles.com/view/21003/BS1%20part%2057.zip/BS1%20part%2057/Baud%20Bandit%20v1.50.adf/PP%26S_Products/UltraDesign).

## How to recognise it

Begins with `FORM`, four bytes for the length, and `2DOFLIMS`. The extensions are `.uvw` and `.ulb`.

## Versions and variants

Versions 1.0 and 1.1 of the program are known; 1.1 has files from June 1990. Whether the format changed between them was not found.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| UltraDesign (Amiga, closed) | the original program. A converter that came with it reads and writes IntroCAD, AutoCAD, HPGL and DMPL files, by the [maker's announcement](https://discmaster.textfiles.com/view/21003/BS1%20part%2057.zip/BS1%20part%2057/Baud%20Bandit%20v1.50.adf/PP%26S_Products/UltraDesign) |

## Documentation

- [The maker's announcement](https://discmaster.textfiles.com/view/21003/BS1%20part%2057.zip/BS1%20part%2057/Baud%20Bandit%20v1.50.adf/PP%26S_Products/UltraDesign), with a list of features
- [The menu file of version 1.1](https://discmaster.textfiles.com/view/21003/BS1%20part%2036.zip/BS1%20part%2036/Ultra%20Design%20v1.1%20disk%201.adf/UltraDesign.menus), which names all commands

## Samples

- 5 files on [DiscMaster](https://discmaster.textfiles.com/search?format=ultraDesignDrawing): drawings and libraries dated 1989 and 1990

## Original software

None found.

## Related formats

- [ILBM](../i/ilbm.md): another format built as an IFF file
- [IntroCAD](../i/introcad.md): the maker's smaller CAD program

## Technical specification

No description was found. This is from five samples.

It is an IFF file of type `2DOF` with these chunks:

| Chunk | Contents |
|---|---|
| `LIMS` | limits of the page, 178 bytes |
| `PALE` | palette, 144 bytes |
| `DIME` | dimension settings, 74 bytes |
| `FORM` `ATTR` | lists: `GRPI` groups, `LYER` layers, `PENS` pens, `TXST` text styles |
| `FORM` `OBJE` | the drawing: `VECT` lines, `CIRC` circles and ellipses, `TEXT`, and others |
| `BMEM` | not known |

A text style names a font such as `simplex1`; the shapes of the letters are not in the file. The way coordinates are stored was not worked out.

The maker's texts say that every object belongs to a group, a layer and a pen, and can be coloured by any of them. Objects are lines, ellipses and circles, text, dimensions, and hatching or filling. The program came with 18 fonts and over 40 kinds of hatching.

## Open questions and notes

- Looked for on the web, on archive.org and in the ArchiveTeam wiki. Only TrID knows the format.

## Sources

- Date limit: a sample from December 1989 on [DiscMaster](https://discmaster.textfiles.com/search?format=ultraDesignDrawing)
- [The maker's announcement](https://discmaster.textfiles.com/view/21003/BS1%20part%2057.zip/BS1%20part%2057/Baud%20Bandit%20v1.50.adf/PP%26S_Products/UltraDesign) and [menu file](https://discmaster.textfiles.com/view/21003/BS1%20part%2036.zip/BS1%20part%2036/Ultra%20Design%20v1.1%20disk%201.adf/UltraDesign.menus)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (UltraDesign drawing)
