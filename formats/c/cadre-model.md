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

Only files that say `[CADRE102]` were seen. The samples that come with the program have three lines under `[Size]`, and files saved by version 1.02 itself have two.

## What opens it

No open reader was found. CADRE (closed) opens the files. The registered version also reads and writes [DXF](../d/dxf-drawing-interchange-format.md), with each beam as a line.

## Documentation

None was found for the file. The help file of the program explains the terms.

## Samples

- 15 models in [`cd102.zip`](https://discmaster.textfiles.com/browse/5610/ASME%27s%20Mechanical%20Engineering%20Toolkit%201997%20December.iso/fea_str/cd102.zip), each packed on its own as `NAME.FE_`, with the results as `NAME.DT_`. `SAMPLES.TXT` says what they are

## Original software

- CADRE 1.02, shareware, is in the same package

## Related formats

- `.DTA` holds the results, and `.SIC` numbers that the program works out before a vibration. Both are described below
- [DXF](../d/dxf-drawing-interchange-format.md)

## Technical specification

This was worked out from the 15 samples and checked with 22 test models with known contents, made in version 1.02. In all 37 the counts, the links between nodes and beams and the marks are right. The bending of 26 models and the vibration of 11 were calculated again from this description. See the notes at the end.

Each line holds numbers with commas between them. Sections stand in the order below.

| Section | Lines |
|---|---|
| `[CADRE102]` | `0,0` |
| `[Title]` | the title, in quotes. It can hold a line break, so read on to the closing quote |
| `[Operation]` | 1 for bending under a load, 3 for vibration |
| `[Size]` | the counts, explained below, then one or two lines of zeros. Read on to the next line in brackets |
| `[Definitions]` | the library of beams, one line each |
| `[Nodes]` | one line each |
| `[Elements]` | the beams, two lines each |
| `[Bounds]` | supports, one line each |
| `[Loads]` | one line each |
| `[SIC]` | vibration only: the name of a `.SIC` file, or `NoSIC`. It can be the file of another model, so don't rely on it |
| `[Inertia]` | vibration only: masses, one line each |

**Size.** Ten numbers: nodes that beams are joined to, other nodes, 3, 6, beams, a number that isn't known (3, or 0 in three samples), values in the second line of a beam, supports, loads, definitions. The seventh is 4 when all beams are straight and 8 when one of them is tapered or pinned.

**Node.** x, y, z, number, and 1 if no beam is joined to it. The marked nodes come last. Most of them only show how a beam is turned, but one can also be a loose node. Numbers can have decimals, such as `1.5`.

**Beam, first line.**

| Field | Meaning |
|---|---|
| 1 | the two node numbers without their decimals, as `0001.0002` |
| 2 | type: 1 straight, 2 tapered, 3 with pins |
| 3, 4, 5 | numbers of the first node, the second node and the third point |
| 6 | line in the definitions, from 1, or 0 for none |
| 7, 8 | 0 in all files |
| 9, 10, 11 | the same three nodes, as places in the list, from 1 |

**Beam, second line.** Four numbers: stiffness along the beam (E × A), bending stiffness about the beam's own y axis and z axis (E × I), and torsion stiffness (G × J). When the seventh size number is 8, four more follow:

| Type | The four more |
|---|---|
| 1 | 0 |
| 2 | the same four stiffnesses at the second node. They change in a straight line along the beam |
| 3 | the pins: about y and z at the first node, then at the second. 0 turns freely, 1 is no pin |

A pin can also be partly stiff. A value f between 0 and 1 is a spring between the node and the end of the beam, with a stiffness of 2 × E × I / length × f / (1 - f).

**How a beam is turned.** Its x axis runs from the first node to the second. Its z axis is x × (third point - first node), and its y axis is z × x. So y lies in the plane of the three points and points to the side of the third one. How far away the third point is makes no difference. Any node can be the third point, also one that has beams of its own.

A bar that stands on its narrow side, with the third point straight above it, bends about its z axis under its own load. It needs the larger number in the third place.

**Definition.** Name without quotes, type, then the numbers as in the second line of a beam. A straight one has four empty places at the end. A beam keeps its own copy, which can differ: in one sample the definition was changed and the beams were not.

**Support.** Place of the node in the list, six values for movement in x, y, z and turning about x, y, z, and the node's number. 0 means free and `1E-90` means held. Any other number is a movement that the support is given, or a turn in radians.

**Load.** Place of the node, three forces, three moments, and the node's number. In a vibration model these are only marks: a value other than 0 says that the direction takes part.

**Mass.** Number of the node, mass, three moments of inertia about the centre of the mass, and x, y, z of that centre. The centre is a place in the model, not a distance from the node.

**Axes and units.** The file names no unit and no direction for up. On the screen X points right, Y up and Z towards the viewer, before the model is turned. The help uses pounds, inches and seconds, but any set of units works that fits together. Turns are in radians and frequencies in cycles per second.

### Results, `.DTA`

Text with one or more numbers on a line. It has no names, so it needs its `.FEM`. The nodes are in the order of the `.FEM`, without the marked ones.

For operation 1, the first line is the number of values and 1. Then come six values for each node: movement in x, y, z and turning about x, y, z.

For operation 3:

1. The number of nodes × 6, and 3.
2. Four numbers: vibrations, directions that take part, nodes with a mass, and in how many ways the model floats freely. The last is 0 when it was calculated with its supports. Otherwise the supports in the `.FEM` were not used for the result.
3. For each vibration a line with its frequency and one value for each direction that takes part.
4. For each node and each of its six directions, one value for each vibration. These are the same shapes for the whole model. The size of a shape has no meaning, only its proportions.

### `.SIC`

Text. How far each direction that takes part moves under a load of 1 in another, with the supports in place. First their number n, then the upper half of the table: n values, n - 1 values, and so on.

## Open questions and notes

- All 26 bending models agree with the stored results, to one part in a million or better
- 7 of the 11 vibration models agree to one part in 100,000. For one that floats freely, `TUNEFORK`, all frequencies agree to one part in 10,000, and for `RING` and `AIRPLANE` to 2%. In `MESH` about half agree. `SAMPLES.TXT` says that this model is there to show the program's difficulties with vibrations of the same frequency, so its sums are the likely reason and not the layout
- The sixth size number, the lines of zeros, and fields 7 and 8 of a beam aren't known

## Sources

- `SAMPLES.TXT`, `README.TXT` and the help file in the package named above
- Layout: worked out for this page from the samples on DiscMaster and test models, December 2026
