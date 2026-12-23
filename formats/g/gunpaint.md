---
id: gunpaint
name: "Gunpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["gun", "ifl"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Gunpaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gunpaint"]
opened_by: "open tool"
status: researched
needs: []
---

# Gunpaint

Gunpaint is a paint program for the Commodore 64. It shows two pictures in turn, which gives the eye more colours. A picture is 296 by 200 pixels.

## How to recognise it

Extension `.gun` or `.ifl`. Files are 33,603 bytes long (RECOIL also accepts 33,602) and begin with `00 40`, the load address.

Names other tools give it: `IFLI :gun:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: gunpaint](https://sembiance.com/fileFormatSamples/image/gunpaint/)

## Original software

- [Gunpaint](https://csdb.dk/release/?id=182017), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md): the graphics trick that it uses
- [Funpaint](../f/funpaint.md): a similar format

## Technical specification

From RECOIL: the first picture's screen colours are at offset 2 and its bitmap at offset 8,194. The second picture has them at offsets 17,410 and 25,602. Both share the colours at offset 16,386, and the background colours for each line, from offset 16,209.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=182017>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Gunpaint), CC0
- [dexvert: `src/format/image/gunpaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gunpaint.js)
- [recoil: `recoil.fu` line 11308](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11308)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 179
