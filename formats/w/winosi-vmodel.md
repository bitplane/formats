---
id: winosi-vmodel
name: "WinOSi scene (VMODEL)"
also_known_as: ["VMODEL", "OSR scene"]
kinds: ["3D model or scene"]
extensions: ["vmd"]
mime_types: []
platforms: ["Windows"]
developers: ["Michael Granz"]
first_released: "<=1999"
date_basis: "sourced limit: the example file on Paul Bourke's site gives 1999 as the date of its first form"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# WinOSi scene (VMODEL)

VMODEL is the text language for scenes of WinOSi, a renderer by Michael Granz that follows light through the scene. Few details were published: one site has an example file and says that a description did not exist yet in 2005.

## How to recognise it

The first line is `VMODEL VERSION` and a number, for example 0.60.

## Versions and variants

None recorded.

## What opens it

No program that opens these files today was found, other than WinOSi itself.

## Documentation

- [Page on the format on Paul Bourke's site](https://paulbourke.net/dataformats/vmd/)

## Samples

- [Cornell box, on Paul Bourke's site](https://paulbourke.net/dataformats/vmd/cornell.vmd)

## Original software

None recorded yet.

## Related formats

The ending `vmd` is better known from MikuMikuDance, whose motion files are binary and not related.

## Technical specification

All that follows was read from the one example.

After the first line come lines for the name of the object, the author, the date and the date of the last change. A `!` starts a comment. The rest is made of blocks in braces:

- `Settings`: numbers for the calculation, such as `DiffShots`
- `View`: `Camera`, `Target`, `Up` and `FOVang`, the angle of view
- `Material` and a name: `Emission`, `Reflection`, `Specularity` and `Transmission`; a value is one number or `RGB(...)` with three
- `PARALLELOGRAM` and a name: a material, a corner `BASE`, and the two edges from it, `EDGE1` and `EDGE2`

## Open questions and notes

Other shapes certainly exist, but the example does not show how they are all written.

- Still to find: samples beside the one example

## Sources

- [Page on the format on Paul Bourke's site](https://paulbourke.net/dataformats/vmd/)
