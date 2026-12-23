---
id: atari-st-degas-elite-block
name: "Atari ST DEGAS Elite block"
also_known_as: ["BL1", "BL2", "BL3"]
kinds: ["raster"]
extensions: ["bl1", "bl2", "bl3"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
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

# Atari ST DEGAS Elite block

A part cut out of a picture in DEGAS Elite, a paint program for the Atari ST.

## How to recognise it

The file is an IFF file: it starts with `FORM` and has `ILBM` at offset 8.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.bl1` | not found | Low resolution | [Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/DEGAS_Elite_Block_file_format) |
| `.bl2` | not found | Medium resolution | as above |
| `.bl3` | not found | High resolution | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: goes to the IFF decoder; no other test for the block |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: DEGAS Elite Block](https://temlib.org/AtariForumWiki/index.php/DEGAS_Elite_Block_file_format)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ILBM](../i/ilbm.md): the format these files really are
- [DEGAS](../d/degas-image.md): whole pictures from the same program

## Technical specification

From the Atari Forum Wiki. The file is an ILBM picture with the parts `BMHD`, `CMAP` and `BODY`. The [ILBM](../i/ilbm.md) page describes them.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- [Atari Forum Wiki: DEGAS Elite Block](https://temlib.org/AtariForumWiki/index.php/DEGAS_Elite_Block_file_format)
