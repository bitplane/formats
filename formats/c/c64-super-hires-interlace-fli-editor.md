---
id: c64-super-hires-interlace-fli-editor
name: "C64 Super Hires Interlace FLI Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["sif"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Crest"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the disk with version 1.0"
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

# C64 Super Hires Interlace FLI Editor

A small, detailed picture for the Commodore 64. It joins three tricks: new colours on each line, movable objects (sprites) on top, and two images shown in turn.

## How to recognise it

There is no signature. The extension is `.sif`. An Atari format, with files of 2,048 bytes, uses the same extension.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: two frames packed one after the other |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeC64Sif`

## Samples

None recorded yet.

## Original software

- [Krestology Tools](https://archive.org/details/d64_Krestology_Tools_1996_Crest) (Crest, 1996): a disk image with `SHIF-EDITOR V1.0`
- [Super Hires Interlace FLI Editor](https://archive.org/details/d64_Super-Hires_Interlace_FLI_Editor_1996_Magna_Media) (published by Magna Media, 1996): a disk image
- [Page in the Commodore 64 Scene Database](https://csdb.dk/release/?id=101839) (not checked: the site refuses automated readers)

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [Super Hires FLI Editor](../c/c64-super-hires-fli-editor-shf-xl.md): the single picture

## Technical specification

From RECOIL's source. The file holds two packed images one after the other. Each starts with an address (2 bytes) that gives its length, and a mark; it is unpacked from its end. The last four bytes of the file are the colours of the sprites. Each image has 96 × 167 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [Krestology Tools](https://archive.org/details/d64_Krestology_Tools_1996_Crest), 1996 by its title
- Contents of the Krestology Tools disk: `DEMOS.SB-info/CBMDirs.txt` in the [Scenebase collection](https://archive.org/details/scenebase-complete_202508)
- [recoil: `recoil.fu` line 12163](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12163)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
