---
id: dark-blood-prt
name: "Dark Blood model (PRT)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["prt"]
mime_types: []
platforms: ["Windows"]
developers: ["JCR Soft"]
first_released: "<=2011"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "date"]
---

# Dark Blood model (PRT)

Parts of figures from the online game Dark Blood.

## How to recognise it

Not known. The plug-in checks nothing.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_DarkBlood_prt.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DarkBlood_prt.py)

## Samples

None recorded yet.

## Original software

No copy of the game was found. The items of the Internet Archive were searched by title and maker. The site of the Korean version, darkblood.co.kr, no longer exists.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes. The file is written with short tags: the high half of a byte gives the kind, the low half a value. Texts have a byte with 128 plus their length in front.

The file begins with 2 bytes and a text that ends with a zero byte. Then come blocks, each opened by a byte: 1 stands for a mesh, 128 for the end. A mesh has:

1. 6 bytes, the number of corner points and the number of triangles;
2. the corner points, 32 bytes each: position, normal (3 floating-point numbers each), texture coordinates (2);
3. the indices, 2 bytes each, three for a triangle;
4. 4 bytes for each triangle, not known;
5. a tag with the number of groups, and for each group its material, first triangle, number of triangles and two unknown numbers;
6. the number of materials, a byte, 17 floating-point numbers for each material, a byte, and the names of the textures;
7. 12 unknown bytes for each triangle;
8. two numbers, the first with the number of bones that move the mesh. Each has a tag, a text, the number of its points, the points and their weights (4 bytes each, with a tag in front of either list) and a matrix.

The colour texture has a partner with `_dye` in its name.

## Open questions and notes

- That the last lists are bones with points and weights is a conclusion from their form. The plug-in steps over them without a name.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- [`fmt_DarkBlood_prt.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DarkBlood_prt.py)
- Date: [GameMeca](https://www.gamemeca.com/view.php?gid=93736), in Korean
