---
id: multiartist
name: "MultiArtist"
also_known_as: []
kinds: ["raster"]
extensions: ["mg1", "mg2", "mg4", "mg8"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MultiArtist"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["multiArtist"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# MultiArtist

multiArtist is a graphics program for Windows that specializes in editing screens from the ZX Spectrum.

## How to recognise it

All files start with ASCII "`MGH`"

`.mg1` files are exactly 19456 bytes long

`.mg2` files are exactly 18688 bytes long

`.mg4` files are exactly 15616 or 18688 bytes long

`.mg8` files are exactly 14080 bytes long

Names other tools give it: `MultiArtist bitmap`, `multiArtist`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header MGH, four colour cell heights |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [multiArtist Website](http://multiartist.untergrund.net/)

## Samples

- [dexvert samples: multiArtist](https://sembiance.com/fileFormatSamples/image/multiArtist/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MultiArtist), CC0
- [recoil: `recoil.fu` line 6760](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6760)
