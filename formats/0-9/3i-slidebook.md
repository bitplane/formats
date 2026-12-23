---
id: 3i-slidebook
name: "3i SlideBook"
also_known_as: ["SlideBook SLD", "SLDY"]
kinds: ["scientific or geospatial"]
extensions: ["sld", "sldy", "sldyz"]
mime_types: []
platforms: ["Windows"]
developers: ["Intelligent Imaging Innovations (3i)"]
first_released: "~1998"
date_basis: "estimate, with a sourced limit of <=2006"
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

# 3i SlideBook

Files from SlideBook, the microscope control and analysis program from Intelligent Imaging Innovations (3i). They hold 3D image stacks over time and several colour channels, with the details of how they were taken. There are two different formats: the older single file `.sld`, and `.sldy`, which points to a folder of separate files.

## How to recognise it

By extension: `.sld`, `.sldy`, and `.sldyz` for the compressed form. No signature was found, and `.sld` is also used by AutoCAD slides and other formats.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| .sld | by 2006 | One file holding all images and metadata. Bio-Formats lists versions 4.1, 4.2, 5.0, 5.5 and 6.0 | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/3i-slidebook.html), [3i](https://www.intelligent-imaging.com/slidebook) |
| .sldy | by 2022 | A folder of image and metadata files, made for sets of 100 GB and more. Bio-Formats calls it SlideBook 7 and read it first from SlideBook 2021 | [Bio-Formats history](https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst), [3i](https://www.intelligent-imaging.com/slidebook) |
| .sldyz | not found | `.sldy` with lossless compression | [3i](https://www.intelligent-imaging.com/slidebook) |

## What opens it

| Program | What it does |
|---|---|
| SlideBook (closed, by 3i) | the original program; 3i also gives away a program that exports the files to OME-TIFF |
| Bio-Formats, SlidebookReader | reads `.sld` 4.1 to 6.0, pixels rated very good; no writing. It warns that not all metadata is read |
| Bio-Formats, SlideBook7Reader | reads `.sldy`, pixels rated outstanding; no writing. Contributed by 3i in 2022 |
| 3i's own SlideBook reader | a closed add-on for Bio-Formats, kept by 3i |
| bioio-sldy (Python, MIT) | reads `.sldy`; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: 3i SlideBook](https://bio-formats.readthedocs.io/en/stable/formats/3i-slidebook.html) and [3i SlideBook 7](https://bio-formats.readthedocs.io/en/stable/formats/3i-slidebook-7.html). It has 3i's specification for the second but may not pass it on; for the first it has none.
- [bioio-sldy source](https://github.com/bioio-devs/bioio-sldy), a readable description of the `.sldy` folder

## Samples

None recorded yet.

## Original software

- [SlideBook](https://www.intelligent-imaging.com/slidebook), sold by 3i, writes all three

## Related formats

None recorded yet.

## Technical specification

**`.sldy`**, from 3i's page and the source of bioio-sldy: the `.sldy` file points to a folder of separate files. Pixels are in `.npy` files, which bioio-sldy opens with Python's NumPy library, with the time point and channel in the file name. Metadata is in YAML text files such as `ImageRecord.yaml`, `ChannelRecord.yaml`, `ElapsedTimes.yaml`, `StagePositionData.yaml` and `MaskRecord.yaml`. The YAML can repeat a key within one block, so bioio-sldy needs special handling for it.

**`.sld`**: no public description was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://bio-formats.readthedocs.io/en/latest/formats/3i-slidebook.html>
- [Bio-Formats version history](https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst): `.sld` support on 6 October 2006, SlideBook 7 in 6.10.0 (May 2022)
- [bioio-sldy on PyPI](https://pypi.org/project/bioio-sldy/) and its [`sldy_image.py`](https://raw.githubusercontent.com/bioio-devs/bioio-sldy/main/bioio_sldy/sldy_image.py)
- [3i: SlideBook](https://www.intelligent-imaging.com/slidebook)
