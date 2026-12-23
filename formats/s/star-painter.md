---
id: star-painter
name: "Star Painter"
also_known_as: []
kinds: ["raster"]
extensions: ["gr", "cs", "zs"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Star Painter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["starPainter"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Star Painter

Star Painter is a graphics program created for the C64.

## How to recognise it

A `.gr` or `.cs` file has no signature. Its size must match the width and height in its first two bytes.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.gr`, `.cs` | a picture |
| `.zs` | a font; always 1026 bytes, starts with `B0 F0` |

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | reads pictures and fonts; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Star Painter](https://csdb.dk/release/?id=173978)

## Documentation

None found. The layout comes from RECOIL.

## Samples

- [dexvert samples: starPainter](https://sembiance.com/fileFormatSamples/image/starPainter/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

In a picture, the first byte is the width and the second the height, both in units of 8 pixels. The pixels follow, one bit each, in the C64's order: 8 bytes from top to bottom for each block of 8x8. From [RECOIL's `recoil.fu`, line 10686](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10686). In a font, each letter takes 9 bytes. From [RECOIL's `recoil.fu`, line 10484](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10484).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Star_Painter), CC0
- [dexvert: `src/format/image/starPainter.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/starPainter.js)
- [recoil: `recoil.fu` line 10686](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10686)
