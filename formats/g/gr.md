---
id: gr
name: "GR*"
also_known_as: []
kinds: ["raster"]
extensions: ["gr7", "gr8", "gr9", "g9s", "sfd", "gr9p", "g10", "g11"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1982"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "GR*"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grStar"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# GR*

GR* is a set of similar graphics formats for the Atari computers with unknown origin.

## How to recognise it

`.gr7` files are 3844 bytes long.

`.gr8` and `.gr9` files are either 7680, 7682 or 7684 bytes long.

`.g10` files are 7689 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: modes 7 to 11, 9+ and the packed .g9s/.sfd kind; size and trailing colours tell them apart |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [dexvert samples: grStar](https://sembiance.com/fileFormatSamples/image/grStar/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GR%2A), CC0
- [recoil: `recoil.fu` line 16528](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16528)
