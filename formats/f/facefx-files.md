---
id: facefx-files
name: "FaceFX actors and animation sets"
also_known_as: ["FXA", "FXE", "FXS", "FXM", "FXT"]
kinds: ["animation", "3D model or scene"]
extensions: ["facefx", "animset", "facefx_ingame", "animset_ingame", "fxa", "fxe", "fxs", "fxm", "fxt"]
mime_types: []
platforms: ["Windows"]
developers: ["OC3 Entertainment"]
first_released: "<=2009"
date_basis: "sourced limit: the maker says that FaceFX 2009 brought `.facefx` and that older versions used FXA"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# FaceFX actors and animation sets

FaceFX makes the lips and faces of game characters move with recorded speech. An actor holds the bones of a face and the rules that turn sounds into poses. An animation set holds curves for a number of spoken lines.

## How to recognise it

- Data written by the FaceFX library begins with the letters `FACE`, as seen in the copies inside the games of the Mass Effect series.

## Versions and variants

| Ending | Holds |
|---|---|
| `.fxa`, `.fxs` | before FaceFX 2009: actor, and the work data of the editor |
| `.fxe`, `.fxm` | before FaceFX 2009: animation set, and the work data of the editor |
| `.facefx` | from 2009: FXA and FXS in one file |
| `.animset` | from 2009: FXE and FXM in one file |
| `.facefx_ingame`, `.animset_ingame` | made from these two for the game, without the data of the editor |
| `.fxt` | template, exported from an actor to be used for others |

## What opens it

| Program | What it does |
|---|---|
| FaceFX Studio | the original program; it converts the old files by import |
| Legendary Explorer | shows and edits the FaceFX data in the packages of Mass Effect |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The maker: [.facefx and .animset files](https://facefx.github.io/documentation/doc/facefx-and-animset-files), [Actor menu](https://facefx.github.io/documentation/doc/actor-menu)
- Reader and writer for the data in the Mass Effect games: [FaceFXAnimSet.cs](https://github.com/ME3Tweaks/LegendaryExplorer/blob/7458b5985e2078de192ba6c26d8e424757fece08/LegendaryExplorer/LegendaryExplorerCore/Unreal/BinaryConverters/FaceFXAnimSet.cs), [FaceFXAsset.cs](https://github.com/ME3Tweaks/LegendaryExplorer/blob/7458b5985e2078de192ba6c26d8e424757fece08/LegendaryExplorer/LegendaryExplorerCore/Unreal/BinaryConverters/FaceFXAsset.cs)
- Wikipedia: [FaceFX](https://en.wikipedia.org/wiki/FaceFX)

## Samples

None recorded yet.

## Original software

- [FaceFX 2025.1, evaluation](https://www.facefx.com/page/evaluate): the maker's page, with an installer for Windows that cannot save, and one for the plug-ins

No older version was found among the titles of archive.org.

## Related formats

None known.

## Technical specification

The maker does not describe the bytes. This is the form of version 1710 of the library, found in the first Mass Effect, and of version 1731, found in the third; it lies inside Unreal packages. Version 1610, in Mass Effect 2, has more fields between these. Whether separate files are the same was not checked. All numbers are little-endian; a text is a 32-bit length and the characters.

**Head:** `FACE`; 32-bit version; in version 1731 a 32-bit 0; name of the licensee; name of the project; 32-bit number 1000 or 1100; 16-bit 1; a list of the classes in use, each with a number, its names and a 16-bit version; a list of names; 32-bit 0. Everything after this points into the list of names by number.

**Animation set:** three more 32-bit numbers (0, 1, 0), a 32-bit count of lines, and for each line:

| Field | Meaning |
|---|---|
| name | number in the list of names |
| curves | 32-bit count; for each the number of the name of the face part it moves, and a 32-bit 0 |
| points | 32-bit count; for each four floats: time, strength, slope in, slope out |
| points per curve | 32-bit count and one number for each curve; missing if there are no points |
| fade | two floats: time to fade in and out |
| sound | a 32-bit 0, a text with a path, a text with an identifier, a 32-bit number |

The points of all curves stand in one list, one curve after the other.

**Actor:** the bones (name, position, rotation as w, x, y, z, scale; the inverse rotation, a number, a weight, links to the face graph); the face graph; a set of lines as above; tables for the sounds of speech. A node of the graph has a type, a name, the least and the greatest value, a way to join its inputs (0 sum, 1 product, 2 greatest, 3 least) and its links. A link names another node, a function (0 none, 1 linear, 2 square, 3 cube, 4 square root, 5 negative, 6 inverse, 7 one at most, 8 constant, 9 corrective, 10 linear with limits) and the numbers for it.

## Open questions and notes

- From 2009 on the sound itself is not kept in the files, only its path.
- The form of the old separate files and of the template is not known from the sources opened.

## Sources

- [.facefx and .animset files](https://facefx.github.io/documentation/doc/facefx-and-animset-files)
- [Actor menu](https://facefx.github.io/documentation/doc/actor-menu)
- [FaceFXAnimSet.cs](https://github.com/ME3Tweaks/LegendaryExplorer/blob/7458b5985e2078de192ba6c26d8e424757fece08/LegendaryExplorer/LegendaryExplorerCore/Unreal/BinaryConverters/FaceFXAnimSet.cs)
- [FaceFXAsset.cs](https://github.com/ME3Tweaks/LegendaryExplorer/blob/7458b5985e2078de192ba6c26d8e424757fece08/LegendaryExplorer/LegendaryExplorerCore/Unreal/BinaryConverters/FaceFXAsset.cs)
- [FaceFX](https://en.wikipedia.org/wiki/FaceFX)
