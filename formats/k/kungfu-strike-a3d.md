---
id: kungfu-strike-a3d
name: "KungFu Strike model (A3D)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["a3d"]
mime_types: []
platforms: ["Windows"]
developers: ["Qooc Software"]
first_released: "<=2012"
date_basis: "sourced limit: the release of the game, 24 July 2012"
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

# KungFu Strike model (A3D)

Models of the game that the plug-in calls Kungfu Strike. Two other formats use the same ending: Alternativa3D and Tanki Online.

## How to recognise it

The file begins with `A3D` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the meshes with a plug-in, without materials and bones |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_KungfuStrike_a3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_KungfuStrike_a3d.py)

## Samples

None recorded yet.

## Original software

- [Kung Fu Strike - The Warrior's Rise](https://store.steampowered.com/app/212030), Windows, at Steam, 2012
- [KungFu Strike Demo](https://store.steampowered.com/app/214710), Windows, free trial at Steam

Neither was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes.

1. `A3D` and a zero byte, a number, the number of meshes.
2. 60 unknown bytes for each mesh, a number, the names of the meshes.
3. The meshes. Each has two numbers, the number of corner points, the number of indices, the indices (2 bytes each, three for a triangle), and the number of its sections.
4. A section has its kind, a number, its length in bytes and the data. Kind 2 holds the positions, 3 floating-point numbers for a point. The kinds 1, 3 and 4 are stepped over.
5. After the sections a number and three lists, each with its count: entries of 68 bytes, of 8 bytes and of 1 byte.

## Open questions and notes

- The plug-in tests only one and two meshes; for other counts the size of the block after the header is a guess from these two.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date, maker: [Kung Fu Strike at Steam](https://store.steampowered.com/app/212030)
- [`fmt_KungfuStrike_a3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_KungfuStrike_a3d.py)
