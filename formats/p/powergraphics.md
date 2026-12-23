---
id: powergraphics
name: "PowerGraphics"
also_known_as: []
kinds: ["raster"]
extensions: ["pgr"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PowerGraphics"
  pronom: ["fmt/1731"]
  wikidata: []
  loc: []
  dexvert: ["pgr"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# PowerGraphics

PowerGraphics is a graphics program for the Atari line of computers.

## How to recognise it

`.pgr` files have ASCII "`PowerGFX`" at offset 8.

Names other tools give it: `PowerGraphics bitmap`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| PowerGraphics Image File | not given | [fmt/1731](https://pronom.nationalarchives.gov.uk/fmt/1731) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header PowerGFX; runs the colour program of each line |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [dexvert samples: pgr](https://sembiance.com/fileFormatSamples/image/pgr/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PowerGraphics), CC0
- [recoil: `recoil.fu` line 20148](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20148)
