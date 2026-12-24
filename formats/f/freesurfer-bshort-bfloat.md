---
id: freesurfer-bshort-bfloat
name: "FreeSurfer bshort and bfloat volume"
also_known_as: ["bvolume", "bfile", "FS-FAST volume"]
kinds: ["scientific or geospatial"]
extensions: ["bshort", "bfloat", "bhdr"]
mime_types: []
platforms: []
developers: ["Massachusetts General Hospital"]
first_released: "unknown"
date_basis: "the description gives no date"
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

# FreeSurfer bshort and bfloat volume

An old way of storing brain scans in FreeSurfer and its FS-FAST tools: one file of raw pixels for each slice, with small text files next to it. A slice file can hold many time points.

## How to recognise it

- File names such as `f_000.bshort`, `f_001.bshort` with `f_000.hdr` beside them. The number has three digits and starts at 000.
- The `.hdr` file is one line with four numbers.

## Versions and variants

- `bshort`: 16-bit signed integers.
- `bfloat`: 32-bit floats.

## What opens it

| Program | What it does |
|---|---|
| [FreeSurfer](https://github.com/freesurfer/freesurfer) | Reads and writes both forms; `mri_convert` turns them into other formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [bfile.tex](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/fsfast/docs/bfile.tex), FreeSurfer's description of the format
- [bfileio.cpp](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/bfileio.cpp) and [mriio.cpp](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/mriio.cpp), FreeSurfer's readers and writers

## Samples

None recorded yet.

## Original software

- FreeSurfer and FS-FAST

## Related formats

- [FreeSurfer COR volume](../f/freesurfer-cor.md) and [FreeSurfer MGH / MGZ](../f/freesurfer-mgh-mgz.md): FreeSurfer's other volume formats
- [NIfTI](../n/nifti.md): used today for the same data

## Technical specification

For a volume called `stem`:

| File | Content |
| --- | --- |
| `stem_000.bshort` or `stem_000.bfloat` and so on | Pixels of one slice |
| `stem_000.hdr` and so on | Text: rows, columns, time points, byte order (0 big-endian, 1 little-endian) |
| `stem.bhdr` | Text: size and position of the volume; may be missing |

The pixels have no header. The first row comes first, then the second and so on; when the slice is complete, the next time point follows.

`stem.bhdr` has one `name: value` pair on each line: `cols`, `rows`, `nslices`, `n_time_points`, `slice_thick`, the corners `top_left`, `top_right` and `bottom_right` and the direction `normal`, each as three lines ending in `_r`, `_a` and `_s` (right, anterior, superior, in mm), then `image_te`, `image_tr` (in seconds), `image_ti` and `flip_angle`.

## Open questions and notes

- Without a `.hdr` file FreeSurfer takes the pixels as big-endian.

## Sources

- [bfile.tex](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/fsfast/docs/bfile.tex)
- [bfileio.cpp](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/bfileio.cpp)
- [mriio.cpp](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/mriio.cpp)
