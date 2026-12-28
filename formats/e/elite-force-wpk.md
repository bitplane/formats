---
id: elite-force-wpk
name: "Elite Force model (WPK)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["wpk"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "original software", "date", "specification"]
---

# Elite Force model (WPK)

Models of a game that the plug-in calls Elite Force. A file holds other data before the meshes; how to find the meshes is not known.

## How to recognise it

The plug-in expects 4 bytes at the start, in small letters `apgw`. Each mesh begins with `MSD0` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | a plug-in reads one sample file only, because the place of the meshes is fixed in it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_EliteForce_wpk.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_EliteForce_wpk.py)

## Samples

None recorded yet.

## Original software

The game was not found. A [thread at XeNTaX](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/MMOFPS%20Elite%20Force%20Model%20Format_9704.md) calls it an online shooting game from China and Taiwan. The items of the Internet Archive were searched by title, and a web search was made.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes, if nothing else is said.

The file starts with the mark, 4 numbers, 4 floating-point numbers, the name of the model (length in 2 bytes), a length, a number, and a block of that length.

**Mesh:** `MSD0` and a zero byte, 4 numbers, a 16-bit number, the box (6 floating-point numbers), then lists with their count in front:

1. materials: a list of numbers, the name of an effect file, its settings (name, number of bytes, floating-point numbers), and the textures (kind and name);
2. indices, 2 bytes each, three for a triangle;
3. a list of numbers;
4. points, 12 bytes each;
5. texture coordinates, 8 bytes each;
6. normals, 12 bytes each;
7. entries of 16 bytes;
8. two numbers without a count, then the names of the bones;
9. entries of 20 bytes.

## Open questions and notes

- The weights are probably in the last lists. The plug-in steps over them.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- [`fmt_EliteForce_wpk.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_EliteForce_wpk.py)
