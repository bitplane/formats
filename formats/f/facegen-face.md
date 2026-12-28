---
id: facegen-face
name: "FaceGen face and head model (FG, EGT, EGM, TRI)"
also_known_as: ["FaceGen FG", "FaceGen EGT", "FaceGen EGM", "FaceGen TRI", "FaceGen CTL"]
kinds: ["3D model or scene", "texture"]
extensions: ["fg", "egt", "egm", "tri", "ctl"]
mime_types: []
platforms: ["Windows"]
developers: ["Singular Inversions"]
first_released: "<=2003"
date_basis: "sourced limit: a review of FaceGen Modeller 2.2 in Game Developer, June 2003, named by Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# FaceGen face and head model (FG, EGT, EGM, TRI)

Human faces made with FaceGen, a program that makes 3D heads. A face file (`.fg`) has only the numbers that say how this face differs from an average one. The shape and the skin of the average head, and the ways in which they can change, are in files of their own. Demon's Souls and other games of FromSoftware brought these along.

## How to recognise it

The first eight bytes are text:

| Text | Ending | What it holds |
|---|---|---|
| `FRFG0001` | `.fg` | one face |
| `FREGT003` | `.egt` | changes to the skin picture |
| `FREGM002` | `.egm` | changes to the shape |
| `FRTRI003` | `.tri` | the mesh of the head, and expressions |
| `FRCTL001` | `.ctl` | the sliders of the program |

## Versions and variants

Demon's Souls has copies with the bytes of each number in the opposite order. Their endings have `be` added, as in `.egtbe`. Nothing in the file says so: a reader has to see whether the first count makes sense.

## What opens it

