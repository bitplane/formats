---
id: devil-may-cry-3-mod
name: "Devil May Cry 3 model (MOD, SCM)"
also_known_as: ["DMC3 MOD"]
kinds: ["3D model or scene"]
extensions: ["mod", "scm"]
mime_types: []
platforms: ["PlayStation 2", "Windows"]
developers: ["Capcom"]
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
needs: ["date", "samples"]
---

# Devil May Cry 3 model (MOD, SCM)

Models of the action game Devil May Cry 3. `MOD` files hold figures and objects with a skeleton, `SCM` files hold scenery. The game was made for the PlayStation 2 and came to other machines later; the high-definition edition keeps the design but widens the places in the file from 4 to 8 bytes.

## How to recognise it

The file begins with the four letters `MOD ` or `SCM ` (the last one is a space). The ending `.mod` is shared with many unrelated formats, most of them music.

## Versions and variants

Two layouts are described, and nothing in the file is known to tell them apart except where the places stand:

| Layout | Places | Read by |
|---|---|---|
| older | 4 bytes | the plug-in for Noesis |
| high-definition edition | 8 bytes | the add-on for Blender |

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the older layout with a plug-in; it reads only the first mesh of each object |
| DMC3 import add-on for Blender | reads models, scenery and movements of the high-definition edition |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_dmc3_mod.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_dmc3_mod.py)
- Add-on for Blender, the structures: [`DMC3/model.py`](https://github.com/HansLichtner/DMC3-Blender-Import-Addon/blob/205b20d3c2ac4372d4f7f277318a874714e28b4d/DMC3/model.py)
- The same add-on, how corners and faces are unpacked: [`common/meshutils.py`](https://github.com/HansLichtner/DMC3-Blender-Import-Addon/blob/205b20d3c2ac4372d4f7f277318a874714e28b4d/common/meshutils.py)
- The same add-on, movements: [`DMC3/motion.py`](https://github.com/HansLichtner/DMC3-Blender-Import-Addon/blob/205b20d3c2ac4372d4f7f277318a874714e28b4d/DMC3/motion.py)

## Samples

None recorded yet.

## Original software

- [Devil May Cry 3, Special Edition](https://archive.org/details/devil-may-cry-3-dantes-awakening-usa-en-ja-special-edition), the American disc of January 2006, for the PlayStation 2
- [Devil May Cry 3, Special Edition](https://archive.org/details/devil-may-cry-3-special-edition-japan), the Japanese version for Windows by Sourcenext, June 2006
- [Devil May Cry HD Collection at Steam](https://store.steampowered.com/app/631510/Devil_May_Cry_HD_Collection/), for Windows, the high-definition edition, for sale

## Related formats

None known.

## Technical specification

Low byte first.

**Older layout.** Head:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MOD ` |
| 4 | 12 | not known |
| 16 | 1 | number of objects |
| 17 | 1 | number of bones |
| 18 | 10 | not known |
| 28 | 4 | place of the skeleton |
| 32 | 16 | not known |

The objects follow at byte 48, 48 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | first byte: number of meshes, if it is as in the later layout |
| 2 | 2 | number of corners |
| 4 | 4 | place of the meshes |
| 8 | 28 | not known |
| 36 | 12 | centre, 3 floats |

A mesh begins with 8 bytes; if it is as in the later layout, they hold the number of corners and the number of the texture, 2 bytes each, and 4 bytes that are not known. Then come five places of 4 bytes: positions, normals, texture coordinates, bones, weights.

**Layout of the high-definition edition.** Head:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MOD ` or `SCM ` |
| 4 | 4 | version, float |
| 8 | 8 | not used |
| 16 | 1 | number of objects |
| 17 | 1 | number of bones |
| 18 | 1 | number of textures |
| 19 | 1 | not known |
| 20 | 4 | not known |
| 24 | 8 | not known |
| 32 | 8 | place of the skeleton |

The objects begin at byte 64 and take 64 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of meshes |
| 1 | 1 | not known |
| 2 | 2 | number of corners |
| 4 | 4 | not known |
| 8 | 8 | place of the meshes |
| 16 | 4 | flags |
| 20 | 28 | not known |
| 48 | 12 | centre, 3 floats |
| 60 | 4 | radius, float |

A mesh takes 80 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of corners |
| 2 | 2 | number of the texture |
| 4 | 12 | not known |
| 16 | 8 | place of the positions |
| 24 | 8 | place of the normals |
| 32 | 8 | place of the texture coordinates |
| 40 | 24 | `MOD`: place of the bones, place of the weights, 8 bytes not known; `SCM`: 16 bytes not known, place of the colours |
| 64 | 16 | not known |

**Values of a corner:**

| List | Form |
|---|---|
| position | 3 floats |
| normal | 3 floats |
| texture coordinates | 2 whole numbers of 16 bits with sign, divided by 4096; the add-on turns v into 1 - v |
| bones | 4 bytes; the first is not used, the other three are bone numbers times 4 |
| weights | 16 bits: three weights of 5 bits, the lowest bits first, each divided by 31; the highest bit is a switch |
| colours (`SCM`) | red, green, blue and a byte in which the bit of value 2 is the switch |

The corners form one strip: every corner makes a triangle with the two before it, unless its switch is set. The add-on doesn't count odd and even corners for the direction of a face; it compares the face with the normals and turns it over where they disagree.

**Skeleton.** Four numbers of 4 bytes give places counted from the start of the skeleton: parents, order, child objects (1 byte per bone each) and transforms of 32 bytes. The first three floats of a transform are the position relative to the parent. The lists of parents and of the order belong together: entry i says which bone comes at step i and which parent it has; 255 means none.

The add-on makes the models smaller by a factor of 100 and turns them so that the axis pointing up is z; in the file it is y.

## Open questions and notes

- The plug-in for Noesis takes the 12-byte list after the positions for texture coordinates; by the add-on it holds the normals.
- Whether the older layout packs weights and switches in the same way was not checked: the plug-in reads neither.
- The game's textures are separate and not described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Devil_May_Cry_3:_Dante%27s_Awakening>
- [`fmt_dmc3_mod.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_dmc3_mod.py)
- [`DMC3/model.py`](https://github.com/HansLichtner/DMC3-Blender-Import-Addon/blob/205b20d3c2ac4372d4f7f277318a874714e28b4d/DMC3/model.py)
- [`common/meshutils.py`](https://github.com/HansLichtner/DMC3-Blender-Import-Addon/blob/205b20d3c2ac4372d4f7f277318a874714e28b4d/common/meshutils.py)
- [`DMC3/motion.py`](https://github.com/HansLichtner/DMC3-Blender-Import-Addon/blob/205b20d3c2ac4372d4f7f277318a874714e28b4d/DMC3/motion.py)
