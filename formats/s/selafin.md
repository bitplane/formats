---
id: selafin
name: "Selafin / Serafin mesh results (TELEMAC)"
also_known_as: ["Serafin", "Seraphin", "SLF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["slf"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# Selafin / Serafin mesh results (TELEMAC)

The file format of TELEMAC, an open program that calculates how water flows in rivers and seas. It holds a mesh of triangles and, for each moment, the calculated values at each corner of the mesh, for example water depth or speed. Viewers draw it as a coloured map.

## How to recognise it

In the usual form with the high byte first, the file starts with `00 00 00 50`, and at offset 84 there is `00 00 00 50 00 00 00 08`. With the low byte first, it starts with `50 00 00 00`. At offset 76 there is often one of the words `SERAFIN`, `SERAFINS`, `SERAFIND`, `SELAFIN`, `SELAFIND` or `SERAPHIN`. The format has no fixed ending.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| `SERAFIN `, `SERAFINS`, `SELAFIN `, `SERAPHIN` | real numbers of 4 bytes | PyTelTools source |
| `SERAFIND`, `SELAFIND`, or seven spaces and `D` | real numbers of 8 bytes | PyTelTools source |
| 2D and 3D | in 3D, element 7 of the ten whole numbers is the number of layers and each mesh element has 6 corners | PyTelTools source |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes 2D files with the high byte first and 4-byte real numbers |
| PyTelTools | reads and writes 2D and 3D files, both byte orders and both sizes of number (Python) |
| Selafin.jl | reads the files in Julia |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL Selafin page](https://gdal.org/en/stable/drivers/vector/selafin.html): a full description of the 2D form
- [PyTelTools Serafin.py](https://github.com/CNR-Engineering/PyTelTools/blob/1bcba819144ddcff28dadb2c3d6d6fcc5db20142/pyteltools/slf/Serafin.py): a reader and writer with comments, also for 3D and 8-byte numbers
- [GDAL ogrselafindatasource.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/selafin/ogrselafindatasource.cpp): the test for the first bytes
- [Selafin.jl](https://github.com/hpsone/Selafin.jl): another open reader; only its description was read

## Samples

- Test files of Selafin.jl: [t2d_malpasset.slf](https://github.com/hpsone/Selafin.jl/blob/4b8d0d54114c4a6d8c15ddfd2a0a29b0d5d4bbd0/data/t2d_malpasset.slf) (745,804 bytes), [t2d_mersey.slf](https://github.com/hpsone/Selafin.jl/blob/4b8d0d54114c4a6d8c15ddfd2a0a29b0d5d4bbd0/data/t2d_mersey.slf) (1,056,096 bytes), [t3d_piledepon.slf](https://github.com/hpsone/Selafin.jl/blob/4b8d0d54114c4a6d8c15ddfd2a0a29b0d5d4bbd0/data/t3d_piledepon.slf) (2,651,325 bytes). The last one is three-dimensional

## Original software

- [openTELEMAC](https://www.opentelemac.org/): the makers' site; the program is open source

## Related formats

- [XYZ gridded text](../x/xyz-gridded-text.md): a simple way to pass on such values as text

## Technical specification

The file is made of records as Fortran writes them: the length in bytes (4-byte whole number), the data, and the same length again. Whole numbers have 4 bytes. All numbers in a file use the same byte order; high byte first is usual.

| Record | Data | Content |
|---|---|---|
| title | 80 bytes | 72 characters of title, 8 characters for the kind |
| counts | 2 whole numbers | number of variables; a second number for "quadratic" variables, which PyTelTools requires to be 0 |
| variable, one record each | 32 bytes | 16 characters name, 16 characters unit |
| parameters | 10 whole numbers | see below |
| date, only if parameter 10 is 1 | 6 whole numbers | year, month, day, hour, minute, second |
| sizes | 4 whole numbers | number of elements, number of points, corners of each element (3 for triangles, 6 in 3D), and always 1 |
| elements | elements x corners whole numbers | the point numbers of each element, counted from 1 |
| border | one whole number for each point | 0 for a point inside, else its number on the border |
| X | one real number for each point | |
| Y | one real number for each point | |

After this, until the end of the file, each moment has:

1. a record with one real number: the time in seconds;
2. for each variable, a record with one real number for each point.

Of the ten parameters, 3 and 4 are whole numbers to add to all X and Y values, 7 is the number of layers (0 in 2D) and 10 says that a date follows. If 8 or 9 isn't 0, the border record holds another list instead, called KNOLG in PyTelTools; its meaning isn't explained there. GDAL uses parameter 2 to keep an EPSG code; this is its own habit.

In 3D the points come layer after layer, and the height of each point is one of the variables.

There is no number of moments in the file: it follows from the file size. Old files may have one extra line feed at the end.

## Open questions and notes

- GDAL's page gives the bytes at offset 84 as `00 00 00 50 00 00 00 04`. Its own code tests for `08` as the last byte, and that fits a record of two 4-byte numbers.
- The ending `slf` is a habit, not a rule. No page of the makers of TELEMAC was opened.

## Sources

- Date: no source
- [GDAL Selafin page](https://gdal.org/en/stable/drivers/vector/selafin.html)
- [PyTelTools Serafin.py](https://github.com/CNR-Engineering/PyTelTools/blob/1bcba819144ddcff28dadb2c3d6d6fcc5db20142/pyteltools/slf/Serafin.py)
- [GDAL ogrselafindatasource.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/selafin/ogrselafindatasource.cpp)
- [Selafin.jl](https://github.com/hpsone/Selafin.jl)
