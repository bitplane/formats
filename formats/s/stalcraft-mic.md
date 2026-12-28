---
id: stalcraft-mic
name: "STALCRAFT MIC picture"
also_known_as: ["Media Image Container"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["mic"]
mime_types: []
platforms: ["Windows"]
developers: ["EXBO"]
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
needs: ["date", "samples", "documentation"]
---

# STALCRAFT MIC picture

A picture of the user interface of the online game STALCRAFT. It is a PNG file with another name in its first bytes.

## How to recognise it

The file starts with 89 4D 49 43 (`‰MIC`), where a PNG file has 89 50 4E 47 (`‰PNG`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| sc-file | program and library (Python); turns it into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sc-file, `mic/decoder.py`](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/mic/decoder.py) and [`consts.py`](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/consts.py): the reader and the signature
- [sc-file, "Formats"](https://sc-file.readthedocs.io/en/latest/formats.html): a list of the game's files, with a line on this one

## Samples

None recorded yet.

## Original software

- [STALCRAFT](https://store.steampowered.com/app/1818450/), now named STALZONE, Windows, free at Steam. Whether the present version still has these files is unproven

## Related formats

- [PNG](../p/png.md): what it is underneath
- [STALCRAFT texture (OL)](../s/stalcraft-ol.md): the textures of the same game

## Technical specification

Put the bytes 50 4E 47 in the place of 4D 49 43 at offset 1, and the file is a [PNG](../p/png.md) picture. All else stays as it is, so width and height are big-endian 32-bit numbers at offsets 16 and 20.

## Open questions and notes

- The documentation says that it is based on reverse engineering and may contain mistakes.
- The repository of sc-file has a file with instructions for AI helpers (`AGENTS.md`). None of the 300 latest commits is marked as written by one.
- `.texarr` files of the same game hold several textures as whole [DDS](../d/directdraw-surface.md) files: a big-endian 32-bit count, then for each a name (16-bit length and text), a 32-bit length and the file.
- One search of public code found no other reader.

## Sources

- Date: no source
- [sc-file, `TEXARR.bt`](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/templates/TEXARR.bt): the texture array
- [sc-file, `mic/decoder.py`](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/mic/decoder.py)
- [`consts.py`](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/consts.py)
- [sc-file, "Formats"](https://sc-file.readthedocs.io/en/latest/formats.html)
