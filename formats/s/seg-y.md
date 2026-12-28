---
id: seg-y
name: "SEG-Y"
also_known_as: ["SEGY", "SGY"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["sgy", "segy"]
mime_types: []
platforms: []
developers: ["Society of Exploration Geophysicists (SEG)"]
first_released: "1975"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# SEG-Y

The usual exchange format for seismic measurements: echoes from the ground or the sea floor, recorded as rows of samples called traces. Side by side the traces make a picture of the layers below, with the time of the echo running down. It was made for magnetic tape, and is still in use as a file.

## How to recognise it

There is no signature. The first 3,200 bytes are a text of 40 lines with 80 characters, each starting with `C` and the line number, usually in EBCDIC. In EBCDIC the first letter is the byte C3; some programs write ASCII, where it is 43. Bytes 3,225 and 3,226 then hold a small number from 1 to 16, high byte first.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1975 | The first standard, by Barry, Cavers and Kneale | US Geological Survey |
| Revisions 1 and 2 | More sample formats, more text headers, larger numbers for the size, and a field with the number of the revision | segyio |

## What opens it

| Program | What it does |
|---|---|
| segyio | reads and writes the format, a C library with Python bindings |
| SegyMAT | reads and writes the format in Matlab and Octave (not opened for this page) |
| FME | reads and writes the format, one object for each trace (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [US Geological Survey, Seismic Data Format](https://pubs.usgs.gov/of/2001/of01-326/HTML/FILEFORM.HTM): all fields of the binary header and the trace header of the first standard, and how one maker's files differ from it.
- [segyio, `segy.h`](https://github.com/equinor/segyio/blob/4b914fffeb11905953ab5ad9c989152dd2e1ee6f/lib/include/segyio/segy.h) and [`segy.c`](https://github.com/equinor/segyio/blob/4b914fffeb11905953ab5ad9c989152dd2e1ee6f/lib/src/segy.c): the fields of the later revisions, the sample formats and the byte orders.
- [FME, SEG-Y reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/segy/segy.htm): the parts of the file in short.
- [SEG, SEG-Y revision 2.1](https://library.seg.org/pb-assets/technical-standards/seg_y_rev2_1-oct2023-1701361639333.pdf): the standard itself (not checked: the site refuses automated readers).

## Samples

- Test files of segyio: [f3.sgy](https://github.com/equinor/segyio/blob/4b914fffeb11905953ab5ad9c989152dd2e1ee6f/test-data/f3.sgy) (165,060 bytes), more in [the same folder](https://github.com/equinor/segyio/tree/4b914fffeb11905953ab5ad9c989152dd2e1ee6f/test-data), and [viking_small.segy](https://github.com/equinor/segyio/blob/4b914fffeb11905953ab5ad9c989152dd2e1ee6f/python/tutorials/viking_small.segy) (1,270,800 bytes)

## Original software

There is no original program: the format is a standard for exchange between many programs.

## Related formats

None known.

## Technical specification

| Offset | Size | Content |
|---|---|---|
| 0 | 3,200 | Text header, 40 × 80 characters |
| 3,200 | 400 | Binary header |
| 3,600 | n × 3,200 | More text headers, only from revision 1 on |
| then | | Traces, each with a header of 240 bytes and its samples |

Numbers have the high byte first. Files with the low byte first exist too; revision 2 has a field to tell them apart.

**Binary header**, main fields. The offsets count from the start of the file:

| Offset | Size | Content |
|---|---|---|
| 3,212 | 2 | Traces in a record |
| 3,216 | 2 | Time between two samples, in microseconds |
| 3,220 | 2 | Samples in a trace |
| 3,224 | 2 | Format of the samples |
| 3,254 | 2 | Unit of length: metres or feet |
| 3,268 | 4 | Samples in a trace, if the number needs more than 16 bits (revision 2) |
| 3,296 | 4 | The number 16,909,060, which is the bytes 1, 2, 3, 4: shows the byte order (revision 2) |
| 3,500 | 1 + 1 | Revision, main and minor number |
| 3,502 | 2 | 1 if all traces have the same length |
| 3,504 | 2 | Number of further text headers |

**Sample formats:**

| Code | Sample |
|---|---|
| 1 | IBM floating point, 4 bytes |
| 2, 3, 8, 9 | Whole number with a sign, 4, 2, 1 and 8 bytes |
| 4 | Fixed point with a gain, 4 bytes, no longer used |
| 5, 6 | IEEE floating point, 4 and 8 bytes |
| 7 | Whole number with a sign, 3 bytes |
| 10, 11, 12, 15, 16 | Whole number without a sign, 4, 2, 8, 3 and 1 bytes |

**Trace header**, main fields. The offsets count from the start of the header:

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | Number of the trace in the line |
| 4 | 4 | Number of the trace in the file |
| 8 | 4 | Number of the field record |
| 20 | 4 | Number of the group of traces with a common point |
| 28 | 2 | Kind of trace; 1 is seismic data |
| 68 | 2 | Scale for heights and depths |
| 70 | 2 | Scale for positions |
| 72 | 4 × 4 | Position of the source, x and y, then of the receiver, x and y |
| 88 | 2 | Unit of the positions: 1 is length, 2 is seconds of arc |
| 114 | 2 | Samples in this trace |
| 116 | 2 | Time between two samples, in microseconds |
| 156 | 2 × 5 | Year, day of the year, hour, minute, second |

A positive scale is a factor, a negative one a divisor.

To draw a section, put each trace in one column of the picture, first sample at the top. The samples have a sign and no fixed range, so a program picks its own grey or colour scale.

## Open questions and notes

- FME's manual dates the first standard to 1973; the US Geological Survey cites the paper of 1975 with it.
- USGS describes files with an ASCII text header, although the standard asks for EBCDIC. A reader should try both.
- Only the later copy of the field list in segyio was used for revisions 1 and 2; the standard itself couldn't be opened.

## Sources

- [US Geological Survey, Seismic Data Format](https://pubs.usgs.gov/of/2001/of01-326/HTML/FILEFORM.HTM)
- [segyio, `segy.h`](https://github.com/equinor/segyio/blob/4b914fffeb11905953ab5ad9c989152dd2e1ee6f/lib/include/segyio/segy.h)
- [`segy.c`](https://github.com/equinor/segyio/blob/4b914fffeb11905953ab5ad9c989152dd2e1ee6f/lib/src/segy.c)
- [FME, SEG-Y reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/segy/segy.htm)
- [SEG, SEG-Y revision 2.1](https://library.seg.org/pb-assets/technical-standards/seg_y_rev2_1-oct2023-1701361639333.pdf)
