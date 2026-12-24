---
id: ares-dxt
name: "Ares online texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dxt"]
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

# Ares online texture

A texture of the online game Ares: a name, the size and blocks of DXT.

## How to recognise it

There is no signature. After the name and two numbers stands the text `DXT1`, `DXT3` or `DXT5`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_ares_dxt.py) (Windows) | shows and converts the texture with a plugin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_ares_dxt.py): the only reader found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first. The file begins with a number, and a name follows that is 4 bytes longer than this number says. Then come width, height, the text with the format, the number of mipmaps and the picture data up to the end of the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_ares_dxt.py)
