---
id: jmonkeyengine-j3o
name: "jMonkeyEngine binary object (J3O)"
also_known_as: ["JME3 binary export"]
kinds: ["3D model or scene"]
extensions: ["j3o"]
mime_types: []
platforms: ["Java"]
developers: ["jMonkeyEngine project"]
first_released: "<=2014"
date_basis: "sourced limit: the oldest change that the project's present repository records for the exporter is from March 2014; the code was moved there from elsewhere, so the format is older"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# jMonkeyEngine binary object (J3O)

The scene file of version 3 of jMonkeyEngine, a free 3D game engine written in Java. It is not a format for meshes only: it can hold any object of the engine that knows how to save itself, such as nodes, meshes, materials, animations and lights. The file lists the names of the Java classes and of their fields, so a reader can walk through it without knowing the classes.

## How to recognise it

Files made by version 1 and later of the layout begin with the four letters `JME3`. The oldest files have no mark: they begin with the number of classes.

## Versions and variants

| Version | What is different |
|---|---|
| none | no mark and no version number; classes have no version numbers |
| 1 | mark, version number, and version numbers for each class |
| 2 | the comment in the exporter still describes this one |
| 3 | written now; according to the source the change concerns the names of keys in the engine's XML form |

The engine's reader refuses files with a newer number than its own.

## What opens it

| Program | What it does |
|---|---|
| jMonkeyEngine | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Exporter, with a description of the layout in a comment: [BinaryExporter.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/plugins/java/com/jme3/export/binary/BinaryExporter.java)
- Reader: [BinaryImporter.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/plugins/java/com/jme3/export/binary/BinaryImporter.java)
- Codes of the field types: [BinaryClassField.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/plugins/java/com/jme3/export/binary/BinaryClassField.java)
- How values are written: [BinaryOutputCapsule.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/plugins/java/com/jme3/export/binary/BinaryOutputCapsule.java)
- Version numbers: [FormatVersion.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/main/java/com/jme3/export/FormatVersion.java)
- What a mesh saves: [Mesh.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/main/java/com/jme3/scene/Mesh.java)

## Samples

None recorded yet.

## Original software

- [jMonkeyEngine 3.10.0](https://github.com/jMonkeyEngine/jmonkeyengine/releases/tag/v3.10.0-stable), and [all versions](https://github.com/jMonkeyEngine/jmonkeyengine/releases), with source code
- [jMonkeyEngine 3.6.0](https://archive.org/details/jmonkeyengine-3.6.0-stable), March 2023
- [jMonkeyEngine 3.5.2](https://archive.org/details/jME3.5.2-stable), April 2022

None of them was opened for this page.

## Related formats

- The engine imports [OGRE mesh and skeleton](../o/ogre-mesh-and-skeleton.md), [glTF](../g/gltf.md) and [Wavefront OBJ model and MTL material](../w/wavefront-obj.md) and keeps the result as J3O.

## Technical specification

Numbers have the high byte first, except in the buffers described below. The file has four parts: header, class table, object table, data.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `JME3` |
| 4 | 4 | version of the layout |
| 8 | 4 | number of classes |

**Class table.** For each class:

| Size | Meaning |
|---|---|
| 1 or more | short number (alias) of the class. The width is the same everywhere in a file: 1 byte for up to 255 classes, then 2, and so on |
| 1 | from version 1: number of version numbers that follow, one for the class and one for each class it is built on |
| 4 each | the version numbers |
| 4 | length of the name |
| n | full name of the Java class, such as `com.jme3.scene.Node` |
| 4 | number of fields |

and for each field 1 byte alias, 1 byte type, 4 bytes length and the name.

**Object table.** The number of objects (4 bytes), then for each a number and an offset, 4 bytes each. The offset counts from the start of the data part. Two objects with the same content are stored once, so two numbers may lead to one place. Then follow the number of roots, which is always 1, and the number of the root object.

**Data.** Each object has the alias of its class (in the width given above), 4 bytes for the length, and its fields. A field is its alias, 1 byte, and its value. Fields that have their default value are left out.

**Types of a field**

| Code | Type |
|---|---|
| 0, 1, 2 | byte, array of bytes, array of arrays |
| 10, 11, 12 | integer |
| 20, 21, 22 | floating point, 4 bytes |
| 30, 31, 32 | floating point, 8 bytes |
| 40, 41, 42 | long integer |
| 50, 51, 52 | short integer |
| 60, 61, 62 | yes or no |
| 70, 71, 72 | text |
| 80 | set of bits, one byte for each bit |
| 90, 91, 92 | reference to an object |
| 100, 101, 102 | list of objects |
| 105, 106, 107 | table from object to object, from text to object, from number to object |
| 110, 111 | list of buffers of floating-point numbers, of bytes |
| 120, 121, 122, 123 | buffer of floating-point numbers, integers, bytes, short integers |

**Values**

- Integers and long integers are packed. The first byte says how many bytes follow, and leading zero bytes are left out. A first byte of 0 stands for the value 0.
- Short integers and floating-point numbers have their full size. Yes or no takes 1 byte.
- Arrays, lists and texts begin with their length as a packed integer; a first byte of FF hex means that there is none. Texts are in UTF-8.
- A reference is the number of the object as a packed integer.
- The numbers inside a buffer, such as the corner points of a mesh, have the **low** byte first.

**Classes to look for.** A `Node` has children, a `Geometry` has a mesh and a material. A `Mesh` has among others the fields `mode`, `vertCount`, `elementCount` and `buffers`, a table from number to vertex buffer.

## Open questions and notes

- The comment in the exporter gives the class alias in front of an object 4 bytes. The code writes it in the width of the class table.
- No reader outside the project was found in one search on GitHub.

## Sources

- [BinaryExporter.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/plugins/java/com/jme3/export/binary/BinaryExporter.java)
- [BinaryImporter.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/plugins/java/com/jme3/export/binary/BinaryImporter.java)
- [BinaryClassField.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/plugins/java/com/jme3/export/binary/BinaryClassField.java)
- [BinaryOutputCapsule.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/plugins/java/com/jme3/export/binary/BinaryOutputCapsule.java)
- [FormatVersion.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/main/java/com/jme3/export/FormatVersion.java)
- [Mesh.java](https://github.com/jMonkeyEngine/jmonkeyengine/blob/b4964eb86a29e948b42ed3867060d266c6675866/jme3-core/src/main/java/com/jme3/scene/Mesh.java)
