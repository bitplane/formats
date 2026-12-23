---
id: ftex-independence-war-2
name: "FTEX (Independence War 2)"
also_known_as: []
kinds: ["texture"]
extensions: ["ftc", "ftu"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# FTEX (Independence War 2)

The texture format of the space game Independence War 2: Edge of Chaos. `.ftc` files are packed with DXT1, and `.ftu` files are plain.

## How to recognise it

Extension `.ftc` or `.ftu`. Files begin with `FTEX`.

## Versions and variants

| Kind | Pixels | Source |
|---|---|---|
| 0 | DXT1 | Pillow |
| 1 | plain, 24 bits per pixel | Pillow |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads files with one kind of pixels, which is all that its author has seen |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pillow: `FtexImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/main/src/PIL/FtexImagePlugin.py): has the makers' description, dated 16 October 2001

## Samples

None recorded yet.

## Original software

- Independence War 2: Edge of Chaos (2001), Windows game

## Related formats

None recorded yet.

## Technical specification

Little-endian. `FTEX`, a version, width, height, the number of sizes (mipmaps) and the number of kinds. Then, for each kind, its number and where it starts. Each size begins with its length in bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Independence_War_2:_Edge_of_Chaos>
- [Pillow: `FtexImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/main/src/PIL/FtexImagePlugin.py)
