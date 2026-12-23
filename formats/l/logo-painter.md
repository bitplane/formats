---
id: logo-painter
name: "Logo-Painter"
also_known_as: []
kinds: ["raster"]
extensions: ["lp3"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Logo-Painter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lp3"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Logo-Painter

Large logos made of redefined characters, from Logo-Painter, a drawing program for the Commodore 64 from 1989.

## How to recognise it

Begins with `00 18`, the load address, and is 4,098 or 4,174 bytes long.

## Versions and variants

RECOIL reads two sizes. It takes the colours from the file only in the longer one, and uses fixed colours for the other. Program versions 3 and 3+ are listed on CSDb.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: character logo, with its own or default colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No document was found. The layout comes from [RECOIL's source](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11331).

## Samples

- [dexvert samples: lp3](https://sembiance.com/fileFormatSamples/image/lp3/)

## Original software

- [Logo-Painter v3](https://csdb.dk/release/?id=84141) and [v3+](https://csdb.dk/release/?id=30050) on CSDb. The site blocks automatic requests, so these pages were not opened.

## Related formats

None known.

## Technical specification

From RECOIL. The picture is 40 × 50 characters in the C64's multicolour mode, 320 × 400 pixels:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | load address `00 18` |
| 2 | 2,000 | character numbers, 40 per row |
| 2,045 | 4 | the four colours, used in the longer file only |
| 2,050 | 2,048 | the shapes of 256 characters, 8 bytes each |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Logo-Painter>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Logo-Painter), CC0
- [dexvert: `src/format/image/lp3.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/lp3.js)
- [recoil: `recoil.fu` line 11331](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11331)
