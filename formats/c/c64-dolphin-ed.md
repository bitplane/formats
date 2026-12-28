---
id: c64-dolphin-ed
name: "C64 Dolphin Ed"
also_known_as: []
kinds: ["raster"]
extensions: ["dol", "bed"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: about 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# C64 Dolphin Ed

A picture from Dolphin Ed, a drawing program for the Commodore 64.

## How to recognise it

There is no signature. The extension is `.dol` or `.bed`. Files have 10,050, 10,241 or 10,242 bytes.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: three sizes, multicolour |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeDol`

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org, the names in TOSEC's collection for the Commodore 64 and the directory of [zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) gave nothing for the name. csdb.dk refuses automated readers.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same mode of the computer, without the trick

## Technical specification

From RECOIL's source. After the load address (2 bytes) come 1,000 bytes with one colour for each square, at 1,026 another 1,000 with two colours, and at 2,050 the pixels, 8,000 bytes with 2 bits each. The background is at 2,026. The picture has 160 × 200 pixels and 16 colours.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- [recoil: `recoil.fu` line 10876](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10876)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 122
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
