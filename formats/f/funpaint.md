---
id: funpaint
name: "Funpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["fp2", "fun"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Funpaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["funpaint"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Funpaint

Funpaint is an image format created for FunPaint / FunPainter II. Images are 296x200.

## How to recognise it

Names other tools give it: `Funpaint 2 bitmap`, `Fun Painter II :fp2:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: plain and packed, two frames |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

### More links

- [FunPaint II](https://csdb.dk/release/?id=11126)

## Samples

- <http://whatis.rest7.com/how-to-open-FP2-file>
- [dexvert samples: funpaint](https://sembiance.com/fileFormatSamples/image/funpaint/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=11126>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Funpaint), CC0
- [dexvert: `src/format/image/funpaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/funpaint.js)
- [recoil: `recoil.fu` line 11286](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11286)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 165
