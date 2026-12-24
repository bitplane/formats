---
id: rtrace-sff
name: "RTrace SFF"
also_known_as: ["Simple File Format", "RTrace scene file", "SCN"]
kinds: ["3D model or scene"]
extensions: ["sff"]
mime_types: []
platforms: []
developers: ["António Costa"]
first_released: ">=1988"
date_basis: "sourced limit: the description says that work on the program began in 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "exact date"]
---

# RTrace SFF

SFF is the scene format of RTrace, a ray tracer by António Costa. It is a text file of bare numbers in a fixed order. The author made it because the older [Neutral File Format (NFF)](../n/neutral-file-format.md) could not say enough.

## How to recognise it

Text with no signature. The first line is a comment for the camera section, and the next lines hold plain numbers. The sections always come in the same order.

## Versions and variants

None recorded.

## What opens it

No program that opens these files today was found.

## Documentation

- [Description in the Encyclopedia of Graphics File Formats, after the author's text "The SFF Ray-Tracing Format, Version 8"](https://www.fileformat.info/format/rtrace/egff.htm)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[Neutral File Format (NFF)](../n/neutral-file-format.md) is the model it wanted to improve on. The page [SCENE (Paul Bourke)](../s/scene-paul-bourke.md) is about another format with the ending `scn`.

## Technical specification

| Section | Content |
|---|---|
| Camera | a comment line, the eye, the point looked at, the direction for up, and the horizontal and vertical angles of view |
| Colours | a comment line, the background colour, the surrounding light |
| Lights | a comment line, one line per light, an empty line |
| Surfaces | a comment line, one line per surface, an empty line |
| Objects | one line per object or change of position, and more lines for some of them |

Lights begin with a code: 1 for a point with place and colour; 2 for a directed light, which adds a direction, an angle and a factor; 3 for a light with a size, which adds a radius and a number of samples. A light with a negative brightness does not get weaker with distance.

Surfaces also begin with a code. Code 1 gives the colours of the body, of diffuse and of mirrored light, an exponent, a value for metal, and the colour of light that passes through. Code 2 gives the body colour, a smoothness, a value for metal and the colour of light that passes through.

Objects begin with a code, the number of the surface (the first is 1) and an index of refraction.

| Code | Object |
|---|---|
| 1 | sphere: centre and radius |
| 2 | box: centre and half of each size |
| 3 | patches: shift, three scales and a file name, or `-` for data in the lines below; 12 points per patch |
| 4 | cone or cylinder without lids: centre and radius at one end, centre and radius at the other |
| 5 | polygons: shift, scales, file name or `-`; lines with a count and the numbers of the corners (from 1), an empty line, the list of points, an empty line; corners run counter-clockwise |
| 6 | triangles with a normal at each corner, counter-clockwise |
| 7 | text with depth |
| 64 | texture for an object: kind of texture, object number, matrix and own data |

More codes change the position, size and rotation of what follows.

## Open questions and notes

The numbers of the codes for changes of position were not copied here. The author's own document was not found, and the program itself was not looked at.

## Sources

- [Description in the Encyclopedia of Graphics File Formats, after the author's text "The SFF Ray-Tracing Format, Version 8"](https://www.fileformat.info/format/rtrace/egff.htm)