| Program | What it does |
|---|---|
| [OpenMW](https://github.com/OpenMW/openmw/blob/1ae3e4aca277b65193bcbe3eb85e9cead4d55ee2/components/fg/egt.cpp) | reads `.egt`, `.egm`, `.tri` and `.ctl`; free |
| [FGBinTools](https://github.com/ohdanieldw/FGBinTools) | reads and writes `.fg` and `.ctl`, reads `.egm`; free, needs Python |
| [Smithbox](https://github.com/vawser/Smithbox) | reads and writes `.egt`, `.egm`, `.tri` and `.ctl`; free. The project has instructions for an AI model, so parts may be written by one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FGBinTools.py](https://github.com/ohdanieldw/FGBinTools/blob/ecd1f2aebe928f59830d10dbb0ea7bd1b948b722/FGBinTools.py), the only reader of `.fg` found
- OpenMW: [egt.cpp](https://github.com/OpenMW/openmw/blob/1ae3e4aca277b65193bcbe3eb85e9cead4d55ee2/components/fg/egt.cpp), [egm.cpp](https://github.com/OpenMW/openmw/blob/1ae3e4aca277b65193bcbe3eb85e9cead4d55ee2/components/fg/egm.cpp), [tri.cpp](https://github.com/OpenMW/openmw/blob/1ae3e4aca277b65193bcbe3eb85e9cead4d55ee2/components/fg/tri.cpp) and [ctl.cpp](https://github.com/OpenMW/openmw/blob/1ae3e4aca277b65193bcbe3eb85e9cead4d55ee2/components/fg/ctl.cpp)
- Smithbox: [EGT.cs](https://github.com/vawser/Smithbox/blob/010807c402768ed77b057d8d46490aa44b82cbac/src/Andre/SoulsFormats/SoulsFormats/Formats/FaceGen/EGT.cs), [EGM.cs](https://github.com/vawser/Smithbox/blob/010807c402768ed77b057d8d46490aa44b82cbac/src/Andre/SoulsFormats/SoulsFormats/Formats/FaceGen/EGM.cs), [TRI.cs](https://github.com/vawser/Smithbox/blob/010807c402768ed77b057d8d46490aa44b82cbac/src/Andre/SoulsFormats/SoulsFormats/Formats/FaceGen/TRI.cs) and [CTL.cs](https://github.com/vawser/Smithbox/blob/010807c402768ed77b057d8d46490aa44b82cbac/src/Andre/SoulsFormats/SoulsFormats/Formats/FaceGen/CTL.cs)
- The maker has [a page about these formats](https://facegen.com/dl/sdk/doc/manual/fileformats.html). The site refuses automated visits, so it was not read for this page

## Samples

- [FaceGen Modeller Character](https://archive.org/details/facegen-modeller-character): `.fg` files such as `Andrew.fg` and `Debby.fg`

## Original software

FaceGen Modeller and its relatives, by Singular Inversions.

- [FaceGen Modeller 3.0, demo](https://archive.org/details/fg30DemoInstall), 2003, for Windows (`fg30DemoInstall.exe`, 22.4 MB)

It was not opened for this page.

## Related formats

None recorded yet.

## Technical specification

Numbers are low byte first, apart from the variant above.

### Face (FG)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `FRFG0001` |
| 8 | 4 | version of the set of shapes |
| 12 | 4 | version of the set of skins |
| 16 | 4 | number of even shape values, usually 50 |
| 20 | 4 | number of uneven shape values, usually 30 |
| 24 | 4 | number of even skin values, usually 50 |
| 28 | 4 | number of uneven skin values, usually 0 |
| 32 | 4 | 0 |
| 36 | 4 | not 0 if a skin picture follows |
| 40 | | the values in this order, 2 bytes each, with sign |

"Even" changes are the same on both halves of the face, "uneven" ones are not. The skin picture stands at the end. The reader does not read it, so its format is not known here.

### Changes to the skin (EGT)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `FREGT003` |
| 8 | 4 | height |
| 12 | 4 | width |
| 16 | 4 | number of even changes, 50 in games |
| 20 | 4 | number of uneven changes, 0 in games |
| 24 | 4 | version of the set |
| 28 | 36 | 0 |

Then come the changes. Each is a factor (4 bytes, a number with a fraction) and three pictures of height × width bytes: red, green, blue. Each byte has a sign. The rows go from top to bottom. Byte × factor is what this change does to the colour. To get the skin of a face, every change is multiplied by the value from the face file, and all are added to the average picture, which is an ordinary picture file.

### Changes to the shape (EGM)

`FREGM002`, then the number of points, the number of even and of uneven changes and the version, 4 bytes each, and 40 bytes that are 0. Each change is a factor and three 2-byte numbers with sign for each point: x, y, z.

### Mesh (TRI)

After `FRTRI003` come ten numbers of 4 bytes and 16 bytes that are 0:

1. points
2. triangles
3. four-sided faces
4. named points
5. named places on the surface
6. points of the texture
7. switches: 1 = there are texture coordinates
8. expressions of the first kind
9. expressions of the second kind
10. extra points for the second kind

The data follow in this order:

- the points and the extra points, three 4-byte fractions each
- the point numbers of the triangles (3) and of the four-sided faces (4)
- the named points: point number, name
- the named places: face number, three fractions, name
- texture coordinates, two fractions each. If number 6 is 0, there is one pair for each point. If not, there are as many pairs as number 6 says, and then the numbers of the pairs for each triangle and four-sided face
- expressions of the first kind: name, factor, and three 2-byte numbers for each point, as in EGM
- expressions of the second kind: name, a count, and the numbers of the points that move. Each takes its new place from the next of the extra points

A name is its length in 4 bytes and then its characters, the last of which is 0.

### Sliders (CTL)

`FRCTL001`, the two versions and the four counts as in FG. Then come four lists, one for each kind of value. Each entry has as many fractions as there are values of the kind, and a name without a 0 at its end. After that come tables for age, sex and origin.

## Open questions and notes

- The layout of FG comes from one reader only. The others agree with each other on EGT, EGM and TRI.
- The scale of the values in FG is not given by the reader.
- For the switch 2 in number 7 of TRI, OpenMW calls the maker's text unclear and refuses the file.

## Sources

- Date, maker: [Wikipedia, FaceGen](https://en.wikipedia.org/wiki/FaceGen)
- [FGBinTools.py](https://github.com/ohdanieldw/FGBinTools/blob/ecd1f2aebe928f59830d10dbb0ea7bd1b948b722/FGBinTools.py)
- [egt.cpp](https://github.com/OpenMW/openmw/blob/1ae3e4aca277b65193bcbe3eb85e9cead4d55ee2/components/fg/egt.cpp)
- [egm.cpp](https://github.com/OpenMW/openmw/blob/1ae3e4aca277b65193bcbe3eb85e9cead4d55ee2/components/fg/egm.cpp)
- [tri.cpp](https://github.com/OpenMW/openmw/blob/1ae3e4aca277b65193bcbe3eb85e9cead4d55ee2/components/fg/tri.cpp)
- [ctl.cpp](https://github.com/OpenMW/openmw/blob/1ae3e4aca277b65193bcbe3eb85e9cead4d55ee2/components/fg/ctl.cpp)
- [EGT.cs](https://github.com/vawser/Smithbox/blob/010807c402768ed77b057d8d46490aa44b82cbac/src/Andre/SoulsFormats/SoulsFormats/Formats/FaceGen/EGT.cs)
- [EGM.cs](https://github.com/vawser/Smithbox/blob/010807c402768ed77b057d8d46490aa44b82cbac/src/Andre/SoulsFormats/SoulsFormats/Formats/FaceGen/EGM.cs)
- [TRI.cs](https://github.com/vawser/Smithbox/blob/010807c402768ed77b057d8d46490aa44b82cbac/src/Andre/SoulsFormats/SoulsFormats/Formats/FaceGen/TRI.cs)
- [CTL.cs](https://github.com/vawser/Smithbox/blob/010807c402768ed77b057d8d46490aa44b82cbac/src/Andre/SoulsFormats/SoulsFormats/Formats/FaceGen/CTL.cs)
- [a page about these formats](https://facegen.com/dl/sdk/doc/manual/fileformats.html)
