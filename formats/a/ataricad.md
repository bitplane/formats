---
id: ataricad
name: "AtariCAD"
also_known_as: ["Atari CAD", "DRG"]
kinds: ["raster"]
extensions: ["drg"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["John Foskett"]
first_released: "?1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AtariCAD"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["atariCAD"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# AtariCAD

Drawings from Atari CAD, a program by John Foskett for Atari 8-bit computers. It was made for drawing electronic circuits and was given out on a disk of the magazine Page 6.

## How to recognise it

There is no signature. The file has 6,400 bytes. The extension is `.drg`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: one fixed size of 6,400 bytes, black and white |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Page 6: Atari CAD](https://page6.org/pd_lib/special/pd_ds136.htm), about the program
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeDrg`

## Samples

- [dexvert samples: atariCAD](https://sembiance.com/fileFormatSamples/image/atariCAD/)

## Original software

- [Atari CAD](https://page6.org/pd_lib/special/pd_ds136.htm), Atari 8-bit, on disk DS#136 of Page 6; the disk has example drawings

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The picture has 320 × 160 pixels, one bit per pixel, 40 bytes per row, from the top left.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AtariCAD), CC0
- [dexvert: `src/format/image/atariCAD.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/atariCAD.js)
- [recoil: `recoil.fu` line 16547](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16547)
- [Page 6: Atari CAD](https://page6.org/pd_lib/special/pd_ds136.htm)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeDrg`
