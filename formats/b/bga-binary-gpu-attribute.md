---
id: bga-binary-gpu-attribute
name: "BGA (Binary GPU Attribute)"
also_known_as: ["BGA mesh", "Binary GPU Attribute"]
kinds: ["3D model or scene"]
extensions: ["bga"]
mime_types: []
platforms: ["Web"]
developers: ["substack"]
first_released: "2017"
date_basis: "the modules for reading and writing appeared on npm on 6 October 2017, https://registry.npmjs.org/parse-bga-mesh"
registry_ids:
  just_solve: "BGA_(mesh)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# BGA (Binary GPU Attribute)

A small format for 3D meshes on the web, by the programmer who signs as substack. A short text header names the data and their types. Then come the bytes just as a graphics card takes them, so a program can hand them over without parsing. The names for points, edges and triangles are free: the header may define any buffers and fields.

## How to recognise it

- The text `BGA ` with a space at 0, then the version, such as `2.0`, and a line feed.
- One of the next lines is `little endian` or `big endian`.
- The header ends with an empty line.

## Versions and variants

The description is of version 2.0. The reader accepts every version that begins with `2.`. No version 1 was found.

## What opens it

| Program | What it does |
|---|---|
| [parse-bga-mesh](https://www.npmjs.com/package/parse-bga-mesh) | reader in JavaScript by the author |
| [create-bga-mesh](https://www.npmjs.com/package/create-bga-mesh) | writer in JavaScript by the author |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [bga mesh format](https://substack.net/bga.html), the author's description, document version 2.0.2.
- The [npm archive of parse-bga-mesh 2.0.2](https://registry.npmjs.org/parse-bga-mesh/-/parse-bga-mesh-2.0.2.tgz) and the [npm archive of create-bga-mesh 2.0.3](https://registry.npmjs.org/create-bga-mesh/-/create-bga-mesh-2.0.3.tgz), each with its source in `index.js`. The author's repositories on GitHub are gone.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PLY Polygon File Format](../p/ply-polygon-file-format.md): also a text header with free names, followed by binary data
- [glTF](../g/gltf.md)

## Technical specification

### Header

Text lines that end with a line feed. After the first line they may stand in any order, and unknown lines are to be ignored.

| Line | Meaning |
|---|---|
| `little endian` or `big endian` | byte order of the data; required |
| `TYPE buffer.name` or `TYPE buffer.name[n]` | a field of a buffer, with n values of the type |
| `N buffer` | number of records in the buffer; 0 if the line is missing |
| `// text` | comment |

| Type | Contents |
|---|---|
| `float` | 32-bit floating-point number |
| `vec2`, `vec3`, `vec4` | 2, 3 or 4 floats |
| `mat2`, `mat3`, `mat4` | 4, 9 or 16 floats |
| `uint8`, `uint16`, `uint32` | whole number without a sign |
| `int8`, `int16`, `int32` | whole number with a sign |

An example, a pyramid with coloured points:

```
BGA 2.0
little endian
vec3 vertex.position
vec4 vertex.color
uint32 edge.cell[2]
uint32 triangle.cell[3]
4 vertex
6 edge
4 triangle

```

### Data

The buffers follow each other. Within a buffer all fields of the first record come first, then those of the second, and so on. The order of the fields is that of the header.

Each buffer begins at a position in the file that can be divided by the size of its largest basic type: 1 for `uint8`, 2 for `uint16`, 4 for `uint32` and everything made of floats. Zero bytes fill the gap. The position counts from the start of the file, not from the start of the data.

In the example, indices of points count from 0.

## Open questions and notes

- **Order of the buffers.** The description puts the buffers in the order of the lines with the counts. The author's reader takes the order in which the fields name them. In files of the author's writer both are the same.
- The author's reader and writer do not handle `int8`, `int16` and `int32` fully: the reader has no entry for them in its table of basic types, and the writer knows their sizes but has no branch that stores them.
- The order of the numbers in a matrix isn't stated.
- A search on GitHub for the name found no reader by someone else.

## Sources

- [bga mesh format](https://substack.net/bga.html)
- [npm archive of parse-bga-mesh 2.0.2](https://registry.npmjs.org/parse-bga-mesh/-/parse-bga-mesh-2.0.2.tgz)
- [npm archive of create-bga-mesh 2.0.3](https://registry.npmjs.org/create-bga-mesh/-/create-bga-mesh-2.0.3.tgz)
