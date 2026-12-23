---
id: cdu-paint
name: "CDU-Paint"
also_known_as: ["CDU"]
kinds: ["raster"]
extensions: ["cdu"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "CDU-Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cdu"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# CDU-Paint

CDU-Paint is a graphics program for the Commodore 64.

## How to recognise it

There is no signature. The file has exactly 10,277 bytes. The extension is `.cdu`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: plain multicolour bitmap |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeC64Multicolor`

### More links

- [CDU-Paint](https://csdb.dk/release/?id=50245) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: cdu](https://sembiance.com/fileFormatSamples/image/cdu/)

## Original software

None recorded yet.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same parts in another place

## Technical specification

From RECOIL's source. The picture has 160 × 200 pixels with 16 colours. The first 275 bytes are not used by the reader; they may be a small program that shows the picture. The pixels follow, 2 bits each, 8,000 bytes. At 8,275 is a table with two colours for each square of 8 × 8 pixels, at 9,275 one with a third colour, and at 10,275 the background.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CDU-Paint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CDU-Paint), CC0
- [dexvert: `src/format/image/cdu.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cdu.js)
- [recoil: `recoil.fu` line 10778](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10778)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 79
