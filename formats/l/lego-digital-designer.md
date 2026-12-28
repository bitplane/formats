---
id: lego-digital-designer
name: "LEGO Digital Designer model (LXF, LXFML)"
also_known_as: ["LDD", "LEGO Exchange Format"]
kinds: ["3D model or scene"]
extensions: ["lxf", "lxfml", "lxg", "lif"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["The LEGO Group"]
first_released: ">=2003"
date_basis: "sourced limit: [Wikipedia on LEGO Digital Designer](https://en.wikipedia.org/wiki/Lego_Digital_Designer), first version of the program, 24 July 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "software that opens it"]
---

# LEGO Digital Designer model (LXF, LXFML)

Models built from LEGO bricks on the screen, with the maker's own free program. The file says which bricks are used and where. The shapes of the bricks are kept with the program.

## How to recognise it

| Ending | Mark |
|---|---|
| `.lxf` | ZIP file (`PK 03 04`) that holds `IMAGE100.LXFML` and `IMAGE100.PNG` |
| `.lxfml` | XML with the root `LXFML` and the attribute `versionMajor` |
| `.lif` | `LIFF`; data of the program itself |

From the lists of TrID, made from 19, 14 and 5 files.

## Versions and variants

- `.lxf` is the packed file with a picture; `.lxfml` is the bare XML. `.lxg` is only known from a list of endings.

## What opens it

| Program | What it does |
|---|---|
| LEGO Digital Designer (closed) | the original program. It was retired in 2022, and LEGO points to BrickLink Studio instead |

## Documentation

- [Wikipedia, Lego Digital Designer](https://en.wikipedia.org/wiki/Lego_Digital_Designer)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-l.html)

## Samples

- Models of the author of converters for the program: [`min.lxfml`](https://github.com/sttng/LDD/blob/6c88270fb8a583d44a381d784730c86ccca4472e/min.lxfml) (3,579 bytes), [`49311_test.lxf`](https://github.com/sttng/LDD/blob/6c88270fb8a583d44a381d784730c86ccca4472e/assets/49311_test.lxf) (6,001 bytes), [`TNG_Replicator03.lxf`](https://github.com/sttng/LDD/blob/6c88270fb8a583d44a381d784730c86ccca4472e/assets/TNG_Replicator03.lxf) (14,791 bytes), [`Aliens_Alien03.lxf`](https://github.com/sttng/LDD/blob/6c88270fb8a583d44a381d784730c86ccca4472e/assets/Aliens_Alien03.lxf) (17,246 bytes)

## Original software

- [LEGO Digital Designer 1.6](https://archive.org/details/lego-digital-designer-1.6), for Windows
- [2.2.6](https://archive.org/details/setup-lego-digital-designer-2.2.6) and [3.1.3](https://archive.org/details/setupldd-pc-3_1_3), for Windows. Each holds the original installer, and beside it a copy without its certificate
- [4.2.5 to 4.3.12](https://archive.org/details/ldd_complete), with a custom version beside them

## Related formats

- [LDraw model and part](../l/ldraw.md) and [BrickLink Studio model](../b/bricklink-studio-io.md) are models of other brick programs
- [Leitch LXF](../l/leitch-lxf.md) shares the ending `.lxf` and is video

## Technical specification

- The XML names cameras, bricks with their `designID`, materials, groups and building steps. No full description was opened.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Wikipedia, Lego Digital Designer](https://en.wikipedia.org/wiki/Lego_Digital_Designer)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-l.html)
