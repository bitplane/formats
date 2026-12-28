---
id: arc-info-coverage
name: "Arc/Info coverage"
also_known_as: ["Esri ArcInfo Coverage", "ADF coverage", "AVCBin"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["adf"]
mime_types: []
platforms: ["Unix", "Windows", "DOS"]
developers: ["Esri"]
first_released: ">=1982"
date_basis: "sourced limit: the year of the first version of the program"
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

# Arc/Info coverage

The working format of Esri's Arc/Info mapping program: not one file but a folder of them. It stores lines ("arcs"), and which lines enclose each area, so neighbours share one border. Esri never published it. What is known comes from Daniel Morissette's study of the files.

## How to recognise it

A coverage is a folder with files such as `arc.adf`, `pal.adf`, `lab.adf`, `cnt.adf` and `tic.adf`. Next to it is a folder `info` with `arc.dir`. The files in the coverage folder start with `00 00 27 0A` (9994) or `00 00 27 09` (9993).

A [Shapefile](../s/shapefile.md) also starts with `00 00 27 0A`. There the next 20 bytes are zero; here bytes 4 to 7 hold a number that is not zero. An [Arc/Info Binary Grid](../a/arc-info-binary-grid.md) is also a folder of `.adf` files, but with other names, such as `hdr.adf` and `w001001.adf`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Unix and Windows NT, version 7 | `.adf` files, high byte first; tables in `info` | format study |
| PC, first kind | files named `ARC`, `PAL`, `LAB` without an extension; low byte first; 256 extra bytes at the start; always 4-byte coordinates; tables as dBase files (`AAT.DBF`, `PAT.DBF`) in the same folder | format study |
| PC, second kind | `.adf` files with the high byte first, but dBase tables | format study |
| early Unix ("weird") | file names of the PC kind without the 256 bytes, high byte first; tables in `info` with names such as `arcdr9` and `arc000dat` | format study |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the coverage as layers of points, lines and areas |
| AVCE00 | the library behind GDAL's reader; also turns a coverage into an [E00 file](../a/arc-info-export-e00.md) and back |
| FME | commercial converter; reads coverages, and writes them with its Esri edition |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Arc/Info Binary Coverage Format Analysis, Daniel Morissette, 2006](http://avce00.maptools.org/docs/v7_bin_cover.html): every file of the folder, all four kinds
- [GDAL avc_bin.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/avc/avc_bin.cpp): the same knowledge as code
- [GDAL AVCBin driver page](https://gdal.org/en/stable/drivers/vector/avcbin.html): the layers it makes
- [FME page on coverages and E00](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/e00/e00.htm): what FME does with them

## Samples

None recorded yet.

## Original software

- [ARC/INFO 7.0.2 for the DECstation](https://archive.org/details/esri-arcinfo-702-for-the-decstation): disc images, also with PC ARC/INFO 3.4.2, the documentation and sample data
- [ArcView GIS 3.0](https://archive.org/details/1996-arcview-gis-30): 1996, for Windows; a program of the same maker

None of them was opened for this page.

## Related formats

- [Arc/Info export file (E00)](../a/arc-info-export-e00.md): the same content as one text file
- [Arc/Info generate file](../a/arc-info-generate.md): plain coordinate lists for the same program
- [Arc/Info Binary Grid](../a/arc-info-binary-grid.md): the raster format of the same program
- [Shapefile](../s/shapefile.md): Esri's later and simpler format

## Technical specification

These are the files of version 7. All numbers have the high byte first. Lengths and positions count **2-byte words**, not bytes.

Most files start with 100 bytes:

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | 9994, or 9993 in `lab.adf` and `par.adf` |
| 4 | 4 | kind of file and precision: above zero for 4-byte coordinates, below zero for 8-byte |
| 8 | 4 | record length in words, or 0 if it varies |
| 12 | 12 | zero |
| 24 | 4 | file length in words, with these 100 bytes |
| 28 | 72 | zero |

| File | Number at 4 | Record |
|---|---|---|
| `arc.adf` | 1 or −1 | number, length, user's number, from-node, to-node, left area, right area, number of points, then X and Y of each |
| `pal.adf` | 11, or −11 or 1011 | number, length, box (smallest X and Y, largest X and Y), number of arcs, then for each: arc, node, neighbouring area. An arc number below zero means the arc runs backwards |
| `cnt.adf` | 14 or −14 | number, length, centre X and Y, number of labels, the labels |
| `lab.adf` | 2 or −2 | value, area number, then the same point three times |
| `txt.adf`, `NAME.txt` | 67 or −67 | lettering: number, length, user's number, level, symbol, counts, justification, height, text, points |

Whole numbers in these records take 4 bytes. The length in the second field leaves out the first 8 bytes of the record. Files with varying records have an index (`arx.adf`, `pax.adf`, `cnx.adf`, `txx.adf`): the same 100 bytes, then for each record its position and its length, 4 bytes each. The first position is always 50.

- `tol.adf` holds tolerances and has no header. With 8-byte numbers the file is `par.adf`, with a header.
- `prj.adf` is plain text and names the map projection.
- `log` is a plain text history of commands.
- `NAME.rxp` and `NAME.pal` describe regions made of several areas.

Tables: `info/arc.dir` has one record of 380 bytes for each table, with its name (32 bytes), the name of its file (8), the number of fields (2), the record length (2) and, at 64, the number of records. `info/arc0000.nit` and so on list the fields, 144 bytes each: name (16), size (2), and at 20 the start of the field, counted from 1. The field type is at 30: 1 date, 2 text, 3 and 4 numbers written as digits, 5 whole number, 6 floating point. The data is in a file of the coverage folder, whose path is in `info/arc0000.dat`, or in that `.dat` file itself.

In the first PC kind, each file has 256 bytes in front of the 100. They hold a 2-byte mark, then the file length in words. The files are filled up with junk to a multiple of 256 bytes, so the length must be respected.

## Open questions and notes

- Several numbers in the lettering records have no known meaning.
- The number of records in `arc.dir` is not always right. The study divides the size of the data file by the record length instead.

## Sources

- [ArcInfo on Wikipedia](https://en.wikipedia.org/wiki/ArcInfo): first release of the program in 1982
- [Arc/Info Binary Coverage Format Analysis, Daniel Morissette, 2006](http://avce00.maptools.org/docs/v7_bin_cover.html)
- [GDAL avc_bin.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/avc/avc_bin.cpp)
- [GDAL AVCBin driver page](https://gdal.org/en/stable/drivers/vector/avcbin.html)
- [FME page on coverages and E00](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/e00/e00.htm)
