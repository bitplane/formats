---
id: poser-files
name: "Poser scene and library files (PZ3, CR2, PP2, PZ2 …)"
also_known_as: ["Poser Scene", "Poser Character", "Poser Prop", "Poser Pose", "CR2"]
kinds: ["3D model or scene", "animation"]
extensions: ["pz3", "pzz", "cr2", "crz", "pp2", "ppz", "pz2", "p2z", "fc2", "fcz", "hr2", "hrz", "hd2", "hdz", "lt2", "ltz", "cm2", "cmz", "mc6", "mcz", "mt5", "mz5", "rsr"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Fractal Design", "MetaCreations", "Bondware"]
first_released: ">=1995"
date_basis: "sourced limit: Poser itself came out in 1995; which version first wrote these files was not found"
registry_ids:
  just_solve: "Poser Scene"
  pronom: []
  wikidata: ["Q105864819"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# Poser scene and library files (PZ3, CR2, PP2, PZ2 …)

Poser is a program for posing and rendering human figures, first made by Fractal Design and today by Bondware. All its scene and library files share one text syntax. A scene file (`.pz3`) holds everything; the other endings hold a part of it, such as a character, a prop, a pose or the lights. The meshes themselves are mostly in [OBJ](../w/wavefront-obj.md) files to which the text points.

## How to recognise it

- The text begins with `{`, then `version`, `{`, `number` and the version of Poser, such as `number 4`.
- The compressed kinds (last letter `z`) hold the same text.

## Versions and variants

| Plain | Compressed | What it holds |
|---|---|---|
| `.pz3` | `.pzz` | scene |
| `.cr2` | `.crz` | character: parts of the body, joints, dials, morphs, materials |
| `.pp2` | `.ppz` | prop |
| `.hr2` | `.hrz` | hair |
| `.pz2` | `.p2z` | pose |
| `.hd2` | `.hdz` | hand |
| `.fc2` | `.fcz` | face |
| `.lt2` | `.ltz` | lights |
| `.cm2` | `.cmz` | cameras |
| `.mt5` | `.mz5` | one material, since Poser 5 |
| `.mc6` | `.mcz` | collection of materials |

Poser 5 added a new system of materials made of nodes (`shaderTree`) and groups of dials. Relatives with a layout of their own, not described here: `.pmd` (binary morphs next to a scene or character) and `.rsr` (a small picture of a library entry on Windows, or a binary form of an OBJ file). Bump maps of old versions: [Poser Bump Map](../p/poser-bump-map.md).

## What opens it

| Program | What it does |
|---|---|
| Poser | the original program |
| DAZ Studio | imports all these kinds; exports characters, faces, hands and poses |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The maker's manual of Poser 12: [Basic File Syntax](http://www.posersoftware.com/documentation/12/Poser_Reference_Manual/Appendices/FileStructure/Basic_File_Syntax.htm) and [File Hierarchy](http://www.posersoftware.com/documentation/12/Poser_Reference_Manual/Appendices/FileStructure/File_Hierarchy.htm)
- Robert Templeton (Kuroyume), ["Poser: Unofficial CR2 File Specification"](https://github.com/discatte/poser_cr2_file_specification/blob/0d683412a8c07f59acd7c93efcadea1d6e12a5fd/Kuroyume%20-%20Poser%20Unofficial%20CR2%20File%20Spec%20-%20ucr2filespec_dec2004.pdf), December 2004, 32 pages; the site it stood on is gone
- Kattman, "CR2 Autopsy": [geometry](https://github.com/discatte/poser_cr2_file_specification/blob/0d683412a8c07f59acd7c93efcadea1d6e12a5fd/Kattman/Autopsy1_Geometry.htm), [dials](https://github.com/discatte/poser_cr2_file_specification/blob/0d683412a8c07f59acd7c93efcadea1d6e12a5fd/Kattman/Autopsy2_Dials.htm), [hierarchy and materials](https://github.com/discatte/poser_cr2_file_specification/blob/0d683412a8c07f59acd7c93efcadea1d6e12a5fd/Kattman/Autopsy3_Hiearchy_Materials.htm)

## Samples

None recorded yet.

## Original software

- [Poser 3](https://archive.org/details/POSER3) (1998), MetaCreations, for Windows and Power Macintosh
- [Poser 4](https://archive.org/details/Poser_4_Application_CD-ROM_Z-PSR-C40-R-001_Metacreations_1999) (1999), MetaCreations
- [Poser 7 for Macintosh](https://archive.org/details/Poser_7_Macintosh_E-Frontier_2006) (2006), e frontier

None of them was opened for this page.

## Related formats

- [DAZ Studio DSON (DSF, DUF)](../d/daz-dson-dsf-duf.md): DAZ Studio's own format, partly made to hold the same things
- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md)

## Technical specification

**Syntax.** Lines of words divided by spaces or tabs; the number of tabs has no meaning. The file as a whole is enclosed in `{` and `}`, each on a line of its own. A section is a line with a type and often a name, followed by its own pair of braces. Everything else is a word with its values on the same line, except a few words whose values go on over the next lines (`addChild`, `weld`, `linkParms`, `sphereMatsRaw`). Lines may end in CR, LF or both. Upper and lower case count. Comments begin with `//`; a line that begins with an unknown word also passes as a comment.

Paths begin with `:Runtime` and have `:` between the folders, as on old Macintosh systems. `readScript` with a path reads another file at this place.

`GetStringRes(1024,n)` instead of a name stands for text number *n* in the program's own language tables: table 1024 has names of body parts, 1028 names of dials, 1052 paths of the geometry files that came with Poser.

**A character** has these parts, in this order:

1. `version`
2. `figureResFile` with the path of the OBJ file
3. a short `actor` section for each part of the body, which says where its mesh is
4. `figureResFile` once more
5. a long `actor` section for each part, with its dials
6. `figure`: how the parts hang together, and the materials
7. `setGeomHandlerOffset` with three numbers; their use is not known

Several figures in one file are numbered: `actor Hip:1` is the hip of figure 1. Props are written in the same way as `prop` sections, hair as `hairProp`.

**Where the mesh is** (short section):

| Word | Meaning |
|---|---|
| `geomHandlerGeom 13 name` | the group of this name in the OBJ file |
| `objFileGeom n n path` | an OBJ file for this part alone |
| `geomCustom` | the mesh itself follows, as in an OBJ file, after the counts `numbVerts`, `numbTVerts`, `numbTSets`, `numbElems`, `numbSets` |
| `geomResource n` | a shape built into the program, such as the ground |

**Long section of a part:** `name`, `bend`, `hidden`, `parent` (the part above it, or `UNIVERSE`), `channels`, `endPoint`, `origin` (centre of rotation), `orientation` and settings for the display.

**Dials** (`channels`). Each is a section with a type and a name:

| Type | What it does |
|---|---|
| `rotateX`, `rotateY`, `rotateZ` | rotation about the part's own axes |
| `translateX` … | movement |
| `scaleX` …, `scale`, `propagatingScale`, `taperX` … | size |
| `twistX` … | joint: turning along the part, with `startPt` and `endPt` |
| `jointX` … | joint: bending, with `center` and four `angles` between which the bend fades out |
| `smoothScaleX` … | how scaling fades out into the next part |
| `targetGeom` | a morph |
| `valueParm` | a dial that only drives others |

Fields common to them: `name`, `initValue`, `hidden`, `forceLimits` (0 no limits, 1 limits that the user may switch off, 4 limits always), `min`, `max`, `trackingScale` and `keys`. In `keys`, `static` is 1 if the dial isn't animated, and each `k` line has a frame, counted from 0, and a value. The words `spl`, `lin` and `con` choose curved, straight or stepped interpolation.

The order of the one `twist` and the two `joint` sections in the list fixes the order of the rotations.

**Morph** (`targetGeom`): `indexes` with a number, the number of changes, then `deltas` with lines `d vertex dx dy dz`.

A dial can follow another one: `valueOpDeltaAdd`, on the next lines the figure, the part and the name of the driving dial, then `deltaAddDelta` with a factor.

**Figure:** `root`, then for each part `addChild` with the part and, on the next line, the part above it; `weld` in the same form where the mesh must not tear; `inkyChain` for inverse kinematics; `conforming` for clothes that follow a figure; and one `material` section for each material name.

**Material:** `KdColor` (diffuse), `KaColor` (ambient), `KsColor` (highlight), `TextureColor`, each with red, green, blue and a fourth value from 0 to 1; `NsExponent` (sharpness of the highlight), `tMin`, `tMax`, `tExpo` (transparency), `bumpStrength`; and `textureMap`, `bumpMap`, `reflectionMap`, `transparencyMap` with a path in quotes or `NO_MAP`. After a path stands a line `0 0`.

## Open questions and notes

- The two unofficial descriptions write some words differently: `numDeltas` and `numbDeltas`, `initvalue` and `initValue`. Which one the program writes was not checked in a file; Poser is said to mind upper and lower case.
- Templeton calls the compression "zlib". Whether the files have a gzip or a zlib header was not found.
- What `off` or `on` after the name of a part, `figureType` and `canonType` do is only partly known.
- A search of the repositories on GitHub in December 2026 found no reader of these files.

## Sources

- Date: <https://en.wikipedia.org/wiki/Poser_(software)>
- [DAZ 3D: file extensions](http://docs.daz3d.com/public/software/dazstudio/4/referenceguide/tech_articles/file_extensions/start)
- [Basic File Syntax](http://www.posersoftware.com/documentation/12/Poser_Reference_Manual/Appendices/FileStructure/Basic_File_Syntax.htm)
- [File Hierarchy](http://www.posersoftware.com/documentation/12/Poser_Reference_Manual/Appendices/FileStructure/File_Hierarchy.htm)
- ["Poser: Unofficial CR2 File Specification"](https://github.com/discatte/poser_cr2_file_specification/blob/0d683412a8c07f59acd7c93efcadea1d6e12a5fd/Kuroyume%20-%20Poser%20Unofficial%20CR2%20File%20Spec%20-%20ucr2filespec_dec2004.pdf)
- [geometry](https://github.com/discatte/poser_cr2_file_specification/blob/0d683412a8c07f59acd7c93efcadea1d6e12a5fd/Kattman/Autopsy1_Geometry.htm)
- [dials](https://github.com/discatte/poser_cr2_file_specification/blob/0d683412a8c07f59acd7c93efcadea1d6e12a5fd/Kattman/Autopsy2_Dials.htm)
- [hierarchy and materials](https://github.com/discatte/poser_cr2_file_specification/blob/0d683412a8c07f59acd7c93efcadea1d6e12a5fd/Kattman/Autopsy3_Hiearchy_Materials.htm)
