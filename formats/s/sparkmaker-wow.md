---
id: sparkmaker-wow
name: "SparkMaker print file"
also_known_as: ["WOW"]
kinds: ["3D model or scene"]
extensions: ["wow"]
mime_types: []
platforms: []
developers: ["WOW Innovation Technology"]
first_released: "<=2018"
date_basis: "sourced limit: the description is of January 2018"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["original software"]
---

# SparkMaker print file

The print file of the SparkMaker, a small 3D printer that hardens liquid resin with light, layer by layer, behind a screen of 480 by 854 pixels. It is a list of G-code commands as text with one black-and-white picture for each layer between them.

## How to recognise it

There is no signature. The text begins with G-code lines such as `G21;` and `G91;`, followed by the comments `;W:480;` and `;H:854;`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [WoWTools](https://github.com/Godzil/WoWTools/blob/fab47e440ce965064b1f7c009a43d8e45285cc0b/WowFile/wow.py) by Godzil | library `WowFile` for Python and a viewer; reads and writes; GPL |
| [WowFileTools](https://github.com/bacintom/WowFileTools/blob/b5fe4b184acde3ba082738d322e77a01e4d95150/view_wow.py) by bacintom | shows the layers and estimates the time of printing; Python, MIT |
| [gcode-tools](https://github.com/xythobuz/gcode-tools/blob/5af8db2bc79ee3f664d6a5d6ea40f9f7778b8344/tools/convert_sparkmaker.py) by xythobuz | makes a `.wow` file from the `.sl1` files of PrusaSlicer; Python, GPL |
| [sl1ToWOW.py](https://github.com/PolSerg/sparkmaker/blob/30e47c29836cf416220ffd303e9d207baf4ebe4d/sl1ToWOW.py) by PolSerg | the same; Python, GPL-3.0 |

## Documentation

- [Sparkmaker file format, Basti Richter](https://github.com/bastirichter/Sparkmaker/blob/4b48d8c0d1e60168c8a03bbf55fdb42663c0df90/file_format.md)
- [SparkMaker user manual](https://de.treatstock.com/static/uploads/printers/SparkMaker%20user%20manual.pdf): the program SparkStudio exports the file as "WOW" to a memory card; an update for the printer itself is called `update.wow`

## Samples

- [print.wow](https://github.com/bacintom/WowFileTools/blob/b5fe4b184acde3ba082738d322e77a01e4d95150/CurerSlice/print.wow), 51,314 bytes, little more than one picture

## Original software

SparkStudio, the program of the maker, was not found. By [a page on repairing the printer](https://xythobuz.de/sparkmaker_repair.html) it existed for Windows and macOS, the site of the maker is gone and the programs are hard to find. The titles on archive.org, the repositories on GitHub and the web were searched on 28 December 2026.

## Related formats

- [MakerBot S3G and X3G toolpath](../m/makerbot-s3g-x3g.md): print file of an earlier kind of printer

## Technical specification

The file has a head, one block for each layer, and a tail. Text lines end with `;`.

| Size | Meaning |
|---|---|
| head | `G21` (millimetres), `G91` (relative moves), `M17` (motor on), `M106 S0` (light off), `G28 Z0` (home), `;W:480;` and `;H:854;` |
| layer | `;L:n;` with n from 1, `M106 S0`, two `G1` moves up and down again, the picture, `M106 S255` (light on), `G4 S25` (time of the light in seconds) |
| tail | light off, a last move up, a wait, `M18` (motor off) |

The picture stands between two opening and two closing braces, as bytes. Each pixel is one bit and each row has 480 pixels, so 60 bytes; the 854 rows follow one another without a gap, 51,240 bytes in all. The first byte holds the pixels 0 to 7 of the first row. The lowest bit of a byte is the first pixel, and a set bit lets the light through; both follow from the source code of [gcode-tools](https://github.com/xythobuz/gcode-tools/blob/5af8db2bc79ee3f664d6a5d6ea40f9f7778b8344/tools/convert_sparkmaker.py), and WoWTools reads the bits in the same order.

## Open questions and notes

The author wrote the description from files, before he had the printer. As the picture is binary, a reader must count its bytes and not look for the closing braces. The files that gcode-tools writes have no lines `;W:480;` and `;H:854;` and count the layers from 0.

## Sources

- [WoWTools, wow.py](https://github.com/Godzil/WoWTools/blob/fab47e440ce965064b1f7c009a43d8e45285cc0b/WowFile/wow.py)
- [gcode-tools, convert_sparkmaker.py](https://github.com/xythobuz/gcode-tools/blob/5af8db2bc79ee3f664d6a5d6ea40f9f7778b8344/tools/convert_sparkmaker.py)
- [SparkMaker user manual](https://de.treatstock.com/static/uploads/printers/SparkMaker%20user%20manual.pdf)
- [Repair of a SparkMaker](https://xythobuz.de/sparkmaker_repair.html), xythobuz
- [Sparkmaker, repository](https://github.com/bastirichter/Sparkmaker/blob/4b48d8c0d1e60168c8a03bbf55fdb42663c0df90/README.md)
- [Sparkmaker file format, Basti Richter](https://github.com/bastirichter/Sparkmaker/blob/4b48d8c0d1e60168c8a03bbf55fdb42663c0df90/file_format.md)
