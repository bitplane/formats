---
id: google-o3d
name: "Google O3D scene (o3dtgz)"
also_known_as: ["O3D transmission format", "o3dtgz"]
kinds: ["3D model or scene", "animation"]
extensions: ["o3dtgz", "o3d"]
mime_types: []
platforms: ["any"]
developers: ["Google"]
first_released: "<=2009"
date_basis: "sourced limit: Wikipedia names a report on it of 21 April 2009, [O3D](https://en.wikipedia.org/wiki/O3D)"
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

# Google O3D scene (o3dtgz)

O3D was Google's plug-in for three-dimensional pictures in the web browser. A preview was shown in April 2009. In May 2010 Google announced that it would become a JavaScript library on top of WebGL. Scenes were made from COLLADA files with a converter, which packed everything that a scene needs into one compressed file with the ending `.o3dtgz`.

## How to recognise it

The file is packed with gzip (`1F 8B`). Unpacked it is a tar archive, and its first member must be called `aaaaaaaa.o3d` and hold the three letters `o3d`. The plug-in refuses other archives, so that a web page can't use it to look into foreign files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| O3D plug-in and library | Google's own code, no longer kept up |
| o3dConverter | makes the files from [COLLADA](../c/collada.md) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [serialization.js](https://github.com/petersont/o3d/blob/1a13ccf12a349e13212401bfe81d5166e84e79c5/samples/o3djs/serialization.js), the loader in JavaScript
- [serializer.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/serializer/cross/serializer.cc) and [serializer_binary.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/serializer/cross/serializer_binary.cc), the writer, in a copy of the Chromium source
- [buffer.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/core/cross/buffer.cc), [curve.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/core/cross/curve.cc) and [skin.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/core/cross/skin.cc), the binary parts

## Samples

None recorded yet.

## Original software

- [petersont/o3d](https://github.com/petersont/o3d), a copy of the library with samples

## Related formats

- [FlyFF model (O3D)](../f/flyff-o3d.md): a game's model with the same ending, not related
- [glTF](../g/gltf.md): a later format for the same use, also JSON with binary buffers

## Technical specification

### The archive

| Member | Contents |
|---|---|
| `aaaaaaaa.o3d` | the mark |
| `scene.json` | the scene |
| `vertex-buffers.bin`, `index-buffers.bin` | vertices and triangles |
| `curve-keys.bin` | animation curves |
| `skins.bin` | weights of the bones |
| pictures and shaders | under the names that the scene uses |

### scene.json

`version` is the version of the format; the loader wants at least 5. `o3d_rootObject_root` has the id of the top object. `objects` lists the objects by class, for example `o3d.Transform`, `o3d.Shape`, `o3d.VertexBuffer`. Each object has:

| Key | Contents |
|---|---|
| `id` | its number; 0 stands for "nothing" |
| `properties` | plain values; a link to another object is written `{ "ref": 12 }` |
| `params` | named values with `class`, `id` and either `value` or `bind`, the id of a value that it follows |
| `custom` | what does not fit elsewhere |

`custom` of a buffer, curve or skin has `binaryRange`: the first byte and the byte after the last in the `.bin` file. Buffers also have `fields`, the ids of their columns. The converter can leave the binary files out; then the numbers stand in the JSON itself. A texture or shader names its file with the value `o3d.uri`.

A matrix is four lists of four numbers. The fourth list holds the translation.

### Binary parts

Little-endian. Each piece starts with four letters and a version of 4 bytes, which is 1.

**Buffer**, `BUFF`: the number of columns (4 bytes), two bytes for each column, and the number of elements (4 bytes). Then the columns follow whole, one after the other. The two bytes are the type (1 floating point of 4 bytes, 2 whole number of 4 bytes, 3 single bytes) and the number of components.

**Curve**, `CURV`: keys up to the end. A key starts with a byte for its kind, then the time and the value as floating point.

| Kind | Contents after the byte |
|---|---|
| 1 step | time, value |
| 2 linear | time, value |
| 3 Bezier | time, value, the incoming tangent x y, the outgoing tangent x y |

**Skin**, `SKIN`: for each vertex the number of bones (4 bytes), then for each bone the index of its matrix (4 bytes) and the weight (floating point).

## Open questions and notes

- Writer and loader both come from Google. A search on the web and on GitHub found no independent reader, only copies of Google's own code.
- The converter keeps the direction of the axes of its source unless it is told another "up" axis.

## Sources

- Date and platform: [Wikipedia: O3D](https://en.wikipedia.org/wiki/O3D)
- [archive_request.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/import/cross/archive_request.cc), [targz_generator.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/import/cross/targz_generator.cc) and [field.h](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/core/cross/field.h)
- [converter.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/converter/cross/converter.cc) and [converter_main.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/converter/cross/converter_main.cc), the converter
- [math.js](https://github.com/petersont/o3d/blob/1a13ccf12a349e13212401bfe81d5166e84e79c5/samples/o3djs/math.js), order of the matrices
- [serialization.js](https://github.com/petersont/o3d/blob/1a13ccf12a349e13212401bfe81d5166e84e79c5/samples/o3djs/serialization.js)
- [serializer.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/serializer/cross/serializer.cc)
- [serializer_binary.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/serializer/cross/serializer_binary.cc)
- [buffer.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/core/cross/buffer.cc)
- [curve.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/core/cross/curve.cc)
- [skin.cc](https://github.com/rwatson/chromium-capsicum/blob/b03da8e897f897c6ad2cda03ceda217b760fd528/o3d/core/cross/skin.cc)
