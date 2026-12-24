---
id: alibre-design-file
name: "Alibre Design file"
also_known_as: []
kinds: ["3D model or scene", "vector"]
extensions: ["ad_prt", "ad_drw", "ad_bom", "ad_pcf"]
mime_types: []
platforms: ["Windows"]
developers: ["Alibre"]
first_released: "1999"
date_basis: "sourced; first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["stepModelData"]
opened_by: "closed program only"
status: researched
needs: []
---

# Alibre Design file

Parts, assemblies and drawings from Alibre Design, a program in which a solid is made from sketches and steps that can be changed later.

## How to recognise it

- An OLE compound file with a stream called `STEP_DATA`. The stream is [STEP](../s/step.md) text with `ALIBRE_SCHEMA` in its `FILE_SCHEMA`.

## Versions and variants

Not found.

## What opens it

| Program | What it does |
|---|---|
| Alibre Design | its own format |

Many of the files also have the finished solid as ordinary STEP in the same text. A STEP reader may be able to use that part; it was not tried.

## Documentation

None found.

## Samples

- Among the [STEP files on DiscMaster](https://discmaster.textfiles.com/search?format=stepModelData), as streams with the name `STEP_DATA`

## Original software

None recorded yet.

## Related formats

- [STEP](../s/step.md)

## Technical specification

From reading the text of 20 files. The names say a good deal, but nothing was compared with the program, and what most of the numbers mean is not known.

| Entity | Meaning |
|---|---|
| `DESIGNPART`, `DESIGNASSEMBLY` | a part and an assembly |
| `DESIGNSTATE` | one step or one plane of the part by name, such as `X-Axis` |
| `DESIGNSKETCH` | a sketch with a name, on a plane or a face |
| `EXTRUDESKETCHOPERATION`, `REVOLVESKETCHOPERATION`, `SWEEPSKETCHOPERATION`, `LOFTOPERATION`, `HELIXOPERATION` | a solid made from a sketch, or a cut |
| `FILLETOPERATION`, `CHAMFERDDOPERATION`, `SHELLOPERATION`, `DESIGNBOOLEANOPERATION` | changes to the solid |
| `CIRCULARPATTERNOPERATION`, `MIRRORPATTERNOPERATION` | copies of earlier steps |
| `CONSTRAINTPAIRUV` | a rule between two pieces of a sketch, with a number for the kind of rule: 2, 4 to 7, 12 or 18 |
| `CONSTRAINTDISTANCEUV`, `CONSTRAINTANGLEUV`, `CONSTRAINTDIAMETERUV`, `CONSTRAINTRADIUSUV` | a rule with a size |
| `DOUBLEPARAMETER`, `ANGLEPARAMETER` | a value by name, such as `D11`, with room for a formula |
| `COINCIDENTMATEOPERATION`, `CONCENTRICMATEOPERATION`, `ANGLEMATEOPERATION`, `PARALLELMATEOPERATION` | a rule that places one part against another in an assembly |
| `DESIGNINCLUSION` | a part in an assembly, by its path and a unique number |
| `DESIGNPARTCONFIGURATION` | a named version of a part |
| `DRAWINGSHEET`, `LINEARDIMENSION`, `CIRCULARDIMENSION`, `TOLERANCE` | a sheet and its dimensions |

## Open questions and notes

- The kinds of rule, and the rest of the numbers.

## Sources

- Date: <https://en.wikipedia.org/wiki/Alibre_Design>
- [DiscMaster](https://discmaster.textfiles.com/search?format=stepModelData)
