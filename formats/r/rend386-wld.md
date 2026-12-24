---
id: rend386-wld
name: "WLD world (REND386, AVRIL)"
also_known_as: ["WLD", "world file"]
kinds: ["3D model or scene"]
extensions: ["wld"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Bernie Roehl"]
first_released: "1992"
date_basis: "sourced: version 2.00 of the description is dated August 1992"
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

# WLD world (REND386, AVRIL)

A WLD file describes a small virtual world for REND386 or AVRIL: which objects and figures stand where, the light, the colours and the first view. In REND386 it also sets up the hardware, such as shutter glasses and the Power Glove.

## How to recognise it

There is no mark. The file is text with one statement on a line, such as `object chair.plg 1,1,1 0,90,0 200,0,50`. Other programs use the ending `.wld` as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| REND386, AVRIL | the programs it was made for |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [World file format, version 2.00, by Bernie Roehl, August 1992](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/WORLD.DOC)
- [PLG, FIG and WLD file formats, by Bernie Roehl, edited by Paul Bourke, October 1994](https://paulbourke.net/dataformats/plg/)
- [Coordinate systems in REND386](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/COORDS.DOC)

## Samples

[The REND386 archive at ibiblio](https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/) has a folder `worlds`.

## Original software

[The REND386 archive at ibiblio](https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/)

## Related formats

[PLG object (REND386, AVRIL)](../r/rend386-plg.md) for objects, [FIG figure (REND386, AVRIL)](../r/rend386-fig.md) for figures.

## Technical specification

Upper and lower case are the same. Everything after `#` is a comment. Unknown lines are to be skipped. Values left off at the end of a line get defaults, but none can be left out in the middle. Triples are written `x,y,z` without spaces.

| Statement | Values |
|---|---|
| `LOADPATH` | folder for the files that follow |
| `PALETTE` | file with 256 colours of 3 bytes: red, green, blue |
| `SKYCOLOR` `GROUNDCOLOR` | colour number |
| `SCREENCLEAR` | 0 if the picture always fills the window |
| `AMBIENT` | strength of the ambient light, usually 76 |
| `LIGHT` | position |
| `START` (1992), `CAMERA` (1994) | position, view direction as three angles, zoom |
| `HITHER` `YON` | nearest and farthest visible distance |
| `OBJECT` | [name=]PLG file, scale, rotation, position, sorting, colour map, parent |
| `FIGURE` | [name=]FIG file, scale, rotation, position, parent |
| `POLYOBJ` | number of corners (at most 8), surface, the corners |
| `POLYOBJ2` | the same with two surfaces, one for each side (1994) |
| `INCLUDE` | another world file |
| `POSITION` `ROTATE` | name of an object, three values |
| `SURFACEDEF` | name, 16-bit colour |
| `SURFACEMAP` | name; starts a list of surfaces |
| `SURFACE` | index, name of a surface |
| `USEMAP` | list to use for the objects that follow (1994) |
| `SPLIT` `SPLITPTS` `ENDSPLITS` | planes that sort the world for drawing (1992) |
| `AREA` `FLOOR` `CEILING` … | names of regions, slope of the ground (1992) |

The parent of an object is the name of the object it moves with. The word `fixed` means it never moves.

A polygon in a PLG file whose colour has its top bit set gets its colour in two steps: the index leads through the `SURFACEMAP` to a name, and `SURFACEDEF` gives the colour of that name.

The 1992 text also has statements for stereo viewing, drivers, the Sega glasses and the Power Glove.

## Open questions and notes

- The two texts disagree on the order of the rotations of an object. The one of 1992 says x, then y, then z. The one of 1994 says y, then x, then z. They also name the three angles of the view in a different order: pan, tilt, roll, and tilt, pan, roll.
- Positions are whole numbers in the older text and may have a decimal point in the later one.

## Sources

- [World file format, version 2.00, by Bernie Roehl, August 1992](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/WORLD.DOC)
- [PLG, FIG and WLD file formats, by Bernie Roehl, edited by Paul Bourke, October 1994](https://paulbourke.net/dataformats/plg/)
- [Coordinate systems in REND386](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/COORDS.DOC)
