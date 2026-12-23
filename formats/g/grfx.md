---
id: grfx
name: "GRFX"
also_known_as: []
kinds: ["raster"]
extensions: ["grfx", "grf"]
mime_types: []
platforms: ["PC BIOS"]
developers: ["American Megatrends"]
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "GRFX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amiBIOSLogoSplashBitmap"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GRFX

GRFX is a raster graphics file format used for storing logos and splash screens in some AMI [BIOS](https://fileformats.archiveteam.org/wiki/BIOS)es.

## How to recognise it

Files begin with `GRFX`.

Names other tools give it: `AMI BIOS logo/splash bitmap`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| [AMI to PPM converter](http://kannegieser.net/veit/programm/index_e.htm) | converts to PPM |
| Rest7 Online Image Converter | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The ArchiveTeam wiki's own notes; see the technical specification
- wuimg's source names the converter's code as its source

## Samples

- [GRFX to PPM converter](http://kannegieser.net/veit/programm/index_e.htm), with `.grx` files
- [dexvert samples: amiBIOSLogoSplashBitmap](https://sembiance.com/fileFormatSamples/image/amiBIOSLogoSplashBitmap/)

## Original software

- Some start-up programs (BIOS) by AMI, for PCs

## Related formats

None recorded yet.

## Technical specification

From wuimg and the ArchiveTeam wiki: little-endian. `GRFX`, two short header parts, the width and the height. A palette with 6 bits per colour part follows. wuimg reads pictures with 4 bits per pixel, and possibly more.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GRFX), CC0
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
