---
id: diablo-trn
name: "Diablo TRN"
also_known_as: ["colour translation table"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["trn"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Blizzard North"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Diablo TRN

Small tables that give the sprites of Diablo other colours, for example for stronger kinds of the same monster. A sprite doesn't need a second palette this way.

## How to recognise it

There is no signature. The file has 256 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [DevilutionX](https://github.com/diasurgical/devilutionX) | new engine for the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [d1-file-formats, TRN](https://github.com/savagesteel/d1-file-formats/blob/master/PC-Mac/TRN.md): the layout

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Diablo CEL graphics](../d/diablo-cel.md) and [Diablo CL2 graphics](../d/diablo-cl2.md): the sprites

## Technical specification

256 bytes, one for each number of the palette. The byte at place n is the palette number to draw instead of n. A file with 0, 1, 2 and so on up to 255 changes nothing.

## Open questions and notes

- This rests on one document. The engine's source wasn't compared.

## Sources

- Date: <https://en.wikipedia.org/wiki/Diablo_(video_game)>
- [d1-file-formats, TRN](https://github.com/savagesteel/d1-file-formats/blob/master/PC-Mac/TRN.md)
