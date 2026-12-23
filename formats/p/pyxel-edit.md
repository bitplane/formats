---
id: pyxel-edit
name: "Pyxel Edit"
also_known_as: []
kinds: ["animation"]
extensions: ["pyxel"]
mime_types: []
platforms: []
developers: ["Danik"]
first_released: "~2012"
date_basis: "unsourced estimate"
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

# Pyxel Edit

The document format of Pyxel Edit, a program for drawing pixel art, game tiles and animations.

## How to recognise it

A ZIP file, beginning `PK`, with `docData.json` inside.

## Versions and variants

The file holds the program's version number. An example from 2014 says 0.3.106. The Rust library supports 0.4.8.

## What opens it

| Program | What it does |
|---|---|
| pyxel (Rust) and pyxel-edit-cli | pyxel reads documents of version 0.4.8; pyxel-edit-cli saves the tiles as pictures, but does not handle flipped or turned tiles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Post by the program's author describing the format](https://pyxeledit.com/forum/thread/154-pyxel-format-documentation.html), 24 April 2014
- [pyxel, a Rust library](https://docs.rs/pyxel/latest/pyxel/)

## Samples

None recorded yet.

## Original software

- [Pyxel Edit](https://pyxeledit.com/); writes the format

## Related formats

None known.

## Technical specification

A ZIP file. `docData.json` describes the canvas, layers, tiles, palette and animations. Each layer and each tile is a PNG picture named `layerN.png` or `tileN.png`. A layer can also place tiles, turned or flipped.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/drhayes/pyxel-edit-cli>
- <https://pyxeledit.com/forum/thread/154-pyxel-format-documentation.html>
- <https://docs.rs/pyxel/latest/pyxel/>
