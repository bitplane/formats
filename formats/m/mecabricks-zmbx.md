---
id: mecabricks-zmbx
name: "Mecabricks model (ZMBX)"
also_known_as: ["Mecabricks scene", "MBX"]
kinds: ["3D model or scene"]
extensions: ["zmbx", "mbx"]
mime_types: []
platforms: ["Web"]
developers: ["Nicolas Jarraud"]
first_released: "<=2012"
date_basis: "sourced limit: the web site opened in May 2012; the year of the file format itself is not known"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "date"]
---

# Mecabricks model (ZMBX)

Mecabricks is a web site on which users build models from virtual Lego parts. A ZMBX file is the exported model, with the shapes and textures of all parts that it uses, for work in a rendering program.

## How to recognise it

- A ZIP archive with one file, `scene.mbx`, which is JSON.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| zmbx2gltf | converts to glTF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Types of all the fields in the converter: [types.ts](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/mbx/types.ts)
- How it reads parts and geometry: [parts.ts](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/convert/parts.ts), [geometries.ts](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/convert/geometries.ts), [textures.ts](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/convert/textures.ts)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [LDraw model and part](../l/ldraw.md) – the open format for Lego models
- [glTF](../g/gltf.md)

## Technical specification

The JSON object has these parts. A "version" is that of the part library: the same name can exist in two of them.

| Key | Content |
|---|---|
| `metadata` | version of the format as three numbers, date, program |
| `parts` | the parts that were placed |
| `configurations` | by version and name: how a kind of part is put together |
| `geometries` | by version and file name: the triangles |
| `details` | by version: shapes of studs, pins, tubes and logos that many parts share |
| `textures` | by version: pictures as PNG in Base64, by use (`decoration`, `bump`, `metalness`, `normal`, `mask`, `color`, `data`) |

**Part.** `configuration` names the kind of part, `matrix` has 16 numbers that give the position, row by row, `material.base` has the numbers of the colours, and `decoration` names printed pictures.

**Configuration.** `geometry.file` names the main shape. `geometry.extras` lists the knobs (studs), pins, tubes and logos, each with a type, a position and a rotation as a quaternion in the order x, y, z, w.

**Geometry.** `vertices` and `normals` are flat lists of numbers, `uvs` has a list for each layer. `faces` is a list of whole numbers in which each face begins with a set of bits that says what follows. It is the form that older versions of three.js used for JSON models.

| Bit | Meaning |
|---|---|
| 1 | four corners, otherwise three; the corner numbers follow at once |
| 2 | one number for the material |
| 8 | a texture coordinate for each corner, for every layer |
| 32 | a normal for each corner |
| 128 | a colour for each corner |

All numbers count from 0. The converter splits a face with four corners into 0, 1, 2 and 2, 3, 0, and turns the vertical texture coordinate round for glTF.

## Open questions and notes

- All that is said here comes from one converter. A second program, ZMBX-Ripper, was seen but not opened.
- The numbers for the materials are not explained in the file. The converter has a table of its own.
- Made for: Blender

## Sources

- Date: <https://en.wikipedia.org/wiki/Mecabricks>
- [zmbx2gltf, order of the conversion](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/convert/index.ts)
- [zmbx2gltf, vertices](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/convert/vertices.ts)
- [Wikipedia: Mecabricks](https://en.wikipedia.org/wiki/Mecabricks)
- [types.ts](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/mbx/types.ts)
- [parts.ts](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/convert/parts.ts)
- [geometries.ts](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/convert/geometries.ts)
- [textures.ts](https://github.com/iliazeus/zmbx2gltf/blob/6729df3e90a528fc38f50b91e8c68f5d4215a577/src/convert/textures.ts)
