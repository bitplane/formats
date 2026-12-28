---
id: twelve-sky-2-model
name: "Twelve Sky model (SOBJECT, MOBJECT)"
also_known_as: ["Twelve Sky 2 TSMDL"]
kinds: ["3D model or scene"]
extensions: ["sobject", "mobject", "tsmdl"]
mime_types: []
platforms: ["Windows"]
developers: ["ALT1"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the second game; the forum topic says that the first game already had the same rigid models"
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

# Twelve Sky model (SOBJECT, MOBJECT)

Models of the Korean online games Twelve Sky and Twelve Sky 2. One file holds several models, each packed together with its texture. `SOBJECT` files hold meshes; `MOBJECT` files hold effects whose corners move.

## How to recognise it

There is no mark. A file starts with the number of models; packed data (zlib, usually `78 9C` or `78 DA`) begins at byte 16.

## Versions and variants

| Ending | Content |
|---|---|
| `.sobject` | packed meshes with weights |
| `.mobject` | packed effects with moving corners |
| `.tsmdl` | one unpacked model; the ending was chosen by the author of the plug-in |

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows rigid meshes with three plug-ins; of an effect only the points of one state |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_twelveSky2_sobject.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_twelveSky2_sobject.py), [`fmt_twelveSky2_mobject.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_twelveSky2_mobject.py) and [`fmt_TwelveSky2_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TwelveSky2_mdl.py)
- Forum topic of 2011 and 2012 with a script that unpacks the files and an independent description of the first game's models: [TwelveSky 2 Model Format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/TwelveSky%202%20Model%20Format_6965.md)
- Forum topic of 2014 about the effects: [TwelveSky2](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5BNoesis%5D%20TwelveSky2_12295.md)

## Samples

- [`P0030020012.7z`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/4523_P0030020012.7z) (34,019 bytes), attached to the [forum topic about the format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/TwelveSky%202%20Model%20Format_6965.md). The post speaks of taking the textures out of such a file, but doesn't say what the archive holds

## Original software

Not found. archive.org was searched for both games. The Web Archive has copies of the pages of [Aeria Games](https://web.archive.org/web/20100118155357/http://www.12sky2.aeriagames.com/), which ran Twelve Sky 2 in the West, but no saved installer was found.

## Related formats

- [Waren Story model (SOBJECT)](../w/waren-story-sobject.md): a later game of the same maker with the same ending, but another layout

## Technical specification

Numbers have the low byte first.

### The file

The number of models comes first (4 bytes). Each has:

| Size | Meaning |
|---|---|
| 4 | kind of the entry; usually 1 |
| 4 | size of the model when unpacked |
| 4 | packed size, p |
| p | model, packed with zlib |
| 4 | 0 if there is no texture |
| 4 | size of the texture when unpacked |
| 4 | packed size, q |
| q | texture as a [DDS](../d/directdraw-surface.md) file, packed with zlib |
| 8 | two numbers, not known |

If there is no texture, the plug-in for `.mobject` expects its two sizes to be missing too.

### Model

| Size | Meaning |
|---|---|
| 8 | kind of model and another number; see below |
| 4 | brightness of its own light |
| 32 | two colours, each four floating-point numbers |
| 76 | not known |
| 4 | number of matrices, m |
| 4 | number of corners, n |
| 4 | not known; the forum topic says the same number as n |
| 4 | number of triangles, t |

| Kind | What follows |
|---|---|
| 0, mesh | 40 bytes not known, n corners, n or m times 32 bytes, t triangles |
| 1, effect | corners, and for each of the m steps 64 bytes |

A corner has 32 bytes: position (12), normal (12), texture coordinates (8). A triangle has three corner numbers of 2 bytes. The 64 bytes of a step are a matrix of three rows and four columns and a sphere: its middle and its radius.

## Open questions and notes

- The readers differ about the 8 bytes at the start. The plug-in for `.tsmdl` takes the second number as the kind, the one for `.mobject` the first.
- After the corners of a mesh the plug-ins skip m times 32 bytes. What they mean is not known.
- The movements of figures are in `.motion` files. A topic of 2018 asks about them without an answer.
- An importer for Blender by Szkaradek123 was attached to the topics. It was not opened for this page.

## Sources

- Date: <https://mmohuts.com/review/twelve-sky>
- [`fmt_twelveSky2_sobject.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_twelveSky2_sobject.py)
- [`fmt_twelveSky2_mobject.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_twelveSky2_mobject.py)
- [`fmt_TwelveSky2_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TwelveSky2_mdl.py)
- [TwelveSky 2 Model Format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/TwelveSky%202%20Model%20Format_6965.md)
- [TwelveSky2](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5BNoesis%5D%20TwelveSky2_12295.md)
