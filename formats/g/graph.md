---
id: graph
name: "Graph"
also_known_as: []
kinds: ["raster"]
extensions: ["all"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Adam Bienias"]
first_released: "?1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Graph"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["all"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Graph

A picture format of `GRAPH.COM`, a program for the Atari 8-bit computers by Adam Bienias. The picture is made like a text screen, with characters whose shapes are pieces of the picture.

## How to recognise it

Extension `.all`. There is no signature. The size is 989 bytes plus a multiple of 1,024.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: all](https://sembiance.com/fileFormatSamples/image/all/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: 24 bytes that say which character set each line uses, one to eight character sets of 1,024 bytes, 960 bytes with the characters on the screen, and 5 colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graph), CC0
- [recoil: `recoil.fu` line 18755](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18755)
