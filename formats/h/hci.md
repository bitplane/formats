---
id: hci
name: "HCI"
also_known_as: []
kinds: ["raster"]
extensions: ["hci", "hr2"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "HCI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hci"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# HCI

HCI is a graphics format for the Atari line of computers with an unknown origin.

## How to recognise it

`.hci` files are exactly 16006 bytes long.

## Versions and variants

RECOIL gives the same layout to `.hci` and `.hr2`.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: hci](https://sembiance.com/fileFormatSamples/image/hci/)

## Original software

Not found. archive.org and the web were searched on 28 December 2026.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: two pictures that are shown in turn. The first has 1 bit per pixel and 320 by 200 pixels. The second starts at offset 8,000 and has 2 bits per pixel. The colours are in the last 6 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HCI), CC0
- [recoil: `recoil.fu` line 17643](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17643)
