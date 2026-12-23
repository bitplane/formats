---
id: adaptive-prediction-trees
name: "Adaptive Prediction Trees"
also_known_as: ["APT"]
kinds: ["raster"]
extensions: ["apt"]
mime_types: []
platforms: []
developers: ["John Robinson"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "Adaptive Prediction Trees"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Adaptive Prediction Trees

APT (Adaptive Prediction Trees) is a lossy and lossless image compression algorithm and file format developed by John Robinson. It is the successor of [BTPC](../b/btpc.md).

## How to recognise it

Version 1 files start with the text `apt1.0`. TrID's definition, made from 9 files, looks for `apt` and a full stop at offset 4. The extension is `.apt`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | March 2004 | The version on the author's page | [APT website](http://www.intuac.com/userport/john/apt/index.html) |

## What opens it

| Program | What it does |
|---|---|
| APT source (by the author) | the original encoder and decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [APT website](http://www.intuac.com/userport/john/apt/index.html)

## Samples

None recorded yet.

## Original software

- [APT source](http://www.intuac.com/userport/john/apt/index.html), reads and writes

## Related formats

- [BTPC](../b/btpc.md): the same author's older format, which APT replaces; all of its main stages were redone

## Technical specification

From the author's page. It codes grey and colour pictures of 1 to 16 bits per component, with or without loss, and can use a palette. The picture is turned into a pyramid of smaller ones; each step is predicted from the one before, and what is left is run-length and Huffman coded. This lets a decoder show a rough picture first. The author says no part is patented.

The layout of the file is only given by the source code, which was not read in this pass.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Adaptive_Prediction_Trees>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adaptive_Prediction_Trees), CC0
- <http://www.intuac.com/userport/john/apt/index.html>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Adaptive Prediction Tree (APT) encoded bitmap`
