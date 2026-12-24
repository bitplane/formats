---
id: step
name: "STEP"
also_known_as: ["ISO 10303-21", "Part 21 file", "STEP-File"]
kinds: ["3D model or scene"]
extensions: ["stp", "step", "p21"]
mime_types: ["model/step"]
platforms: []
developers: ["ISO"]
first_released: "1994"
date_basis: "sourced; first edition of the standard"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: ["fdd000448"]
  dexvert: ["stepModelData"]
opened_by: "open tool"
status: researched
needs: []
---

# STEP

Solids and assemblies for exchange between CAD programs, as text. It followed [IGES](../i/iges.md) and [VDA-FS](../v/vda-fs.md).

## How to recognise it

- Begins with `ISO-10303-21;`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| ISO 10303-21:1994 | 1994 | first edition | [Wikipedia](https://en.wikipedia.org/wiki/ISO_10303-21) |
| ISO 10303-21:2016 | 2016 | links to other files, ZIP, signatures, UTF-8 | [Wikipedia](https://en.wikipedia.org/wiki/ISO_10303-21) |

What the file is about is named in `FILE_SCHEMA`: `CONFIG_CONTROL_DESIGN` for AP203 and `AUTOMOTIVE_DESIGN` for AP214. IFC, for buildings, uses the same text form with its own kinds of entity.

## What opens it

| Program | What it does |
|---|---|
| [FreeCAD](https://www.freecad.org/) | reads and writes it |

This was not tried here.

## Documentation

- ISO 10303-21 and the parts for each kind of use are sold by ISO.
- [STEP-file at the Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000448.shtml)

## Samples

- 500 files on [DiscMaster](https://discmaster.textfiles.com/search?format=stepModelData), some of them from [Alibre Design](../a/alibre-design-file.md)

## Original software

Not one program; most CAD programs since the 1990s write it.

## Related formats

- [IGES](../i/iges.md), [VDA-FS](../v/vda-fs.md)

## Technical specification

A short view, checked on 53 files with 210,000 entities. All of the text of all files was read. The edges of 27 of them were drawn and look right, and the ends of all arcs are within 0.0003 of the points that the file gives for them.

After `HEADER;` and `DATA;` come entities up to `ENDSEC;`:

`#12=CARTESIAN_POINT('',(0.,1.5,2.));`

A name starts with `#` and its number, and entities point to others by it, in any order. `$` is a value that is not given and `*` one that is worked out. `.T.` and `.F.` are true and false. An entity of several kinds is written as a list in brackets. Text is in `'`, and `\X2\00DF\X0\` holds letters as UTF-16.

A solid is a tree:

| Entity | Meaning |
|---|---|
| `MANIFOLD_SOLID_BREP` | a solid with a closed shell |
| `CLOSED_SHELL` | list of faces |
| `ADVANCED_FACE` | outer and inner loops, a surface, and which side is out |
| `EDGE_LOOP`, `ORIENTED_EDGE` | edges in order, each with a direction |
| `EDGE_CURVE` | two `VERTEX_POINT`, a curve, and its direction |
| `PLANE`, `CYLINDRICAL_SURFACE`, `CONICAL_SURFACE`, `TOROIDAL_SURFACE`, `SPHERICAL_SURFACE`, `B_SPLINE_SURFACE_WITH_KNOTS` | surfaces |
| `LINE`, `CIRCLE`, `ELLIPSE`, `B_SPLINE_CURVE_WITH_KNOTS` | curves |

Two faces that meet share one edge. In 51 of the 53 closed shells each edge is used exactly twice; one of the others has no edges and one was not explained.

`PRODUCT` names a part. `NEXT_ASSEMBLY_USAGE_OCCURRENCE` puts one into another, and `ITEM_DEFINED_TRANSFORMATION` says where. `STYLED_ITEM` gives a colour to a face or a solid. AP203 also has who made and approved a part, with dates, versions and a security level. Units, such as `SI_UNIT(.MILLI.,.METRE.)`, and the accuracy of the shape belong to each representation.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ISO_10303-21>
- <https://en.wikipedia.org/wiki/ISO_10303>
