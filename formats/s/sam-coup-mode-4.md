---
id: sam-coup-mode-4
name: "SAM Coupé Mode 4"
also_known_as: []
kinds: ["raster"]
extensions: ["ss4", "scs4"]
mime_types: []
platforms: ["SAM Coupe"]
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "SAM Coupé Mode 4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["samCoupeMode4"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# SAM Coupé Mode 4

SAM Coupé Mode 4 is a graphics format for the SAM Coupé computer.

## How to recognise it

Usually 24,617 bytes long. No signature.

## Versions and variants

The basic file has 24,617 bytes. It gets longer when colours change part way down the screen; dexvert also lists 25,113 bytes.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads, with colour changes; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout below comes from RECOIL.

## Samples

- [dexvert samples: samCoupeMode4](https://sembiance.com/fileFormatSamples/image/samCoupeMode4/)

## Original software

None recorded yet.

## Related formats

- [SAM Coupé modes 1 to 3](../s/sam-coupe-screen-mode-1-3.md)
- [SAM Coupé interlaced](../s/sam-coupe-interlaced-ssx.md)

## Technical specification

256x192 with 16 colours. The picture is 24,576 bytes, two pixels per byte. The palette follows in 40 bytes. Then comes a list of colour changes, four bytes each, with the line, the colour number and the new colour. The byte `FF` ends it. From [RECOIL's `recoil.fu`, line 8956](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8956).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/SAM_Coup%C3%A9>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SAM_Coup%C3%A9_Mode_4), CC0
- [recoil: `recoil.fu` line 9018](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9018)
