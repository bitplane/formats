---
id: crazy-machines-fst
name: "Crazy Machines archive (FST)"
also_known_as: []
kinds: ["document, catalogue or container", "3D model or scene", "texture", "game graphics, sprite or bitmap font"]
extensions: ["fst"]
mime_types: []
platforms: ["Windows"]
developers: ["FAKT Software"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Crazy Machines archive (FST)

Archive with the 3D models, textures and other parts of the games Crazy Machines Elements and Golden Gears.

## How to recognise it

The text `FAST` at the start, then two 16-bit numbers that are always 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/poly2glb/fastFST.py) (Python, open) | turns the models into GLB |

## Documentation

- [fastFST-spec.txt](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/poly2glb/fastFST-spec.txt): a description made from 205 files with the help of an AI program

## Samples

- [dexvert samples: fstFASTPoly](https://sembiance.com/fileFormatSamples/poly/fstFASTPoly/)

## Original software

- [Crazy Machines: The Wacky Contraptions Game](https://archive.org/details/CrazyMachinesTheWackyContraptionsGameVivaMedia2007) and [Crazy Machines Gold Edition](https://archive.org/details/crazy-machines-gold-edition), images of the CDs. Neither was opened for this page

## Related formats

- [Crazy Machines 2 FTEXTURE](../c/crazy-machines-2-ftexture.md): textures of an earlier game

## Technical specification

Numbers are little-endian. The 28 bytes of the header give the number of entries at offset 16 and the place of the directory at offset 20. Two names of packing methods and the name of the archive follow, then the packed data, mostly with zlib. An entry has a type, such as `FMesh` for a model or `FTexture` for a picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [fastFST-spec.txt](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/poly2glb/fastFST-spec.txt)
