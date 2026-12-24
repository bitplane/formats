---
id: arcania-bakedgeom
name: "Arcania: Gothic 4 static model (BAKEDGEOM)"
also_known_as: ["Gothic 4 model"]
kinds: ["3D model or scene"]
extensions: ["bakedgeom"]
mime_types: []
platforms: ["Windows"]
developers: ["Spellbound Entertainment"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Arcania: Gothic 4 static model (BAKEDGEOM)

Objects without movement from the role-playing game Arcania: Gothic 4.

## How to recognise it

A zero byte, the number 1 (4 bytes), then the text `IkiResourceBakedStaticGeometry` with its length in front.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_Gothic4_bakedgeom.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Gothic4_bakedgeom.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes. Texts have their length in front, 4 bytes.

1. A zero byte, the number 1, the text `IkiResourceBakedStaticGeometry`.
2. A number; the number of parts. For each part four numbers: not known, first index, number of indices, material.
3. The number of materials. For each: a number, two texts, the file names of the textures for colour, normals and gloss, and a floating-point number.
4. Two bytes, a number, the text `IkiResourceBakedMesh`.
5. 260 bytes, not known.
6. The kind of the corner points, number of corner points, number of indices, 5 unknown numbers.
7. The corner points. Kind 1 has 36 bytes with the texture coordinates at byte 28, kind 9 has 32 bytes with them at byte 24. Position and normal come first in both, 3 floating-point numbers each.
8. The indices, 2 bytes each, three for a triangle.

The plug-in puts the third axis in the place of the second and turns one of them round, so in the file z probably points up. Its author wrote a question mark there.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Arcania:_Gothic_4>
- [`fmt_Gothic4_bakedgeom.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Gothic4_bakedgeom.py)
