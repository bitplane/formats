---
id: fun-graphics-machine-clip-art
name: "Fun Graphics Machine clip art"
also_known_as: ["FGM clip art", "FGM screen"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Commodore 64"]
developers: ["Ron C. Hackley"]
first_released: "<=1992"
date_basis: "sourced limit: the manual of version 6, March 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Fun Graphics Machine clip art

Black and white pictures for Fun Graphics Machine, an American desktop publishing program for the Commodore 64. The program keeps two kinds apart by the start of the file name: full screens and packed clip art of any size.

## How to recognise it

There is no signature. The first bytes and the start of the name give the kind:

| Name begins | First bytes | Kind |
|---|---|---|
| `s.` | `00 20` | full screen, not packed |
| `..` | a second byte of 0 | packed clip art |
| `g.` | a second byte of `58` | picture for The Print Shop |

## Versions and variants

The table above lists the kinds. Another kind of screen file, with the ending `.fgs`, is on the page [Hires-Bitmap](../h/hires-bitmap.md).

## What opens it

| Program | What it does |
|---|---|
| [GoDot](https://github.com/godot64/GoDot) | loads full screens and clip art |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: FGM clip art loader](https://www.godot64.de/german/l_fgmca.htm): kinds, header and packing (in German)
- [GoDot: l_FGM-Clipart.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_FGM-Clipart.a): the loader's source
- [Fun Graphics Machine V6 Reference Manual](https://archive.org/details/fun-graphics-machine-v6-reference-manual), third edition, March 1992: chapter 6, pages 76 to 80, is about clip art. By its words the files are meant to fit the Busy Bee programs of Eric Lee

## Samples

None recorded yet.

## Original software

Version 8, Commodore 64, is on the disk magazine Loadstar, issue 182, as the page of the manual says. Which side holds it is not known:

- [Loadstar 182, side A](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_A)
- [Loadstar 182, side B](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_B)
- [Loadstar 182, side C](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_C)
- [Loadstar 182, side D](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_D)
- [Loadstar 182, side F](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_F)

None of them was opened for this page.

## Related formats

- [Hires-Bitmap](../h/hires-bitmap.md): plain bitmaps, also from this program
- [Printfox bitmap](../p/printfox-bitmap.md): the pictures of its German counterpart
- [The Print Shop](../t/the-print-shop.md): the pictures of the third kind

## Technical specification

**Full screen.** Two bytes of load address, $2000, and then up to 8,192 bytes of bitmap: 25 rows of 40 cells, eight bytes for each cell from top to bottom.

**Clip art.** The header has seven bytes. All numbers have the low byte first.

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | width in cells of 8 pixels |
| 2 | 2 | height in pixel lines |
| 4 | 3 | empty |
| 7 | | packed picture |

The packed picture is a chain of control bytes. A value from 1 to 127 means that this many bytes follow as they are. If the highest bit is set, the next byte is repeated; the low seven bits are the count. GoDot's author notes that GEOS packs the same way.

The unpacked bytes go cell by cell from left to right, eight bytes for each cell from top to bottom, and then to the next row of cells. If the height isn't a multiple of 8, each cell of the last row has only as many bytes as there are lines left. The highest bit is the left pixel. GoDot turns all bits over on loading, so that a set bit in the file is black.

## Open questions and notes

- GoDot shows at most 40 cells of the width and drops the rest. Its page says that pictures can be up to three screens wide.

## Sources

- Date, maker: [the manual of version 6](https://archive.org/details/fun-graphics-machine-v6-reference-manual)
- Date: no source
- [GoDot: FGM clip art loader](https://www.godot64.de/german/l_fgmca.htm)
- [GoDot: l_FGM-Clipart.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_FGM-Clipart.a)
