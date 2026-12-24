---
id: freesurfer-cor
name: "FreeSurfer COR volume"
also_known_as: ["COR files", "coronal slice files"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Massachusetts General Hospital"]
first_released: "unknown"
date_basis: "the source gives no date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# FreeSurfer COR volume

A brain scan as a folder of 256 files, one for each slice from back to front. Every slice has 256 by 256 pixels of one byte. FreeSurfer used it before its [MGH](../f/freesurfer-mgh-mgz.md) format.

## How to recognise it

- A folder with the files `COR-001` to `COR-256`, each 65,536 bytes long, and a text file `COR-.info`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FreeSurfer](https://github.com/freesurfer/freesurfer) | Reads and writes it; `mri_convert` turns it into other formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [corio.cpp](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/corio.cpp), with a comment on the order of slices, rows and columns
- [mriio.cpp](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/mriio.cpp), functions `corRead` and `corWrite`, for the text file

## Samples

None recorded yet.

## Original software

- FreeSurfer

## Related formats

- [FreeSurfer MGH / MGZ](../f/freesurfer-mgh-mgz.md): the format that FreeSurfer uses now
- [FreeSurfer bshort and bfloat volume](../f/freesurfer-bshort-bfloat.md): FreeSurfer's raw format for time series

## Technical specification

The slice files have no header: 256 rows of 256 unsigned bytes.

- Slices run from the back of the head to the front.
- Rows run from top to bottom.
- Columns run from the right of the head to the left.

`COR-.info` is text with one name and value on each line:

| Name | Meaning |
| --- | --- |
| `imnr0`, `imnr1` | First and last slice |
| `ptype` | Pixel type, 2 |
| `x`, `y` | Width and height |
| `fov` | Field of view |
| `thick`, `psiz` | Slice thickness and pixel size |
| `locatn` | Location |
| `strtx`, `endx`, `strty`, `endy`, `strtz`, `endz` | Edges of the volume |
| `tr`, `te`, `ti`, `flip angle` | Scan settings |
| `ras_good_flag` | 1 if the next four lines count |
| `x_ras`, `y_ras`, `z_ras` | Direction of columns, rows and slices |
| `c_ras` | Centre of the volume |
| `xform` | Name of a file with a transform |

Lengths in `fov`, `thick`, `psiz` and the edges are in metres.

## Open questions and notes

- All sources used are FreeSurfer's own code.

## Sources

- [corio.cpp](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/corio.cpp)
- [mriio.cpp](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/mriio.cpp)
