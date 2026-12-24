---
id: rend386-fig
name: "FIG figure (REND386, AVRIL)"
also_known_as: ["FIG", "figure file"]
kinds: ["3D model or scene"]
extensions: ["fig"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Bernie Roehl"]
first_released: "1992"
date_basis: "sourced: version 2.00 of the description is dated June 1992"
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

# FIG figure (REND386, AVRIL)

A FIG file joins several objects into a jointed figure, for example a human body whose arms hang from its chest. The shapes themselves are in [PLG object (REND386, AVRIL)](../r/rend386-plg.md) files. REND386 and AVRIL, two free libraries for virtual reality on the PC, use it.

## How to recognise it

There is no mark. The file is text with nested braces, and lines such as `name = chest;` or `plgfile = head.plg …;` in them. It has nothing to do with the drawings of the Unix program Xfig, which end in `.fig` too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| REND386, VR386, AVRIL | the programs it was made for |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Figure file format, version 2.00, by Bernie Roehl, June 1992](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/FIGURE.DOC)
- [PLG, FIG and WLD file formats, by Bernie Roehl, edited by Paul Bourke, October 1994](https://paulbourke.net/dataformats/plg/)
- [Coordinate systems in REND386](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/COORDS.DOC)

## Samples

[The REND386 archive at ibiblio](https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/) has demonstrations and worlds. We didn't look into them.

## Original software

[The REND386 archive at ibiblio](https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/)

## Related formats

[PLG object (REND386, AVRIL)](../r/rend386-plg.md) holds the shapes, [WLD world (REND386, AVRIL)](../r/rend386-wld.md) places figures in a world.

## Technical specification

Each segment of the figure stands between `{` and `}`. In it are attributes, each closed by a semicolon, and the segments that hang from it. A file can hold several figures one after another. Unknown attributes are to be ignored.

| Attribute | Meaning |
|---|---|
| `name = text` | name of the segment |
| `comment = text` | ignored |
| `pos = x,y,z` | shift of the segment's origin against that of its parent |
| `rot = x,y,z` | rotation against the parent, in degrees |
| `plgfile = …` | the shape, see below |
| `segnum = n` | number by which a program finds the segment |
| `minx` `maxx` `miny` … | limits of the movement (1992 text) |
| `minrx` `maxrx` … | limits of the rotation, in degrees (1992 text) |

For a figure's first segment, `pos` and `rot` give the place in the world.

The full form of the shape is `plgfile = file scale x,y,z shift x,y,z sort type map file`. Parts can be left off at the end only. `scale` and `shift` are applied to the shape when it is loaded, before the segment is placed. `map` names a file with a list of colours that replaces the mapped colours of the shape. A shape turns about its own point 0,0,0 as it is after loading.

The axes are left-handed: x to the right, y up, z into the screen.

## Open questions and notes

- Before the end of August 1992, REND386 used another direction of rotation. Its author warned that older figures with rotations might have to be changed.

## Sources

- [Figure file format, version 2.00, by Bernie Roehl, June 1992](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/FIGURE.DOC)
- [PLG, FIG and WLD file formats, by Bernie Roehl, edited by Paul Bourke, October 1994](https://paulbourke.net/dataformats/plg/)
- [Coordinate systems in REND386](https://github.com/R0mb0/Cyberpunk_Videozine/blob/b437b8ed6f32a57139de9a7266d47e67a058b997/Riferimento_alle_risorse_nei_video/Cyberpunk_videozine_vol2/PCVR/PCVR_Magazine_software_disks/REND386/DOC/COORDS.DOC)
