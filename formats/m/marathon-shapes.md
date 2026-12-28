---
id: marathon-shapes
name: "Marathon shapes collections"
also_known_as: [".256", "Shapes file", "shape collection"]
kinds: ["game graphics, sprite or bitmap font", "texture", "animation"]
extensions: ["shpA", "shps"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Bungie"]
first_released: "1994"
date_basis: "release of Marathon, 21 December 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Marathon shapes collections

All walls, monsters, weapons and scenery of the first-person games Marathon, Marathon 2: Durandal and Marathon Infinity. The pictures are grouped in up to 32 collections. Each collection has colour tables, bitmaps, frames that point to bitmaps, and sequences that turn frames into animations seen from several sides.

## How to recognise it

- Marathon: resources of the type `.256` in the resource fork of the shapes file, with numbers from 128 to 159
- Marathon 2 and Infinity: one file without a resource fork. It starts with 32 headers of 32 bytes each

A collection itself starts with the version number 3 as a 16-bit number. The type after it goes from 0 to 4.

## Versions and variants

| Game | Where the collections are | Packed bitmaps |
|---|---|---|
| Marathon | resources `.256` | rows of copy and skip commands |
| Marathon 2, Marathon Infinity | in a file with 32 headers | one run of pixels per row |

In the later games a collection can exist twice, for screens with 8 and with 16 bits per pixel.

## What opens it

| Program | What it does |
|---|---|
| Aleph One | the open continuation of the Marathon engine (C++); reads the shapes of all three games, and patches for them |
| resource_dasm | tools for Macintosh resources (C++); `render_sprite --.256-m` saves the bitmaps of a `.256` resource of Marathon |
| ShapeFusion | an open editor for the shapes files of Marathon 2 and Infinity (C++) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Aleph One, `collection_definition.h`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderMain/collection_definition.h): the structures, with comments from the makers of the game
- [Aleph One, `shapes.cpp`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderMain/shapes.cpp): loading of collections, bitmaps and patches
- [Aleph One, `shape_definitions.h`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderMain/shape_definitions.h): the header of a collection in the file
- [ShapeFusion, `ShapesElements.cpp`](https://github.com/treellama/shapefusion/blob/d96cf62d5d3e102a46ab12df8c98d1e8e8cbf05c/Shapes/ShapesElements.cpp): an independent reader of the later files
- [resource_dasm, `Bungie-256.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Bungie-256.cc): second decoder for the resources of Marathon
- [Aleph One, `Info.plist`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Xcode/App_Resources/AlephOne/Info.plist): the endings, and the Mac file types `shp2` and `shp∞`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Pathways into Darkness .256 pictures](../p/pathways-into-darkness-256.md): the earlier game of the same maker, with the same resource type but another structure
- [Marathon images](../m/marathon-images.md): the full-screen pictures of the same games

## Technical specification

Numbers have the high byte first. Offsets inside a collection count from its start.

**File of Marathon 2 and Infinity.** 32 headers of 32 bytes, one for each collection:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | status, used while the game runs |
| 2 | 2 | flags |
| 4 | 4 | offset of the collection for 8 bits per pixel, −1 if there is none |
| 8 | 4 | its size |
| 12 | 4 | offset of the collection for 16 bits per pixel, −1 if there is none |
| 16 | 4 | its size |
| 20 | 12 | unused |

**Collection**, 544 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version, 3 |
| 2 | 2 | type: 0 unused, 1 walls, 2 objects, 3 interface, 4 scenery |
| 4 | 2 | flags |
| 6 | 2 | colours in each colour table |
| 8 | 2 | number of colour tables |
| 10 | 4 | offset of the colour tables |
| 14 | 2 | number of sequences |
| 16 | 4 | offset of a list of 32-bit offsets of the sequences |
| 20 | 2 | number of frames |
| 22 | 4 | offset of the list of offsets of the frames |
| 26 | 2 | number of bitmaps |
| 28 | 4 | offset of the list of offsets of the bitmaps |
| 32 | 2 | scale from pixels to the game world |
| 34 | 4 | size of the collection |
| 38 | 506 | unused |

**Colour**, 8 bytes: a byte with flags (80 hex: glows in the dark), a byte with the number of the colour, then 16 bits each for red, green and blue. The first three colours of a table are reserved. The comments say that the tool that made the files needed them.

**Bitmap**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | bytes per row, or −1 if the bitmap is packed |
| 6 | 2 | flags. 8000 (hex): stored column by column. 4000: the bitmap has clear pixels, colour 0 |
| 8 | 2 | bits per pixel |
| 10 | 16 | unused |
| 26 | | room for addresses, 4 bytes for each line and 4 more |
| | | the lines |

A line is a column if flag 8000 is set, otherwise a row. If the bitmap isn't packed, the lines follow with one byte per pixel.

*Packed lines in Marathon:* 16-bit commands with a sign. A positive number n: copy the next n bytes. A negative number −n: skip n pixels, which stay 0. The number 0 ends the line.

*Packed lines in Marathon 2 and Infinity:* two 16-bit numbers, first and last, then last − first bytes. They are the pixels from position first up to but not including last. The rest of the line is clear.

**Frame**, 36 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | flags. 8000 (hex): mirror from left to right. 4000: mirror from top to bottom. 2000: key point is hidden |
| 2 | 4 | lowest brightness, with 16 bits after the point |
| 6 | 2 | number of the bitmap |
| 8 | 4 | origin in the bitmap, x and y |
| 12 | 4 | key point in the bitmap, x and y |
| 16 | 8 | left, right, top and bottom in the game world |
| 24 | 4 | key point in the game world, x and y |
| 28 | 8 | unused |

**Sequence.** 88 bytes, then 16-bit numbers of frames:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | type |
| 2 | 2 | flags |
| 4 | 34 | name, first byte is its length |
| 38 | 2 | code for the number of sides |
| 40 | 2 | frames for each side |
| 42 | 2 | duration of a frame in ticks |
| 44 | 2 | key frame |
| 46 | 4 | drawing effect and its period |
| 50 | 6 | sounds for the first frame, the key frame and the last frame |
| 56 | 2 | scale from pixels to the game world |
| 58 | 2 | frame to which the animation returns |
| 60 | 28 | unused |
| 88 | | sides × frames numbers of frames |

The code for the sides isn't the number itself:

| Code | Sides in the file |
|---|---|
| 1, 10 | 1 |
| 3, 4 | 4 |
| 9, 11 | 5 |
| 2, 5, 8 | 8 |

Aleph One takes any other code as the number of sides.

## Open questions and notes

- ShapeFusion takes packed bitmaps as stored column by column in every case. Aleph One looks at the flag.
- Shapes patches hold only what changes: a collection number and a depth, then blocks for the collection, sequences, frames, bitmaps and colour tables, each with a four-letter tag. In a patch, bitmaps use the packing of Marathon 2.

## Sources

- Date: [Wikipedia, Marathon](https://en.wikipedia.org/wiki/Marathon_(1994_video_game)). Marathon 2: [24 November 1995](https://en.wikipedia.org/wiki/Marathon_2:_Durandal), Marathon Infinity: [15 October 1996](https://en.wikipedia.org/wiki/Marathon_Infinity)
- [Aleph One, `interface.h`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/Misc/interface.h): structure of a sequence
- [Aleph One, `textures.h`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderMain/textures.h): flags of a bitmap
- [Aleph One, `shape_descriptors.h`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderMain/shape_descriptors.h): 32 collections
- [Aleph One, `FileHandler.cpp`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/Files/FileHandler.cpp): endings
- [Aleph One, `shapeextract.cpp`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Extras/extract/shapeextract.cpp): turns the resources into the later file
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): games and resource types
- [Aleph One, `collection_definition.h`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderMain/collection_definition.h)
- [Aleph One, `shapes.cpp`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderMain/shapes.cpp)
- [Aleph One, `shape_definitions.h`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderMain/shape_definitions.h)
- [ShapeFusion, `ShapesElements.cpp`](https://github.com/treellama/shapefusion/blob/d96cf62d5d3e102a46ab12df8c98d1e8e8cbf05c/Shapes/ShapesElements.cpp)
- [resource_dasm, `Bungie-256.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Bungie-256.cc)
