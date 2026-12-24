---
id: cadre-model
name: "CADRE structural model"
also_known_as: ["CADRE FEM file"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["fem"]
mime_types: []
platforms: ["Windows"]
developers: ["Cadre Analytic"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# CADRE structural model

Frames of beams, such as bridges and roof trusses, from CADRE, a program for Windows 3.1 that calculates how they bend and vibrate. The file is plain text.

## How to recognise it

The first line is `[CADRE102]`. The other sections are named in square brackets too, starting with `[Title]`, `[Operation]` and `[Size]`.

## Versions and variants

Only files of version 1.02 were seen.

## What opens it

No open reader was found. CADRE (closed) opens the files. The registered version also reads and writes [DXF](../d/dxf-drawing-interchange-format.md), with each beam as a line.

## Documentation

None was found for the file. The help file of the program explains the terms.

## Samples

- 15 models in [`cd102.zip`](https://discmaster.textfiles.com/browse/5610/ASME%27s%20Mechanical%20Engineering%20Toolkit%201997%20December.iso/fea_str/cd102.zip), each packed on its own as `NAME.FE_`. `SAMPLES.TXT` says what they are

## Original software

- CADRE 1.02, shareware, is in the same package

## Related formats

- The `.DT` files beside the models hold the results
- [DXF](../d/dxf-drawing-interchange-format.md)

## Technical specification

Each line holds numbers with commas between them. Sections stand in the order below.

| Section | Lines |
|---|---|
| `[CADRE102]` | `0,0` in all samples |
| `[Title]` | the title, in quotes |
| `[Operation]` | 1 for bending under a load, 3 for vibration |
| `[Size]` | three lines; the first is explained below |
| `[Definitions]` | the library of beams, one line each |
| `[Nodes]` | one line each |
| `[Elements]` | the beams, two lines each |
| `[Bounds]` | supports, one line each |
| `[Loads]` | one line each |
| `[SIC]` | vibration only: the name of another file |
| `[Inertia]` | vibration only: masses, one line each |

**Size.** Number of nodes, number of reference nodes, 3, 6, number of beams, two unknown numbers, number of supports, loads and definitions.

**Node.** x, y, z, number, and 1 if it is a reference node. Reference nodes come last. They are not part of the structure: they only show how a beam is turned.

**Beam, first line.**

| Field | Meaning |
|---|---|
| 1 | the two node numbers, as `0001.0002` |
| 2 | type: 1 straight, 3 with pins. The program also has tapered beams, not seen |
| 3, 4, 5 | numbers of the first node, the second node and the reference node |
| 6 | line in the definitions, from 1, or 0 for none |
| 7, 8 | 0 in all samples |
| 9, 10, 11 | the same three nodes, as places in the list, from 1 |

**Beam, second line.** Stiffness along the beam (E × A), bending stiffness about the beam's own y axis and z axis (E × I), and torsion stiffness (G × J). Type 3 has four numbers more, for the pins: about y and z at the first node, then at the second. 0 is a pin that turns, 1 is no pin.

The beam's x axis runs from the first node to the second. Its y axis lies in the plane of the three nodes, on the side of the reference node.

**Definition.** Name, type, then the same numbers as in the second line of a beam. A beam keeps its own copy, which can differ: in one sample the definition was changed and the beams were not.

**Support.** Place of the node in the list, six values for movement in x, y, z and turning about x, y, z, and the node's number. `1E-90` means held, 0 means free.

**Load.** Place of the node, three forces, three moments, and the node's number. In a vibration model these are only marks: a value other than 0 says that the direction takes part.

**Mass.** Number of the node, mass, three moments of inertia, and x, y, z of the centre of gravity.

**Results.** For operation 1, the `.DT` file starts with the number of values and 1. Then come six values for each node: movement in x, y, z and turning about x, y, z. For operation 3 the third and following lines start with the frequency of each vibration.

No unit is named. The help uses pounds, inches and seconds.

## Open questions and notes

- The counts, the links between nodes and beams and the reference nodes are right in all 15 samples, and all were drawn
- The seven bending models were calculated again from this description. All movements agree with the stored results, to about one part in a million or better
- Three of the seven vibration models were calculated again, and all their frequencies agree to within one part in 100,000. The other four were solved as free bodies in the program, and don't agree with the simple calculation
- Two numbers in the size line, the other lines of that section, and tapered beams

## Sources

- `SAMPLES.TXT`, `README.TXT` and the help file in the package named above
- Layout: worked out for this page from the samples on DiscMaster, December 2026
