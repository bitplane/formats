---
id: graph2font
name: "Graph2Font"
also_known_as: []
kinds: ["raster"]
extensions: ["g2f", "mch"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Graph2Font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graph2Font"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Graph2Font

Graph2Font is a Windows program that makes pictures for the Atari 8-bit computers. The pictures are built from characters, with sprites and colour changes on top.

## How to recognise it

`.g2f` files begin with ASCII "`G2FZLIB`".

Names other tools give it: `Graph2Font bitmap`.

## Versions and variants

| Extension | Kind | Source |
|---|---|---|
| `.g2f` | packed with zlib | TrID |
| `.mch` | plain, 32, 40 or 48 characters wide | RECOIL |
| `.vsc` | not described | dexvert, RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: `.mch`, `.g2f` and `.vsc`; some modes are not supported; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graph2Font website](http://g2f.atari8.info/), with instructions

## Samples

- [dexvert samples: graph2Font](https://sembiance.com/fileFormatSamples/image/graph2Font/)

## Original software

- [Graph2Font 4.0](http://g2f.atari8.info/), Windows, free

## Related formats

None recorded yet.

## Technical specification

From RECOIL, for `.mch`: there is no signature, and the size tells the kind. For each character there are 9 bytes: one with settings and 8 with the shape. Colours for each of 240 lines follow, and in larger files the sprites and the code that changes colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graph2Font), CC0
- [recoil: `recoil.fu` line 20298](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20298)
- [Graph2Font website](http://g2f.atari8.info/)
