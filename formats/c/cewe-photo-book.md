---
id: cewe-photo-book
name: "CEWE photo book project"
also_known_as: ["MCF", "MCFX", "XMCF"]
kinds: ["document, catalogue or container"]
extensions: ["mcf", "mcfx", "xmcf"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["CEWE"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# CEWE photo book project

The project file of the programs with which customers of CEWE, a German photo printer, lay out photo books, calendars and cards. It describes each page with its photos, texts and clip art. The older form is an XML text with a folder of photos beside it, the newer one a database with everything inside.

## How to recognise it

A `.mcf` file is XML with the outer element `<fotobook>`. A `.mcfx` file is an SQLite database, so it begins with `SQLite format 3`; it has a table `Files` with an entry `data.mcf`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| `.mcf` | XML; the photos lie in a folder `<album>_mcf-Dateien` | [cewe2pdf](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/README.md) |
| `.xmcf` | An archive with the `.mcf`, that folder and a few other files | [cewe2pdf](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/README.md) |
| `.mcfx` | An SQLite database with the `.mcf` and the photos; came with version 7.3 of the program in 2023 | [CEWE](https://www.cewe.co.uk/blog/creator-software-tutorials/2023-software-update.html) |

## What opens it

| Program | What it does |
|---|---|
| [cewe2pdf](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/README.md) | turns `.mcf` and `.mcfx` projects into PDF. Its repository has a file for coding assistants (`AGENTS.md`), and a few commits are marked as written with one |
| [Cewe2pdf by stfnk](https://github.com/stfnk/Cewe2pdf/blob/79cee89c4c7d02d6f31d2e47b391bd6b1f598555/README.md) | a separate program with the same aim; new versions read only `.mcfx`, older ones only `.mcf` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CEWE: 2023 software update](https://www.cewe.co.uk/blog/creator-software-tutorials/2023-software-update.html): the maker's short words on the new `.mcfx` file.
- [cewe2pdf: album files](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/README.md): what the three endings are.
- [mcfx_archive.py](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/infrastructure/mcfx_archive.py) and [Mcfx.cs](https://github.com/stfnk/Cewe2pdf/blob/79cee89c4c7d02d6f31d2e47b391bd6b1f598555/Cewe2pdf/Mcfx.cs): two readers of the database.
- [Inventory of the fields](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/documents/CodexAnalysis/MCF_FIELD_INVENTORY.md): every element and attribute found in 41 XML files and what it probably does. By the name of its folder it was made with a coding assistant, so take its explanations with care.

## Samples

- [Test albums of cewe2pdf](https://github.com/bash0/cewe2pdf/tree/782448cf25de40c7dc3c81c5510b9e7d3443d047/tests), made for that tool.

## Original software

None recorded yet.

## Related formats

- [CEWE clip art (CLP)](../c/cewe-clip-art.md), the clip art these books use.

## Technical specification

**MCFX.** A table `Files` with the columns `Filename`, `LastModified` and `Data`. `Data` is the file itself. The entry `data.mcf` holds the XML; one reader cuts off what follows `</fotobook>`. The other entries are the photos.

**XML.** The main elements:

| Element | Content |
| --- | --- |
| `fotobook` | Product name, version, folder of the pictures (`imagedir`) |
| `articleConfig` | Number of pages |
| `page` | Number (`pagenr`) and type (cover, normal page and so on) |
| `bundlesize` | Width and height of the open double page |
| `background` | Background of the page, by the number of a design |
| `area` | One object; `areatype` says which kind |
| `position` | Left, top, width, height, rotation and order (`zposition`) of the area |
| `image` | File name of a photo; `cutout` gives the left and top edge and the scale of the visible part |
| `text` | The text as HTML with its style |
| `clipart` | Number of the clip art; `ClipartConfiguration` gives changed colours |
| `decoration` | Border, shadow, corners and opacity |

Lengths are in units of 0.1 mm.

Backgrounds, clip art and frames aren't in the project. It names them by number, and they lie in the folders of the installed program.

## Open questions and notes

- The meaning of many attributes was found by trying. One search of the web found no description of the XML by the maker.

## Sources

- Date: no source
- [The unit of length in cewe2pdf](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/cewe2pdf.py).
- [CEWE: 2023 software update](https://www.cewe.co.uk/blog/creator-software-tutorials/2023-software-update.html)
- [cewe2pdf: album files](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/README.md)
- [mcfx_archive.py](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/infrastructure/mcfx_archive.py)
- [Mcfx.cs](https://github.com/stfnk/Cewe2pdf/blob/79cee89c4c7d02d6f31d2e47b391bd6b1f598555/Cewe2pdf/Mcfx.cs)
- [Inventory of the fields](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/documents/CodexAnalysis/MCF_FIELD_INVENTORY.md)
