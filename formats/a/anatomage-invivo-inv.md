---
id: anatomage-invivo-inv
name: "Invivo case file (INV)"
also_known_as: ["INVFile", "Invivo Image"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["inv"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Anatomage"]
first_released: "<=2018"
date_basis: "sourced limit: a blog post of March 2018 takes such a file apart"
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

# Invivo case file (INV)

A case from Invivo, the program of Anatomage for looking at 3D X-ray scans of the head, mostly made at the dentist. One file holds the whole scan and the work done on it. The pictures are slices through the head, kept as JPEG 2000 inside an XML document.

A file of this kind also holds the patient's name.

## How to recognise it

The file begins with the text `<INVFile`. The extension is `.inv`. The block of pictures stands in the XML element `AppendedData` and begins with the bytes `20 20 20 5F`.

## Versions and variants

One reader's author met a file that calls itself version 2 and from which an older reader did not get all the pictures.

## What opens it

| Program | What it does |
|---|---|
| [Invivo](https://www.anatomage.com/invivo/) | the maker's program |
| [inv2dcm](https://github.com/mrexodia/inv2dcm/blob/d7eb2af5d6ce5b6ca630daf5e02ba6d9fb26c826/README.md) | Python; turns a file into one DICOM file |
| [InvivoConvert](https://github.com/AstrisCantCode/InvivoConvert/blob/3b174311101db68bf1880382fc40f2b674d81a8d/README.md) | Python; writes 16-bit TIFF pictures, and needs the closed program Kakadu |
| [InvivoExtractor](https://github.com/Bostwickenator/InvivoExtractor/blob/2c2f062f569a13bd04c69133fdd7d392c2219a9d/README.md) | JavaScript; writes PNG pictures |

## Documentation

- [inv2dcm.py](https://github.com/mrexodia/inv2dcm/blob/d7eb2af5d6ce5b6ca630daf5e02ba6d9fb26c826/inv2dcm.py), the source of a reader, 2026
- [Rendering and simulating digital CBCT scans](https://holland.sh/post/digital-cbct-scans/), Michael Holland, 2022: how the block of pictures was worked out, with a template for the 010 Editor
- [Reverse engineering my head](http://dev-with-alex.blogspot.com/2018/03/reverse-engineering-my-head.html), March 2018, by the author of InvivoExtractor

## Samples

None recorded yet.

## Original software

- [Invivo](https://www.anatomage.com/invivo/), Anatomage's page of the program

## Related formats

- [DICOM](../d/dicom.md): the open standard for such scans

## Technical specification

The XML part describes the machine, the patient and the volume: the dimensions, the spacing, the origin and the type of the values (`UInt16` or `Int16`).

The block inside `AppendedData`, as the reader inv2dcm takes it, all numbers little-endian and 32 bits:

| Offset | Meaning |
|---|---|
| 0 | mark, 5F202020 hexadecimal |
| 4 | number of JPEG 2000 streams |
| 8 | slices in each stream |
| 12 | slices in the last stream |
| 16 | the size of each stream in bytes, one number per stream |
| after that | the streams, one behind the other |

Each stream holds several slices as its colour components. In the scan that Michael Holland took apart there were 63 streams of 7 components. The streams have no JP2 wrapping and begin with `FF 4F FF 51`.

## Open questions and notes

- Raw bytes stand in the middle of the XML, so an ordinary XML reader stops there. The block has to be cut out first.
- The scan often comes as a Windows program with the viewer and the case in one file. The viewer writes the case out as `Patient.inv` when it runs.

## Sources

- [inv2dcm.py](https://github.com/mrexodia/inv2dcm/blob/d7eb2af5d6ce5b6ca630daf5e02ba6d9fb26c826/inv2dcm.py)
- [Rendering and simulating digital CBCT scans](https://holland.sh/post/digital-cbct-scans/)
- [Reverse engineering my head](http://dev-with-alex.blogspot.com/2018/03/reverse-engineering-my-head.html)
