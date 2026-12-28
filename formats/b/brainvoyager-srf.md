---
id: brainvoyager-srf
name: "BrainVoyager surface (SRF)"
also_known_as: ["BrainVoyager SRF", "surface mesh file"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["srf"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Rainer Goebel", "Brain Innovation"]
first_released: "<=2012"
date_basis: "sourced limit: paper of January 2012 on the history of the program, which goes back to the mid 1990s"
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

# BrainVoyager surface (SRF)

BrainVoyager is a program for looking at and working out magnetic resonance pictures of the brain. A SRF file holds a surface made of triangles: the outside of the brain, a border between tissues, or a surface that was blown up or cut open and laid flat.

## How to recognise it

The file has no mark. The first four bytes are a floating point number, low byte first, with the version, 3 or 4: `00 00 40 40` or `00 00 80 40`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BrainVoyager | the original program |
| bvbabel | Python library, reads and writes it |
| NeuroElf | tools for MATLAB, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SRF in bvbabel](https://github.com/ofgulban/bvbabel/blob/092c1de30b073c1426c0acb60b8afc2702da71bb/bvbabel/srf.py)
- [Definition of SRF in NeuroElf](https://github.com/neuroelf/neuroelf-matlab/blob/b95b22134da21f8a55d9056b529dae52b8177f1d/_core/formats/SRF.bff) by Jochen Weber
- [Rainer Goebel, "BrainVoyager – past, present, future", summary on Europe PMC](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=BrainVoyager+past+present+future&format=json&pageSize=2&resultType=core)

## Samples

None recorded yet.

## Original software

- [BrainVoyager 25.0](https://www.brainvoyager.com/downloads/brainvoyager/), from the maker, for Windows and macOS, with 24.2.5 for Linux. The program needs a licence; the maker also names a free version for learning, BrainVoyager EDU
- [Older versions](https://helpdesk.brainvoyager.com/837648-Download-Links-Previous-BrainVoyager-Versions), from the maker, from 20.4 on

None of them was opened for this page.

## Related formats

- [BrainVoyager volume (VMR and V16)](../b/brainvoyager-vmr.md): the volume of the same program
- [FreeSurfer surface, curvature and paint files](../f/freesurfer-surface.md), [GIFTI surface](../g/gifti.md): other brain surfaces
- [SURFMODL surface](../s/surfmodl-srf.md): another format with the ending srf

## Technical specification

Numbers have the low byte first. Integers and floating point numbers have 32 bits. The parts follow each other without gaps; the positions depend on the numbers of points and triangles.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version, floating point |
| 4 | 4 | kind of surface; NeuroElf uses it as a sign for an extended list of neighbours |
| 8 | 4 | number of points |
| 12 | 4 | number of triangles |
| 16 | 12 | centre of the surface: x, y, z, floating point |

Then follow:

1. the x values of all points, then all y values, then all z values
2. the normals in the same way: all x, all y, all z
3. two colours, each of four floating point numbers (red, green, blue, opacity): one for the parts that curve outwards and one for the parts that curve inwards
4. one integer for each point that chooses its colour
5. for each point the number of its neighbours, followed by their point numbers
6. for each triangle three point numbers; the first point is number 0
7. the number of entries of a list of triangle strips, followed by the entries
8. a name of a file, ended by a zero byte

The integer of a point is 0 for the first and 1 for the second of the two colours. Values from 0x3F000000 up hold a colour of their own, with blue in the lowest byte, then green, then red. According to bvbabel the values 1000 to 1019 stand for colours of a statistical map, and 10000 to 10200 for areas.

## Open questions and notes

- The two readers disagree on the name at the end: for bvbabel it is a file with the time courses of the points, for NeuroElf it is another surface file, and there only in files of a version above 3.
- The meaning of the axes was not checked.
- The support pages of Brain Innovation that describe the format were not found at the addresses that were tried.

## Sources

- [SRF in bvbabel](https://github.com/ofgulban/bvbabel/blob/092c1de30b073c1426c0acb60b8afc2702da71bb/bvbabel/srf.py)
- [Definition of SRF in NeuroElf](https://github.com/neuroelf/neuroelf-matlab/blob/b95b22134da21f8a55d9056b529dae52b8177f1d/_core/formats/SRF.bff)
- [Rainer Goebel, "BrainVoyager – past, present, future", summary on Europe PMC](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=BrainVoyager+past+present+future&format=json&pageSize=2&resultType=core)
- Platforms: [BrainVoyager, download](https://brainvoyager.com/downloads/brainvoyager/)
