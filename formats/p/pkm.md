---
id: pkm
name: "PKM"
also_known_as: []
kinds: ["texture"]
extensions: ["pkm"]
mime_types: []
platforms: []
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "PKM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grafx2"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# PKM

PKM is the native graphics format of classic versions of the GrafX2 paint software.

GrafX2 was originally a DOS program developed by Sunset Design. It was ultimately made open source, taken over by other developers, and ported to other platforms.

## How to recognise it

Files start with ASCII "`PKM`". The fourth byte is a format version number, and is probably always `0x00`.

Names other tools give it: `GrafX2 bitmap`, `deark: pkm`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| deark | decodes the picture: 256 colours, run-length data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GrafX2](http://grafx2.chez.com/)
  - [Source code at GitLab](https://gitlab.com/GrafX2/grafX2)
- [GrafX 2.00 Beta 96.5%](https://www.sac.sk/download/graph/gfx2b965.zip) (1999-12-23) (DOS software)
- [deark](https://entropymine.com/deark/)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- Refer to the TECH_ENG.TXT file included with DOS versions of the software.
  - [tech_eng.txt](https://gitlab.com/GrafX2/grafX2/-/blob/master/doc/original_docs/tech_eng.txt)

### More links

- [GrafX2 website](http://grafx2.chez.com/)
- [GrafX2](https://en.wikipedia.org/wiki/GrafX2)

## Samples

- [pic-samples/pkm](https://gitlab.com/GrafX2/pic-samples/-/tree/pic-samples/pkm)
- [dexvert samples: grafx2](https://sembiance.com/fileFormatSamples/image/grafx2/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PKM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PKM), CC0
- [dexvert: `src/format/image/grafx2.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/grafx2.js)
- [deark: `modules/pkm.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pkm.c)
