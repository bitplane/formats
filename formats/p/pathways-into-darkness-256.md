---
id: pathways-into-darkness-256
name: "Pathways into Darkness .256 pictures"
also_known_as: [".256"]
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Bungie"]
first_released: "1993"
date_basis: "release of the game, August 1993"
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

# Pathways into Darkness .256 pictures

Walls, objects and monsters of the first-person game Pathways into Darkness. Each resource of the type `.256` is a packed set of pictures with colour tables and a list of frames. Marathon, a later game of the same maker, uses the same resource type for [another structure](../m/marathon-shapes.md).

## How to recognise it

A resource of the type `.256` in the resource fork of the shapes file, with a number from 128 up. The whole resource is packed: it starts with the unpacked size as a 32-bit number. In the unpacked data the byte at 18 is 2.

## Versions and variants

| Number of the resource | Contents |
|---|---|
| 128 to 191 | objects and monsters |
| from 192 | walls |

Same structure in both. The split comes from pathways-utils.

## What opens it

| Program | What it does |
|---|---|
| pathways-utils | scripts for the files of the game (Perl); turn the shapes into XML and then into images |
| resource_dasm | tools for Macintosh resources (C++); `render_sprite --.256-pd` saves the pictures of a resource |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pathways-utils, `pidshapes2xml.pl`](https://github.com/Hopper262/pathways-utils/blob/68edf167574910f2047be67bd662cc9836b7d0f1/pidshapes2xml.pl): names most fields
- [pathways-utils, `pidshapesxml2images.pl`](https://github.com/Hopper262/pathways-utils/blob/68edf167574910f2047be67bd662cc9836b7d0f1/pidshapesxml2images.pl): how frames, flags and colour tables become pictures
- [resource_dasm, `Bungie-256.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Bungie-256.cc): a second decoder with fewer names
- [resource_dasm, `Bungie.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/Bungie.cc): the packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Marathon shapes collections](../m/marathon-shapes.md): the later format of the same maker
- [Odyssey: The Legend of Nemesis SHPS shapes](../o/odyssey-shps.md): another game with the same packing

## Technical specification

Numbers have the high byte first.

**Packing.** A 32-bit unpacked size, then control bytes c:

- c from 80 (hex): copy the next c − 7F (hex) bytes, 1 to 128
- c below 80: repeat the next byte c + 3 times, 3 to 130

**Header of the unpacked data**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of frames |
| 2 | 4 | offset of the frames |
| 6 | 4 | offset of the list of bitmaps |
| 10 | 4 | offset of the pixels |
| 14 | 4 | size of the pixels |
| 18 | 1 | 2: number of the clear colour according to pathways-utils |
| 19 | 1 | unused |
| 20 | 2 | number of colour tables |
| 22 | 2 | colours in each table |
| 24 | | colour tables |

A colour has four 16-bit numbers: its number, red, green and blue. The colours 0, 1 and 2 aren't in the tables. They are clear or reserved.

**Bitmap**, 16 bytes: a 32-bit offset from the start of the pixels, 16-bit width, 16-bit height, 16 bits for the last window that uses the bitmap, 6 unused bytes. A pixel is one byte.

**Frame**, 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 6: the pixels are stored row by row. Other values: column by column |
| 2 | 2 | flags. 4000 (hex): mirror from left to right |
| 4 | 2 | number of the bitmap |
| 6 | 2 | number of a second bitmap that is laid over the first |
| 8 | 6 | width, height and elevation in the game world |
| 14 | 4 | offset of the pixels of the second bitmap |
| 18 | 8 | where it goes: top, left, bottom, right |
| 26 | 6 | unused |

The second bitmap makes variants of one wall. According to pathways-utils only one wall uses it.

## Open questions and notes

- The readers disagree. resource_dasm calls the first number a format version, doesn't name the frames and takes the order of the pixels of bitmap number n from entry n of the frame list. pathways-utils treats the list as frames that point to bitmaps, and explains more fields. This page follows pathways-utils.

## Sources

- Date: [Wikipedia, Pathways into Darkness](https://en.wikipedia.org/wiki/Pathways_into_Darkness)
- [pathways-utils, `README.md`](https://github.com/Hopper262/pathways-utils/blob/68edf167574910f2047be67bd662cc9836b7d0f1/README.md)
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): games and resource types
- [pathways-utils, `pidshapes2xml.pl`](https://github.com/Hopper262/pathways-utils/blob/68edf167574910f2047be67bd662cc9836b7d0f1/pidshapes2xml.pl)
- [pathways-utils, `pidshapesxml2images.pl`](https://github.com/Hopper262/pathways-utils/blob/68edf167574910f2047be67bd662cc9836b7d0f1/pidshapesxml2images.pl)
- [resource_dasm, `Bungie-256.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Bungie-256.cc)
- [resource_dasm, `Bungie.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/Bungie.cc)
