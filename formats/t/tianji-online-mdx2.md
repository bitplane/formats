---
id: tianji-online-mdx2
name: "Tianji Online model (MDX2)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mdx2"]
mime_types: []
platforms: ["Windows"]
developers: ["Dukou Network"]
first_released: "<=2007"
date_basis: "sourced limit: a file of the game was described in a forum in November 2007"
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

# Tianji Online model (MDX2)

Models of the Chinese online game Tianji Online (天机online). The game was announced under this name in 2005 by Dukou Network in Hangzhou, which had taken over an older project of another company. The file is a chain of named blocks, like the models of Warcraft III, but the blocks are different.

## How to recognise it

The first 8 bytes are `vers` and the number 4: the size of the first block.

## Versions and variants

Files of a later kind hold the textures themselves, as PNG. The older ones only name them.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the meshes with a plug-in |
| 3D Object Converter | from version 10.010 it opens both kinds and saves the PNG textures, according to its author in the topic of 2023 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_TianjiOnline_mdx2.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TianjiOnline_mdx2.py)
- Forum topic from 2007 with an independent description of the mesh: [Tianji model file](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Tianji%20model%20file%20%5E%5E_2839.md)
- Forum topic from 2023: [Tianji online mdx2](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Tianji%20online%20mdx2_26737.md)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the game. A page of 17173 about the game (Web Archive, October 2007) has no download, and no address of a site of the maker was found.

## Related formats

- [Warcraft III model (MDX, MDL)](../w/warcraft-3-mdx-mdl.md): also built from blocks with names of four letters

## Technical specification

Numbers have 4 bytes and the low byte first. Each block has a name of four letters, its size, and its data.

| Block | Content |
|---|---|
| `vers` | version |
| `texs` | number of textures, then their names in 260 bytes each |
| `mtls` | holds the materials |
| `matl` | one material |
| `lays` | a layer of a material: three numbers not known, number of the texture, a floating-point number |
| `geom` | holds the meshes |
| `chks` | one mesh |

A mesh has:

| Size | Meaning |
|---|---|
| 4 | number of corners, n |
| 4 | number of triangles, t |
| 4 | number of the material; −1 for none |
| n × 12 | positions |
| n × 12 | normals |
| n × 8 | texture coordinates |
| n × 1 | one bone number for each corner |
| t × 6 | three corner numbers of 2 bytes for each triangle |

## Open questions and notes

- The two descriptions differ in the size of the bone number: 1 byte in the plug-in, which skips it, and 4 bytes in the topic of 2007.
- The plug-in exchanges y and z and turns round the order of the corners.
- The plug-in changes `bmp` to `dds` in the names of the textures.

## Sources

- [News of 31 August 2005 about the game's new name](https://news.17173.com/content/2005-8-31/n901_817818.html)
- [`fmt_TianjiOnline_mdx2.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TianjiOnline_mdx2.py)
- [Tianji model file](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Tianji%20model%20file%20%5E%5E_2839.md)
- [Tianji online mdx2](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Tianji%20online%20mdx2_26737.md)
