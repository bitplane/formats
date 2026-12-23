---
id: drazpaint
name: "Drazpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["drz", "drp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Drazpaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drazPaint"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Drazpaint

Drazpaint is a graphics program for the Commodore 64.

## How to recognise it

Files start with `0x0058` and sometimes `0x0058 "DRAZPAINT"`

Names other tools give it: `Drazpaint`, `Draz Paint :drz:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: header DRAZPAINT 1.4 when packed |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [Draz Paint 1.3](https://csdb.dk/release/?id=109651)

## Samples

- [dexvert samples: drazPaint](https://sembiance.com/fileFormatSamples/image/drazPaint/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=109652>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Drazpaint), CC0
- [dexvert: `src/format/image/drazPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drazPaint.js)
- [recoil: `recoil.fu` line 11077](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11077)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 127
