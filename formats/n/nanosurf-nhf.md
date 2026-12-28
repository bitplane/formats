---
id: nanosurf-nhf
name: "Nanosurf NHF"
also_known_as: ["Nanosurf Studio"]
kinds: ["scientific or geospatial"]
extensions: ["nhf"]
mime_types: []
platforms: []
developers: ["Nanosurf"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Nanosurf NHF

Scans and force curves from Nanosurf Studio, the later control program for Nanosurf's microscopes. The file is an HDF5 file with a fixed order of groups.

## How to recognise it

It is an HDF5 file. The top group has the attributes `nsf_file_version_major` and `nsf_file_version_minor`.

## Versions and variants

NSFopen knows version 1.1 and versions 2.x. They name many things differently.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [NSFopen](https://github.com/syrupface/NSFopen/blob/af676a65112acc107e7eae09762b3ed4b2d4f2cd/NSFopen/read/nhf.py) | reads images, force curves and grids. One of its commits is marked as written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nhf.py](https://github.com/syrupface/NSFopen/blob/af676a65112acc107e7eae09762b3ed4b2d4f2cd/NSFopen/read/nhf.py), the reader of NSFopen

## Samples

None recorded yet.

## Original software

- [Nanosurf Studio](https://www.nanosurf.com/en/software/nanosurf-studio) (Nanosurf): the maker's page
- [ANA 1.3.3.4](https://www.nanosurf.com/hubfs/downloads/ANA/Online/setup_ANA-1.3.3.4.exe) (Nanosurf, Windows): analyses measurements

Which of them write this format isn't known. None of them was opened for this page.

## Related formats

- [Nanosurf NID and EZD](../n/nanosurf-nid.md): the earlier format
- [HDF5](../h/hdf5.md): the container

## Technical specification

From NSFopen's source. No second reader was compared.

The top level has one group per measurement, and in version 2 also groups of the types `calibration` and `analysis`. The attribute `group_type` tells them apart; for a scan it is `image_line_based`. A measurement holds one group per segment, such as `Forward` and `Backward`, and a segment holds one dataset per channel.

| Attribute | Meaning |
|---|---|
| `rect_axis_size` | lines and points per line, in this order |
| `rect_axis_range` | size in y and x, in metres |
| `image_points_per_line`, `image_number_of_lines` | the same in version 1 |
| `image_size_x`, `image_size_y` | the same in version 1 |
| `scan_direction` | up or down |
| `signal_name` | name of the channel |
| `signal_calibration_min`, `signal_calibration_max` | real values for the lowest and highest whole number |
| `signal_calibration_unit` | unit, such as `meter (m)` |

Values are whole numbers. A line between the two calibration values turns them into real ones. In version 2 one extreme value of the number type is kept for "no data", and longer chains of conversions are possible: each is a dataset in the calibration group with a kind (linear, exponential or logarithmic) and its factors.

In a scan that ran upwards, row 0 is the bottom line of the picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [nhf.py](https://github.com/syrupface/NSFopen/blob/af676a65112acc107e7eae09762b3ed4b2d4f2cd/NSFopen/read/nhf.py)
