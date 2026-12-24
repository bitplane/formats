---
id: angelica-ski
name: "Angelica model with bones (SKI)"
also_known_as: ["Perfect World SKI", "Forsaken World SKI"]
kinds: ["3D model or scene"]
extensions: ["ski"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2011"
date_basis: "sourced limit: the year of Forsaken World; other games with this format may be older"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "original software"]
---

# Angelica model with bones (SKI)

Meshes of figures in games of the Chinese maker Perfect World, such as Forsaken World and Ether Saga Odyssey. The bones themselves are in another file; a SKI names them.

## How to recognise it

The file begins with the eight letters `MOXBIKSA`, which is "ASKIBXOM" read backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with a plug-in |
| ImHex, Hex Workshop | show the parts of a file with structure files for the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Structure files by ArcaneDisgea: [`ski.hexpat`](https://github.com/EtherSagaDB/data-structures/blob/d396b8434469e343bf9e7096889204189e61a6fa/imhex/ski.hexpat) for ImHex, [`pw_ski.hsl`](https://github.com/EtherSagaDB/data-structures/blob/d396b8434469e343bf9e7096889204189e61a6fa/hexworkshop/pw_ski.hsl) for Hex Workshop
- Plug-in for Noesis: [`fmt_ForsakenWorld_ski.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ForsakenWorld_ski.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [WTEX texture (Perfect World)](../p/perfect-world-wtex.md) is a texture format of the same maker

## Technical specification

Numbers have the low byte first. Texts have their length in front, 4 bytes; the plug-in reads them as Chinese text (GB 2312).

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `MOXBIKSA` |
| 8 | 4 | version or kind; the names of the bones are stored if it is 9 |
| 12 | 4, 4, 4, 4 | number of meshes of four sorts: 1 moved by bones, 2 fixed, 3 and 4 not known |
|  | 4 | number of textures |
|  | 4 | number of materials |
|  | 4 | number of bones |
|  | 4 | not known |
|  | 4 | a mask, seen as 41 or 43 |
|  | 60 | zero |

Then follow:

1. the names of the bones;
2. the names of the textures;
3. the materials, 80 bytes each: the text `MATERIAL: ` and a zero byte, four groups of 4 floating-point numbers, perhaps colours, one more floating-point number (10 or 20 were seen), and a byte that is 1 for clothes;
4. the meshes, sort by sort.

A mesh has its name, the number of its texture and of its material, in the second sort 4 more bytes, the number of corner points, the number of indices, the corner points, and the indices (2 bytes each, three for a triangle).

| Corner point | Content |
|---|---|
| 48 bytes: moved by bones | position, 3 weights, 4 bytes with the bones, normal, texture coordinates |
| 32 bytes: fixed | position, normal, texture coordinates |

## Open questions and notes

- The structure files give the third and the fourth sort the same corner points as the first. The plug-in reads only one of the first two sorts.
- The number of bytes of a material adds up to 80 in both descriptions.

## Sources

- Date: <https://en.wikipedia.org/wiki/Forsaken_World>
- [`ski.hexpat`](https://github.com/EtherSagaDB/data-structures/blob/d396b8434469e343bf9e7096889204189e61a6fa/imhex/ski.hexpat)
- [`pw_ski.hsl`](https://github.com/EtherSagaDB/data-structures/blob/d396b8434469e343bf9e7096889204189e61a6fa/hexworkshop/pw_ski.hsl)
- [`fmt_ForsakenWorld_ski.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ForsakenWorld_ski.py)
