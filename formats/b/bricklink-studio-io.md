---
id: bricklink-studio-io
name: "BrickLink Studio model"
also_known_as: ["Stud.io model", "IO file"]
kinds: ["3D model or scene"]
extensions: ["io"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["BrickLink"]
first_released: "<=2016"
date_basis: "sourced limit: start of the open test of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# BrickLink Studio model

The file in which BrickLink Studio, a program for building with virtual LEGO bricks, keeps a model. It is a ZIP archive around a model in the text format of LDraw.

## How to recognise it

A ZIP archive (`PK`) with the ending `.io`. Its directory lists `model.ldr`, `.info` and `thumbnail.png`; the names can be read even when the contents are encrypted.

## Versions and variants

Some files are encrypted with the old ZIP method (ZipCrypto), others are not. When the program changed this was not found out.

## What opens it

| Program | What it does |
|---|---|
| BrickLink Studio | the program itself |
| Blender add-on by McCavity | imports the model; written with the help of an AI tool |
| StudioQL, io-quicklook and Bricklink Studio Thumbnail Provider | show the preview picture in the Finder of macOS or in Windows Explorer; io-quicklook is mostly written by an AI tool, as its author says |

After unpacking, any program that reads LDraw models can open `model.ldr`.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IO](https://wiki.ldraw.org/wiki/IO): LDraw wiki, on the archive and its fixed password
- [IOFileReader.swift](https://github.com/pedroj/StudioQL/blob/957b169f2d4987754d74027cb3f8e359d771b3dc/IOFileReader.swift) of StudioQL: reads `.info` and the preview, with its own decryption
- [IoThumbnailProvider.cpp](https://github.com/qwrwed/BricklinkStudioThumbnailProvider/blob/b2f66105bb56ce512b864f3fce2c57f9443c8ce2/IoThumbnailProvider.cpp): reads the preview
- [blender_studio_import.py](https://github.com/McCavity/io_import_bricklink_studio/blob/40259b6f1613bdd6f5bc6ad81499d5e653948b37/blender_studio_import.py) and its [README](https://github.com/McCavity/io_import_bricklink_studio/blob/40259b6f1613bdd6f5bc6ad81499d5e653948b37/README.md): reads the model (AI-assisted)

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://www.bricklink.com/v3/studio/download.page): Studio for Windows and macOS

It was not opened for this page.

## Related formats

- [LDraw model and part](../l/ldraw.md): the format of the model inside
- [Mecabricks model (ZMBX)](../m/mecabricks-zmbx.md): file of another program for brick models, also a ZIP archive
- [LEGO Digital Designer model](../l/lego-digital-designer.md): the program that LEGO retired in favour of Studio

## Technical specification

**Archive**

| Entry | Contents |
|---|---|
| `model.ldr` | the model in LDraw text |
| `model2.ldr` | the model once more, with the colour numbers of BrickLink instead of those of LDraw |
| `modelv2.ldr` | a third form; custom parts stand in it as lines of type 11, which LDraw does not have |
| `thumbnail.png` | preview picture |
| `.info` | JSON text; `version` is the version of the program, `total_parts` the number of parts |

The entries are stored or packed with Deflate. An encrypted archive uses one password that is the same for all files; the LDraw wiki gives it.

**Model.** The lines follow LDraw: lines of type 1 place a part with colour, position and a 3 by 3 matrix, and `0 FILE` begins a further model within the same file. In `model2.ldr` the colour numbers -1 and 16 mean that a part takes the colour of the model it belongs to. The details of the lines are on the page about LDraw.

## Open questions and notes

- `model2.ldr` and `modelv2.ldr` are described after a single reader, which was written with the help of an AI tool.
- Files may hold more entries than those named here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Stud.io>
- [IO](https://wiki.ldraw.org/wiki/IO)
- [IOFileReader.swift](https://github.com/pedroj/StudioQL/blob/957b169f2d4987754d74027cb3f8e359d771b3dc/IOFileReader.swift)
- [IoThumbnailProvider.cpp](https://github.com/qwrwed/BricklinkStudioThumbnailProvider/blob/b2f66105bb56ce512b864f3fce2c57f9443c8ce2/IoThumbnailProvider.cpp)
- [blender_studio_import.py](https://github.com/McCavity/io_import_bricklink_studio/blob/40259b6f1613bdd6f5bc6ad81499d5e653948b37/blender_studio_import.py)
- [README](https://github.com/McCavity/io_import_bricklink_studio/blob/40259b6f1613bdd6f5bc6ad81499d5e653948b37/README.md)
