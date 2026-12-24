---
id: rend386-plg
name: "PLG object (REND386, AVRIL)"
also_known_as: ["PLG", "polygon file"]
kinds: ["3D model or scene"]
extensions: ["plg"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Bernie Roehl", "Dave Stampe"]
first_released: "1992"
date_basis: "sourced: the loader is dated March 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# PLG object (REND386, AVRIL)

PLG is a simple text format for one object made of polygons. It was made for REND386, a free library for virtual reality on ordinary PCs by Dave Stampe and Bernie Roehl. VR386, AVRIL and Jon Blossom's Gossamer used it too, and many objects were shared in it. Figures made of several objects are in [FIG figure (REND386, AVRIL)](../r/rend386-fig.md) files and whole worlds in [WLD world (REND386, AVRIL)](../r/rend386-wld.md) files.

## How to recognise it

There is no mark. The first line that is not a comment has a name and two whole numbers, for instance `kitchen_table 100 35`. A file with an object at several sizes starts with `#MULTI`.

## Versions and variants

- Files with one object, and `#MULTI` files with several copies of an object for different distances.
- The text of August 1992 describes the colour as a number whose meaning is explained elsewhere. The later text, edited in 1994, describes the bits.

## What opens it

| Program | What it does |
|---|---|
| REND386, VR386, AVRIL, Gossamer | the programs it was made for |
| NorthCAD-3D | writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PLG file format, version 4.1, by Bernie Roehl, August 1992](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/PLG.DOC)
- [PLG, FIG and WLD file formats, by Bernie Roehl, edited by Paul Bourke, October 1994](https://paulbourke.net/dataformats/plg/)
- [Loader and writer of REND386, in C](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/worlds/mtxsrc/PLG.C)
- [Coordinate systems in REND386](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/COORDS.DOC)

## Samples

[The REND386 archive at ibiblio](https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/) has a folder `plgfiles`.

## Original software

[The REND386 archive at ibiblio](https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/) has the demo programs, the developer's kits and converters.

## Related formats

None known.

## Technical specification

| Lines | Contents |
|---|---|
| first | name, number of vertices, number of polygons |
| one for each vertex | x, y, z |
| one for each polygon | colour, number of corners, the vertex numbers |

- Vertices are counted from 0. The corners go counter-clockwise as seen from the visible side.
- Anything more on a line is to be ignored, as are blank lines and what follows `#`. A line that starts with `*` is ignored too. The loader of REND386 drops everything after a `*` anywhere in a line.
- Coordinates may have a decimal point, but REND386 turns them into whole numbers after scaling. It advises to stay below 2<sup>24</sup>.
- The axes are left-handed: x to the right, y up, z into the screen.

**Several sizes.** After `#MULTI`, each copy is a full object whose name ends in `_` and a number: the smallest width in pixels at which it is used. With 0 the copy is used however small the object gets.

**Colour.** This is a 16-bit number, decimal or with `0x` in front. If the top bit is set, the rest is an index into a table of surfaces given by the world or figure file. Otherwise:

| Bits | Meaning |
|---|---|
| 14 | reserved, 0 |
| 13–12 | 0 fixed colour, 1 shaded by the light, 2 metallic, 3 transparent, drawn on every other row of dots |
| 11–8 | hue, 0 to 15 |
| 7–0 | brightness of that hue |

For a fixed colour with hue 0, the low 8 bits are the colour itself, out of 256. With another hue, the upper four of them choose the shade.

## Open questions and notes

- The sources differ on the index of a mapped colour: the 1994 text says 14 bits for PLG and FIG files and 15 for world files, the older texts say 15, and the loader uses 15.
- When REND386 saves an object, it names it `SAVED`, writes whole numbers and clears the top bit of every colour.

## Sources

- [PLG file format, version 4.1, by Bernie Roehl, August 1992](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/PLG.DOC)
- [PLG, FIG and WLD file formats, by Bernie Roehl, edited by Paul Bourke, October 1994](https://paulbourke.net/dataformats/plg/)
- [Loader and writer of REND386, in C](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/worlds/mtxsrc/PLG.C)
- [Coordinate systems in REND386](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/COORDS.DOC)
