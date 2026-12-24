---
id: dokapon-fnt
name: "Dokapon font (FNT)"
also_known_as: ["Quarter.fnt"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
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
needs: ["date", "samples", "specification"]
---

# Dokapon font (FNT)

The letters of the game Dokapon: Sword of Fury. The file is an ordinary PNG picture with all letters in a grid, sometimes compressed, sometimes with more data behind it.

## How to recognise it

Either the usual beginning of a PNG file, `89 50 4E 47 0D 0A 1A 0A`, or the letters `LZ77` if the file is compressed.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Dokapon! Sword of Fury Modding Tools](https://github.com/DiNaSoR/dokaponsof) (Windows, partly written with an AI helper) | saves the picture as PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Dokapon tools, [Font Files](https://dinasor.github.io/dokaponsof/docs/tools/font-extractor)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MPD cell map (Dokapon! Sword of Fury)](../d/dokapon-mpd.md), [SPRANM sprite animation (Dokapon! Sword of Fury)](../d/dokapon-spranm.md): pictures of the same game, where the compression is described
- [PNG](../p/png.md)

## Technical specification

After the compression is undone, the file is a PNG picture from its first byte to the end of its last block, `IEND`. The bytes after that belong to the game. What they mean isn't known.

The picture is grey or has colours with transparency (RGBA). Each letter has a cell of fixed size, and the game finds the cell by the code of the letter.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Dokapon tools, Font Files](https://dinasor.github.io/dokaponsof/docs/tools/font-extractor)
