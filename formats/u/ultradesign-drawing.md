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
needs: ["date", "samples", "specification", "original software"]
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

No copy was found. The items of the Internet Archive were searched by title and maker, and Aminet by name.

## Related formats

- [ILBM](../i/ilbm.md): another format built as an IFF file
- [IntroCAD](../i/introcad.md): the maker's smaller CAD program

## Technical specification

No description was found. This was worked out from the five samples. Four of them have objects, 1,661 in all. All of these read to the end, every group, layer, pen and text style they name is in the tables, and the pictures look right. None of the samples has a dimension or a filled or hatched area stored as such, so how those are kept isn't known.

It is an IFF file of type `2DOF`, with the high byte first. Numbers with a fraction take 6 bytes: an i16 exponent, then an i32 that is divided by 2³¹ and multiplied by 2 to the power of the exponent. So `00 09 69 00 00 00` is 420. An exponent of -64 or less with a small value stands for zero.

| Chunk | Contents |
|---|---|
| `LIMS` | limits and settings, 178 bytes |
| `PALE` | palette, 144 bytes; colours as three u16 (red, green, blue) from about offset 50 |
| `DIME` | settings for dimensions, 74 bytes |
| `BMEM` | not known, in one sample |
| `FORM` `ATTR` | tables: a `GRPI` chunk for each group, `LYER` for each layer, `PENS` for each pen, `TXST` for each text style |
| `FORM` `OBJE` | the objects |

In all four tables the number of the entry is a u16 at 2, and the name is at 4, up to 20 letters. After the end of a name there can be leftovers of other names. Groups, layers and pens end with a longer description, for example the maker of a part.

Groups form a tree. A `GRPI` has u16 fields for the colour at 36, the depth at 40, the group it is in at 42, the next and the previous group beside it at 44 and 46, and the first group inside it at 48. A symbol library (`.ulb`) is a drawing with a group for each symbol, all drawn at the same place.

Objects are stored in three kinds of chunk, and a chunk can hold many. `VECT` and `CIRC` start with a u32 number of objects.

| Chunk | Size of one | Fields |
|---|---|---|
| `VECT` line | 32 | two bytes, not known; u16 group, layer, pen; x and y of both ends |
| `CIRC` circle, ellipse or arc | 50 | u16, not known; u16 group, layer, pen; centre x and y; two radii; start, end and turn |
| `TEXT` | 32 and the text | u32 (always 2); x, y, angle; u16 text style, group, layer, pen, and number of letters |

The three angles are in radians and run anticlockwise. The turn is the direction of the first radius. Start and end are measured on the page and not from the first radius, so the turn has to be taken off them first. Equal start and end, or 0 and 2π, mean the whole circle. This was checked on the curved edges of a bolt head, which meet its corners.

A text style names a font such as `simplex1`; the shapes of the letters are not in the file.

The maker's texts say that every object belongs to a group, a layer and a pen, and can be coloured by any of them. They also list dimensions, hatching and filling. The program came with 18 fonts and over 40 kinds of hatching; the sample `Hatch_Lib_One` is a library of 42 patterns, each a group of lines.

## Open questions and notes

- Looked for on the web, on archive.org and in the ArchiveTeam wiki. Only TrID knows the format.

## Sources

- Date limit: a sample from December 1989 on [DiscMaster](https://discmaster.textfiles.com/search?format=ultraDesignDrawing)
- [The maker's announcement](https://discmaster.textfiles.com/view/21003/BS1%20part%2057.zip/BS1%20part%2057/Baud%20Bandit%20v1.50.adf/PP%26S_Products/UltraDesign) and [menu file](https://discmaster.textfiles.com/view/21003/BS1%20part%2036.zip/BS1%20part%2036/Ultra%20Design%20v1.1%20disk%201.adf/UltraDesign.menus)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (UltraDesign drawing)
