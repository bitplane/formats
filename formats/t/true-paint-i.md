---
id: true-paint-i
name: "True Paint I"
also_known_as: []
kinds: ["raster"]
extensions: ["mci", "mcp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: "True Paint I"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["truePaint"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# True Paint I

True Paint I is a graphics program for the Commodore 64. It was created by Fatum Pijakz and Robert 'GrABBA' Grabowski.

## How to recognise it

`.mci` files are exactly 19434 bytes long.

There also exists 'packed' versions of `.mci` files which share the same extension. Some websites assign an arbitrary extension of `.mcp` to the packed versions.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: plain, and packed from the end |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL) (Unpacked .mci only)

## Documentation

### More links

- [True Paint I](https://csdb.dk/release/?id=31593)

## Samples

- [dexvert samples: truePaint](https://sembiance.com/fileFormatSamples/image/truePaint/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

```
$0000 - $03E8:  Screen-RAM 1
$03E8        :  Background color
$0400 - $2340:  Bitmap 1
$2400 - $4340:  Bitmap 2
$4400 - $47E8:  Screen-RAM 2
$4800 - $4BE8:  Color-RAM
```

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=31593>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/True_Paint_I), CC0
- [dexvert: `src/format/image/truePaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/truePaint.js)
- [recoil: `recoil.fu` line 11066](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11066)
