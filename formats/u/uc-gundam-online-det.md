---
id: uc-gundam-online-det
name: "UC Gundam Online model (DET)"
also_known_as: ["UniversalCentury.net Gundam Online DET"]
kinds: ["3D model or scene"]
extensions: ["det"]
mime_types: []
platforms: ["Windows"]
developers: ["Dimps"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game"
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

# UC Gundam Online model (DET)

Models of the Japanese online game UniversalCentury.net Gundam Online. One file holds corners, triangles, scripts and shaders for the graphics card, materials, names of textures and a tree of frames with bones.

## How to recognise it

The first 2 bytes are the version: 2, 3 or 4. Later blocks start with a kind of 2 bytes and the letters `XR`, stored with the low byte first as the number 0x5258.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the meshes with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_UCGundamOnline_det.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_UCGundamOnline_det.py)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the game. The [site of the game](https://web.archive.org/web/20061231194252/http://www.universalcentury.net:80/) is in the Web Archive, but no download of the program was found in the pages that were opened. The game closed in 2007.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes and the low byte first, unless stated. Most names have 2 bytes for each letter (UTF-16), with the number of letters before them.

### Header

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version: 2, 3 or 4 |
| 2 | 2 | not known |
| 4 | 4 | two numbers of 2 bytes, not known |
| 8 | 4 | not known |
| 12 | 4 | number of corner blocks |
| 16 | 4 | number of index blocks |
| 20 | 4 | number of script blocks |
| 24 | 4 | number of shader blocks, plus 1 |
| 28 | 8 | not known |
| 36 | 4 | number of material blocks |
| 40 | 4 | number of texture blocks |

In version 4 one more number follows. Then come 48 bytes that are not known, and the blocks in the order of the header.

### Corner block and index block

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the block |
| 2 | 6 | three numbers of 2 bytes |
| 8 | 4 | kind |
| 12 | 4 | size |
| 16 | 4 | size of one entry |
| 20 | 4 | number of entries |
| 24 | 12 | not known |

The entries follow. Corner numbers have 2 bytes. There are three kinds of corner:

| Size of a corner | Position | Normal | Texture coordinates |
|---|---|---|---|
| 32 | 0 | 12 | 24 |
| 40 | 0 | 20 | 32 |
| 48 | 0 | 28 | 40 |

### Materials and textures

Both start with 8 bytes and a name. A material goes on with 18 floating-point numbers, in version 4 with 50. A texture goes on with 24 bytes, in version 4 with 44.

### Frames and meshes

After the textures come the root of the tree, the number of meshes, of frames and of bones, and then these. There are four kinds of mesh and frame: 2, 3, 6 and 7. A mesh consists of parts; each part has the number of its material, the first triangle, the number of triangles, the place in the list of corner numbers, the first corner and the number of corners. After the parts the mesh names its corner block and its index block by their place in the file, starting at 0. A mesh of kind 7 has a matrix of 64 bytes.

## Open questions and notes

- The plug-in finds the end of a script by looking for the next `XR`, so the layout of scripts isn't known.
- No second description was found by a web search, a search of the repositories on GitHub and in the topics of the old XeNTaX forum.

## Sources

- Date: <https://www.animenewsnetwork.com/news/2007-06-18/gundam-online-role-playing-game-to-close-at-year%27s-end>
- [Siliconera about the game and its developer](https://www.siliconera.com/?p=1526)
- [`fmt_UCGundamOnline_det.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_UCGundamOnline_det.py)
