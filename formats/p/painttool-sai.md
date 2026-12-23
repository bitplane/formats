---
id: painttool-sai
name: "PaintTool SAI"
also_known_as: []
kinds: ["raster"]
extensions: ["sai", "sai2"]
mime_types: []
platforms: ["Windows"]
developers: ["Koji Komatsu, SYSTEMAX"]
first_released: "2008"
date_basis: "sourced"
registry_ids:
  just_solve: "PaintTool SAI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PaintTool SAI

The working file of PaintTool SAI, a Windows paint program by SYSTEMAX that mixes raster layers with editable line drawing. Version 1.0.0 was released on 25 February 2008.

## How to recognise it

TrID gives `SAI`, `02`, `CFR`, `00` as the first bytes of a `.sai` file, but from only 4 files. libsai describes a file that is encrypted from its first block, which doesn't fit; TrID's files may be another kind.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.sai` | 2008 | SAI version 1; encrypted container | [libsai](https://github.com/Wunkolo/libsai) |
| `.sai2` | preview released 10 December 2013 | SAI version 2, a rewrite still in development | [Wikipedia](https://en.wikipedia.org/wiki/Paint_Tool_SAI) |

## What opens it

| Program | What it does |
|---|---|
| libsai | reads version 1 `.sai` files; described by its author as reverse-engineered |
| PaintTool SAI | reads and writes; the program the format belongs to |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Cracking PaintTool Sai documents](https://github.com/Wunkolo/libsai/blob/main/README.md): a long reverse-engineered description of `.sai`
- [PaintTool SAI website](https://www.systemax.jp/en/sai/)

## Samples

None recorded yet.

## Original software

- [PaintTool SAI](https://www.systemax.jp/en/sai/), Windows, still sold

## Related formats

None recorded yet.

## Technical specification

From libsai's notes, for version 1. The file is a small encrypted file system in 4,096-byte blocks. Every 512th block is a table with a checksum and a next-block number for each block after it; that checksum is also the key for unlocking the block. The scheme uses exclusive-or and a fixed table of 256 numbers.

Inside are separate files: `canvas` for the size, `laytbl` for the layer order, and folders of raster and linework layers.

## Open questions and notes

- No layout for `.sai2` was found.

## Sources

- Date: <https://en.wikipedia.org/wiki/Paint_Tool_SAI>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PaintTool_SAI), CC0
- <https://github.com/Wunkolo/libsai>
- <https://en.wikipedia.org/wiki/Paint_Tool_SAI>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PaintTool SAI document)
