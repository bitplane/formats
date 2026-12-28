---
id: ctf-mri
name: "CTF MRI (MRI)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["mri"]
mime_types: []
platforms: []
developers: ["CTF Systems"]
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
needs: ["date", "samples"]
---

# CTF MRI (MRI)

The scan of a head that goes with a measurement of brain activity by a CTF machine. It is a cube of 256 slices of 256 by 256 pixels.

## How to recognise it

Older files begin with `CTF_MRI_FORMAT VER `, followed by the version, such as `2.2`. Files of version 4 are made of named entries, among them `_CTFMRI_VERSION`.

Name other tools give it: `CTF MEG Magnetic Resonance Imaging data` (TrID).

## Versions and variants

| Version | Build |
|---|---|
| 2.2 | a header of 1028 bytes, then the voxels |
| 4.1 | named entries; each slice is an entry of its own |

## What opens it

| Program | What it does |
|---|---|
| [FieldTrip](https://github.com/fieldtrip/fieldtrip/blob/1dc3bf1d56f7641564e4dc2e9427fd2fd3140c80/fileio/private/read_ctf_mri.m) (MATLAB, open source) | reads version 2.2, and [version 4.1](https://github.com/fieldtrip/fieldtrip/blob/1dc3bf1d56f7641564e4dc2e9427fd2fd3140c80/fileio/private/read_ctf_mri4.m) with a second function |
| [Brainstorm](https://github.com/brainstorm-tools/brainstorm3/blob/1c57acc3c6f4da7001231d235f3a8b9a960a3201/toolbox/io/in_mri_ctf.m) (MATLAB, open source) | reads, and [writes](https://github.com/brainstorm-tools/brainstorm3/blob/1c57acc3c6f4da7001231d235f3a8b9a960a3201/toolbox/io/out_mri_ctf.m) |
| Thumbs Plus | named in its [format list](http://web.archive.org/web/20090207064238id_/http://cerious.com:80/%5C/sp/formats.shtml) as "MRI scan"; whether this format is meant is not certain |

## Documentation

- [read_ctf_mri.m](https://github.com/fieldtrip/fieldtrip/blob/1dc3bf1d56f7641564e4dc2e9427fd2fd3140c80/fileio/private/read_ctf_mri.m): the header of version 2.2, field by field
- [read_ctf_mri4.m](https://github.com/fieldtrip/fieldtrip/blob/1dc3bf1d56f7641564e4dc2e9427fd2fd3140c80/fileio/private/read_ctf_mri4.m): the names of the entries in version 4.1
- [TrID definitions, letter M](https://mark0.net/soft-trid-deflist-m.html): made from 4 files

## Samples

None recorded yet.

## Original software

- [CTF](https://www.ctf.com/), the maker of the machines. No download was found.

## Related formats

None known.

## Technical specification

Version 2.2, numbers big-endian:

| Part | Content |
|---|---|
| 32 bytes | the text with the version |
| 16-bit number | size of the image, always 256 |
| 16-bit number | bytes per voxel, 1 or 2 |
| the rest up to byte 1028 | clipping range, orientation, millimetres per voxel, marked points of the head, details of the scan, turning and a 4 by 4 matrix |
| from byte 1028 | 256 x 256 x 256 voxels, running from front to back, then top to bottom, then left to right |

The header can also hold the number of the patient.

In version 4.1 the slices are named `_CTFMRI_SLICE_DATA#00001` to `#00256`. `_CTFMRI_SIZE` and `_CTFMRI_DATASIZE` give the size and the bytes per voxel.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [read_ctf_mri.m](https://github.com/fieldtrip/fieldtrip/blob/1dc3bf1d56f7641564e4dc2e9427fd2fd3140c80/fileio/private/read_ctf_mri.m)
- [read_ctf_mri4.m](https://github.com/fieldtrip/fieldtrip/blob/1dc3bf1d56f7641564e4dc2e9427fd2fd3140c80/fileio/private/read_ctf_mri4.m)
- [TrID definitions](https://mark0.net/soft-trid-deflist-m.html)
