---
id: cadkey
name: "CADKEY"
also_known_as: ["CADL"]
kinds: ["vector"]
extensions: ["ckd", "prt", "cdl"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Cadkey"]
first_released: "~1985"
date_basis: "estimate, with a sourced limit of <=1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# CADKEY

The files of CADKEY, a 3D CAD program for DOS and later Windows: its own drawings, called parts, and CADL, a programming language that the program also uses for saving a drawing as text.

## How to recognise it

Parts of newer versions have the extension `.ckd`, which TrID calls `Cadkey Design file`. No signature was checked. CADL is text with the extension `.cdl`; other programs use both extensions too.

## Versions and variants

The translator described below makes different CADL for versions 2.0, 2.1, 3.01, 3.02 to 3.55, and 4.0 to 5.0 ([`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC)). CADKEY 7 came out later.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| CADKEY (closed) | the original program. Reads and writes CADL |
| ALCADMY 5.02 (DOS, 1992, by the CADAMA Design Group) | came with CADKEY; translates between CADL and DXF ([`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC)) |

## Documentation

- [`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC) (1992): lists CADL's objects and says what each becomes in DXF, and the other way round
- The CADL reference came with the program as `CADLMAN.TXT`; no copy that opens was found

## Samples

None checked yet.

## Original software

None checked yet.

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md) and [IGES](../i/iges.md)

## Technical specification

The layout of parts is not known. From [`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC), a drawing in CADL can hold:

- point, line, arc, circle, conic, polyline, polygon, spline, all in 3D
- text, dimension, label, leader, witness line and cross-hatching. These lie flat in the view they were made in, and have no depth in the file
- a level from 1 to 256, a colour, and one of four line types: solid, dashed, centre and phantom
- groups, but no blocks

The translator shows what gets lost on the way:

| From | To |
|---|---|
| CADL hatching, dimension, leader or label | a DXF block with its lines, arcs and text |
| CADL object out of the plane | short lines |
| CADL text of several lines | one DXF text for each line |
| DXF line type with an unknown name | the line type of layer 0 |
| DXF block | its objects, with the scale and turn worked in |
| DXF polyline with arcs | separate lines and arcs |
| DXF shape | dropped |

## Open questions and notes

- Whether `.prt` was the extension of older parts was not confirmed

## Sources

- [`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC)
- Date limit: files of CADKEY from July 1987 on [DiscMaster](https://discmaster.textfiles.com/view/33121/ibm0000-0009/ibm0002.tar/ibm0002/CADKEY-6.ZIP/MENUS.TXT)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Cadkey Design file`
