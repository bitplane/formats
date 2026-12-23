---
id: keycad-deluxe
name: "KeyCAD Deluxe"
also_known_as: ["KCW"]
kinds: ["vector", "3D model or scene"]
extensions: ["kcw", "mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["The Learning Company"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["keyCAD3DModel"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples"]
---

# KeyCAD Deluxe

Files of KeyCAD Deluxe for Windows, version 3 of the KeyCAD program. It came from The Learning Company, which had been SoftKey. One extension is for flat drawings and symbols and another for models in 3D.

## How to recognise it

| Extension | Beginning | What it is |
|---|---|---|
| `.kcw` | a Microsoft compound file, `D0 CF 11 E0 A1 B1 1A E1` | drawing or symbol |
| `.mdl` | `Computer Easy 3D De` | model in 3D |

In a drawing, TrID finds the text `DOUBLELINE PROPERTIES`.

## Versions and variants

Only version 3 was found.

## What opens it

| Program | What it does |
|---|---|
| KeyCAD Deluxe 3D | the original program; dexvert uses it to open the models |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: KeyCAD](https://fileformats.archiveteam.org/wiki/KeyCAD)

## Samples

- [dexvert samples: keyCAD3DModel](https://sembiance.com/fileFormatSamples/poly/keyCAD3DModel/), the models only

## Original software

- [KeyCAD 3.0 for Windows at WinWorld](https://winworldpc.com/product/keycad/30-for-windows)

## Related formats

- [KeyCAD drawing](../k/keycad-drawing.md): the versions before
- [KeyCAD Complete](../k/keycad-complete.md)

## Technical specification

Not known. No description of the layout was found.

## Open questions and notes

In a [blog post of 2007](http://techrx.blogspot.com/2007/04/keycad-mystery.html), a reader says that `.kcw` belongs to KCDw, a program for making cabinets. That may be a second format with this extension.

## Sources

- <https://fileformats.archiveteam.org/wiki/KeyCAD>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `KeyCAD Deluxe for Windows drawing (v3.x)` (2,790 files), `symbol` (2,719 files), `KeyCAD Deluxe 3D Model` (135 files)
- Date: no source
