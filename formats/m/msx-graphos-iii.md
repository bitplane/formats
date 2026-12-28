---
id: msx-graphos-iii
name: "MSX Graphos III"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["scr", "alf", "lay", "shp", "vdc", "atc"]
mime_types: []
platforms: ["MSX"]
developers: ["Renato Degiovani"]
first_released: "1987"
date_basis: "sourced; the year the program came out"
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

# MSX Graphos III

Pictures, shapes and fonts from Graphos III, a drawing program for MSX computers by Renato Degiovani of Brazil. It grew out of a program for the TRS-80 from 1984.

## How to recognise it

`.lay`, `.vdc`, `.atc` and `.alf` files start with the 7-byte header of MSX binary files, whose first byte is `FE`. A `.shp` file has no signature. The extensions are:

| Extension | What it is |
|---|---|
| `.scr` | whole screen with colours, packed, with a small program that shows it |
| `.lay` | whole screen without colours, packed |
| `.vdc`, `.atc` | whole screen, packed: pixels in one file and colours in the other |
| `.shp` | a piece of a screen, from 8×8 to 240×176 pixels; there are four kinds |
| `.alf` | 256 letters of 8×8 pixels |

## Versions and variants

Only the files of version III are described. Layouts of version 1.1 and 1.2 differ: 1.2 adds hexadecimal 99 to every packed byte. A later program is Graphos III Pro (1989). The magazine Micro Sistemas published the program's source code in 1992 (issues 111 to 120).

## What opens it

| Program | What it does |
|---|---|
| Graphos III | the original program |
| [MSX Sketch Tools](https://github.com/MarMSX/Sketch) (Java, GPL-3.0), by MarMSX | reads and writes [layouts](https://github.com/MarMSX/Sketch/blob/5cf5b6929f6f2a19ba6666ae8133c2280ca9cd57/code/MSXLayout.java) of both versions and [shapes](https://github.com/MarMSX/Sketch/blob/5cf5b6929f6f2a19ba6666ae8133c2280ca9cd57/code/MSXShape.java), in black and white. It skips the colours and masks of shapes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graphos III](https://marmsx.msxall.com/artigos/graphos3.pdf), a long article by MarMSX, in Portuguese. Chapter 6 describes the file formats
- [MSX graphic editors and their formats](https://marmsx.msxall.com/projetos/sketch/formats.php), in English
- [Micro Sistemas](https://archive.org/details/microsistemas), Brazilian magazine: the program's source code with explanations, in parts, from issue 111 on

## Samples

None recorded yet.

## Original software

In the [TOSEC set for the MSX](https://archive.org/details/MSX_MSX_TOSEC_2012_04_23) at the Internet Archive:

- [Graphos III](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FGraphos%20III%20%281987%29%28ATI%20Editora%29%28BR%29.zip) (1987), sold by ATI Editora, and [another copy](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FGraphos%20III%20%281987%29%28ATI%20Editora%29%28BR%29%5Ba%5D.zip)
- [Graphos III Pro](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FGraphos%20III%20Pro%20%281989%29%28ProKit%29%28BR%29.zip) (1989), by ProKit, and [another copy](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FGraphos%20III%20Pro%20%281989%29%28ProKit%29%28BR%29%5Ba%5D.zip)

None of them was opened for this page.

## Related formats

- [MSX BASIC graphics](../m/msx-basic-graphics.md): the same screen, not packed
- Page-Maker, by the Brazilian company Nemesis, uses many of the same formats
- [Page-Maker page (Nemesis)](../p/page-maker-nemesis.md): uses its files
- [Aquarela sprites, fonts and patterns](../a/aquarela-sprite-font-pattern.md): another Brazilian drawing program

## Technical specification

From the article by MarMSX. A screen is 256×192 pixels in the MSX mode "screen 2": 6,144 bytes of pixels and 6,144 bytes of colours. Pixels are stored in blocks of 8×8, one byte for each row of a block.

### Letters (`.alf`)

The 7-byte header (`FE`, then the start, end and run address), then 256 letters of 8 bytes each.

### Shapes (`.shp`)

Shapes follow each other. Each one has a header of 4 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of the shape; 255 ends the file |
| 1 | 1 | kind, 1 to 4 |
| 2 | 1 | width in pixels |
| 3 | 1 | height in blocks of 8 pixels |

Each part after it takes width × height bytes:

| Kind | Parts |
|---|---|
| 1 | pixels |
| 2 | pixels, colours |
| 3 | mask, pixels |
| 4 | mask, pixels, colours |

The file is filled up to a multiple of 128 bytes.

### Layouts (`.lay`)

After the 7-byte header come the packed pixels:

| Byte | What follows | Result |
|---|---|---|
| 0 | a count | that many bytes of 0 |
| 255 | a count | that many bytes of 255 |
| any other | | the byte itself |

In files of version 1.2, hexadecimal 99 was added to these bytes, but not to the counts. So a run of two empty bytes is `99 02`.

### Pictures in two files (`.vdc`, `.atc`)

The `.vdc` file is packed like a layout. The `.atc` file holds the colours as pairs of a count and a value; a count of 0 ends it.

The packing of `.scr` files, which contain a program, is not described.

## Open questions and notes

None recorded yet.

## Sources

- <https://marmsx.msxall.com/projetos/sketch/formats.php>
- Date, layouts: [Graphos III](https://marmsx.msxall.com/artigos/graphos3.pdf)
- [MSX Sketch Tools: `MSXLayout.java`](https://github.com/MarMSX/Sketch/blob/5cf5b6929f6f2a19ba6666ae8133c2280ca9cd57/code/MSXLayout.java) and [`MSXShape.java`](https://github.com/MarMSX/Sketch/blob/5cf5b6929f6f2a19ba6666ae8133c2280ca9cd57/code/MSXShape.java)
- [TOSEC set for the MSX](https://archive.org/details/MSX_MSX_TOSEC_2012_04_23): list of its files
