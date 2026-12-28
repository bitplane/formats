---
id: techne-model
name: "Techne model (TCN)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["tcn"]
mime_types: []
platforms: ["Windows"]
developers: ["ZeuX"]
first_released: "<=2018"
date_basis: "sourced limit: [a request to Blockbench](https://github.com/JannisX11/blockbench/issues/212) of 29 December 2018, which speaks of older Techne models"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation", "samples"]
---

# Techne model (TCN)

A model made of boxes, from Techne, an editor for creatures and objects of the game Minecraft.

## How to recognise it

A ZIP file (`50 4B 03 04`) that holds `model.xml` and one or more PNG pictures. The TrID definition, from 11 files, names a `model.json` instead.

## Versions and variants

Two kinds seem to exist, one with `model.xml` and one with `model.json`. No source explains the difference.

## What opens it

| Program | What it does |
|---|---|
| [Mod Utils plug-in for Blockbench](https://github.com/JannisX11/blockbench-plugins/blob/f016d249902973928a63136ae43c352f826651b3/plugins/mod_utils.js) | open code; imports the kind with `model.xml` into [Blockbench](https://www.blockbench.net/), which is open source |
| Techne | the original program |

## Documentation

- [Request for Techne import in Blockbench](https://github.com/JannisX11/blockbench/issues/212)
- [TrID list](https://mark0.net/soft-trid-deflist-t.html): first bytes

## Samples

None recorded yet.

## Original software

- [Techne setup](https://archive.org/details/techne-setup)
- [Techne and a repaired copy](https://archive.org/details/techne_editor): the uploader says that the maker's site is gone

## Related formats

- [Blockbench project (BBMODEL)](../b/blockbench-project-bbmodel.md): project of the editor that can import it

## Technical specification

From the import code. `model.xml` has the name of the project in `ProjectName`, the size of the texture in `TextureSize`, and a list of shapes. The code reads the first PNG picture as the texture.

## Open questions and notes

None recorded yet.

## Sources

- [Request for Techne import in Blockbench](https://github.com/JannisX11/blockbench/issues/212)
- [TrID list](https://mark0.net/soft-trid-deflist-t.html)
