---
id: image-system
name: "Image System"
also_known_as: []
kinds: ["raster"]
extensions: ["ish", "ism"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Image System"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imageSystem"]
opened_by: "open tool"
status: researched
needs: []
---

# Image System

Image System is a graphics program for the Commodore 64.

## How to recognise it

There is no signature. The extension and the size tell the kind.

## Versions and variants

| Extension | Kind | Size | Source |
|---|---|---|---|
| `.ish` | 320 by 200, 2 colours in each square | 9,194 bytes | RECOIL |
| `.ish` | the same, two pictures shown in turn | 30,738 bytes | RECOIL |
| `.ism` | wider pixels, 4 colours in each square | 10,218 bytes | dexvert |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| abydos | decodes the picture |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: imageSystem](https://sembiance.com/fileFormatSamples/image/imageSystem/)

## Original software

- [The Image System](https://csdb.dk/release/?id=86031), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

From RECOIL, for the small `.ish` file: two bytes of load address, 8,000 bytes of pixels, and the colours from offset 8,194.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=86031>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Image_System), CC0
- [dexvert: `src/format/image/imageSystem.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/imageSystem.js)
- [recoil: `recoil.fu` line 12082](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12082)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 206
