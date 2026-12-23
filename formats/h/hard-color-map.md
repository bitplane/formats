---
id: hard-color-map
name: "Hard Color Map (HCM)"
also_known_as: []
kinds: ["raster"]
extensions: ["hcm"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hcm"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Hard Color Map (HCM)

Hard Color Map is a picture mode for the Atari 8-bit computers. It lays sprites over the picture to get more colours in each place.

## How to recognise it

Files are exactly 8,208 bytes long and begin with `HCMA8` and the byte `01`.

Names other tools give it: `Hard Color Map bitmap`.

## Versions and variants

RECOIL knows two arrangements of the sprites. The byte at offset 6 is 0 or 2.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The author's description was at [bitbucket.org](https://bitbucket.org/sandor-hard/reharden/src/master/HCM.md) (address from TrID); its text could not be opened

## Samples

- [dexvert samples: hcm](https://sembiance.com/fileFormatSamples/image/hcm/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a 16-byte header with the arrangement and the colours at offsets 7 to 10 and on, then the sprites and the pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 20051](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20051)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Hard Color Map bitmap)
