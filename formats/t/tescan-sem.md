---
id: tescan-sem
name: "Tescan SEM images"
also_known_as: ["TESCAN MIRA", "TESCAN LYRA"]
kinds: ["scientific or geospatial"]
extensions: ["tif", "hdr"]
mime_types: []
platforms: []
developers: ["Tescan"]
first_released: "<=2013"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Tescan SEM images

Pictures from the electron microscopes of Tescan. They are ordinary TIFF or PNG pictures with the settings of the microscope added. TIFF files carry them inside, in a tag of their own. PNG pictures have a text file next to them.

## How to recognise it

A TIFF file with the tag 50431. For PNG pictures, a text file whose name ends in `-png.hdr`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads both kinds with their size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tescan.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/tescan.c), Gwyddion's reader, in a copy of its source on GitHub
- [NexusLIMS: reader for Tescan TIFF](https://datasophos.github.io/NexusLIMS/2.6.0/api/nexusLIMS/nexusLIMS.extractors.plugins.tescan_tif.html): the `.hdr` file with the parts `MAIN` and `SEM`, and the tag 50431
- [Manual of the microscope Tescan VEGA3](https://www.dartmouth.edu/emlab/docs/tescan_vega3_sem_manual.pdf) (PDF, 165 pages): how pictures are saved; not the layout of the files

## Samples

None recorded yet.

## Original software

Not found. The maker's program Atlas is [described on the maker's site](https://web.archive.org/web/20081220113921/http://www.tescan.com:80/product.php?id_menu=24&id=41&name=Atlas) (archived copy), without a download. The present site was looked at too, and archive.org was searched.

## Related formats

- [TIFF](../t/tiff.md): the container of one kind
- [Zeiss SEM images](../z/zeiss-sem-tiff.md), [FEI SEM images](../f/fei-magellan-tiff.md): the same idea by other makers

## Technical specification

From Gwyddion's source. No second reader was found.

The tag 50431 has a chain of blocks. Each starts with a length (4 bytes) and a kind (2 bytes). The length counts from the kind on.

| Kind | Contents |
|---|---|
| 0 | the end |
| 1 | small view as JPEG |
| 2 | main settings |
| 3 | settings of the electron beam |
| 4 | gamma |
| 5 | settings of the ion beam |

The settings are text with lines `name=value`. `PixelSizeX` and `PixelSizeY` give the size of a point in metres.

The `.hdr` file of a PNG picture has the same kind of lines, in the sections `MAIN`, `SEM` and so on. The settings for `name.png` stand in `name-png.hdr`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [tescan.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/tescan.c)
