---
id: vidcom-64
name: "Vidcom 64"
also_known_as: []
kinds: ["raster"]
extensions: ["vid"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Vidcom 64"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vidcom64"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Vidcom 64

Vidcom 64 is a graphics program for the Commodore 64.

## How to recognise it

Files start with `0x0058` and are exactly 10050 bytes long.

Names other tools give it: `Drazpaint (C64) bitmap`, `Vidcom 64 :vid:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: three fixed sizes, plain C64 multicolour data |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- <https://csdb.dk/release/?id=21555>

## Samples

- [dexvert samples: vidcom64](https://sembiance.com/fileFormatSamples/image/vidcom64/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=148956>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Vidcom_64), CC0
- [dexvert: `src/format/image/vidcom64.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vidcom64.js)
- [recoil: `recoil.fu` line 10876](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10876)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 460
