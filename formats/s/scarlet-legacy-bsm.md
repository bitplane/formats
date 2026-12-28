---
id: scarlet-legacy-bsm
name: "Scarlet Legacy model (BSM)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["bsm"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2012"
date_basis: "sourced limit: the date in the plug-in for Noesis, \"Updated Jun 20, 2012\""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "original software"]
---

# Scarlet Legacy model (BSM)

Models of the online game Scarlet Legacy. The file is packed with zlib; inside are meshes in several levels of detail.

## How to recognise it

The plug-in accepts a file that begins with `UJV` or has the byte 1 at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows models with a plug-in; it takes only meshes with `lod01` in the name |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_scarletLegacy_bsm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_scarletLegacy_bsm.py)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched, titles and full text, without a result. The name scarletlegacy.com belonged to another site in 2008 and 2009, so no address of the maker is known.

## Related formats

- [Scarlet Legacy texture](../s/scarlet-legacy-pkt.md) is another file format of the same game.

## Technical specification

Low byte first, numbers of 4 bytes unless something else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | head, not known |
| 64 | 4 | size of the packed data |
| 68 | variable | data packed with zlib |

The last four bytes of the file give the size after unpacking.

The unpacked data begins with an unknown number and the number of meshes. Names have their length in front. Each mesh:

| Size | Meaning |
|---|---|
| 1 | not known |
| variable | name |
| 4 | kind |
| 4 | not known |
| 81 or 98 | not known: 81 bytes for kind 5, 98 for kind 6 |
| 4 | number of corner points |
| 4 | size of a corner point |
| 1 | not known |
| variable | corner points |
| 4 | number of indices |
| 4 | size of an index |
| 1 | not known |
| 2 each | indices, three for each triangle, counted from 0 |
| 4 | not known |
| 24 | six floating-point numbers |
| 4 | number of bones |
| variable | names of the bones |
| variable | a list of pairs of names with 7 bytes and 48 floating-point numbers each, not explained |
| variable | materials |

The materials begin with their number, two unknown numbers and two more for each material. If there is one material, its name follows; otherwise a count and the names. The texture has the name of the material with `_D` at the end.

In the corner point the plug-in takes the normal as three halves (floating-point numbers of 2 bytes) at offset 6 and the texture coordinates as two halves at offset 10.

## Open questions and notes

- The plug-in cannot be right in everything about the corner points: it takes the position as three 4-byte numbers at offset 0, which overlap the normal at 6, and the normal of 6 bytes overlaps the texture coordinates at 10. Positions of three halves would end at offset 6.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- [`fmt_scarletLegacy_bsm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_scarletLegacy_bsm.py)
