---
id: kimi-ga-yobu-lfx
name: "Kimi ga Yobu model (LFX)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["lfx"]
mime_types: []
platforms: ["Windows"]
developers: ["Leaf"]
first_released: "<=2008"
date_basis: "sourced limit: the release of the game, 26 December 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Kimi ga Yobu model (LFX)

Models of a Japanese game that the plug-in calls Kimi ga Yobu: meshes with polygons, materials and bones.

## How to recognise it

The file begins with the letters `LFX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_KimiGaYobu_lfx.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_KimiGaYobu_lfx.py)

## Samples

None recorded yet.

## Original software

Not found. The game is [Kimi ga Yobu, Megiddo no Oka de](https://rpggamers.com/game/kimi-ga-yobu-megiddo-no-oka-de-voices-from-har-megiddo), Windows, by Leaf, published by Aquaplus. archive.org has only [a correction for it](https://archive.org/details/megiddo-crash-fix), and the maker's site shows automatic readers no more than a question about age (on 28 December 2026).

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file has materials, meshes and bones.

**Header:** `LFX`, the kind (1 byte), 2 unknown bytes, number of materials (1 byte), an unknown byte, and a number of 2 bytes. The plug-in goes on at the place in the file that this number gives. The kind 1 has one mesh, after 51 more bytes. The kind 0x81 has a row of objects after 9 more bytes: 2 bytes, a name of 40 bytes, 2 bytes, and a mesh or a bone. The plug-in stops with other kinds. The plug-in can read the materials but no longer does so; a remark in it says that they stand in this skipped data and that 73 bytes follow them.

**Material:** 19 floating-point numbers, number of textures (1 byte), name of 40 bytes, the names of the textures of 28 bytes each, 48 unknown bytes.

**Mesh:** a 16-bit number; number of points (16 bits) and the points; number of normals (16 bits) and the normals; number of texture coordinates (16 bits) and those. Points and normals have 3 floating-point numbers, texture coordinates 2. Two more lists follow whose use is not known, each with a 16-bit number in front: entries of 4 bytes, one single byte, then entries of 24 bytes. After 2 bytes, 16 floating-point numbers and 58 bytes come the number of groups (16 bits), a length (4 bytes) and the groups of polygons. A group has the number of its material, an unknown number and the number of its polygons, 16 bits each.

A **polygon** has 26 bytes, 13 numbers of 16 bits: the number of its corners (up to four), then up to four sets for the corners. In such a set the first number is the point and the third the normal. The plug-in doesn't use the other two; one of them should be the texture coordinates.

## Open questions and notes

- The plug-in reads the bones without using them.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date, maker: [the game at RPG Gamers](https://rpggamers.com/game/kimi-ga-yobu-megiddo-no-oka-de-voices-from-har-megiddo)
- [`fmt_KimiGaYobu_lfx.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_KimiGaYobu_lfx.py)
