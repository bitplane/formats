---
id: c-o-l-r-object-editor
name: "C.O.L.R. Object Editor"
also_known_as: ["COLR Object Editor"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["mur", "pal"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Rugby Circle"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "C.O.L.R. Object Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mur"]
opened_by: "open tool"
status: researched
needs: []
---

# C.O.L.R. Object Editor

A picture from the C.O.L.R. Object Editor, a drawing program for the Atari ST by Robert Lech and Troy Dahlman (The Rugby Circle). They wrote it to make the graphics of a game.

## How to recognise it

There is no signature. The picture (`.mur`) has exactly 32,000 bytes, and the file with its colours (`.pal`) has 96.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: bitmap .mur; the .pal file is needed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMur`
### More links
- [C.O.L.R. Object Editor](https://www.atarimagazines.com/v4n7/colrobjecteditor.html), article in Antic, November 1985
- [Atarimania: COLR Object Editor](http://www.atarimania.com/utility-atari-st-colr-object-editor_28152.html)

## Samples

- [dexvert samples: mur](https://sembiance.com/fileFormatSamples/image/mur/)

## Original software

None recorded yet.

## Related formats

- [DEGAS](../d/degas-image.md): a more common Atari ST format with the same kind of pixels

## Technical specification

From RECOIL's source. The `.mur` file is the screen memory of the Atari ST in its mode with 320 × 200 pixels and 16 colours: four bit planes, 16 pixels at a time. The `.pal` file has 16 colours with three numbers of 2 bytes each.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Antic, November 1985](https://www.atarimagazines.com/v4n7/colrobjecteditor.html); Atarimania dates a later edition to 1986
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/C.O.L.R._Object_Editor), CC0
- [recoil: `recoil.fu` line 13049](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13049)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
