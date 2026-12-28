---
id: msdl-manchester
name: "Manchester Scene Description Language (MSDL)"
also_known_as: ["MSDL"]
kinds: ["3D model or scene"]
extensions: ["msdl"]
mime_types: []
platforms: []
developers: ["University of Manchester, Computer Graphics Unit"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "date", "extension"]
---

# Manchester Scene Description Language (MSDL)

MSDL is a text language for scenes from the Computer Graphics Unit of the University of Manchester. It names objects, surfaces and transformations once and then uses them by name. Its primitives are close to those of the [Neutral File Format (NFF)](../n/neutral-file-format.md).

## How to recognise it

Text with words such as `defobj`, `defprops`, `deftrans`, `instobj` and `end`, and comments as in C. No signature is described.

## Versions and variants

None recorded.

## What opens it

No program that opens these files today was found. The university offered a library with a parser made with lex and yacc.

## Documentation

- [Description of the language on Paul Bourke's site](https://paulbourke.net/dataformats/msdl/)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched, and the web archive's list of cgu.mcc.ac.uk has no program for this language.

## Related formats

[Neutral File Format (NFF)](../n/neutral-file-format.md)

## Technical specification

Every block ends with the word `end`.

| Words | Use |
|---|---|
| `defobj`, `object`, `instobj` | define an object with a name; put an object here; use a defined object |
| `defprops`, `props`, `instprops` | the same for surface settings |
| `deftrans`, `trans`, `insttrans` | the same for transformations |

A file can also hold a camera. Primitives:

- polygon: the number of corners, then the points, counter-clockwise
- triangle, with a normal for each corner if wanted
- sphere: centre and radius; a negative radius turns the surface inside; a part of the sphere can be cut out by ranges from 0 to 1, where 0 is the south pole for the angle from pole to pole
- cylinder with lids, cone and disc
- box, given by two opposite corners, which can also be turned inside
- polyhedron and NURBS surface

## Open questions and notes

The ending `msdl` is taken from the name in the lists; the description itself does not give one. No second description was found.

## Sources

- [Description of the language on Paul Bourke's site](https://paulbourke.net/dataformats/msdl/)
