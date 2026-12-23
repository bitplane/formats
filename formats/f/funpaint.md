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
status: researched
needs: []
---

# Funpaint

Funpaint is a picture format of the paint program FunPaint II for the Commodore 64. It shows two pictures in turn, which gives the eye more colours. A picture is 296 by 200 pixels.

## How to recognise it

Extension `.fp2` or `.fun`. `FUNPAINT (MT) ` is at offset 2. [Funny Paint](../f/funny-paint.md) for the Atari Falcon also uses `.fun`.

Names other tools give it: `Funpaint 2 bitmap`, `Fun Painter II :fp2:`.

## Versions and variants

There is a plain kind, 33,694 bytes long, and a packed one (RECOIL).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |
| Tom's Editor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- <http://whatis.rest7.com/how-to-open-FP2-file>
- [dexvert samples: funpaint](https://sembiance.com/fileFormatSamples/image/funpaint/)

## Original software

- [FunPaint II](https://csdb.dk/release/?id=11126), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md): the graphics trick that it uses
- [Gunpaint](../g/gunpaint.md): a similar format

## Technical specification

From RECOIL: a load address, the name, a byte that is not zero if the file is packed, and the escape byte. Unpacked, the first picture's screen colours are at offset 18 and its bitmap at offset 8,210. The second picture has them at offsets 17,402 and 25,594. Both share the colours at offset 16,402.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=11126>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Funpaint), CC0
- [dexvert: `src/format/image/funpaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/funpaint.js)
- [recoil: `recoil.fu` line 11286](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11286)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 165
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Funpaint 2 bitmap)
