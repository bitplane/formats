---
id: pixelorama-pxo
name: "Pixelorama PXO"
also_known_as: []
kinds: ["animation"]
extensions: ["pxo"]
mime_types: []
platforms: []
developers: ["Orama Interactive"]
first_released: "~2019"
date_basis: "estimate, with a sourced limit of >=2019"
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

# Pixelorama PXO

The project format of Pixelorama, a free program for drawing pixel art and animations.

## How to recognise it

Since version 1.0 a ZIP file with `data.json` inside. Older files are different.

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| before 1.0 | | an older form, not a ZIP; still read |
| 1.0 | 2024-07-29 | now a ZIP file |
| 1.1.6 | 2025-10-31 | holds a `preview.png` |
| 1.1.9 | 2026-04-12 | type changed to `application/x-pixelorama` |
| 1.2.4 | 2026-11-03 | new tilemap data; older programs can't open these files |

From the [change log](https://github.com/Orama-Interactive/Pixelorama/blob/master/CHANGELOG.md).

## What opens it

| Program | What it does |
|---|---|
| Pixelorama | the format's own program; reads old and new files, writes the new |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pixelorama: `OpenSave.gd`](https://github.com/Orama-Interactive/Pixelorama/blob/master/src/Autoload/OpenSave.gd), the code that reads and writes it
- [Change log](https://github.com/Orama-Interactive/Pixelorama/blob/master/CHANGELOG.md)
- [User manual: Save and Export](https://pixelorama.org/user_manual/save_and_export/)

## Samples

None recorded yet.

## Original software

- [Pixelorama](https://github.com/Orama-Interactive/Pixelorama), free; writes the format

## Related formats

None known.

## Technical specification

`data.json` describes the project: size, frames, layers and so on. The folder `image_data` holds the pictures as raw pixels, mostly 8-bit RGBA, along with brushes, reference images and the tile mask. Tilesets are in a folder of their own.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/Orama-Interactive/Pixelorama>
- <https://github.com/Orama-Interactive/Pixelorama>
- <https://github.com/Orama-Interactive/Pixelorama/blob/master/CHANGELOG.md>
- <https://github.com/Orama-Interactive/Pixelorama/blob/master/src/Autoload/OpenSave.gd>
