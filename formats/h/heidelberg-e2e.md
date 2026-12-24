---
id: heidelberg-e2e
name: "Heidelberg E2E file"
also_known_as: ["Heidelberg Eye Explorer E2E", "E2E export"]
kinds: ["scientific or geospatial"]
extensions: ["e2e", "sdb"]
mime_types: []
platforms: []
developers: ["Heidelberg Engineering"]
first_released: "<=2015"
date_basis: "copyright year of UOCTE, the oldest reader found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation"]
---

# Heidelberg E2E file

The own file of Heidelberg Engineering's HEYEX software for eye scans. It is a small database: patients, visits and scans, with pictures, layer lines and texts as separate records.

## How to recognise it

- The file starts with `CMDb`; `MDbMDir` follows at offset 36.
- Some files have 64 bytes in front that start with `E2EMultipleVolumeFile`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [eyepy](https://github.com/MedVisBonn/eyepy) | Python library that reads it |
| [OCT-Converter](https://github.com/marksgraham/OCT-Converter) | Python library that reads it |
| [LibE2E](https://github.com/neurodial/LibE2E) | C++ library that reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [e2e.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/e2e.py) and [e2e_binary.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/binary_structs/e2e_binary.py), OCT-Converter's reader
- [load_heidelberg.cpp](https://github.com/TSchlosser13/UOCTE/blob/3a7c8dfbdc3f6086090372067ae98a7e95c6868f/src/io/load_heidelberg.cpp), UOCTE's reader
- [he_e2e.md](https://github.com/MedVisBonn/eyepy/blob/532c0f57501a0b61e03b0cf26055721a00b72d10/docs/formats/he_e2e.md) and [he_e2e_structure_doc.md](https://github.com/MedVisBonn/eyepy/blob/532c0f57501a0b61e03b0cf26055721a00b72d10/docs/formats/he_e2e_structures/he_e2e_structure_doc.md), eyepy's description
- [dictentryrawdata.h](https://github.com/neurodial/LibE2E/blob/d26d2d9db64c5f765c0241ecc22177bb0c440c87/E2E/datadict/dictentryrawdata.h), [e2emdbdata.cpp](https://github.com/neurodial/LibE2E/blob/d26d2d9db64c5f765c0241ecc22177bb0c440c87/E2E/datadict/e2emdbdata.cpp) and the folder [dataelements](https://github.com/neurodial/LibE2E/blob/d26d2d9db64c5f765c0241ecc22177bb0c440c87/E2E/dataelements/image.cpp), LibE2E's records
- [he_gray_transform.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/he_e2e/he_gray_transform.cpp), LibOctData's conversion of the pixels

## Samples

None recorded yet.

## Original software

- HEYEX (Heidelberg Eye Explorer)

## Related formats

- [Heidelberg Spectralis raw export (VOL)](../h/heidelberg-vol.md): the simpler export of the same program
- [Topcon OCT file (FDA, FDS)](../t/topcon-fda-fds.md), [Zeiss Cirrus OCT raw cube (IMG)](../z/zeiss-cirrus-img.md), [Bioptigen OCT file](../b/bioptigen-oct.md), [Optovue OCT raw file](../o/optovue-oct.md): files of other OCT machines

## Technical specification

The format was worked out by reverse engineering. All numbers are little-endian.

**Directory.** After the 36-byte file header (`CMDb`, version 100) comes a main directory of 52 bytes: `MDbMDir`, padded to 12 bytes, the version, ten 16-bit numbers, then four 32-bit numbers: number of entries, address of the newest directory block, address of the one before it, not known. Each directory block starts with the same 52 bytes, but with `MDbDir`, and is followed by its entries, 44 bytes each. A block's third number leads to the block before it; 0 ends the chain. Addresses count from `CMDb`.

| Offset | Type | Content of an entry |
| --- | --- | --- |
| 0 | uint32 | Address of this entry |
| 4 | uint32 | Address of the record |
| 8 | uint32 | Length of the record's data |
| 12 | uint32 | 0 |
| 16 | int32 | Patient |
| 20 | int32 | Study |
| 24 | int32 | Series |
| 28 | int32 | Slice, -1 if none. Slices of a volume count in steps of 2 |
| 32 | int16 | Sub-number: 0 for the picture of the back of the eye, 1 for a slice |
| 34 | uint16 | Not known |
| 36 | uint32 | Type |
| 40 | uint32 | Checksum: the sum of the entry plus 0x789ABCDF, says LibE2E |

**Records** have a header of 60 bytes: `MDbData` padded to 12 bytes, a checksum of the data, then the same 44 bytes as in the directory. The data follows.

| Type | Content |
| --- | --- |
| 0x40000000 | Picture or slice |
| 0x2723 | Layer line |
| 0x2714 | Data about a slice |
| 0x271C, 0x2726 | Registration of the slices with the photograph |
| 0x02 | Small preview, JPEG |
| 0x07 | Eye data |
| 0x09 | Patient: first name, last name, title, birth date, sex, number |
| 0x0B | Which eye |
| 0x11 | Diagnosis |
| 0x2329 | Name of the device |
| 0x232D, 0x232E | Name of the structure and of the scan pattern |

**Pictures** start with five 32-bit numbers: size, type, not known, height, width. Then the pixels follow, row by row. The photograph has one byte for each pixel. Slices have 16 bits in a small floating-point form without a sign: the upper 6 bits are the exponent e, the lower 10 bits the fraction m. The value is `(1 + m / 1024) * 2^(e - 63)`, at most 1.

**Layer lines** start with 36 bytes: 0, number of the line, type, width, and 20 bytes that are always zero. One 32-bit float for each column follows; the largest float means "no data".

## Open questions and notes

- UOCTE reads the heights of a layer line 20 bytes earlier than LibE2E and OCT-Converter do.
- The formula doesn't hold at the ends. For e = 0 LibOctData gives 0 and UOCTE `m / 1024 * 2^-62`; for e = 63 LibOctData gives 1 and UOCTE gives 0. For display LibOctData takes the fourth root of the value, UOCTE the power 1/2.4.
- OCT-Converter isn't sure how to read the birth date. LibE2E reads it as a 64-bit float in the way Windows stores dates.

## Sources

- [e2e.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/e2e.py)
- [e2e_binary.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/binary_structs/e2e_binary.py)
- [load_heidelberg.cpp](https://github.com/TSchlosser13/UOCTE/blob/3a7c8dfbdc3f6086090372067ae98a7e95c6868f/src/io/load_heidelberg.cpp)
- [he_e2e.md](https://github.com/MedVisBonn/eyepy/blob/532c0f57501a0b61e03b0cf26055721a00b72d10/docs/formats/he_e2e.md)
- [he_e2e_structure_doc.md](https://github.com/MedVisBonn/eyepy/blob/532c0f57501a0b61e03b0cf26055721a00b72d10/docs/formats/he_e2e_structures/he_e2e_structure_doc.md)
- [dictentryrawdata.h](https://github.com/neurodial/LibE2E/blob/d26d2d9db64c5f765c0241ecc22177bb0c440c87/E2E/datadict/dictentryrawdata.h)
- [e2emdbdata.cpp](https://github.com/neurodial/LibE2E/blob/d26d2d9db64c5f765c0241ecc22177bb0c440c87/E2E/datadict/e2emdbdata.cpp)
- [dataelements](https://github.com/neurodial/LibE2E/blob/d26d2d9db64c5f765c0241ecc22177bb0c440c87/E2E/dataelements/image.cpp)
- [he_gray_transform.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/he_e2e/he_gray_transform.cpp)
