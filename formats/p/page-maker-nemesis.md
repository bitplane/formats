---
id: page-maker-nemesis
name: "Page-Maker page (Nemesis)"
also_known_as: ["MSX Page Maker"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["MSX"]
developers: ["Nemesis Informática"]
first_released: "<=1989"
date_basis: "sourced limit: an advertisement for version 1.3"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Page-Maker page (Nemesis)

Pages from Page-Maker, a program by the Brazilian company Nemesis for making posters and small newspapers in black and white on MSX computers. It has nothing to do with Aldus PageMaker.

## How to recognise it

The extension is `.pm` with one more character for the part of the page. No signature is known.

## Versions and variants

Nemesis advertised version 1.3 in 1989 and version 1.5 in 1990. Copies of a version called Deluxe exist too. Whether the page files differ isn't known.

## What opens it

| Program | What it does |
|---|---|
| [MSX Sketch Tools - Publisher](https://github.com/MarMSX/Sketch) (Java, GPL-3.0; [its website](https://marmsx.msxall.com/projetos/sketch/english.php)) | supports the page files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MarMSX: MSX graphic editors and their formats](https://marmsx.msxall.com/projetos/sketch/formats.php)

## Samples

None found yet.

## Original software

In the [TOSEC set for the MSX](https://archive.org/details/MSX_MSX_TOSEC_2012_04_23) at the Internet Archive:

- MSX PageMaker Deluxe: [disk 1](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FMSX%20PageMaker%20Deluxe%20%2819xx%29%28Nemesis%20Informatica%29%28BR%29%28Disk%201%20of%204%29.zip) (135,261 bytes), [disk 2](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FMSX%20PageMaker%20Deluxe%20%2819xx%29%28Nemesis%20Informatica%29%28BR%29%28Disk%202%20of%204%29.zip) (68,463 bytes), [disk 3](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FMSX%20PageMaker%20Deluxe%20%2819xx%29%28Nemesis%20Informatica%29%28BR%29%28Disk%203%20of%204%29.zip) (284,576 bytes) and [disk 4](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FMSX%20PageMaker%20Deluxe%20%2819xx%29%28Nemesis%20Informatica%29%28BR%29%28Disk%204%20of%204%29.zip) (297,254 bytes)
- Disks for it: [Alfabetos](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FMSX%20PageMaker%20Deluxe%20-%20Alfabetos%20%2819xx%29%28Nemesis%20Informatica%29%28BR%29.zip) (41,002 bytes) with alphabets, and [Print-Shop](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FMSX%20PageMaker%20Deluxe%20-%20Print-Shop%20%2819xx%29%28Nemesis%20Informatica%29%28BR%29.zip) (191,826 bytes)

None of them was opened for this page.

## Related formats

- [MSX Graphos III](../m/msx-graphos-iii.md): Page-Maker uses its shapes, layouts, screens and alphabets
- [MSX2 Dynamic Publisher](../m/msx2-dynamic-publisher.md): works in a similar way

## Technical specification

A page has 512 × 768 pixels in black and white. Each `.pm` file is a strip of 512 × 192 pixels, so four of them make a page. A strip consists of four pattern tables of the MSX screen mode 2, one bit for each pixel.

## Open questions and notes

None recorded yet.

## Sources

- <https://marmsx.msxall.com/projetos/sketch/formats.php>
- Date: the magazine [CPU, year 1, no. 7, 1989](https://archive.org/details/CPU_Ano_1_No._07_1989_Aguia_Informatica_BR_pt), where Nemesis Informática offers version 1.3 on disk
- [CPU MSX, year 2, no. 19, 1990](https://archive.org/details/CPU_MSX_Ano_2_No._19_1990_Aguia_Informatica_BR_pt): price list with version 1.5
- [TOSEC set for the MSX](https://archive.org/details/MSX_MSX_TOSEC_2012_04_23): list of its files
