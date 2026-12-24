---
id: starlink-ndf
name: "Starlink NDF and HDS"
also_known_as: ["Extensible N-Dimensional Data Format", "Hierarchical Data System", "HDS IMAGE format", "Asterix data cube"]
kinds: ["scientific or geospatial"]
extensions: ["sdf"]
mime_types: []
platforms: []
developers: ["Starlink project"]
first_released: "1982"
date_basis: "HDS; year given in the README of its successor library"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader"]
---

# Starlink NDF and HDS

NDF is the image format of Starlink, a British collection of astronomy software. An NDF is a tree of named items, with the picture, its errors and its axes. The tree is stored in a container called HDS (Hierarchical Data System), and the files end in `.sdf`.

## How to recognise it

- HDS versions 3 and 4: the file starts with `53 44 53` ("SDS"), then the version number as one byte, 3 or 4.
- HDS version 5: the file is an [HDF5](../h/hdf5.md) file and has its signature.
- An NDF has an item `DATA_ARRAY` at the top of the tree. Other `.sdf` files can hold any other tree.

## Versions and variants

- HDS version 3: block numbers of 20 bits.
- HDS version 4: larger numbers, so that files can be bigger.
- HDS version 5: the same tree as an HDF5 file. An explicit extra group stands for an array of structures.
- IMAGE format: an older, simpler tree. `DATA_ARRAY` is a plain array at the top.
- Asterix data cube: files of the X-ray package Asterix. They are close to an NDF, with two axes on the sky and one for energy, but their axes and quality array do not follow the NDF rules.
- Figaro `.dst`: another tree in the same container, see [Figaro DST](../f/figaro-dst.md).
- SPECX maps and files of the infrared camera IRCAM: see [SPECX map](../s/specx-map.md) and [IRCAM observation file (UKIRT)](../u/ukirt-ircam.md).

## What opens it

