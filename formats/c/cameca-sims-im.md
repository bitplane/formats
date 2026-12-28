---
id: cameca-sims-im
name: "Cameca SIMS image (IM)"
also_known_as: ["NanoSIMS image", "Cameca IM"]
kinds: ["scientific or geospatial"]
extensions: ["im"]
mime_types: []
platforms: []
developers: ["Cameca"]
first_released: ""
date_basis: "the readers give no date"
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

# Cameca SIMS image (IM)

Pictures from Cameca's ion microscopes, such as the NanoSIMS. The machine scans a sample with an ion beam and counts the ions of several masses at once, so one file holds a picture for each mass, often in many layers.

## How to recognise it

- No signature. The second 32-bit number is the kind of measurement: 27 is an image. The byte order in which it gives a small number is the byte order of the file.

## Versions and variants

| Kind | Measurement |
| --- | --- |
| 27 | Image |
| 29 | Grain mode image |
| 39 | Line scan image |
| 41 | Image made by moving the stage |

Other numbers stand for measurements without pictures, such as depth profiles and isotope ratios; those files end in `.dp` or `.is`.

## What opens it

| Program | What it does |
|---|---|
| [OpenMIMS](https://github.com/BWHCNI/OpenMIMS) | Plug-in for ImageJ, opens the files and writes [NRRD](../n/nrrd.md) |
| [sims](https://github.com/zanpeeters/sims) | Python library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mims_Reader.java](https://github.com/BWHCNI/OpenMIMS/blob/0af175e59d8777ad8fa856e74acf09e0d6d36083/src/main/java/com/nrims/data/Mims_Reader.java), OpenMIMS' reader
- [sims.py](https://github.com/zanpeeters/sims/blob/771d4c22134aa8bcca2d94be4b59c70f579a31f7/sims/sims.py), the reader of the Python library, which knows more header parts

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and its programs, without a result. The maker's site refuses automated readers and was not opened.

## Related formats

- [NRRD](../n/nrrd.md): OpenMIMS' own output

## Technical specification

Byte order can be either. The file is a header of variable length and then the pixels.

| Offset | Type | Content |
| --- | --- | --- |
| 0 | int32 | Release of the layout, for example 4108 |
| 4 | int32 | Kind of measurement |
| 8 | int32 | Size of the whole header; the pixels start here |
| 12 | int32 | Kind of sample |
| 16 | int32 | 1 if pixels are included |
| 20 | int32 x 2 | Stage position x and y |
| 28 | 32 bytes | Name of the measurement |
| 60 | 16 bytes | User |
| 76 | int32 | Stage position z |
| 92 | 16 bytes | Date |
| 108 | 16 bytes | Time |
| 124 | | Settings of the scan, then the number of masses |

For kinds 27, 29 and 39 the settings are, among others: file name (16 bytes), duration, number of cycles, scan type, magnification, beam settings, and a reference signal. The number of masses follows, then 10 pointers, or 60 from release 4108 on.

For each mass there is a record of 192 bytes: number of the detector carriage, an unknown number, the mass as a 64-bit float, two numbers for the role and the detector, waiting and counting time as 64-bit floats, offset, magnetic field, and 144 bytes that describe the ion: up to five elements, their isotopes, their counts and its charge.

Newer releases add further sections for the NanoSIMS. **The last 84 bytes of the header** describe the pictures:

| Offset in these | Type | Content |
| --- | --- | --- |
| 0 | int32 | 84 |
| 4 | int16 | Type |
| 6 | int16 x 2 | Width and height |
| 10 | int16 | Bytes for each pixel, 2 or 4 |
| 12 | int16 | Number of masses |
| 14 | int16 | Number of layers |
| 16 | int32 | Size of the scanned square |
| 20 | 64 bytes | Name |

The pixels are unsigned whole numbers, row by row. All masses of the first layer come first, then all masses of the second.

## Open questions and notes

- The two readers disagree on the description of the ion: sims.py has three unused bytes before the list of elements, OpenMIMS after it.

## Sources

- [Mims_Reader.java](https://github.com/BWHCNI/OpenMIMS/blob/0af175e59d8777ad8fa856e74acf09e0d6d36083/src/main/java/com/nrims/data/Mims_Reader.java)
- [sims.py](https://github.com/zanpeeters/sims/blob/771d4c22134aa8bcca2d94be4b59c70f579a31f7/sims/sims.py)
