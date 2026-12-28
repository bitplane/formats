---
id: intrinsic-alchemy-igb
name: "Intrinsic Alchemy scene (IGB)"
also_known_as: ["IGB", "Alchemy"]
kinds: ["3D model or scene", "animation", "texture"]
extensions: ["igb"]
mime_types: []
platforms: ["Windows", "Xbox", "Xbox 360", "PlayStation 2", "PlayStation Portable", "Wii"]
developers: ["Intrinsic Graphics", "Vicarious Visions"]
first_released: "<=2004"
date_basis: "sourced limit: release of [X-Men Legends](https://en.wikipedia.org/wiki/X-Men_Legends), one of the games with these files"
registry_ids:
  just_solve: "IGB"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Intrinsic Alchemy scene (IGB)

Models, skeletons, movements, pictures and whole scenes for the game engine Alchemy. Known games are X-Men Legends, Marvel: Ultimate Alliance and, on the PlayStation Portable, Hatsune Miku: Project Diva. The file is a dump of program objects, and it lists the classes and fields that it uses, so a reader can find its way in classes that it does not know.

## How to recognise it

- At offset 40 (0x28) the 32-bit number 0xFADA. Read as little-endian it shows the byte order: 0xFADA for little-endian files, 0xDAFA0000 for big-endian ones.
- The 32-bit number after it has the version in its lower 16 bits.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | with the plug-in by NefariousTechSupport: meshes, skeletons, pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader for Noesis: [fmt_alchemy_igb.py](https://github.com/NefariousTechSupport/NoesisPlugins/blob/383de7e146a44b9c951121236ac3b1faeac29455/fmt_alchemy_igb.py)
- List of the fields of the common classes, seen in the files of Project Diva, 2010, in Japanese: [IGB format](http://www.cute.or.jp/~makuchan/pce/diva2b.html)
- Script by mariokart64n that walks the tables, 2011: [XeNTaX topic 6345](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Project%20Diva%201%20%26%202%20Models%20(.IGB)_6345.md), in a copy of the forum
- Just Solve: [IGB](http://fileformats.archiveteam.org/wiki/IGB)

## Samples

- [`1437_potbs.igb.zip`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/1437_potbs.igb.zip): a file of Pirates of the Burning Sea, by the [forum post](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Pirates%20of%20the%20Burning%20Sea%20.IGB%20files%20-%20Alchemy%20engine_2915.md) it came with

## Original software

Games that hold such files:

- [X-Men Legends II](https://archive.org/details/XML2PC), Windows, American edition by Raven Software, images of three discs; the item also has a changed program file beside them
- [Marvel: Ultimate Alliance](https://archive.org/details/marvel-ultimate-alliance-region-free-xbox-360), Xbox 360, 2006
- [X-Men Legends II](https://archive.org/details/Videogame___hygtd), Windows, 2005, Spanish disc

## Related formats

None known.

## Technical specification

All numbers have the byte order found at offset 40. Header, 48 bytes, all 32-bit:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the entry list |
| 4 | 4 | count of entries |
| 8 | 4 | size of the class list |
| 12 | 4 | count of classes |
| 16 | 4 | size of the objects |
| 20 | 4 | count of objects |
| 24 | 4 | size of the raw data |
| 28 | 4 | count of raw data blocks |
| 32 | 4 | size of the list of field types |
| 36 | 4 | count of field types |
| 40 | 4 | 0xFADA |
| 44 | 4 | version in the lower 16 bits, flags in the upper 16 |

The flags, from the highest bit down: 15 has an info list, 14 has other files, 13 shares entries, 12 has names of memory pools, 11 has dependencies, 10 has names of handles.

After the header come, in this order:

1. From version 12: a count of small pictures, each with its size before it.
2. From version 8: the table of shared texts: size, count, and each text with its length.
3. The field types: 12 bytes for each, the first number is the length of the name; then all names.
4. Before version 9: a list of alignments.
5. The classes: 24 bytes for each (length of the name, two unknown numbers, count of fields, number of the parent class or −1, one unknown number). Then for each class its name and, for each field, three 16-bit numbers, of which the first is the field type.
6. The optional lists of other files (from version 5), dependencies, handle names and memory pools, if their flags are set.
7. The entries. They say which class an object has, or how large a raw block is and what it holds. If entries are shared, a list of 16-bit numbers follows that gives the entry for each object.
8. The number of the entry of the info list, if its flag is set. This is the place to start.
9. The objects: class number, size, and the fields one after another. A field that points to another object has its entry number.
10. The raw data: vertices, indices, pixels.

Common classes are `igSceneInfo` and `igAnimationDatabase` (the starting points), `igNode`, `igGroup`, `igTransform`, `igGeometry`, `igGeometryAttr2` (vertices, indices, kind of shape), `igVertexData`, `igSkeleton`, `igSkin` and `igImage` (width, height, pixel form, row length, palette).

The pixel forms include 5 for RGB with 24 bits, 7 for RGBA with 32 bits, 13 to 16 for DXT1, DXT1 with alpha, DXT3 and DXT5, and 0x10000 and 0x10001 for 8-bit and 4-bit palettes. The kind of shape is 3 for a list of triangles and 4 for a strip.

## Open questions and notes

- Vertices have an old form (`igVertexArray1_1`) and a newer one (`igVertexArray2`) in which each property has a list of its own. The console versions pack some of the data in their own ways; these are not described here.
- Just Solve says that IGB is a model file of Google Earth. No other source for that was found, and none of the sources read here mentions it.
- Several readers of 2025 and 2026 on GitHub were written with AI help and were not used.
- Intrinsic Graphics made the engine, first called Intrinsic Alchemy. Vicarious Visions bought the company in 2003 and gave the engine its own name

## Sources

- [fmt_alchemy_igb.py](https://github.com/NefariousTechSupport/NoesisPlugins/blob/383de7e146a44b9c951121236ac3b1faeac29455/fmt_alchemy_igb.py)
- [IGB format](http://www.cute.or.jp/~makuchan/pce/diva2b.html)
- [XeNTaX topic 6345](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Project%20Diva%201%20%26%202%20Models%20(.IGB)_6345.md)
- [IGB](http://fileformats.archiveteam.org/wiki/IGB)
- Makers: [Wikipedia: Vicarious Visions](https://en.wikipedia.org/wiki/Vicarious_Visions)
