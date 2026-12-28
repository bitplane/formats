---
id: xbin-xtexture
name: "xTexture (Cloud Nine, DK Online)"
also_known_as: ["XTEX"]
kinds: ["texture"]
extensions: ["xtex"]
mime_types: []
platforms: ["Windows"]
developers: []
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
needs: ["date", "developer", "samples", "original software"]
---

# xTexture (Cloud Nine, DK Online)

A texture with blocks of DXT from the online games Cloud Nine and DK Online. The frame, `xbin`, is made for data of any kind and has the name of the kind at the start.

## How to recognise it

Begins with the text `xbin` and the bytes 0D 0A.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_CloudNine_xtex.py) (Windows) | shows and converts the texture with a plugin for each game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin for Cloud Nine](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_CloudNine_xtex.py)
- [Noesis plugin for DK Online](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_DKOnline_xtex.py)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for the names of the games: Cloud Nine and DK Online. No site of the maker is known.

## Related formats

- [XGEOM and XSKIN](../x/xbin-xgeom-xskin.md): models kept in the same kind of file

## Technical specification

Numbers have the low byte first.

| Cloud Nine | DK Online |
|---|---|
| `xbin` and 0D 0A | the same |
| kind, 2 bytes: 25392, 25667 or 4669 | version, 4 bytes: 3328 |
| 4 bytes, not known | 6 bytes, not known |
| the text `xTexture`, ending with a zero | a name, ending with a zero |
| | 20 bytes, not known |
| height, width (4 bytes each) | height, width (4 bytes each) |
| | 4 bytes, zero |
| `DXT1`, `DXT3`, `DXT5` or something else | `DXT1`, `DXT3` or `DXT5` |
| number of mipmaps, 4 bytes | number of mipmaps, 4 bytes |
| 4 bytes, not known. In kinds 25392 and 25667 there are 8 more | |
| the picture data up to the end of the file | the same |

If Cloud Nine has no `DXT` text, the plugin takes the data as pixels of red, green, blue and alpha.

## Open questions and notes

- Both plugins are by the same author. No reader by anyone else was found.

## Sources

- Date: no source
- [Noesis plugin for Cloud Nine](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_CloudNine_xtex.py)
- [Noesis plugin for DK Online](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_DKOnline_xtex.py)
