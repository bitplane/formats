---
id: idrisi-vector
name: "Idrisi vector map"
also_known_as: ["Idrisi Vector A.1", "VCT", "DVC"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["vct", "vdc", "vec", "dvc"]
mime_types: []
platforms: ["Windows"]
developers: ["Clark Labs"]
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
needs: ["date", "documentation"]
---

# Idrisi vector map

The vector format of the map program Idrisi, now part of TerrSet, by Clark Labs in the USA. A file holds only one kind of thing: points, lines, polygons or places for text. The map is always a pair: one file with coordinates and one text file that describes it.

## How to recognise it

Look at the pair of files. The newer form is `.vct` with a text file `.vdc`, in which the line `file format` says `IDRISI Vector A.1`. The older form is `.vec` with a text file `.dvc`. The coordinate files have no signature.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| older form, `.vec` and `.dvc` | plain text or binary; each object is an identifier, a number of points and the points | CATALYST manual, Idrisi tutorial |
| newer form, `.vct` and `.vdc` | binary, with a start of 261 bytes | GDAL source |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads points, lines and polygons of the newer form, not text |
| Surfer | imports the newer form (closed program) |
| FME | reads and writes the newer form (closed program) |
| CATALYST | reads and writes the older form as text (closed program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL ogridrisilayer.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/idrisi/ogridrisilayer.cpp): the binary layout, as code
- [GDAL Idrisi vector page](https://gdal.org/en/stable/drivers/vector/idrisi.html): what the driver reads
- [CATALYST, "Idrisi Vector (DVC)"](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N219.html): the older form and all fields of its description file
- [IDRISI WWW Tutorial, "Vector File Structure"](https://pirun.ku.ac.th/~fengesk/gis/idrtut/vector.htm): the older text form with an example
- [FME, IDRISI vector format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/idrisi/idrisi.htm): the files that belong together
- [Surfer help, Idrisi binary vector](https://surferhelp.goldensoftware.com/subsys/VCT_Idrisi_Binary_Vector_Format_File_Description.htm): short; it sends the reader to the help of TerrSet for the details

## Samples

- Test files of GDAL: [lines.vct](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/idrisi/lines.vct) (309 bytes), [points.vct](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/idrisi/points.vct) (413 bytes), [polygons.vct](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/idrisi/polygons.vct) (609 bytes). Beside each lies its `.vdc` file

## Original software

- [TerrSet, all versions offered](https://github.com/ClarkCGA/terrset/releases): the maker's installers for Windows: 18.31, 19.08 and TerrSet liberaGIS from 20.00 (2 December 2024) to 20.06 (21 August 2026), which is free
- [TerrSet](https://www.clarku.edu/geospatial-analytics/terrset/): the maker's page

No copy of the older Idrisi was found among the titles of archive.org.

## Related formats

- [Idrisi raster](../i/idrisi-raster.md): the picture and grid format of the same program

## Technical specification

**Newer form (`.vct`)**, low byte first:

| Offset | Size | Field |
|---|---|---|
| 0 | 1 | kind: 1 points, 2 lines, 3 polygons. The number for text isn't known from the sources read |
| 1 | 4 | number of objects |
| 5 | 256 | GDAL skips these bytes; their meaning isn't known |
| 261 | | the objects, one after another |

All real numbers are 8 bytes long.

- Point: identifier, X, Y (24 bytes).
- Line: identifier, smallest X, largest X, smallest Y, largest Y, then the number of points (4 bytes), then X and Y of each point.
- Polygon: identifier and the same four limits, then the number of parts (4 bytes), the number of points in all parts together (4 bytes), the number of points in each part (4 bytes each, also when there is only one part), then X and Y of all points, part after part. The first part is the outer ring and the others are holes.

The identifier is a real number too. It is the key to a table of values: either a pair `.adc` (text, describes the columns) and `.avl` (the values), or an Access database with a link file `.vlx`.

The `.vdc` file is text with one `name : value` on each line: `file format`, `ref. system`, `ref. units`, the limits `min. X` to `max. Y`, and others.

**Older form as text (`.vec`)**: a line with the identifier and the number of points, then one line with X and Y for each point, and so on. A last line `0 0` ends the file. A polygon repeats its first point at the end. In a file of texts each text is one point, and the words themselves are in a separate values file. The `.dvc` file has the lines `title`, `id type` (integer or real), `file type` (ASCII or binary), `object type`, `ref. system`, `ref. units`, `unit dist.`, `min X` to `max Y`, `pos'n error` and `resolution`.

## Open questions and notes

- The binary kind of the older form isn't described in the sources read.
- FME's manual says the full structure is printed in volume 1 of the "IDRISI Guide to GIS and Image Processing". That book was not found.

## Sources

- Date: no source
- [GDAL ogridrisilayer.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/idrisi/ogridrisilayer.cpp)
- [GDAL Idrisi vector page](https://gdal.org/en/stable/drivers/vector/idrisi.html)
- [CATALYST, "Idrisi Vector (DVC)"](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N219.html)
- [IDRISI WWW Tutorial, "Vector File Structure"](https://pirun.ku.ac.th/~fengesk/gis/idrtut/vector.htm)
- [FME, IDRISI vector format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/idrisi/idrisi.htm)
- [Surfer help, Idrisi binary vector](https://surferhelp.goldensoftware.com/subsys/VCT_Idrisi_Binary_Vector_Format_File_Description.htm)
- Platform and versions of TerrSet: [the maker's repository](https://github.com/ClarkCGA/terrset/tree/76ef04607791eb963fa4b8c8088f945569a34966)
