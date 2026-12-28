---
id: valkyrie-sky-model
name: "Valkyrie Sky model (XML)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["xml"]
mime_types: []
platforms: ["Windows"]
developers: ["Yolim Communication"]
first_released: "<=2010"
date_basis: "sourced limit: the year in which the regular service began in Japan"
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

# Valkyrie Sky model (XML)

Models of the Korean shooting game Valkyrie Sky. The ending is misleading: the files hold binary data and have nothing to do with XML.

## How to recognise it

A real XML file starts with `<`; these don't. There are names in fields of 80 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the mesh with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_ValkyrieSky_xml.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ValkyrieSky_xml.py)
- Forum topic from 2011: [Valkyrie Sky](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Valkyrie%20Sky_7038.md)

## Samples

- [`Valkyrie Sky.rar`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/4527_Valkyrie%20Sky.rar) (197,169 bytes), attached to the [post that describes the format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Valkyrie%20Sky_7038.md). The post doesn't say what the archive holds

## Original software

Not found. archive.org was searched for the game. The Web Archive gave no copy of valkyriesky.co.kr or valkyriesky.jp. The game closed before July 2011.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes and the low byte first. Names stand in fields of 80 bytes.

| Size | Meaning |
|---|---|
| 80 | text at the start |
| 16 | four numbers, not known |
| 4 | number of sections, s |
| 16 | four numbers, not known |
| s × 80 | names of the sections |
| … | floating-point numbers, the name of the texture and names of properties, with long runs of bytes that are not known |
| 4 | kind of the mesh, 1 or 2 |
| 184 | not known |
| 32 | eight numbers, among them the number of positions, normals, texture coordinates and triangles |

The lists follow:

| Entry | Content |
|---|---|
| 12 | position |
| 12 | normal |
| 8 | texture coordinates |
| 16 | triangle: a number that is 1, then three corner numbers |
| 12 | the same triangle's numbers of texture coordinates |

## Open questions and notes

- Positions and texture coordinates have corner numbers of their own. The plug-in reads only the first, so its texture sits wrong where they differ.
- The plug-in and the topic don't agree when an extra number follows the names of the sections: with exactly one section, or with more than two.

## Sources

- Date: <https://www.4gamer.net/games/042/G004216/20100223038/>
- [`fmt_ValkyrieSky_xml.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ValkyrieSky_xml.py)
- [Valkyrie Sky](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Valkyrie%20Sky_7038.md)
