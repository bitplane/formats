---
id: directx-x
name: "DirectX X file"
also_known_as: ["XOF", "Direct3D mesh", "X File Format"]
kinds: ["3D model or scene"]
extensions: ["x"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1999"
date_basis: "sourced limit: the date of Microsoft's description"
registry_ids:
  just_solve: "X (DirectX)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# DirectX X file

Microsoft's model format of the early DirectX years. A file has data objects such as `Frame`, `Mesh` and `Animation`, and each kind of object is described by a template. Programs could add templates of their own. The same contents exist as text or as binary, and both also packed.

## How to recognise it

The first 16 bytes are letters: `xof `, then the version (`0302` or `0303`), then the form, then the size of a float in bits.

| Form | Contents |
|---|---|
| `txt ` | text |
| `bin ` | binary |
| `tzip` | packed text |
| `bzip` | packed binary |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | reads all four forms and writes text |
| Blender | version 2.49 read and wrote text files |
| Irrlicht | reads text and binary files that aren't packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft: DirectX File Format, January 1999](https://paulbourke.net/dataformats/directx/)
- [Assimp: the parser](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/X/XFileParser.cpp)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CXMeshFileLoader.cpp)
- [Blender 2.49: the reader](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/DirectX8Importer.py)
- [Just Solve the File Format Problem: X (DirectX)](http://fileformats.archiveteam.org/wiki/X_(DirectX))

## Samples

- [Dx7.iso](https://archive.org/details/cdrom-directx-7-sdk): in `DXF/samples/multimedia/d3dim/media` `car.x`, `dolphin.x`, `teapot.x` and `tiger.x`; in `DXF/samples/multimedia/d3drm/media` `bigship1.x`, `camera.x`, `cherry.x`, `cube.x` and `dropship.x`; all of 1999 (not opened)

## Original software

- [DirectX 7 SDK](https://archive.org/details/cdrom-directx-7-sdk), Microsoft, 1999, for Windows
- [DirectX 5 SDK](https://archive.org/details/idx5sdk), August 1997
- [DirectX 5.2a SDK](https://archive.org/details/ms-dx52a-sdk), 1998
- [DirectX 6.1 SDK](https://archive.org/details/dx61sdkimage), January 1999
- [DirectX 8 SDK](https://archive.org/details/direct-x-8), 2000
- [DirectX 9 SDK](https://archive.org/details/dx9sdk_202501), for Windows 98, 2000 and XP
- [DirectX SDK of April 2007](https://archive.org/details/dxsdk_apr2007), for Windows

## Related formats

- [AVS X image](../a/avs-x-image.md): an unrelated format with the same ending

## Technical specification

**Text form.** An object is the name of its template, an optional name of its own, and curly brackets with the values:

```
Material Red {
 1.0;0.0;0.0;1.0;;
 0.0;
 0.0;0.0;0.0;;
 0.0;0.0;0.0;;
}
```

A semicolon ends each value, and commas stand between the entries of a list. `//` and `#` start remarks. After its own values, an object may have other objects inside, or the name of one in curly brackets as a reference. A template starts with the word `template`, a name, and a 128-bit number in angle brackets. It is closed, open (`[...]`), or open only for the templates it lists.

**Standard objects**

| Object | Contents |
|---|---|
| `Header` | major and minor version, flags |
| `Frame` | a part of the scene, with frames and meshes inside |
| `FrameTransformMatrix` | 16 floats |
| `Mesh` | count and points, then count and faces; a face has the number of its corners and their numbers, from 0 |
| `MeshNormals` | count and normals, then count and faces with numbers of normals |
| `MeshTextureCoords` | count, then u and v for each point |
| `MeshVertexColors` | count, then number of a point and its colour |
| `MeshMaterialList` | number of materials, number of faces, number of a material for each face; then the materials |
| `Material` | colour (red, green, blue, opacity), power of the highlight, specular colour, emissive colour |
| `TextureFilename` | name of a picture |
| `AnimationSet` `Animation` | animation; an `Animation` names the frame that it moves |
| `AnimationKey` | kind, count, and keys: time, number of values, values |

The kind of key is 0 for a rotation, 1 for a scale and 2 for a position. A rotation has four values and starts with *w*. The last four numbers of a matrix are x, y and z of the position, and 1.

**Binary form.** The same things as a stream of tokens, 16 bits each and little-endian:

| Token | Followed by |
|---|---|
| 1 | name: length (32 bits), letters |
| 2 | string: length (32 bits), letters, and a token for the mark that ends it |
| 3 | a 32-bit number |
| 5 | a 128-bit number |
| 6 | list of numbers: count (32 bits), 32 bits each |
| 7 | list of floats: count (32 bits), then 32 or 64 bits each, as the header says |
| 10, 11 | `{` and `}` |
| 12 to 18 | `(` `)` `[` `]` `<` `>` `.` |
| 19, 20 | comma, semicolon |
| 31 | `template` |
| 40 to 52 | names of types: `WORD` `DWORD` `FLOAT` `DOUBLE` `CHAR` `UCHAR` `SWORD` `SDWORD` `VOID` `STRING` `UNICODE` `CSTRING` `ARRAY` |

**Packed forms.** After the 16 bytes, Assimp skips six more. Then come blocks: 16 bits for the size, the letters `CK`, and data packed with deflate. Each block unpacks to at most 32 KB, and the blocks before it serve as dictionary.

## Open questions and notes

- Microsoft's text doesn't describe the packed forms. That part comes only from Assimp.
- Assimp also reads kinds 3 and 4 of keys, both as matrices. They aren't in the text of 1999.
- `XSkinMeshHeader`, `SkinWeights` and `VertexDuplicationIndices` are later additions for skinned meshes. `SkinWeights` has the name of a frame, count, numbers of the points, weights, and a matrix.
- Programs differ in how many semicolons they write after the list of materials. Readers skip the extra ones.

## Sources

- [Microsoft: DirectX File Format, January 1999](https://paulbourke.net/dataformats/directx/)
- [Assimp: the parser](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/X/XFileParser.cpp)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CXMeshFileLoader.cpp)
- [Blender 2.49: the reader](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/DirectX8Importer.py)
- [Just Solve the File Format Problem: X (DirectX)](http://fileformats.archiveteam.org/wiki/X_(DirectX))
