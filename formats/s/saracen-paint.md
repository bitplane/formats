---
id: saracen-paint
name: "Saracen Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["sar"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Saracen Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sar"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Saracen Paint

Saracen Paint is a raster graphics program for the Commodore 64. An image 160x200 and is divided into 4x8 cells and each cell can use 4 colors from the 16 color C64 palette.

## How to recognise it

Files start with `0x0078`

Names other tools give it: `Saracen Paint Image`, `Saracen Paint :sar:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: plain multicolour bitmap |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- <https://commodore.software/downloads/download/43-hi-res-graphics-editors/11549-saracen-paint>
- <https://csdb.dk/release/?id=188199>

## Samples

- [dexvert samples: sar](https://sembiance.com/fileFormatSamples/image/sar/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=162038>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Saracen_Paint), CC0
- [dexvert: `src/format/image/sar.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sar.js)
- [recoil: `recoil.fu` line 10778](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10778)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 398
