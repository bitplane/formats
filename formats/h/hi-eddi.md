---
id: hi-eddi
name: "Hi-Eddi"
also_known_as: []
kinds: ["raster"]
extensions: ["hed"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Hi-Eddi"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hiEddi"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Hi-Eddi

Drazpaint is a raster graphics program for the Commodore 64. It was developed by Hasn Haberl and published by Markt & Technik Verlag. Each image is 320x200 and broken up into 8x8 cells in which each cell can use 2 colors.

## How to recognise it

Files are always exactly 9218 bytes long.

Names other tools give it: `Hi-Eddi :hed:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: plain C64 hi-res data |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- <https://www.c64-wiki.de/wiki/Hi-Eddi>
- <https://csdb.dk/release/?id=180430>

## Samples

- [dexvert samples: hiEddi](https://sembiance.com/fileFormatSamples/image/hiEddi/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Hi-Eddi>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hi-Eddi), CC0
- [dexvert: `src/format/image/hiEddi.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hiEddi.js)
- [recoil: `recoil.fu` line 10722](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10722)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 192
