---
id: mapletown-network
name: "Mapletown Network"
also_known_as: []
kinds: ["raster"]
extensions: ["ml1", "mx1", "nl3"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Mapletown Network"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mapletownNetwork"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Mapletown Network

Mapletown Network is a graphics format for the NEC PC-98 computer.

## How to recognise it

`.ml1` files start with ASCII `100 0x1A`

`.mx1` files start with ASCII `@@@ 0x20`

`.nl3` files start with `0x20 0x20 0x78 0x25`

Names other tools give it: `Mapletown Network bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: .ml1, .mx1 (several pictures in one file) and .nl3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [dexvert samples: mapletownNetwork](https://sembiance.com/fileFormatSamples/image/mapletownNetwork/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mapletown_Network), CC0
- [recoil: `recoil.fu` line 9733](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9733)
