---
id: rembrandt
name: "Rembrandt"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["tcp"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Rembrandt"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rembrandt"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Rembrandt

Rembrandt is a graphics program for the Atari line of computers. `.tcp` stands for Rembrandt True Color Picture.

## How to recognise it

`.tcp` files begin with ASCII "`TRUECOLR`".

Names other tools give it: `Rembrandt True Color Picture bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| RECOIL | decodes the picture: header TRUECOLR, 16-bit true colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [Rembrandt](http://www.pouet.net/prod.php?which=52227)
- [Rembrandt_file_format](https://www.atari-forum.com/index.php/Rembrandt_file_format)

## Samples

- [dexvert samples: rembrandt](https://sembiance.com/fileFormatSamples/image/rembrandt/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Rembrandt>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Rembrandt), CC0
- [dexvert: `src/format/image/rembrandt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rembrandt.js)
- [recoil: `recoil.fu` line 14829](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14829)
