---
id: bbc-micro-mode-image
name: "BBC Micro mode image"
also_known_as: []
kinds: ["raster"]
extensions: ["bb0", "bb1", "bb2", "bb4", "bb5"]
mime_types: []
platforms: ["BBC Micro"]
developers: []
first_released: "1981"
date_basis: "sourced"
registry_ids:
  just_solve: "BBC Micro mode image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bbcMicro", "bbcDisplayRAM"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# BBC Micro mode image

BBC Micro Mode Image is a graphics format from the BBC Micro computer. It's probably just a memory dump of the different graphics modes the BBC Micro can be put into.

## How to recognise it

Files start exactly 10240 or 20480 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain screen memory for modes 0, 1, 2, 4 and 5; the palette comes from a second file or a default |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [dexvert samples: bbcMicro](https://sembiance.com/fileFormatSamples/image/bbcMicro/)
- [dexvert samples: bbcDisplayRAM](https://sembiance.com/fileFormatSamples/image/bbcDisplayRAM/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/BBC_Micro>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BBC_Micro_mode_image), CC0
- [recoil: `recoil.fu` line 5589](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5589)
- [dexvert: `src/format/image/bbcDisplayRAM.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bbcDisplayRAM.js)
