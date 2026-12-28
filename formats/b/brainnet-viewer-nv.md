---
id: brainnet-viewer-nv
name: "BrainNet Viewer surface, node and edge files"
also_known_as: ["BrainNet Viewer NV"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["nv", "node", "edge"]
mime_types: []
platforms: ["MATLAB"]
developers: ["Mingrui Xia, Jinhui Wang and Yong He"]
first_released: "<=2013"
date_basis: "sourced limit: paper on the program of July 2013"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# BrainNet Viewer surface, node and edge files

BrainNet Viewer is a program for MATLAB that draws networks of the brain: balls for the places, lines for the connections between them, and around them the see-through surface of a brain. The surface comes from a text file with the ending `.nv`, the places from a `.node` file and the connections from an `.edge` file.

## How to recognise it

The `.nv` file has no mark. After lines starting with `#` there is a line with a single number, then as many lines with three numbers each, again a line with a single number, and as many lines with three whole numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BrainNet Viewer | reads all three |
| BRAPH 2 | brain analysis program for MATLAB, reads the surface files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BrainNet Viewer manual: data formats and coordinates](https://github.com/mingruixia/BrainNet-Viewer/blob/9a56dcd212190f0844d680e229a7cdbfbe4eb0a5/docs/manual/en/M02_Data_Formats_Coordinates.md)
- [Reader of the surface files in BrainNet Viewer](https://github.com/mingruixia/BrainNet-Viewer/blob/9a56dcd212190f0844d680e229a7cdbfbe4eb0a5/src/matlab/BrainNetViewer/%2Bbrainnet/%2Bio/readSurface.m)
- [Paper on BrainNet Viewer, data on Europe PMC](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE:%22BrainNet%20Viewer%22&format=json&pageSize=30): authors and date
- By other people: [surface reader of BRAPH 2](https://github.com/braph-software/BRAPH-2/blob/82b91a3cb47113b0296e9942ff169a58d8a1ba9d/braph2genesis/src/atlas/_ImporterBrainSurfaceNV.gen.m)

## Samples

- [BrainNet Viewer](https://github.com/mingruixia/BrainNet-Viewer/tree/9a56dcd212190f0844d680e229a7cdbfbe4eb0a5): surfaces in `resources/atlases`, such as `human/SUIT/SUIT_pial.nv`, and pairs of `.node` and `.edge` files in `src/matlab/BrainNetViewer/Data/ExampleFiles`, such as `AtlasNetworks/AAL116_GroupFC.node` and `.edge` (not opened)

## Original software

- [BrainNet Viewer](https://github.com/mingruixia/BrainNet-Viewer/tree/9a56dcd212190f0844d680e229a7cdbfbe4eb0a5), the source, for MATLAB
- [Versions 1.6 and 2.0.0](https://github.com/mingruixia/BrainNet-Viewer/tags), from the same authors

None of them was opened for this page.

## Related formats

- [FreeSurfer surface, curvature and paint files](../f/freesurfer-surface.md), [BrainVoyager surface (SRF)](../b/brainvoyager-srf.md), [GIFTI surface](../g/gifti.md): other surfaces that the program or its neighbours read
- [TetGen files (NODE, POLY, SMESH, ELE, FACE, EDGE)](../t/tetgen.md): also has files ending in `.node` and `.edge`, with other contents

## Technical specification

All three are plain text.

### Surface (`.nv`)

- lines that start with `#` are comments
- the number of points
- a line `x y z` for each point
- the number of triangles
- a line with three point numbers for each triangle; the first point is number 1

### Places (`.node`)

One line for each place: `x y z colour size label`. The label `-` means that there is none.

### Connections (`.edge`)

A square table of numbers with one row and one column for each place, in the order of the `.node` file. A 0 means that there is no connection.

## Open questions and notes

- The coordinates are those of the brain space in which the surface was made; the file doesn't name it.
- BRAPH 2 reads the numbers in the same order, but does not skip lines that start with `#`; so its reader fails on a file with comments.

## Sources

- [BrainNet Viewer manual: data formats and coordinates](https://github.com/mingruixia/BrainNet-Viewer/blob/9a56dcd212190f0844d680e229a7cdbfbe4eb0a5/docs/manual/en/M02_Data_Formats_Coordinates.md)
- [Reader of the surface files in BrainNet Viewer](https://github.com/mingruixia/BrainNet-Viewer/blob/9a56dcd212190f0844d680e229a7cdbfbe4eb0a5/src/matlab/BrainNetViewer/%2Bbrainnet/%2Bio/readSurface.m)
- [Paper on BrainNet Viewer, data on Europe PMC](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE:%22BrainNet%20Viewer%22&format=json&pageSize=30)
- [surface reader of BRAPH 2](https://github.com/braph-software/BRAPH-2/blob/82b91a3cb47113b0296e9942ff169a58d8a1ba9d/braph2genesis/src/atlas/_ImporterBrainSurfaceNV.gen.m)
