---
id: mad-studio
name: "Mad Studio"
also_known_as: []
kinds: ["raster"]
extensions: ["gr0", "gr1", "gr2", "gr3", "msl", "mpl"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "Mad Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["madStudio"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Mad Studio

Mad Studio is a graphics program released for Windows in 2016. `.gr1` and `.gr2` files appear to be character based and `.gr3` appears to be raster.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: screens, tiles, players and missiles, each kind told by size or header |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [Mad Studio](https://atariage.com/forums/topic/258728-mad-studio/)

## Samples

- [dexvert samples: madStudio](https://sembiance.com/fileFormatSamples/image/madStudio/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mad_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mad_Studio), CC0
- [recoil: `recoil.fu` line 18683](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18683)
- [dexvert: `src/format/image/madStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/madStudio.js)
