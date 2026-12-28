---
id: nanosurf-nid
name: "Nanosurf NID and EZD"
also_known_as: ["Nanosurf easyScan data"]
kinds: ["scientific or geospatial"]
extensions: ["nid", "ezd"]
mime_types: []
platforms: ["Windows"]
developers: ["Nanosurf"]
first_released: "<=2005"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Nanosurf NID and EZD

Scans from the atomic force and tunnelling microscopes of the maker Nanosurf. A file has a readable header and one or more channels as plain whole numbers.

## How to recognise it

The first line is `[DataSet]`. The values start after the two characters `#!`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/nanosurf) | reads, also force curves |
| [SciFiReaders](https://github.com/pycroscopy/SciFiReaders/blob/2905c58bc37092e55af435641fc07a1c5059e7c9/SciFiReaders/readers/microscopy/spm/afm/nanosurf.py) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/EZD.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ezdfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ezdfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [The readers of AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/nanosurf)

## Samples

None recorded yet.

## Original software

- [Software page of Nanosurf](https://www.nanosurf.com/en/support/software), control program Easyscan 2 (`Setup_Easyscan2_v3100.exe`) and updates of Nanosurf Report 5 and 6, for Windows

It was not opened for this page.

## Related formats

- [Nanosurf NHF](../n/nanosurf-nhf.md): the later format
- [Nanosurf PLT](../n/nanosurf-plt.md): a text export
- [EzCad laser marking job](../e/ezcad-ezd.md) shares the ending `.ezd`

## Technical specification

From Gwyddion's source.

The header has sections with a name in square brackets and lines `key=value`. Lines that start with `--` are comments.

- `[DataSet]` lists the channels: `GroupCount` is the number of groups, `Gr0-Count` the number of channels in group 0, and `Gr0-Ch0` the name of the section for channel 0 of that group
- `[DataSet-Info]` has the date, the time and the settings
- each channel has its own section, with the keys below

| Key | Meaning |
|---|---|
| `SaveMode` | `Binary` |
| `SaveBits` | 8, 16 or 32 |
| `SaveSign` | `Signed` |
| `SaveOrder` | `Intel`: low byte first |
| `Frame` | `Scan forward` or `Scan backward` |
| `Points`, `Lines` | width and height |
| `Dim0Name`, `Dim0Unit`, `Dim0Min`, `Dim0Range` | the x axis |
| `Dim1…` | the y axis |
| `Dim2…` | the measured value |

After `#!` the channels follow each other in the order of the groups, without a gap. With b bits, a value v becomes (v / 2^b + 1/2) × `Dim2Range` + `Dim2Min`. The bottom row comes first. Channels with a single line are curves.

## Open questions and notes

None recorded yet.

## Sources

- Date: [ezdfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ezdfile.c)
- [The readers of AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/nanosurf)
