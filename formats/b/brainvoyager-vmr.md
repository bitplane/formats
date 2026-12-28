---
id: brainvoyager-vmr
name: "BrainVoyager volume (VMR and V16)"
also_known_as: ["BrainVoyager VMR", "BrainVoyager V16", "BrainVoyager QX anatomical 3D data set"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["vmr", "v16"]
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

# BrainVoyager volume (VMR and V16)

The VMR file is the anatomical picture of a head in the program BrainVoyager: a block of grey values, one byte for each point in space. The V16 file next to it keeps the same picture with 16-bit values.

## How to recognise it

There is no mark. The file starts with four 16-bit numbers, low byte first: the version (up to 4 is known) and the three sizes, often 256 each. The file must be longer than the product of the three sizes.

NeuroElf also reads files without a version, which start with the three sizes.

## Versions and variants

| File | Difference |
|---|---|
| VMR version 3 and later | the four numbers for the place in a larger cube are there |
| VMR version 4 | has one more byte for the reference space |
| V16 | two bytes for each value; the 8-bit file is made from it for display |

## What opens it

| Program | What it does |
|---|---|
| BrainVoyager | the original program |
| bvbabel | Python library, reads and writes both |
| NeuroElf | tools for MATLAB, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VMR in bvbabel](https://github.com/ofgulban/bvbabel/blob/092c1de30b073c1426c0acb60b8afc2702da71bb/bvbabel/vmr.py)
- [V16 in bvbabel](https://github.com/ofgulban/bvbabel/blob/092c1de30b073c1426c0acb60b8afc2702da71bb/bvbabel/v16.py)
- [Definition of VMR in NeuroElf](https://github.com/neuroelf/neuroelf-matlab/blob/b95b22134da21f8a55d9056b529dae52b8177f1d/_core/formats/VMR.bff) by Jochen Weber
- [Rainer Goebel, "BrainVoyager – past, present, future", summary on Europe PMC](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=BrainVoyager+past+present+future&format=json&pageSize=2&resultType=core)

## Samples

None recorded yet.

## Original software

- [BrainVoyager](https://www.brainvoyager.com/), Brain Innovation: the present version, for Windows, macOS and Linux
- [Support page of BrainVoyager](https://support.brainvoyager.com/), leads to links for older versions

None of them was opened for this page.

## Related formats

- [BrainVoyager volume map (VMP)](../b/brainvoyager-vmp.md): results of tests, shown over such a volume
- [BrainVoyager surface (SRF)](../b/brainvoyager-srf.md): surfaces made from such a volume
- [FreeSurfer MGH / MGZ](../f/freesurfer-mgh-mgz.md): volume of another brain program

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version |
| 2 | 2 | size in x |
| 4 | 2 | size in y |
| 6 | 2 | size in z |

Then the values, x fastest, then y, then z. In the program's own system x runs from the front of the head to the back, y from top to bottom and z from left to right.

After the values:

| Type | Meaning |
|---|---|
| 4 × 16-bit integer | only version 3 and later: place of the block in a larger cube in x, y and z, and the size of that cube |
| 32-bit integer | 1 if the data on the position of the slices were checked |
| 32-bit integer | coordinate system |
| 3 floats | centre of the first slice: x, y, z |
| 3 floats | centre of the last slice |
| 3 floats | direction of the rows |
| 3 floats | direction of the columns |
| 2 × 32-bit integer | rows and columns of a slice |
| 2 floats | size of the picture along rows and columns in millimetres |
| 2 floats | thickness of a slice and gap between slices in millimetres |
| 32-bit integer | number of changes made to the block so far, followed by their records |
| 1 byte | whether left and right are as in radiology or as in neurology |
| 1 byte | only version 4: reference space |
| 3 floats | size of a point in x, y and z |
| 1 byte | whether this size was checked (bvbabel); see below |
| 1 byte | whether this size is in Talairach millimetres (bvbabel); see below |
| 3 × 32-bit integer | smallest, mean and largest value of the 16-bit data |

A record of a change has a name ended by a zero byte, a 32-bit kind (1 rigid, 2 affine, 4 to Talairach space, 5 back from it), the name of the file it came from, ended by a zero byte, the 32-bit number of values, and the values as floats.

## Open questions and notes

- The two readers name the last two single bytes the other way round: NeuroElf has "in Talairach space" first and "checked" second.
- For a rigid change NeuroElf reads nine values, without looking at the number of values in the record; bvbabel goes by that number.

## Sources

- [VMR in bvbabel](https://github.com/ofgulban/bvbabel/blob/092c1de30b073c1426c0acb60b8afc2702da71bb/bvbabel/vmr.py)
- [V16 in bvbabel](https://github.com/ofgulban/bvbabel/blob/092c1de30b073c1426c0acb60b8afc2702da71bb/bvbabel/v16.py)
- [Definition of VMR in NeuroElf](https://github.com/neuroelf/neuroelf-matlab/blob/b95b22134da21f8a55d9056b529dae52b8177f1d/_core/formats/VMR.bff)
- [Rainer Goebel, "BrainVoyager – past, present, future", summary on Europe PMC](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=BrainVoyager+past+present+future&format=json&pageSize=2&resultType=core)
- Platforms: [BrainVoyager, download](https://brainvoyager.com/downloads/brainvoyager/)
