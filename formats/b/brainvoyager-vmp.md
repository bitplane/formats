---
id: brainvoyager-vmp
name: "BrainVoyager volume map (VMP)"
also_known_as: ["BrainVoyager VMP", "NR-VMP", "AR-VMP", "Native resolution volume map", "Anatomical resolution volume map"]
kinds: ["scientific or geospatial"]
extensions: ["vmp"]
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
needs: ["samples", "original software"]
---

# BrainVoyager volume map (VMP)

The VMP file holds the results of a statistical test for every point of a brain in the program BrainVoyager, such as t values or correlations. The program lays them in colour over the [anatomical picture](../b/brainvoyager-vmr.md). One file can hold several maps.

## How to recognise it

A map in native resolution (NR-VMP) starts with the bytes `D4 C3 B2 A1`. A 16-bit version follows, 6 in the files that bvbabel reads.

A map in anatomical resolution (AR-VMP) has no mark. It starts with the 16-bit version.

## Versions and variants

| Variant | Difference |
|---|---|
| NR-VMP | points as large as those of the scan; carries the names of the files it was made from |
| AR-VMP | points as fine as those of the anatomical picture |
| AR-VMP version 1 | the oldest, marked in NeuroElf as from BrainVoyager 2000; its header is made of 16-bit numbers |
| AR-VMP version 2 and later | 32-bit numbers; version 3 added colours for negative values, version 5 the name of a colour table |

NeuroElf lists versions 1 to 6.

## What opens it

| Program | What it does |
|---|---|
| BrainVoyager (Windows, Linux, macOS, closed) | the original program |
| bvbabel | Python library, reads and writes NR-VMP version 6 |
| NeuroElf | tools for MATLAB, reads and writes both kinds |

## Documentation

- [VMP in bvbabel](https://github.com/ofgulban/bvbabel/blob/092c1de30b073c1426c0acb60b8afc2702da71bb/bvbabel/vmp.py)
- [Definition of VMP in NeuroElf](https://github.com/neuroelf/neuroelf-matlab/blob/b95b22134da21f8a55d9056b529dae52b8177f1d/_core/formats/VMP.bff) by Jochen Weber
- [BrainVoyager formats in the notes of nibabel](https://nipy.org/nibabel/devel/bv_formats.html), with the two kinds of map
- [Rainer Goebel, "BrainVoyager – past, present, future", summary on Europe PMC](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=BrainVoyager+past+present+future&format=json&pageSize=2&resultType=core)

## Samples

None recorded yet.

## Original software

- [BrainVoyager, download](https://brainvoyager.com/downloads/brainvoyager/)

## Related formats

- [BrainVoyager volume (VMR and V16)](../b/brainvoyager-vmr.md): the anatomical picture under the map
- [BrainVoyager surface (SRF)](../b/brainvoyager-srf.md): surfaces of the same program

## Technical specification

All numbers have the low byte first. Texts end with a zero byte.

NR-VMP, header:

| Type | Meaning |
|---|---|
| 4 bytes | `D4 C3 B2 A1` |
| 16-bit | version |
| 16-bit | kind of document |
| 32-bit | number of maps |
| 32-bit | number of time points |
| 32-bit | number of parameters |
| 4 × 32-bit | first and last parameter to show; first and last for the fingerprint |
| 6 × 32-bit | start and end of the box in x, y and z |
| 32-bit | resolution |
| 3 × 32-bit | size of the anatomical picture in x, y and z |
| 3 texts | names of the VTC file, the protocol file and the VOI file |

Then for each map:

| Type | Meaning |
|---|---|
| 32-bit | kind of map; 3 is a cross-correlation |
| 2 floats | lower and upper threshold |
| text | name |
| 4 × 3 bytes | colours for the smallest and largest positive and negative values |
| 1 byte | whether these colours are used |
| text | name of the colour table, from version 6 |
| float | how far the map lets the picture through |
| 4 × 32-bit | only for kind 3: number of lags, smallest and largest lag shown, and whether the correlation or the lag is shown |
| 32-bit, 1 byte | smallest cluster shown, and whether this is on |
| 32-bit | whether values above the upper threshold are shown |
| 2 × 32-bit | degrees of freedom |
| 1 byte | whether positive and negative values are shown |
| 32-bit | number of points used |
| 32-bit | number of rows in the table of thresholds for the false discovery rate |
| 3 floats for each row | the table |
| 32-bit | row in use |

Then come the time points of each map as floats, the names of the parameters and their values. The values of the maps are last, as 32-bit floats: map after map, in each z, then y, then x fastest. The size of a map along each axis is (end − start) ÷ resolution, rounded down.

In an AR-VMP file the header has fewer fields and the maps are one point longer along each axis: (end − start) ÷ resolution + 1. NeuroElf's definition has the full list.

In a map of kind 3 with one map in the file, bvbabel takes the whole part of a value as the lag and the rest as the correlation.

## Open questions and notes

- A list of endings names the two kinds `.ar-wmp` and `.nr-vmp`. The two readers use only `.vmp`.

## Sources

- Date: [Rainer Goebel, "BrainVoyager – past, present, future"](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=BrainVoyager+past+present+future&format=json&pageSize=2&resultType=core)
- [VMP in bvbabel](https://github.com/ofgulban/bvbabel/blob/092c1de30b073c1426c0acb60b8afc2702da71bb/bvbabel/vmp.py)
- [Definition of VMP in NeuroElf](https://github.com/neuroelf/neuroelf-matlab/blob/b95b22134da21f8a55d9056b529dae52b8177f1d/_core/formats/VMP.bff)
- [BrainVoyager formats in the notes of nibabel](https://nipy.org/nibabel/devel/bv_formats.html)
