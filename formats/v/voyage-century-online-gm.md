---
id: voyage-century-online-gm
name: "Voyage Century Online model (GM)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["gm"]
mime_types: []
platforms: ["Windows"]
developers: ["Snail Games"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Voyage Century Online model (GM)

Models of the Chinese online game Voyage Century Online, which is about seafaring.

## How to recognise it

The file starts with the text `50.1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_VoyageCenturyOnline_gm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_VoyageCenturyOnline_gm.py)
- Forum topic from 2012: [Voyage Century online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Voyage%20Century%20online_8210.md)

## Samples

None recorded yet.

## Original software

- [Voyage Century Online 0.156](https://archive.org/details/vc_setup_0.156), Windows, installer of the game (2,406,249,648 bytes)

## Related formats

None known.

## Technical specification

Numbers have 4 bytes and the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `50.1` |
| 4 | 4 | kind of model, 0 or 2 |
| 8 | 4 | not known |
| 12 | 4 | number of texts |
| 16 | 4 | number of entries of a list |
| 20 | 4 | number of materials |
| 24 | 4 | not known |
| 28 | 4 | number of matrices or bones |
| 32 | 4 | number of triangle groups |
| 36 | 4 | number of all corner numbers |
| 40 | 4 | not known |
| 44 | 28 | seven floating-point numbers |

Then follow:

| Part | Size |
|---|---|
| texts | each ends with a zero byte |
| one number for each text | 4 each |
| the list | 4 each |
| materials | 56 each |
| matrices or bones | 108 each |
| triangle groups | 104 each |
| corner numbers | 2 each, group after group |
| kind of corner | 4 |
| size of all corners in bytes | 4 |
| corners | see below |

| Kind of corner | Size | Position | Normal | Texture coordinates |
|---|---|---|---|---|
| 0 | 36 | 0 | 12 | 28 |
| 1 | 44 | 0 | 12 | 28 |
| 4 | 44 | 0 | 20 | 36 |
| 5 | 52 | 0 | 20 | 36 |

A triangle group has the number of its triangles at byte 32.

## Open questions and notes

- The description in the topic has three floating-point numbers in the header, the plug-in of the same author seven.
- Some triangles have their corners in the opposite order, so parts of a model look inside out.

## Sources

- Date: <https://en.wikipedia.org/wiki/Voyage_Century_Online>
- [`fmt_VoyageCenturyOnline_gm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_VoyageCenturyOnline_gm.py)
- [Voyage Century online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Voyage%20Century%20online_8210.md)
