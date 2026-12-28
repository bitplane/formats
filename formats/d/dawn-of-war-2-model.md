---
id: dawn-of-war-2-model
name: "Dawn of War II model (MODEL)"
also_known_as: ["Relic Chunky model"]
kinds: ["3D model or scene"]
extensions: ["model"]
mime_types: []
platforms: ["Windows"]
developers: ["Relic Entertainment"]
first_released: "<=2009"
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

# Dawn of War II model (MODEL)

Model of the strategy game Dawn of War II. It is a "Relic Chunky" file, a container of nested blocks that Relic's games use for many things. Only the materials have been described so far; how the mesh is stored is not known from anything opened for this page.

## How to recognise it

The file begins with the text `Relic Chunky`. The same text begins other files of Relic's games, such as [Relic RRTEX texture](../r/relic-rrtex.md) and [Relic RGT / RSH](../r/relic-rgt-rsh.md). In a model there is a block named `MODL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | a plug-in reads the blocks and the materials, but was left unfinished and shows no mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis, in a folder of unfinished work: [`fmt_DOW2_model.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/Not%20Finished%20Or%20Tested/fmt_DOW2_model.py)

## Samples

None recorded yet.

## Original software

- [Warhammer 40,000: Dawn of War II](https://archive.org/details/warhammer-40000-dawn-of-war-ii-2009-games-workshop-thq-havok-relic-dvd), Relic and THQ, 2009, the DVD, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

Low byte first. The blocks begin at byte 36. A block that holds others has the letters `FOLD`, one that holds data `DATA`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FOLD` or `DATA` |
| 4 | 4 | name of the block, four letters |
| 8 | 4 | version |
| 12 | 4 | length of the data |
| 16 | 8 | not known |

A text can follow the head; [Relic RRTEX texture](../r/relic-rrtex.md) describes the same head and its length of text.

| Block | Holds |
|---|---|
| `FOLD` `MODL` | the whole model |
| `FOLD` `MTRL` | a material |
| `FOLD` `MESH` | a mesh, not described |
| `DATA` `MRKS` | markers, not described |

A material has one block `INFO` and 21 blocks `VAR `, each one named setting:

| Settings | Values |
|---|---|
| `diffuseTex`, `specularTex`, `normalMap`, `glossTex`, `emissiveTex`, `occlusionTex`, `teamTex`, `dirtTex`, `badge1Tex`, `badge2Tex` | name of a texture |
| `badge1MatrixRow1Row2`, `badge2MatrixRow1Row2`, `badge1Translate`, `badge2Translate` | 4 floats |
| `uOffset`, `vOffset`, `emissiveMultiplier`, `dirtVisibility` | a float |
| `unitOcclusionFlag`, `bHighlight` | a whole number |
| `World` | matrix of 16 floats |

## Open questions and notes

- Tools for the models of the first Dawn of War exist (a [Blender add-on](https://github.com/amorgun/blender_dow), not opened); whether the second game stores meshes in the same way is not known.
- A web search and a search of the repositories on GitHub in December 2026 found no other reader for models of the second game.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dawn_of_War_II>
- [`fmt_DOW2_model.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/Not%20Finished%20Or%20Tested/fmt_DOW2_model.py)
