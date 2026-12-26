---
id: ffivw
name: "File Format for the Interchange of Virtual Worlds (FFIVW)"
also_known_as: ["FFIVW"]
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: []
developers: ["Bernie Roehl", "Kerry Bonin"]
first_released: "1994"
date_basis: "exact; the description is marked as a first draft of May 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["extension", "samples"]
---

# File Format for the Interchange of Virtual Worlds (FFIVW)

FFIVW was a proposal of 1994 for a common format for virtual worlds, written by Bernie Roehl and Kerry Bonin. It is a text of nested blocks with names. No program that used it was found.

## How to recognise it

Text of the form `tag { … }`. The draft does not fix a signature.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found. The format may never have got beyond the draft.

## Documentation

- [First draft of the format, on Paul Bourke's site](https://paulbourke.net/dataformats/FFIVW/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[WLD world (REND386, AVRIL)](../r/rend386-wld.md) and [PLG object (REND386, AVRIL)](../r/rend386-plg.md) belong to REND386, an earlier program that Bernie Roehl worked on. [VRML](../v/vrml.md) became the common format in the same years.

## Technical specification

A block is a tag and its content in braces. A reader skips tags that it does not know.

- Types: real, whole number, string, identifier, reference, date, yes or no, colour, file name (eight and three characters), angle (in radians) and a user's name
- Axes: left-handed, x to the right, y up, z forward
- Rotation: three angles, applied as yaw, pitch and roll, that is y, x and z
- Sections: lists of pictures and materials, shapes, objects, lights, cameras, sounds, and values for the whole world
- In front of a list stands `Count` with the number of its entries.
- A corner of a shape has a point and, if wanted, a normal, a colour and a place in a picture.
- A face has the list of its corners, which count from 0 and run clockwise seen from the front, a mark for two-sided faces, and the materials of front and back.
- Each shape can ask for a way of drawing: wire, unlit, flat, Gouraud or Phong.

## Open questions and notes

The authors asked for comments on the draft. Whether a later draft exists is not known.

- Still to find: any file or program

## Sources

- [First draft of the format, on Paul Bourke's site](https://paulbourke.net/dataformats/FFIVW/)
