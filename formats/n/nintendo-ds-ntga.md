---
id: nintendo-ds-ntga
name: "Nintendo DS texture NTGA"
also_known_as: []
kinds: ["texture"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: []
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
needs: ["original software", "developer", "extension", "samples", "second reader"]
---

# Nintendo DS texture NTGA

A single texture for the Nintendo DS with its colours. The source of NitroPaint doesn't say from which game it comes.

## How to recognise it

The first four bytes are `NTGA`. Another picture of the console has the mark `NTFA`, see [Nintendo Spot picture (NTFA)](../n/nintendo-spot-ntfa.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/texture.c) (Windows, C) | opens and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the name. In the lists of Nintendo's kits for makers of games found there, no tool has it.

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds 1 to 7 of the console

## Technical specification

Numbers have the low byte first and 4 bytes if nothing else is said.

| Offset | Meaning |
|---|---|
| 0 | `NTGA` |
| 4 | texture kind of the console |
| 8 | width as a power of two: 8 << n |
| 12 | height as a power of two: 8 << n |
| 20 | width in use (2 bytes) |
| 22 | height in use (2 bytes) |
| 24 | offset of the pixels |
| 28 | length of the pixels |
| 32 | offset of the palette numbers |
| 36 | length of the palette numbers |
| 40 | offset of the colours |
| 44 | length of the colours |

Only kind 5, blocks of 4×4 pixels, has palette numbers. NitroPaint doesn't use the number at 16.

## Open questions and notes

- Still to find: the game that used it

## Sources

- Date: no source
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md): list of formats
