---
id: maya-scene
name: "Maya scene (MA, MB)"
also_known_as: ["Maya ASCII", "Maya Binary"]
kinds: ["3D model or scene"]
extensions: ["ma", "mb"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "IRIX"]
developers: ["Alias|Wavefront", "Autodesk"]
first_released: "1998"
date_basis: "Maya 1 came out in February 1998 ([Wikipedia](https://en.wikipedia.org/wiki/Autodesk_Maya)); that its files already had this form was not checked"
registry_ids:
  just_solve: "Maya_scene"
  pronom: ["fmt/861 fmt/862 fmt/863"]
  wikidata: ["Q28771305"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Maya scene (MA, MB)

The scene files of Maya, the 3D modelling and animation program of Alias|Wavefront (later Alias, now Autodesk). A scene can be saved in two ways that hold the same things: as text (`.ma`), which is a list of commands in Maya's own scripting language MEL, or as a binary file (`.mb`), which is a relative of the [Interchange File Format](https://en.wikipedia.org/wiki/Interchange_File_Format) of the Amiga. Both describe the scene as a network of nodes, their attributes and the connections between them, not as finished meshes only.

## How to recognise it

- `.ma`: the file starts with the six characters `//Maya`; Autodesk's help says that Maya needs them to recognise the file.
- `.mb`: `FOR4` at 0 and `Maya` at 8, or `FOR8` at 0 and `Maya` at 16 in the later 64-bit form. One reader also accepts `MAYA` in capitals.
- Icons and image files of Maya use the same kind of container with other form names: see [Maya icons / swatches](../m/maya-icons-swatches.md) and [Maya IFF](../m/maya-iff.md).

## Versions and variants

| Form | Starts with | Sizes | Alignment of chunks | Used by |
|---|---|---|---|---|
| Text | `//Maya` | - | - | all versions, `.ma` |
| Binary, 32 bits | `FOR4` | 4 bytes | 4 bytes | older versions, `.mb` |
| Binary, 64 bits | `FOR8` | 8 bytes | 8 bytes | Maya 2014 and later, according to the notes of sansapp |

## What opens it

| Program | What it does |
|---|---|
| Maya | reads and writes both forms (closed program) |
| [sansapp](https://github.com/agibli/sansapp/blob/e87dffd81ec709172c25a7729fdf713feaac3a78/maya/binary.py) | Python library, reads the nodes, attributes and connections of `.mb` files |
| [mayatools](https://github.com/vfxetc/mayatools/blob/fc1a988ba8215dd28142d9ceb616b1c0888883fd/mayatools/binary.py) | Python tools; reads and writes the chunks of `.mb` files |
| [Importer3D](https://github.com/jmplonka/Importer3D/blob/bd83f7f0159bba2fa9f2099d6253cf452df19a57/importMB.py) | add-on for FreeCAD, reads meshes from `.mb` files; its author's code for this format is not finished |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Organization of Maya ASCII files](http://download.autodesk.com/us/maya/2010help/files/Maya_ASCII_file_format_Organization_of_Maya_ASCII_files.htm), from Autodesk's help for Maya 2010: the text form.
- [Notes on Maya's IFF form](https://github.com/agibli/sansapp/blob/e87dffd81ec709172c25a7729fdf713feaac3a78/docs/maya_iff.md) in the repository of sansapp: the binary form, worked out from files.
- [Maya scene](http://fileformats.archiveteam.org/wiki/Maya_scene) at Just Solve.
- No description of the binary form by the maker was found.

## Samples

None recorded yet.

## Original software

Maya is sold by Autodesk by subscription.

## Related formats

- [Maya IFF](../m/maya-iff.md) and [Maya icons / swatches](../m/maya-icons-swatches.md): images and thumbnails in the same kind of container.
- [Alembic](../a/alembic.md), [COLLADA](../c/collada.md): formats for exchange with other programs.

## Technical specification

### Text form (`.ma`)

A `.ma` file is a series of MEL commands, each closed by a semicolon. Comments start with `//`. Autodesk's help names these sections, which have to come in this order:

| Section | Commands | Meaning |
|---|---|---|
| Header | comments | `//Maya` and the version, name and date |
| File references | `file -r …` | other scene files that this one loads |
| Requirements | `requires` | version of Maya and plug-ins needed |
| Units | `currentUnit -l … -a … -t …` | units of length, angle and time |
| Nodes | `createNode`, `setAttr`, `addAttr`, `select -ne`, `parent` | the nodes and their values |
| Script nodes | `createNode script` and its values | scripts that run with the scene |
| Disconnections | `disconnectAttr` | connections of referenced files that are to be cut |
| Connections | `connectAttr` | source attribute, then destination attribute |

`createNode TYPE -n NAME -p PARENT` makes a node. The `setAttr` commands after it belong to that node, for example `setAttr ".t" -type "double3" 1 2 3 ;`. Only values that differ from the default are written, so a reader has to know the defaults of each type of node.

### Binary form (`.mb`): the container

All numbers are big-endian. The file is a tree of chunks. Group chunks have the tag `FOR4` or `LIS4` (`FOR8`, `LIS8` in the 64-bit form) and hold a four-letter form name and then further chunks. The size of a chunk doesn't include its padding.

| Part | 32-bit form | 64-bit form |
|---|---|---|
| Tag | 4 bytes | 4 bytes and 4 bytes of padding |
| Size | 4 bytes | 8 bytes |
| Form name (groups only) | 4 bytes | 4 bytes |
| Data | padded to 4 bytes | padded to 8 bytes, counted from the end of the form name |

### The scene

The outer form is `Maya`. In it follow:

| Group | Contents |
|---|---|
| Form `HEAD` | `VERS` version as text; `PLUG` name and version of a plug-in; `FINF` a key and a value; `AUNI`, `LUNI`, `TUNI` units of angle, length and time; also `UVER`, `MADE`, `CHNG`, `ICON`, `INFO`, `OBJN`, `INCL` |
| Form `FREF` | `FREF` chunk with the path of a referenced file |
| Form with a node's type | one per node; the four letters stand for the type of node |
| Form `SLCT` | `SLCT` chunk with the name of a node that already exists, then new values for it |
| List `CONS` | the connections |

All names are text ended by a zero byte.

### A node

The first chunk is `CREA`: one flag byte, the name, and then, if there is one, the name of the parent. Importer3D takes the parent as present when the flag is 4 or 5, and looks for a 16-byte unique number after the names in newer files.

Each further chunk is an attribute, and its tag gives the type: `STR ` text, `DBLE` 64-bit numbers, `DBL3` groups of three of them, `FLT2` and `FLT3` groups of 32-bit numbers, `CMPD` and `CMP#` compound values, `MESH` a mesh. `ATTR` defines a new attribute and `FLGS` holds flags. The data start with the attribute's name, a zero byte and one more byte of unknown meaning. Where the name ends in a range such as `[0:7]`, that many values follow.

### Connections

Each `CONN` form in the `CONS` list holds a source and a destination, both as names with their attribute (`node.attribute`), after 9 bytes in the 32-bit form or 17 bytes in the 64-bit form that sansapp skips. Importer3D also knows `CWFL` chunks: one byte, the two names and a unique number.

### Meshes

This part comes from Importer3D alone, whose code for it is marked as work in progress.

| Part | Contents |
|---|---|
| Vertices | 32-bit count of numbers (three per vertex), then that many 32-bit floating-point numbers |
| Edges | 32-bit count, then four 16-bit numbers for each edge: the two vertex numbers and flags; 0x8000 marks a new edge |
| Faces | 32-bit count, then pairs of 16-bit numbers: flags and edge number. 0x8000 means that the edge is walked backwards, 0x6000 closes the face |
| Texture coordinates | name of the set, a count and floating-point numbers, a count and index numbers |

## Open questions and notes

- A node's four-letter type is not the name used in the text form. The assignment has to be collected from files, or from Maya; plug-ins add their own.
- A `.ma` file is a program: scripts in it can run when Maya opens it. A reader that only looks for the known commands is safe from that.
- sansapp and mayatools agree on the container. Only sansapp and Importer3D go on to the nodes.

## Sources

- [mayatools, binary.py](https://github.com/vfxetc/mayatools/blob/fc1a988ba8215dd28142d9ceb616b1c0888883fd/mayatools/binary.py)
- [Importer3D, importMB.py](https://github.com/jmplonka/Importer3D/blob/bd83f7f0159bba2fa9f2099d6253cf452df19a57/importMB.py)
- [sansapp, binary.py](https://github.com/agibli/sansapp/blob/e87dffd81ec709172c25a7729fdf713feaac3a78/maya/binary.py)
- [Wikipedia, Autodesk Maya](https://en.wikipedia.org/wiki/Autodesk_Maya)
- [Organization of Maya ASCII files](http://download.autodesk.com/us/maya/2010help/files/Maya_ASCII_file_format_Organization_of_Maya_ASCII_files.htm)
- [Notes on Maya's IFF form](https://github.com/agibli/sansapp/blob/e87dffd81ec709172c25a7729fdf713feaac3a78/docs/maya_iff.md)
- [Maya scene](http://fileformats.archiveteam.org/wiki/Maya_scene)
