---
id: rtrace-sff
name: "RTrace SFF"
also_known_as: ["Simple File Format", "RTrace scene file"]
kinds: ["3D model or scene"]
extensions: ["sff"]
mime_types: []
platforms: []
developers: ["António Costa"]
first_released: "1988"
date_basis: "sourced: the author writes that the first version was defined in late 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# RTrace SFF

SFF is the scene format of RTrace, a ray tracer by António Costa. It is a text file of bare numbers in a fixed order. The author made it because the older [Neutral File Format (NFF)](../n/neutral-file-format.md) could not say enough.

## How to recognise it

Text with no signature. The first line is a comment for the camera section, in the author's examples `view`, and the next lines hold plain numbers. The sections always come in the same order.

## Versions and variants

None recorded.

## What opens it

No program that opens these files today was found.

## Documentation

- [The author's own text, "The SFF ray-tracing format, Version 8", 1993](http://web.archive.org/web/2015id_/http://www.fileformat.info/format/rtrace/spec/ab5e40bcbf8c4be992f00d957cff9f13/text.txt), an archive copy
- [Description in the Encyclopedia of Graphics File Formats, after the author's text "The SFF Ray-Tracing Format, Version 8"](https://www.fileformat.info/format/rtrace/egff.htm)
- [SFF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRTRACE%2FSFF.TXT): the author's text, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

- [Franzis Ray Tracing Box](https://archive.org/details/franzisraytracingbox) (1994): a German CD with programs for ray tracing; `RAYTRACE/RTRACE/` has RTrace for DOS

The author's own place for the program was not found.

## Related formats

[Neutral File Format (NFF)](../n/neutral-file-format.md) is the model it wanted to improve on. [SCN](../r/rtrace-scn.md) is the form that the author made later for writing by hand. The page [SCENE (Paul Bourke)](../s/scene-paul-bourke.md) is about another format with the ending `scn`.

## Technical specification

| Section | Content |
|---|---|
| Camera | a comment line, the eye, the point looked at, the direction for up, and the horizontal and vertical angles of view |
| Colours | a comment line, the background colour, the surrounding light |
| Lights | a comment line, one line per light, an empty line |
| Surfaces | a comment line, one line per surface, an empty line |
| Objects | a comment line, one line per object or change of position, more lines for some of them, an empty line |

Lights begin with a code: 1 for a point with place and colour; 2 for a directed light, which adds a direction, an angle and a factor; 3 for a light with a size, which adds a radius and a number of samples. A light with a negative brightness does not get weaker with distance.

Surfaces also begin with a code. Code 1 gives the colours of the body, of diffuse and of mirrored light, an exponent, a value for metal, and the colour of light that passes through. Code 2 gives the body colour, a smoothness, a value for metal and the colour of light that passes through.

Objects begin with a code, the number of the surface (the first is 1) and an index of refraction.

| Code | Object |
|---|---|
| 1 | sphere: centre and radius |
| 2 | box: centre and half of each size |
| 3 | patches: shift, three scales and a file name, or `-` for data in the lines below: lines with 12 numbers of points (from 1), an empty line, the list of points |
| 4 | cone or cylinder without lids: centre and radius at the top, centre and radius at the bottom; the top may not be the wider end |
| 5 | polygons: shift, scales, file name or `-`; lines with a count and the numbers of the corners (from 1), an empty line, the list of points, an empty line; corners run counter-clockwise |
| 6 | triangles, counter-clockwise: shift, scales, file name or `-`; then one line per triangle with point and normal for each corner |
| 7 | text with depth: name of a file or lines with the words `spacing`, `orientation`, `encoding`, `font`, `scale` and `at` |
| 64 | texture for an object: kind of texture, object number, matrix and own data |
| 65 | change of an object: object number and matrix |
| 66 | solids: 0 begins the first part and gives surface, refraction and the operation (0 union, 1 subtraction, 2 intersection), 1 begins the second part, 2 ends it |
| 67 | group: 0 begins it, 1 ends it |

For the codes 64 and 65 the object number 0 stands for the object just before, and 1 for the first one in the file. The matrix has 16 numbers, column by column. The last four are mostly 0 0 0 1; in the author's example the shift stands at the places 4, 8 and 12.

There are 21 textures, numbered from 0. Among them are 1 checker, 4 marble, 7 wood, 14 agate, 16 granite and 18 a picture. In older files the textures stand in a section of their own after the objects, without the code 64.

The fonts for code 7 are text files too (PPF). A line `/name` begins a character, then comes the number of its closed outlines, for each outline the number of its pieces, and for each piece a line `l x y` (straight) or `c` with three points (curve). A second kind of file (PPE) gives each number of a character its name.

## Open questions and notes

- By the author, SFF is awkward to write by hand. He made the format [SCN](../r/rtrace-scn.md) to replace it, and a converter SCN2SFF.
- The program itself was not looked at. A search in December 2026 found no copy of its source at a place that could be opened.

## Sources

- [Description in the Encyclopedia of Graphics File Formats, after the author's text "The SFF Ray-Tracing Format, Version 8"](https://www.fileformat.info/format/rtrace/egff.htm)
- Date: [SFF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRTRACE%2FSFF.TXT)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
