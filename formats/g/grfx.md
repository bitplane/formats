---
id: grfx
name: "GRFX"
also_known_as: []
kinds: ["raster"]
extensions: ["grfx", "grf"]
mime_types: []
platforms: []
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "GRFX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amiBIOSLogoSplashBitmap"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# GRFX

GRFX is a raster graphics file format used for storing logos and splash screens in some AMI [BIOS](https://fileformats.archiveteam.org/wiki/BIOS)es.

## How to recognise it

Names other tools give it: `AMI BIOS logo/splash bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: the AMI BIOS start-up logo |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [GRFX to PPM converter (with source code)](http://kannegieser.net/veit/programm/index_e.htm)

## Samples

- [dexvert samples: amiBIOSLogoSplashBitmap](https://sembiance.com/fileFormatSamples/image/amiBIOSLogoSplashBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Structure

All number values are little-endian.

The file begins with this structure:

### Spftware

- [wuimg](https://codeberg.org/kaleido/wuimg)
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)

### Samples

- [GRFX to PPM converter (*.GRX)](http://kannegieser.net/veit/programm/index_e.htm)
- [dexvert samples](https://sembiance.com/fileFormatSamples/image/amiBIOSLogoSplashBitmap)

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GRFX), CC0
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
