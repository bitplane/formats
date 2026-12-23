---
id: cad-draw
name: "CAD/DRAW"
also_known_as: ["CAD/DRAW", "TVG", "T4G", "T3G", "T2G"]
kinds: ["vector"]
extensions: ["t4g", "t3g", "t2g", "mpg"]
mime_types: []
platforms: ["Windows"]
developers: ["TommySoftware"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of <=1992"
registry_ids:
  just_solve: "CAD/DRAW"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["CADDrawDrawing"]
opened_by: "closed program only"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# CAD/DRAW

CAD/DRAW is a software program released by TommySoftware for Windows. It has several different file formats based on the version of the program.

## How to recognise it

The files start with the text `TommySoftware MP` (version 1) or `TommySoftware TV` (versions 2 and 4). A packed drawing of version 4 starts with `PK` and has `TSCD4TMP.T4G` at offset 30.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | <=1992 | `.mpg`; version 1.05 of the program is from 1992 | [archive.org](https://archive.org/details/TSCAD0_ZIP), [TrID definitions](https://mark0.net/soft-trid-e.html) |
| 2 | not found | `.t2g` | [TrID definitions](https://mark0.net/soft-trid-e.html) |
| 3 | not found | `.t3g` | [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/CADDrawDrawing.js) |
| 4 | <=2000 | `.t4g`; can be packed as a ZIP file | [TrID definitions](https://mark0.net/soft-trid-e.html) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| MPG_T2G (run by dexvert, win7) | original program |
| T2G_T3G (run by dexvert, win7) | original program |
| T3G_T4G (run by dexvert, win7) | original program |
| CADDraw (run by dexvert, win7) | original program |

### From the ArchiveTeam wiki

- [CAD/DRAW 4.25](https://archive.org/details/t425l1e_zip)

## Documentation

None found yet.

## Samples

- [dexvert samples: CADDrawDrawing](https://sembiance.com/fileFormatSamples/image/CADDrawDrawing/)

## Original software

- TommySoftware CAD/DRAW 4 (4.25, 2000); Windows 32-bit; not stated
- TommySoftware CAD/DRAW 4 (t425l1e.zip) is the copy dexvert runs; TommySoftware CAD/DRAW 4 L2 v4.25 (English) on archive.org
- Can export WMF, by dexvert's script for the original program

## Related formats

None found yet.

## Technical specification

Not written yet.

## Open questions and notes

- The original tools `MPG_T2G`, `T2G_T3G` and `T3G_T4G` convert each version to the next.
- `.mpg` here has nothing to do with MPEG video.

## Sources

- Date: <https://archive.org/details/TSCAD0_ZIP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CAD/DRAW), CC0
- [dexvert: `src/format/image/CADDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/CADDrawDrawing.js)
- <https://archive.org/details/t425l1e_zip>
- <https://archive.org/details/t425l2e_zip>
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `TommySoftware CAD/Draw drawing`
