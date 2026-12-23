---
id: dl-video
name: "DL Video"
also_known_as: []
kinds: ["animation"]
extensions: ["dl"]
mime_types: []
platforms: ["DOS"]
developers: ["Davide Tomè", "Luca De Gregorio"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "DL"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dl"]
opened_by: "open tool"
status: researched
needs: []
---

# DL Video

DL is an animation format for DOS by Davide Tomè and Luca De Gregorio, made with their programs DL MAKER and DL VIEWER. It stores whole pictures in 256 colours and a list of the order to show them in.

## How to recognise it

Extension `.dl`. No signature: the first byte is the version, `01`, `02` or `03`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1 | screens of 320 by 200 | deark |
| 2 | adds an author name and a screen type: one large or several small pictures on each screen | deark |
| 3 | pictures of any size; sound | deark |

## What opens it

| Program | What it does |
|---|---|
| deark | writes out the separate pictures, versions 1 to 3; does not put the animation together |
| XAnim | plays it; versions covered not checked |
| dltogl | converts some version 2 files to GRASP GL (source code included) |
| GraphicConverter | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: DL](https://fileformats.archiveteam.org/wiki/DL), with links to an article in Italian, the programs and source code of DL VIEWER

## Samples

- [dexvert samples: dl](https://sembiance.com/fileFormatSamples/video/dl/)

## Original software

- DL MAKER and DL VIEWER, DOS; links on the [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DL). Some versions stop working after a built-in date

## Related formats

None recorded yet.

## Technical specification

Little-endian. From deark: the version byte; for version 2 a screen type; a title and, from version 2, an author name, with every byte inverted; the number of pictures or screens and of animation steps; a palette of 256 three-byte entries. Then the pictures, uncompressed, one byte per pixel; in version 3 each has its own width and height. The list of steps comes last.

## Open questions and notes

None recorded yet.

## Sources

- [dexvert: `src/format/video/dl.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/video/dl.js)
- Date and description: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DL)
- [deark: `modules/dlmaker.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/dlmaker.c)
