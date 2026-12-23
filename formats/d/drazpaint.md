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
status: researched
needs: []
---

# Drazpaint

Drazpaint is a paint program for the Commodore 64. Its pictures are in the machine's multicolour mode, 160 by 200.

## How to recognise it

Files start with the load address `00 58`. Packed files then have the text `DRAZPAINT`.

Names other tools give it: `Drazpaint`, `Draz Paint :drz:`.

## Versions and variants

Files are plain (10,051 bytes) or packed, with the text `DRAZPAINT 1.4`. RECOIL treats the extensions `.drz` and `.drp` the same.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed and plain; read only |
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: drazPaint](https://sembiance.com/fileFormatSamples/image/drazPaint/)

## Original software

- [Drazpaint 1.3](https://csdb.dk/release/?id=109651), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Drazlace](../d/drazlace.md): two-frame format, packed the same way

## Technical specification

From RECOIL: a 2-byte load address. In a packed file, 13 characters of signature and an escape byte follow; in the data, the escape byte is followed by a count and a value. Unpacked: 1,000 bytes of colours at offset 2, 1,000 of screen colours at 1,026, 8,000 bytes of bitmap at 2,050 and the background colour at 10,050.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=109652>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Drazpaint), CC0
- [dexvert: `src/format/image/drazPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drazPaint.js)
- [recoil: `recoil.fu` line 11077](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11077)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 127
- [RECOIL: `recoil.fu` line 1093](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1093) (packing)
