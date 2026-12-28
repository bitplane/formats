---
id: gephard-hires-graphics
name: "Gephard Hires Graphics"
also_known_as: []
kinds: ["raster"]
extensions: ["ghg"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Gephard Hires Graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ghg"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Gephard Hires Graphics

A black-and-white picture format of the Atari 8-bit computers.

## How to recognise it

Extension `.ghg`. There is no signature; the size of the file must fit the width and height.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: ghg](https://sembiance.com/fileFormatSamples/image/ghg/)

## Original software

Not found. archive.org and the web were searched on 28 December 2026; only lists of formats have the name.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: width (2 bytes, little-endian, at most 320), height (1 byte, at most 200), then one bit per pixel. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Gephard_Hires_Graphics), CC0
- [recoil: `recoil.fu` line 16588](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16588)
