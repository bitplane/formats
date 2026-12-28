---
id: ntv2-grid-shift
name: "NTv2 grid shift file (GSB)"
also_known_as: ["National Transformation version 2", "Grid Shift Binary"]
kinds: ["scientific or geospatial"]
extensions: ["gsb", "gvb", "gsa"]
mime_types: []
platforms: []
developers: ["Geodetic Survey Division, Geomatics Canada"]
first_released: "1995"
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

# NTv2 grid shift file (GSB)

A grid of small corrections in latitude and longitude. Mapping programs use it to move positions from one geodetic datum to another. Canada made it to go from NAD27 to NAD83, and many other countries now publish their own files in it. One file can hold several grids, with finer grids lying inside coarser ones.

## How to recognise it

The first eight bytes are the letters `NUM_OREC`, followed by the number 11 as a 4-byte integer. If the 11 only makes sense with the high byte first, the whole file has the high byte first. The usual extension is `.gsb`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| `.gsb` | the binary file, 16 bytes per record | NTv2 Developer's Guide |
| `.gvb` | speeds instead of shifts, 24 bytes per record; used for the Canadian velocity grid of NAD83(CSRS) | GDAL source |
| `.gsa` | a text form of the same content, proposed by Esri | Esri's notes |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes |
| PROJ | reads it for datum changes |
| Esri ntv2-file-routines | sample programs that list, check, copy and convert `.gsb` and `.gsa` |
| GeodePy | a Python reader by Geoscience Australia |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NTv2 Developer's Guide and User's Guide, 17 October 1995 (archived copy inside an Ontario standard, Appendix B and C)](https://web.archive.org/web/20140127204822/http://www.mgs.gov.on.ca/stdprodconsume/groups/content/@mgs/@iandit/documents/resourcelist/stel02_047447.pdf): the maker's full record table and the calculation
- [GDAL ntv2dataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/ntv2dataset.cpp): byte orders, `.gvb`, several grids in one file
- [PROJ grids.cpp](https://github.com/OSGeo/PROJ/blob/85154a1bd9c6f859fc9d6014e9436a06138f6300/src/grids.cpp): a second reader, with nested grids
- [Esri's notes on NTv2 files](https://github.com/Esri/ntv2-file-routines/blob/df26081e0048807bba1d07ea75cd53cebc3186ed/README.md): how grids nest, and the text form
- [GeodePy ntv2reader.py](https://github.com/GeoscienceAustralia/GeodePy/blob/609916c7d1dc90baf1ce8f5d30dfccd543e6f1ea/geodepy/ntv2reader.py): a third reader

## Samples

- Esri's samples: [mne.gsb](https://github.com/Esri/ntv2-file-routines/blob/df26081e0048807bba1d07ea75cd53cebc3186ed/samples/mne.gsb) (22,208 bytes) and the same as text, [mne.gsa](https://github.com/Esri/ntv2-file-routines/blob/df26081e0048807bba1d07ea75cd53cebc3186ed/samples/mne.gsa) (71,351 bytes)
- Test files of GDAL: [test_ntv2_be.gsb](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/gdrivers/data/ntv2/test_ntv2_be.gsb) (432 bytes), [test_ntv2_le.gsb](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/gdrivers/data/ntv2/test_ntv2_le.gsb) (432 bytes)

## Original software

- [NTv2 on the web](https://webapp.csrs-scrs.nrcan-rncan.gc.ca/geod/tools-outils/ntv2.php): the maker's own program, used in the browser

No copy of the older program for the PC was found among the titles of archive.org.

## Related formats

- [NADCON grid files (LAS and LOS)](../n/noaa-nadcon-las-los.md): the older pair of files from the United States for the same work
- [VDatum transformation grid (GTX)](../v/vdatum-gtx.md): grids of heights instead of positions

## Technical specification

Every record of a `.gsb` file is 16 bytes. The guide calls it a direct-access FORTRAN file, so there are no length words between records. The byte order is not written down anywhere; files exist in both.

A header record is an eight-letter name followed by eight bytes for the value. An integer uses the first four of these bytes. Limits and steps are doubles.

Overview header, 11 records:

| Record | Name | Value |
|---|---|---|
| 1 | `NUM_OREC` | records in this header, 11 |
| 2 | `NUM_SREC` | records in the header of each grid, 11 |
| 3 | `NUM_FILE` | number of grids |
| 4 | `GS_TYPE` | unit of the shifts, for example `SECONDS` |
| 5 | `VERSION` | name of the model |
| 6, 7 | `SYSTEM_F`, `SYSTEM_T` | the datum it starts from and the datum it leads to |
| 8, 9 | `MAJOR_F`, `MINOR_F` | half axes of the first ellipsoid, double |
| 10, 11 | `MAJOR_T`, `MINOR_T` | half axes of the second ellipsoid, double |

Then for each grid, 11 records:

| Record | Name | Value |
|---|---|---|
| 1 | `SUB_NAME` | name of the grid |
| 2 | `PARENT` | name of the grid around it, or `NONE` |
| 3, 4 | `CREATED`, `UPDATED` | dates, eight letters |
| 5, 6 | `S_LAT`, `N_LAT` | lower and upper latitude |
| 7, 8 | `E_LONG`, `W_LONG` | lower and upper longitude, **counted positive to the west** |
| 9, 10 | `LAT_INC`, `LONG_INC` | steps between points |
| 11 | `GS_COUNT` | number of points, integer |

The points follow at once: four 4-byte floats each, the latitude shift, the longitude shift (also positive to the west), and the accuracy of both. The first point is the south-east corner. The points run from east to west, and the rows from south to north.

Points in a row = (upper longitude − lower longitude) ÷ step + 1; rows in the same way from the latitudes. The two multiplied give `GS_COUNT`.

The last record of the file begins with `END`.

In a `.gvb` file each record has 24 bytes and each point six floats: the speeds to the east, to the north and upwards in millimetres a year, then the error of each.

## Open questions and notes

- GDAL checks that the file is shorter than 1,024 grids and reads the size of a grid from its limits, not from `GS_COUNT`.
- The word `SECONDS` is the common value for `GS_TYPE`; the guide's table gives only its type.

## Sources

- [NTv2 Developer's Guide and User's Guide, 17 October 1995 (archived copy inside an Ontario standard, Appendix B and C)](https://web.archive.org/web/20140127204822/http://www.mgs.gov.on.ca/stdprodconsume/groups/content/@mgs/@iandit/documents/resourcelist/stel02_047447.pdf)
- [GDAL ntv2dataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/ntv2dataset.cpp)
- [PROJ grids.cpp](https://github.com/OSGeo/PROJ/blob/85154a1bd9c6f859fc9d6014e9436a06138f6300/src/grids.cpp)
- [Esri's notes on NTv2 files](https://github.com/Esri/ntv2-file-routines/blob/df26081e0048807bba1d07ea75cd53cebc3186ed/README.md)
- [GeodePy ntv2reader.py](https://github.com/GeoscienceAustralia/GeodePy/blob/609916c7d1dc90baf1ce8f5d30dfccd543e6f1ea/geodepy/ntv2reader.py)
