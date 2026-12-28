---
id: ego-pssg
name: "PSSG (EGO engine)"
also_known_as: []
kinds: ["texture", "3D model or scene"]
extensions: ["pssg"]
mime_types: []
platforms: ["Windows"]
developers: ["Codemasters"]
first_released: "<=2011"
date_basis: "sourced limit: the [disc of DiRT 3](https://archive.org/details/dirt-3_MDIR3CDEU00) is of May 2011"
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

# PSSG (EGO engine)

Textures and models in the racing games of Codemasters with the EGO engine, such as DiRT 3. A file is a tree of named nodes. Textures are one kind of node, and many files hold nothing else.

## How to recognise it

The file starts with `PSSG`. The same data can also be an XML text whose outermost element is `PSSGFILE`, and both forms can be packed with gzip.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Ego PSSG Editor](https://p2t5r.itch.io/ego-pssg-editor) | shows the tree, and takes out and replaces the textures as DDS files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`pssg.bt`](https://github.com/ptasev/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/010%20Templates/pssg.bt): the layout as a template for a hex editor
- [`PssgFile.cs`](https://github.com/ptasev/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoEngineLibrary/Graphics/Pssg/PssgFile.cs) and [`PssgTexture.cs`](https://github.com/ptasev/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoEngineLibrary/Graphics/Pssg/Elements/PssgTexture.cs), Ego Engine Modding
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html)

## Samples

None recorded yet.

## Original software

- [DiRT 3](https://archive.org/details/dirt-3_MDIR3CDEU00), Codemasters, May 2011, the disc for Windows

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the editor changes the textures to this format

## Technical specification

From the source code of Ego Engine Modding. All numbers are 32 bits, big-endian. A text is its length and then its letters.

The file starts with:

| Contents |
|---|
| `PSSG` |
| length of the file − 8 |
| number of kinds of attributes |
| number of kinds of nodes |
| for each kind of node: its number, its name (text), how many kinds of attributes it has, and for each of these its number and name (text) |

Then comes the outermost node. A node is:

| Contents |
|---|
| number of its kind |
| bytes from here to the end of the node |
| bytes used by the attributes |
| attributes, each with its number, the length of the value and the value |
| more nodes, or data |

Whether nodes or data follow depends on the kind. Data are in `TEXTUREIMAGE`, `TEXTUREMIPMAP`, `TEXTUREIMAGEBLOCKDATA`, `DATABLOCKDATA`, `INDEXSOURCEDATA`, `SHADERPROGRAMCODEBLOCK`, `TRANSFORM` and `BOUNDINGBOX`, among others.

**Textures.** A node `TEXTURE` has the attributes `width`, `height`, `depth`, `texelFormat` (a text), `numberMipMapLevels`, `automipmap`, `imageBlockCount`, `mipZeroAbsent`, and more for the filters, the edges and gamma. The pixels are in the nodes inside it:

| Node | Contents |
|---|---|
| `TEXTUREIMAGE` | the pixels of the largest size |
| `TEXTUREMIPMAP` | the pixels of a smaller size |
| `TEXTUREIMAGEBLOCK` | has the attributes `typename` and `size`, and a node `TEXTUREIMAGEBLOCKDATA` with the pixels |

A cube map is a node `CUBEMAPTEXTURE`.

## Open questions and notes

None recorded yet.

## Sources

- Date: the [disc of DiRT 3](https://archive.org/details/dirt-3_MDIR3CDEU00) is of May 2011
- [`pssg.bt`](https://github.com/ptasev/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/010%20Templates/pssg.bt)
- [`PssgFile.cs`](https://github.com/ptasev/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoEngineLibrary/Graphics/Pssg/PssgFile.cs)
- [`PssgTexture.cs`](https://github.com/ptasev/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoEngineLibrary/Graphics/Pssg/Elements/PssgTexture.cs)
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html)
