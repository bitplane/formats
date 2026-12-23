---
id: msx-graphos-iii
name: "MSX Graphos III"
also_known_as: []
kinds: ["raster"]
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
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering"]
---

# MSX Graphos III

Pictures, shapes and fonts from Graphos III, a drawing program for MSX computers by Renato Degiovani of Brazil. It grew out of a program for the TRS-80 from 1984.

## How to recognise it

No signature was looked up. The extensions are:

| Extension | What it is |
|---|---|
| `.scr` | whole screen with colours, packed, with a small program that shows it |
| `.lay` | whole screen without colours, packed |
| `.vdc`, `.atc` | whole screen, packed: pixels in one file and colours in the other |
| `.shp` | a piece of a screen, from 8×8 to 240×176 pixels; there are four kinds |
| `.alf` | letters of 8×8 pixels |

## Versions and variants

Only the files of version III are described. The magazine Micro Sistemas published the program's source code in 1992 (issues 111 to 120).

## What opens it

| Program | What it does |
|---|---|
| Graphos III | the original program |
| [MSX Sketch Tools and MSX Viewer](https://marmsx.msxall.com/projetos/sketch/formats.php) (Windows), by MarMSX | read layouts and shapes; closed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graphos III](https://marmsx.msxall.com/artigos/graphos3.pdf), a long article by MarMSX, in Portuguese. Chapter 6 describes the file formats
- [MSX graphic editors and their formats](https://marmsx.msxall.com/projetos/sketch/formats.php), in English

## Samples

None recorded yet.

## Original software

None found on archive.org by name.

## Related formats

- [MSX BASIC graphics](../m/msx-basic-graphics.md): the same screen, not packed
- Page-Maker, by the Brazilian company Nemesis, uses many of the same formats
- [Page-Maker page (Nemesis)](../p/page-maker-nemesis.md): uses its files
- [Aquarela sprites, fonts and patterns](../a/aquarela-sprite-font-pattern.md): another Brazilian drawing program

## Technical specification

A screen is 256×192 pixels in the MSX mode "screen 2": 6,144 bytes of pixels and 6,144 bytes of colours. See the article for the packing.

## Open questions and notes

None recorded yet.

## Sources

- <https://marmsx.msxall.com/projetos/sketch/formats.php>
- Date: [Graphos III](https://marmsx.msxall.com/artigos/graphos3.pdf)
