---
id: proshape
name: "ProShape"
also_known_as: []
kinds: ["vector"]
extensions: ["psp"]
mime_types: []
platforms: ["Windows"]
developers: ["John Hazard, Hazard Software"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "ProShape"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["proShapeDrawing"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# ProShape

ProShape (also written PRO-SHAPE) is a vector graphics editor for Windows 2.x/3.x. It was developed by John Hazard and Hazard Software. It has a native .psp file format.

## How to recognise it

ProShape v1.0 PSP files start with ASCII "`ProShape V1.0 Drawing`", then bytes `0x0d 0x0a 0x1a`.

ProShape v1.1 PSP files start with ASCII "`ProShape V1.x Drawing`", then bytes `0x0d 0x0a 0x1a`.

ProShape v2.1 PSP files start with ASCII "`ProShape Drawing`", then bytes `0x0d 0x0a 0x1a`.

Names other tools give it: `ProShape drawing`.

## Versions and variants

| Version | Text at the start |
|---|---|
| 1.0 | `ProShape V1.0 Drawing` |
| 1.1 | `ProShape V1.x Drawing` |
| 2.1 | `ProShape Drawing` |

From the ArchiveTeam wiki.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ProShape v1.0](http://cd.textfiles.com/megarom/megarom2/WINDOWS/APPS/PSHAPE10.ZIP)
- [ProShape v1.1](http://cd.textfiles.com/cica/cica9502/disk1/DISC1/DESKTOP/PSHAPE11.ZIP)
- [ProShape v1.1](https://archive.org/details/PSHAPE11_ZIP), at Internet Archive
- [ProShape v2.1](http://cd.textfiles.com/ccbwindows93/GRAPHICS/PSHAPE21.ZIP)
- [ProShape v2.1b](http://cd.textfiles.com/ccbwindows93/GRAPHICS/PSHAP21B.ZIP)

## Documentation

None found.

## Samples

- [dexvert samples: proShapeDrawing](https://sembiance.com/fileFormatSamples/image/proShapeDrawing/)
- 13 on DiscMaster

## Original software

- Pro-Shape 1.1 (1991); Windows 16-bit; shareware
- Where: Pro-Shape v1.1 on archive.org
- Best starting point available: a program that writes it

## Related formats

None known.

## Technical specification

Not known, apart from the text at the start.

## Open questions and notes

- Other work: PNGCrushCS open issue #933 (Legacy DOS/Windows/Amiga vector editors (KwikDraw, WinDraw, PWDraw, Professional Draw, Pro)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ProShape>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ProShape), CC0
- [dexvert: `src/format/image/proShapeDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/proShapeDrawing.js)
- <https://archive.org/details/PSHAPE11_ZIP>
