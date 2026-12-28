---
id: cocos2d-ccz
name: "Cocos2d CCZ packed texture"
also_known_as: ["CCZ"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["ccz"]
mime_types: []
platforms: ["cross-platform"]
developers: ["Cocos2d"]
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
needs: ["date", "samples", "MIME type"]
---

# Cocos2d CCZ packed texture

A small wrapper that the Cocos2d game engines use for packed textures. It has a short header and one block of zlib data. The unpacked file is often a texture in the [PVR format](../p/pvr-texture.md), named for example `picture.pvr.ccz`.

## How to recognise it

The first four bytes are `CCZ!`. The encrypted kind starts with `CCZp`. The extension is `.ccz`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [cocos2d-x](https://github.com/cocos2d/cocos2d-x/blob/7a5282a301a13e467bdcc3466d3cd3883862aadf/cocos/base/ZipUtils.cpp) | open game engine (C++); unpacks both kinds, the encrypted one only with the key of the app |

## Documentation

- [cocos2d-x: `ZipUtils.h`](https://github.com/cocos2d/cocos2d-x/blob/7a5282a301a13e467bdcc3466d3cd3883862aadf/cocos/base/ZipUtils.h): the header and the kinds of packing
- [cocos2d-x: `ZipUtils.cpp`](https://github.com/cocos2d/cocos2d-x/blob/7a5282a301a13e467bdcc3466d3cd3883862aadf/cocos/base/ZipUtils.cpp): how a file is checked and unpacked

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PVR Texture (Sega Dreamcast)](../p/pvr-texture.md): the texture that is often inside

## Technical specification

From cocos2d-x. The header has 16 bytes, with the high byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `CCZ!` |
| 4 | 2 | packing: 0 is zlib. The header file also names bzip2, gzip and none, but says that they are not supported yet |
| 6 | 2 | version, 1 or 2 |
| 8 | 4 | reserved |
| 12 | 4 | length of the unpacked file |

The packed data follows. In the encrypted kind, `CCZp`, the version is 0 and the reserved field holds a checksum. Everything from offset 12 on is encrypted.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [cocos2d-x: `ZipUtils.h`](https://github.com/cocos2d/cocos2d-x/blob/7a5282a301a13e467bdcc3466d3cd3883862aadf/cocos/base/ZipUtils.h)
- [cocos2d-x: `ZipUtils.cpp`](https://github.com/cocos2d/cocos2d-x/blob/7a5282a301a13e467bdcc3466d3cd3883862aadf/cocos/base/ZipUtils.cpp)
