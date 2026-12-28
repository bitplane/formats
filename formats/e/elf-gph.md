---
id: elf-gph
name: "Elf GPH"
also_known_as: []
kinds: ["raster"]
extensions: ["gph"]
mime_types: []
platforms: ["Windows"]
developers: ["Elf"]
first_released: "~1997"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["elfGPHImage"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Elf GPH

A picture format in Windows games by the Japanese company Elf.

## How to recognise it

Extension `.gph`. Files begin with `GPH` and `1D`.

Names other tools give it: `image:Elf.GphFormat`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GARbro | decodes the picture: the first one in the file; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: elfGPHImage](https://sembiance.com/fileFormatSamples/image/elfGPHImage/)

## Original software

- [Nonomura Byouin no Hitobito](https://archive.org/details/nonowin31), Silky's, the edition for Windows 3.1. Whether it holds pictures of this kind was not checked

## Related formats

- [Elf GP4](elf-gp4.md): from Elf's games for the PC-98 computer

## Technical specification

From GARbro: little-endian. After the signature, the number of pictures (2 bytes) and the place of the first (4 bytes). Each has a packed size, flags, a palette unless a flag says otherwise, and the left, top, right and bottom edges. Pictures have 16 colours, 4 bits per pixel, and are packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro: `ImageGPH.cs`](https://github.com/morkt/GARbro)
