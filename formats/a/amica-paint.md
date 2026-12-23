---
id: amica-paint
name: "Amica Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["ami"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Amica Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ami"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Amica Paint

Pictures from Amica Paint, a drawing program for the Commodore 64.

## How to recognise it

There is no signature. Files are packed, so their length varies; dexvert expects between 1,000 and 14,000 bytes. The extension is `.ami`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: packed multicolour bitmap |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Amica Paint v1.8](https://csdb.dk/release/?id=21508)

## Samples

- [dexvert samples: ami](https://sembiance.com/fileFormatSamples/image/ami/)

## Original software

None recorded yet.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same picture data, unpacked

## Technical specification

From RECOIL's source. After a 2-byte load address, the file is run-length packed: `C2` is followed by a count and the byte to repeat, and any other byte stands for itself. Unpacked, it has the layout of a KoalaPainter picture: 8,000 bytes of bitmap, 1,000 of screen colours, 1,000 of colour memory and the background colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Amica_Paint), CC0
- [dexvert: `src/format/image/ami.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ami.js)
- [recoil: `recoil.fu` line 10888](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10888)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 39
