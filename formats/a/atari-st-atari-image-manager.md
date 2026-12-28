---
id: atari-st-atari-image-manager
name: "Atari ST Atari Image Manager"
also_known_as: ["AIM"]
kinds: ["raster"]
extensions: ["im", "col"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Delft University of Technology"]
first_released: "<=1988"
date_basis: "sourced limit: [Atarimania](https://www.atarimania.com/games/atari-st-utilities-atari-image-manager-38874) gives this year for version 2.51"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["atariImageManager"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari ST Atari Image Manager

A square picture of 128 or 256 pixels a side for the Atari ST, in greys or in colour, from AIM, the Atari Image Manager, an image processing program of Delft University of Technology.

## How to recognise it

There is no signature. Sizes are fixed: grey pictures (`.im`) have 16,384 or 65,536 bytes, colour pictures (`.col`) 65,536 or 262,144.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Grey (`.im`) | not found | One byte per pixel | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| Colour (`.col`) | not found | Four bytes per pixel | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain grey .im and colour .col in two sizes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIm`, `DecodeCol`
- [AIM tutorial](https://www.atarimania.com/utility-atari-st-atari-image-manager_38874.html), Tom Hoeksma and Ad Herweijer, Delft University of Technology: the text is shown on the program's page at Atarimania; it explains `.IM` and `.COL`

## Samples

- [dexvert samples: atariImageManager](https://sembiance.com/fileFormatSamples/image/atariImageManager/)

## Original software

- [AIM 2.51](https://www.atarimania.com/games/atari-st-utilities-atari-image-manager-38874), 1988, for the Atari ST, with a download of the disk
- [AIM 2.52](https://www.atarimania.com/games/atari-st-utilities-atari-image-manager-45276), 1988
- [AIM 3.1b](https://www.atarimania.com/games/atari-st-utilities-atari-image-manager-45277), 1992
- [AIM 1.0](https://www.atarimania.com/games/atari-st-utilities-atari-image-manager-45275), without a year

None of them was opened for this page.

## Related formats

- [Archimedes Image Manager picture](../a/archimedes-image-manager.md): the same program on Acorn computers

## Technical specification

From RECOIL's source. Pictures have 128 × 128 or 256 × 256 pixels, from the top left. Grey pictures are one byte per pixel. Colour pictures are four such pictures one after the other: one that RECOIL skips, then red, green and blue. The program's tutorial explains the extra one: it is the luminance, kept so that a colour picture can be shown on a monochrome monitor. The tutorial gives 256 × 256 for grey pictures and 128 × 128 for colour ones.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 14448](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14448)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 20
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIm`, `DecodeCol`
- [AIM tutorial at Atarimania](https://www.atarimania.com/utility-atari-st-atari-image-manager_38874.html)
- [AtariUpToDate: AIM](https://www.atariuptodate.de/en/3859/aim)
