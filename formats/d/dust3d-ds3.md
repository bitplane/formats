---
id: dust3d-ds3
name: "Dust3D project"
also_known_as: ["DS3"]
kinds: ["3D model or scene", "document, catalogue or container"]
extensions: ["ds3"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["huxingyi"]
first_released: "<=2018"
date_basis: "sourced limit: the program's repository starts in March 2018; the present reader of the files was added to it in November 2021"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "developer's name"]
---

# Dust3D project

Dust3D is a free modelling program in which a shape is drawn as a net of nodes with radii, from which the program makes the surface. A project file is a small container: a line of text, a list of contents in XML, and the items behind it.

## How to recognise it

The first bytes are `D3 3D` and the letters `DUST3D`, then a blank, `1.0 xml` and a number of ten digits.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Dust3D | reads and writes the files; free program for Windows, macOS and Linux |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The program's class for the container: [ds3_file.cc](https://github.com/huxingyi/dust3d/blob/12d5e9b7ff9d0f8544da9ac460483b4e27a00d37/dust3d/base/ds3_file.cc).
- The XML of the model: [snapshot_xml.cc](https://github.com/huxingyi/dust3d/blob/12d5e9b7ff9d0f8544da9ac460483b4e27a00d37/dust3d/base/snapshot_xml.cc); the names of its properties are used in [document.cc](https://github.com/huxingyi/dust3d/blob/12d5e9b7ff9d0f8544da9ac460483b4e27a00d37/application/sources/document.cc).
- The items a project gets when it is saved: [document_saver.cc](https://github.com/huxingyi/dust3d/blob/12d5e9b7ff9d0f8544da9ac460483b4e27a00d37/application/sources/document_saver.cc).

## Samples

None recorded yet.

## Original software

[Source code and instructions for building](https://github.com/huxingyi/dust3d/blob/12d5e9b7ff9d0f8544da9ac460483b4e27a00d37/README.md) are offered by the developer.

## Related formats

Dust3D exports finished models as [GLB](../g/gltf.md) and FBX.

## Technical specification

### Container

The first line is text and ends with a carriage return and a line feed:

    .=DUST3D 1.0 xml NNNNNNNNNN

The point stands for the byte `D3`, and the equals sign is the byte `3D`. The number is decimal with ten digits. It is the position of the binary part, counted from the start of the file; so it equals the length of this line plus the length of the XML text. A reader also accepts the name without the two special bytes.

The XML text follows, with the root element `ds3`. Each element below it stands for one item. The name of the element is the type of the item, and it has three attributes:

| Attribute | Meaning |
|---|---|
| `name` | name of the item |
| `offset` | position, counted from the start of the binary part |
| `size` | length in bytes |

### Items

| Name | Type | Contents |
|---|---|---|
| `model.xml` | `model` | the model |
| `canvas.png` | `asset` | the picture used as a pattern for drawing, if there is one |
| `images/<id>.png` | `asset` | pictures for surfaces |
| `models/<id>.glb` | `asset` | models taken in from outside |

### Model

The model is XML with the root element `canvas`. Below it are the lists `nodes`, `edges`, `parts`, `partIdList`, `components` and `animations`.

- A **node** has a position (`x`, `y`, `z`), a `radius` and the part it belongs to (`partId`).
- An **edge** joins two nodes (`from`, `to`).
- A **part** has the settings of the surface: whether it is mirrored (`xMirrored`), divided further (`subdived`), rounded, visible, locked, and so on.
- A **component** makes a tree of the parts, with a colour and the way it is combined with its neighbours (`combineMode`).

## Open questions and notes

- No description and no reader by other people was found: a search of the repositories on GitHub in December 2026 gave nothing.
- The files hold no finished mesh. To show a model, a program has to build the surface from the nodes as Dust3D does.
- The developer's account on GitHub is huxingyi. The name Jeremy Hu could not be confirmed from the files opened for this page.

## Sources

- [ds3_file.cc](https://github.com/huxingyi/dust3d/blob/12d5e9b7ff9d0f8544da9ac460483b4e27a00d37/dust3d/base/ds3_file.cc)
- [snapshot_xml.cc](https://github.com/huxingyi/dust3d/blob/12d5e9b7ff9d0f8544da9ac460483b4e27a00d37/dust3d/base/snapshot_xml.cc)
- [document.cc](https://github.com/huxingyi/dust3d/blob/12d5e9b7ff9d0f8544da9ac460483b4e27a00d37/application/sources/document.cc)
- [document_saver.cc](https://github.com/huxingyi/dust3d/blob/12d5e9b7ff9d0f8544da9ac460483b4e27a00d37/application/sources/document_saver.cc)
