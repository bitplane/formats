---
id: mapinfo-mif-mid
name: "MapInfo Interchange Format"
also_known_as: ["MIF/MID", "MapInfo Data Interchange Format"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["mif", "mid"]
mime_types: []
platforms: []
developers: ["MapInfo", "Precisely"]
first_released: "<=1999"
date_basis: "sourced limit: copyright line of the MITAB reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "platform"]
---

# MapInfo Interchange Format

The exchange format of the map program MapInfo. It is a pair of text files: `.mif` holds the shapes, `.mid` holds one line of properties for each shape.

## How to recognise it

- The `.mif` file is text and starts with the word `Version` and a number, followed by a line `Charset`
- A line with the word `Data` ends the head
- A `.mid` file with the same name lies next to it, if the table has fields

## Versions and variants

Common version numbers are 300, 450, 650 and 900. FME writes the lowest version that is enough for the data, and at least 900 if there are fields with a time.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/en/stable/drivers/vector/mitab.html) | reads and writes the pair of files, with its driver "MapInfo File" |
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mif/mif.htm) | commercial converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Appendix J: MapInfo Data Interchange Format](https://www.directionsmag.com/mapinfo-l/mif/AppJ.pdf), a short description of head and pen values
- [mitab_miffile.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_miffile.cpp), [mitab_feature_mif.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_feature_mif.cpp) and [mitab_middatafile.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_middatafile.cpp), the reader and writer MITAB in GDAL
- [FME's page on the shapes and their settings](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mif/Feature_Representation.htm)

## Samples

None recorded yet.

## Original software

MapInfo Professional.

## Related formats

- [MapInfo table](../m/mapinfo-tab.md), the working format of the same program
- [MapInfo workspace](../m/mapinfo-workspace.md), the maps made from the tables

## Technical specification

**Head.** Words in the file may be in capitals or small letters.

| Line | Meaning |
|---|---|
| `Version n` | version |
| `Charset "name"` | character set |
| `Delimiter "c"` | sign between the fields in the `.mid` file; a tab if the line is missing |
| `Unique n,n` | fields whose values may not repeat |
| `Index n,n` | fields with an index |
| `CoordSys ...` | coordinate system |
| `Transform a,b,c,d` | factors for x and y, then values to add to them |
| `Columns n` | number of fields, followed by a line for each: name and type (`Integer`, `SmallInt`, `LargeInt`, `Float`, `Decimal(n,d)`, `Char(n)`, `Date`, `Time`, `DateTime`, `Logical`) |
| `Data` | end of the head |

**Shapes** follow in the order of the lines of the `.mid` file. A record without a shape is `None`.

| Text | Shape |
|---|---|
| `Point x y` | point |
| `Line x1 y1 x2 y2` | straight line |
| `Pline n`, then n lines `x y` | line. `Pline Multiple m` has m parts, each starting with its number of points |
| `Region m`, then for each part its number of points and the points | area |
| `Rect x1 y1 x2 y2` | rectangle |
| `Roundrect x1 y1 x2 y2 a` | rectangle with round corners |
| `Ellipse x1 y1 x2 y2` | ellipse in this box |
| `Arc x1 y1 x2 y2`, then `start end` | part of the ellipse in this box, angles in degrees |
| `Text "..."`, then `x1 y1 x2 y2` | text and its box |
| `MultiPoint n`, then n points | group of points |
| `Collection n` | up to three parts: a region, a line and a group of points |

**Settings** come after the shape, one on each line:

| Text | Meaning |
|---|---|
| `Pen (width,pattern,colour)` | width 1 to 7 in pixels; from 11, tenths of a point plus 10, so 12 is 0.2 point |
| `Brush (pattern,colour,background)` | without the third value the background is transparent |
| `Symbol (shape,colour,size)` | sign for a point |
| `Symbol (shape,colour,size,"font",style,angle)` | character of a font as the sign |
| `Symbol ("file",colour,size,style)` | picture as the sign |
| `Font ("name",style,size,colour,background)` | font of a text; the size is 0 because the box gives the height |
| `Spacing`, `Justify`, `Angle`, `Label Line` | further settings of a text |
| `Smooth` | the line is drawn as a curve |
| `Center x y` | label point of an area |

A colour is one number: red x 65,536 + green x 256 + blue. Adding 128 to the pattern of a pen makes an interleaved line.

**The `.mid` file** has one line for each record, with the values in the order of the fields. Text stands in quotation marks. A date is written as eight digits, `YYYYMMDD`, and a logical value as `T` or `F`.

## Open questions and notes

- Appendix J is short. The shapes and most settings are taken from GDAL's source.

## Sources

- [Appendix J: MapInfo Data Interchange Format](https://www.directionsmag.com/mapinfo-l/mif/AppJ.pdf)
- [mitab_miffile.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_miffile.cpp)
- [mitab_feature_mif.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_feature_mif.cpp)
- [mitab_middatafile.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_middatafile.cpp)
- [FME's page on the shapes and their settings](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mif/Feature_Representation.htm)
