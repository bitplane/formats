---
id: btpc
name: "BTPC"
also_known_as: ["Binary Tree Predictive Coding"]
kinds: ["raster"]
extensions: ["btpc"]
mime_types: []
platforms: []
developers: ["John Robinson"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "BTPC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# BTPC

BTPC (Binary Tree Predictive Coding) is a lossy and lossless image compression algorithm and file format developed by John Robinson.

BTPC was succeeded by [APT](../a/adaptive-prediction-trees.md).

## How to recognise it

Files of version 5 start with `btpc 5.`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 4.1 | not found | Faster, but weaker with colour and with two-colour pictures | [BTPC Version 5](http://www.intuac.com/userport/john/btpc5/) |
| 5 | March 2003 | Packs colour and two-colour pictures better | as above |

## What opens it

| Program | What it does |
|---|---|
| BTPC 5 source | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BTPC Version 5](http://www.intuac.com/userport/john/btpc5/), the author's page with source code
- J. A. Robinson, "Efficient General-Purpose Image Compression with Binary Tree Predictive Coding", IEEE Transactions on Image Processing 6 (4), April 1997, pages 601 to 607; not read for this page

## Samples

None recorded yet.

## Original software

- [BTPC Version 5](http://www.intuac.com/userport/john/btpc5/): source code and Windows programs; `cbtpc` writes the format from PBM, PGM and PPM, `dbtpc` reads it

## Related formats

- [APT](../a/adaptive-prediction-trees.md): the next method by the same author

## Technical specification

From the author's page. The picture is stored from coarse to fine. Each step guesses the points between those already known and stores the error, packed with Huffman codes. The quality goes from 0 to 100, and 100 means no loss. The exact layout is only in the source code.

## Open questions and notes

None recorded yet.

## Sources

- Date: [BTPC Version 5](http://www.intuac.com/userport/john/btpc5/) (it names a paper from April 1997); the wiki says mid 1990s
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BTPC), CC0
- <http://www.intuac.com/userport/john/btpc5/>
