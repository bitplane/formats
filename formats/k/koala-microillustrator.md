---
id: koala-microillustrator
name: "Koala MicroIllustrator"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "Koala MicroIllustrator"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["koalaMicroillustrator"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Koala MicroIllustrator

Koala MicroIllustrator is a graphics program for the Atari line of computers.

## How to recognise it

`.pic` files start with `0xFF80C9C71A`

Names other tools give it: `Koala Micro Illustrator bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: unpacks the runs, several screen modes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [Koala MicroIllustrator](http://gury.atari8.info/software/251.php)

## Samples

- [dexvert samples: koalaMicroillustrator](https://sembiance.com/fileFormatSamples/image/koalaMicroillustrator/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Koala_MicroIllustrator>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Koala_MicroIllustrator), CC0
- [dexvert: `src/format/image/koalaMicroillustrator.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/koalaMicroillustrator.js)
- [recoil: `recoil.fu` line 17065](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17065)