| Program | What it does |
|---|---|
| [Starlink software](https://github.com/Starlink/starlink) | The original programs. The CONVERT package turns an NDF into FITS, TIFF, GIF and others |
| [starlink-sdf](https://github.com/msgordon/starlink-sdf) | Python script that converts `.sdf` to FITS. It needs the Starlink library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SGP/38, Starlink Extensible N-Dimensional Data Format](https://starlink.eao.hawaii.edu/docs/sgp38.htx/sgp38.html), the definition of the tree
- [SUN/33, NDF routines](https://starlink.eao.hawaii.edu/docs/sun33.htx/sun33.html), the library, with the [storage forms](https://starlink.eao.hawaii.edu/docs/sun33.htx/sun33se12.html) it supports
- [SUN/92, HDS](https://starlink.eao.hawaii.edu/docs/sun92.htx/sun92.html), manual of the container library; it does not give the bytes, and [says itself](https://starlink.eao.hawaii.edu/docs/sun92.htx/sun92se2.html) that documents on them are sparse
- [rec1.h](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/rec1.h), [rec1_unpack_hcb.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/rec1_unpack_hcb.c), [rec1_unpack_rcl.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/rec1_unpack_rcl.c), [dat1_unpack_odl.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/dat1_unpack_odl.c), [dat1_unpack_type.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/dat1_unpack_type.c), [dat1_unpack_crv.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/dat1_unpack_crv.c) and [dat1_unpack_srv.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/dat1_unpack_srv.c), source of the library for versions 3 and 4
- [hdsdump.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/hds_dev/hdsdump.c), dump program of the same project

## Samples

None recorded yet.

## Original software

- Starlink Software Collection: KAPPA, Figaro, CONVERT, GAIA and others

## Related formats

- [HDF5](../h/hdf5.md): container of HDS version 5
- [Flexible Image Transport System](../f/flexible-image-transport-system.md): an NDF made from a FITS file keeps the header cards in `MORE.FITS`

## Technical specification

**Container, HDS versions 3 and 4**

The file consists of 512-byte blocks, numbered from 1. Packed numbers are little-endian.

Block 1 is the header.

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 3 | `53 44 53` |
| 3 | 1 | Version, 3 or 4 |
| 4 | 4 or 8 | Number of the last block; 8 bytes in version 4 |
| 29 | 1 | Version 4: number of list entries for record blocks |
| 30 | 1 | Version 4: number of list entries for data blocks |
| 31 or 32 | | Lists of free space; from 32 in version 3, with 5 bytes per entry |

The tree is in record blocks. A record block starts with a 2-byte map, in which bit n says that piece n is in use. Then come 15 pieces of 34 bytes. A record begins at piece p, offset 2 + 34 x p, and can run over several pieces. A pointer to a record is a block number and a piece number.

A record is a label, a fixed part and a variable part. The label has 10 bytes in version 3.

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 3 | Low 20 bits: block of the parent record; high 4 bits: its piece |
| 3 | 1 | Bit 0 in use, bit 1 zero, bit 2 modified, bit 3 long form of version 4 |
| 4 | 1 | Bits 0 to 3 length in pieces, bits 4 to 6 class, bit 7 data stored elsewhere |
| 5 | 1 | Length of the fixed part |
| 6 | 4 | Length of the variable part |

If bit 3 at offset 3 is set, as in version 4, the label has 19 bytes. The parent is then split differently: offset 0 has the 2 lowest bytes of its block, bits 0 to 3 at offset 2 its piece, and offset 14 the 5 upper bytes of its block. The length at offset 6 takes 8 bytes.

If bit 7 is set, the variable part holds only the number of a block, 4 bytes in version 3 and 8 in version 4. The data fill whole blocks from there on, one after the other.

| Class | Record | Fixed part | Variable part |
| --- | --- | --- | --- |
| 1 | Container | One name entry, for the top object | None |
| 2 | Structure | Object label | A pointer per element, to a component record |
| 3 | Component | Number of components, 4 bytes | A name entry for each component |
| 4 | Primitive | Object label | The values |

- The container record is at piece 0 of block 2.
- A name entry has a 15-byte name, an unused byte and a pointer. In version 3 the pointer has 20 bits of block, 4 bits of piece and an unused byte, 20 bytes in all. In version 4 it has 7 bytes of block and one of piece, 24 bytes in all.
- A pointer in a structure record has 4 bytes in version 3 and 8 in version 4, split the same way.
- An object label has 15 bytes of type, one byte with the number of axes, and the length of each axis in 4 or 8 bytes.

The type of a structure is its name. The type of a primitive is either an old text such as `_REAL` or `_CHAR*20`, or a packed form that starts with `__`:

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 2 | `__` |
| 2 | 2 | Bytes per value |
| 4 | 1 | Type: 0 signed byte, 1 text, 2 double, 3 32-bit integer, 4 logical, 5 real, 6 unsigned byte, 7 unsigned 16-bit, 8 signed 16-bit, 9 64-bit integer |
| 5 | 1 | Form: 0 logical, lowest bit counts; 1 logical, not zero is true; 16 unsigned; 17 two's complement; 32 VAX F; 33 IEEE single; 48 VAX D; 49 IEEE double; 64 ASCII |
| 6 | 1 | 0 high byte first, 1 low byte first |

The old text form means VAX numbers. In arrays the first axis runs fastest, as in Fortran.

**Tree of an NDF**

| Item | Content |
| --- | --- |
| `DATA_ARRAY` | The picture; the only item that must be there |
| `VARIANCE` | Square of the error of each pixel |
| `QUALITY` | A byte of flags per pixel, and `BADBITS`, the mask of the flags that make a pixel bad |
| `BAD_PIXEL` | Whether bad pixels may be present |
| `TITLE`, `LABEL`, `UNITS` | Texts |
| `AXIS` | One structure per axis, with the coordinate of each pixel centre, label, unit and width |
| `HISTORY` | Record of the processing |
| `MORE` | Extensions of single programs |

`DATA_ARRAY` and `VARIANCE` are plain arrays or structures with `ORIGIN` and `DATA`. The origin is the number of the first pixel on each axis; it is 1 if missing. The `VARIANT` item names the form of the structure:

- `SIMPLE`: `DATA` has the values; `IMAGINARY_DATA` can hold the second half of complex numbers.
- `SCALED`: value = `ZERO` + `DATA` x `SCALE`.
- `DELTA`: lossless packing of integers, by differences along one axis and run lengths.
- SGP/38 also names `SPACED`, `SPARSE` and `POLYNOMIAL`. The library does not read them.

## Open questions and notes

- INTERIM BDF, Starlink's format before HDS, is known only as a set of routines for VMS. Its bytes are not described in the manual that was found, [SUN/4](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/docs/obsolete/sun/004/sun4.tex).
- The bytes of the container were read from the library and a dump program, which are both from the Starlink project. No independent reader was found.
- Asterix cubes: Starlink's converter puts the energy axis, the first in the file, last. It drops pixels that are bad according to the quality array.

## Sources

- Date: [README of hds-v5](https://github.com/Starlink/hds-v5/blob/7bdf2d6c3aca1dff0f8aae2c427ca74496956555/README.md)
- Asterix: [ast2ndf.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/ast2ndf.f)
- [SGP/38, Starlink Extensible N-Dimensional Data Format](https://starlink.eao.hawaii.edu/docs/sgp38.htx/sgp38.html)
- [SUN/33, NDF routines](https://starlink.eao.hawaii.edu/docs/sun33.htx/sun33.html)
- [storage forms](https://starlink.eao.hawaii.edu/docs/sun33.htx/sun33se12.html)
- [SUN/92, HDS](https://starlink.eao.hawaii.edu/docs/sun92.htx/sun92.html)
- [says itself](https://starlink.eao.hawaii.edu/docs/sun92.htx/sun92se2.html)
- [rec1.h](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/rec1.h)
- [rec1_unpack_hcb.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/rec1_unpack_hcb.c)
- [rec1_unpack_rcl.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/rec1_unpack_rcl.c)
- [dat1_unpack_odl.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/dat1_unpack_odl.c)
- [dat1_unpack_type.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/dat1_unpack_type.c)
- [dat1_unpack_crv.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/dat1_unpack_crv.c)
- [dat1_unpack_srv.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/dat1_unpack_srv.c)
- [hdsdump.c](https://github.com/Starlink/hds-v4/blob/3be250919b1298fbc437880d6b0873cb9c1d0c2e/hds_dev/hdsdump.c)
