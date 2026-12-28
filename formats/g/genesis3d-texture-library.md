---
id: genesis3d-texture-library
name: "Genesis3D texture library"
also_known_as: ["TXL", "GeBm bitmap", "Genesis3D bitmap"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["txl"]
mime_types: []
platforms: ["Windows"]
developers: ["Eclipse Entertainment"]
first_released: "<=1999"
date_basis: "sourced limit: the source of Genesis3D came out on 25 March 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Genesis3D texture library

A collection of textures for games made with the free 3D engine Genesis3D. It is a small file system in one file, with a bitmap file for each texture.

## How to recognise it

The library starts with `VF00`, or `CF00` in the packed kind. A bitmap inside it starts with `GeBm`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TPack](https://github.com/RealityFactory/TPack) | the Genesis3D Texture Packer, with source; makes and changes libraries |
| [Genesis3D](https://github.com/RealityFactory/Genesis3D) | the engine with source; reads the libraries and the bitmaps |

## Documentation

- [Genesis3D, `bitmap.c`](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/Bitmap/bitmap.c): reader and writer of `GeBm`
- [Genesis3D, `fsvfs.c`](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/VFile/fsvfs.c): the file system
- [TPack, `TPack.c`](https://github.com/RealityFactory/TPack/blob/a8020f39624a82451856542337590aff8485ae9f/Source/TPack.c): makes the libraries

## Samples

None recorded yet.

## Original software

- [Reality Factory 0.55](https://archive.org/details/realityfactory055): a program for making games with Genesis3D

## Related formats

- [Genesis3D actor](../g/genesis3d-actor.md): the moving figures of the same engine

## Technical specification

A bitmap can have a palette, a see-through colour and up to 16 sizes of the picture. The sides are stored as powers of two in one byte, or as two bytes, or as two 16-bit numbers.

Each size starts with a flag byte. Its low four bits are the number of the size; 10 (hexadecimal) means packed and 20 filtered. A number beyond the last size ends the list. If there is a layer of transparency, it follows as another `GeBm` bitmap.

## Open questions and notes

The engine can also read BMP and TGA pictures as bitmaps.

## Sources

- <https://en.wikipedia.org/wiki/Genesis3D>
- [Genesis3D, `bitmap.c`](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/Bitmap/bitmap.c)
- [Genesis3D, `fsvfs.c`](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/VFile/fsvfs.c)
- [TPack, `TPack.c`](https://github.com/RealityFactory/TPack/blob/a8020f39624a82451856542337590aff8485ae9f/Source/TPack.c)
