---
id: las-image
name: "LAS image (Land Analysis System)"
also_known_as: ["LAS 5.0 image", "DDR"]
kinds: ["scientific or geospatial"]
extensions: ["ddr", "img"]
mime_types: []
platforms: []
developers: ["NASA Goddard Space Flight Center"]
first_released: "<=1988"
date_basis: "sourced limit: the first date in the source of the header reader, January 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# LAS image (Land Analysis System)

The pictures of the Land Analysis System (LAS), a public domain program package for satellite pictures. The pixels are in one file without a header, and a second file called the DDR describes them and their place on the map. LAS is not related to the LAS files of laser scanners.

## How to recognise it

Two files with the same name, `.img` and `.ddr`. The `.ddr` file begins with the text `47/72`, filled up with spaces to 13 characters, then `I4`, a space and `DDRINT`.

## Versions and variants

The byte order of the floating point numbers depends on the computer that wrote the file. The field "system" names it: `ieee-std`, `ieee-lil`, `ibm-mvs`, `cray-unicos` or `other-msc`. MapReady always writes `ieee-std`.

## What opens it

| Program | What it does |
|---|---|
| [ASF MapReady](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/src/asf_meta/c_getddr.c) | reads and writes, with source |
| [CATALYST and PCI Geomatica](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N231.html) | read and update, no export |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ddr.h](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/include/ddr.h), the header of the LAS source as the Alaska Satellite Facility keeps it, with a comment for each field
- [c_lsread.c](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/src/asf_meta/c_lsread.c), the reader for the records of the DDR file
- [c_putbdr.c](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/src/asf_meta/c_putbdr.c) and [c_getbdr.c](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/src/asf_meta/c_getbdr.c), the records of the bands
- [lasIO.c](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/src/asf_meta/lasIO.c), the reader for the pixels
- [Notes on DDR files](https://github.com/glshort/MapReady/blob/c9065400a64c87be46418ab32e3a251ca2f55fd5/prototype/src/asf/ddr_NOTES.txt) by Orion Sky Lawlor, 2006
- [read_las_ddr.pro](https://github.com/gina-alaska/ndvi-metrics/blob/158c490477cc20dd281b8b4049fe9e1869279f09/bin/imgproc/read_las_ddr.pro), a reader for the DDR file in IDL, 1999
- [CATALYST: LAS](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N231.html)
- [Paper on LAS 4.0](https://pubs.usgs.gov/publication/70140571), 1988, abstract only
- [Overview of the Land Analysis System](https://archive.org/details/NASA_NTRS_Archive_19870013735), NASA, 1986: what the program does; not read for the format
- [The Land Analysis System (LAS) for multispectral image processing](https://archive.org/details/NASA_NTRS_Archive_19910014741), NASA, 1991

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 and has only papers of NASA on the program, listed above. The web archive did not answer for the pages of the US Geological Survey, which looked after later versions.

## Related formats

- [ESRI BIL / BIP / BSQ labelled raw](../e/esri-bil-bip-bsq-labelled-raw.md)

## Technical specification

From the source of ASF MapReady. The IDL reader agrees on the DDR file. No second reader was found for the pixels.

**The DDR file** is a row of records. Each has a header of 32 characters:

| Position | Size | Meaning |
|---|---|---|
| 0 | 13 | the length of the text part, a slash and the length of the number part, in decimal; without a text part only one number |
| 13 | 3 | type of the numbers: `I4` for 4-byte integers, `R8` for 8-byte floating point |
| 16 | 16 | name of the record |

The text part follows, then the number part. A record with the name `DELETED` is skipped.

**Record `DDRINT`**, 47 bytes of text and 18 integers of 4 bytes, high byte first. The text is four fields of 12 bytes, the last without its closing zero byte: system, map units, date and time of the last use. The integers are:

| Number | Meaning |
|---|---|
| 1, 2 | lines, pixels in a line |
| 3 | bands |
| 4 | type of the pixels |
| 5, 6 | line and pixel where the picture starts in the master picture |
| 7 to 14 | flags that tell which of the map fields are valid: 0 no, 1 yes, 2 unknown |
| 15, 16, 17 | codes for the projection, the zone and the datum, as in the GCTP library |
| 18 | spare |

**Record `DDRDUB`**, 27 floating point numbers of 8 bytes: 15 values for the projection; the corners upper left, lower left, upper right and lower right, each with y before x; the size of a pixel in y and x; the step in lines and pixels against the original picture.

**Records `BAND1`, `BAND2` and so on**, 151 bytes of text and two floating point numbers, the smallest and largest value. The text holds the band number (4), a flag (2), source (32), instrument (32), direction (64), date (10) and time (8, without the last zero byte).

**The pixel file** has the bands one after another, each line by line, with no header and no filling. MapReady reads and writes it with the high byte first.

| Type | Pixels |
|---|---|
| 1 | 1 byte, unsigned |
| 2 | 2 bytes, signed |
| 3 | 4 bytes, signed |
| 4 | 4 bytes, floating point |
| 5 | 8 bytes, floating point; added by MapReady |
| 10 | complex, two floating point numbers of 4 bytes; added by MapReady |

## Open questions and notes

- The header of LAS itself lists only the types 1 to 4.
- Lawlor notes that the integers always seem to have the high byte first, while the floating point numbers follow the computer. The byte order of pixels from a little-endian computer is not known.

## Sources

- Maker: [The Land Analysis System (LAS)](https://archive.org/details/NASA_NTRS_Archive_19910014741), 1991
- [ddr.h](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/include/ddr.h)
- [c_lsread.c](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/src/asf_meta/c_lsread.c)
- [c_putbdr.c](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/src/asf_meta/c_putbdr.c)
- [c_getbdr.c](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/src/asf_meta/c_getbdr.c)
- [lasIO.c](https://github.com/asfadmin/ASF_MapReady/blob/08fc854eb30280f82c3c7c15ab62cee3e4adcc49/src/asf_meta/lasIO.c)
- [Notes on DDR files](https://github.com/glshort/MapReady/blob/c9065400a64c87be46418ab32e3a251ca2f55fd5/prototype/src/asf/ddr_NOTES.txt)
- [read_las_ddr.pro](https://github.com/gina-alaska/ndvi-metrics/blob/158c490477cc20dd281b8b4049fe9e1869279f09/bin/imgproc/read_las_ddr.pro)
- [CATALYST: LAS](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N231.html)
- [Paper on LAS 4.0](https://pubs.usgs.gov/publication/70140571)
