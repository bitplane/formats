---
id: atari-player-editor
name: "Atari Player Editor"
also_known_as: ["APL"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["apl"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Paul Lay"]
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["apl"]
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Atari Player Editor

Moving figures (sprites, called players on the Atari) for Atari 8-bit computers, from an editor that RECOIL calls Atari Player Editor.

## How to recognise it

The file starts `9A F8 39 21` and has 1,677 bytes. The extension is `.apl`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: up to 16 frames of up to 48 lines |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeApl`

## Samples

- [dexvert samples: apl](https://sembiance.com/fileFormatSamples/image/apl/)

## Original software

Not found. archive.org and [Gury's list of Atari tools](https://gury.atari8.info/pc_tools.php) were searched. The list says that the program is by Paul "Playsoft" Lay. His old site did not answer.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Each image is made of two figures 8 pixels wide.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `9A F8 39 21` |
| 4 | 1 | number of images, up to 16 |
| 5 | 1 | height, up to 48 |
| 6 | 1 | how far apart the two figures are, up to 8 |
| 7 | 16 | colours of the first figures |
| 24 | 16 | colours of the second figures |
| 42 | 768 | first figures, 48 bytes each, one bit per pixel |
| 858 | 768 | second figures |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 17334](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17334)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeApl`
- Developer: [Gury's list of Atari tools](https://gury.atari8.info/pc_tools.php)
