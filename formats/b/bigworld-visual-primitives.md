---
id: bigworld-visual-primitives
name: "BigWorld model in World of Tanks (VISUAL, PRIMITIVES)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["visual", "visual_processed", "primitives", "primitives_processed"]
mime_types: []
platforms: ["Windows"]
developers: ["BigWorld"]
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
needs: ["date", "samples"]
---

# BigWorld model in World of Tanks (VISUAL, PRIMITIVES)

A model of the game World of Tanks in two files. The `.visual` file holds the scene, the materials and the names of the textures; the `.primitives` file holds the points and triangles. Both are needed.

## How to recognise it

A `.visual` file is plain XML or packed XML; the packed kind starts with the bytes `45 4E A1 62`. A `.primitives_processed` file has its table of contents at the end.

## Versions and variants

- World of Tanks 0.9.12 and later uses the endings `.visual_processed` and `.primitives_processed`

## What opens it

| Program | What it does |
|---|---|
| [wot-model-converter](https://github.com/SkaceKamen/wot-model-converter/tree/79abff5c376ad76f442d2259c0980cfacbeb1187) (Python, source on GitHub) | turns a model into OBJ |
| [TankExporter](https://github.com/mikeoverbay/TankExporter/tree/699f13532c1a0ed5f3ae838fc71c47e46d2fb427) (Visual Basic, source on GitHub) | reads the parts of the tanks |

## Documentation

- [README](https://github.com/SkaceKamen/wot-model-converter/blob/79abff5c376ad76f442d2259c0980cfacbeb1187/README.md) of wot-model-converter
- [XmlUnpacker.py](https://github.com/SkaceKamen/wot-model-converter/blob/79abff5c376ad76f442d2259c0980cfacbeb1187/wot/XmlUnpacker.py): the packed XML
- [WoT Model File Format Reference](https://github.com/mikeoverbay/TankExporter/blob/699f13532c1a0ed5f3ae838fc71c47e46d2fb427/primitives_processed_format.md): both files, worked out from the reader of TankExporter

## Samples

None recorded yet.

## Original software

- [World of Tanks](https://worldoftanks.eu/en/game/download/), the game itself, free from the maker; and [copies from 2017 and 2018](https://archive.org/details/Ephemeral_Software_Collection_World_of_Tanks_2017-2018) at the Internet Archive (33 GB). Neither was opened for this page

## Related formats

None known.

## Technical specification

Packed XML: after the mark and one more byte comes a list of names, each ended by a zero. An element has a 16-bit number of children and a 32-bit value whose lowest 28 bits say where its data end and whose highest 4 bits give the type: 0 element, 1 text, 2 whole number, 3 floating point, 4 true or false, 5 base64.

`.primitives_processed`, little-endian: a 4-byte tag, then the sections, each filled up to a multiple of 4 bytes, then the table of sections. The last 4 bytes of the file say how far before them the table starts. Each entry has the size of the section (32 bits), 16 unused bytes, the length of the name (32 bits) and the name, filled up to a multiple of 4.

Sections are called for example `hull_Shape.vertices` and `hull_Shape.indices`. A vertex section starts with 64 bytes of text that name its layout, such as `xyznuv` or `BPVTxyznuvtb`.

## Open questions and notes

- Whether other games on the BigWorld engine have the same files was not checked.

## Sources

- Date: no source
- [README](https://github.com/SkaceKamen/wot-model-converter/blob/79abff5c376ad76f442d2259c0980cfacbeb1187/README.md)
- [XmlUnpacker.py](https://github.com/SkaceKamen/wot-model-converter/blob/79abff5c376ad76f442d2259c0980cfacbeb1187/wot/XmlUnpacker.py)
- [WoT Model File Format Reference](https://github.com/mikeoverbay/TankExporter/blob/699f13532c1a0ed5f3ae838fc71c47e46d2fb427/primitives_processed_format.md)
