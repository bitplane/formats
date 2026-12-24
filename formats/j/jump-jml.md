---
id: jump-jml
name: "JUMP / OpenJUMP JML"
also_known_as: ["JUMP GML", "JCS GML"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["jml"]
mime_types: []
platforms: []
developers: ["Vivid Solutions", "OpenJUMP team"]
first_released: "<=2003"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# JUMP / OpenJUMP JML

The own file format of the open map program JUMP and its follower OpenJUMP. It is XML, and it uses parts of GML, the standard language for map objects. The file starts with a table that says which tags hold which values, so a program can read it without a separate schema.

## How to recognise it

An XML file whose first tag is `JCSDataFile`, soon followed by `JCSGMLInputTemplate`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenJUMP | reads and writes the format |
| GDAL | reads and writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL JML page](https://gdal.org/en/stable/drivers/vector/jml.html): says that there is no formal definition, and describes the types and the colour field
- [OpenJUMP GMLWriter.java](https://github.com/openjump-gis/openjump/blob/46ed782c1886231cd54ce1fdd8b2426a81dd64d9/src/com/vividsolutions/jump/io/GMLWriter.java): the writer of the program itself
- [OpenJUMP GMLReader.java](https://github.com/openjump-gis/openjump/blob/46ed782c1886231cd54ce1fdd8b2426a81dd64d9/src/com/vividsolutions/jump/io/GMLReader.java): the reader
- [GDAL ogrjmllayer.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/jml/ogrjmllayer.cpp): a second reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GMLJP2](../g/gmljp2.md): a picture format that carries GML

## Technical specification

A text file in XML, written as UTF-8. It has two parts inside `JCSDataFile`.

**1. `JCSGMLInputTemplate`** says how to read the rest:

| Tag | Meaning |
|---|---|
| `CollectionElement` | name of the tag around all objects, normally `featureCollection` |
| `FeatureElement` | name of the tag around one object, normally `feature` |
| `GeometryElement` | name of the tag around the shape, normally `geometry` |
| `CRSElement` | tag that names the map projection, normally `boundedBy` |
| `ColumnDefinitions` | one `column` for each value |

A `column` has a `name`, a `type` (such as `STRING`, `INTEGER`, `DOUBLE`, `DATE` or `OBJECT`), a `valueElement` with the tag to look for, and a `valueLocation` that says if the value is in the body of the tag or in an attribute. OpenJUMP writes each value as `<property name="...">`.

**2. `featureCollection`** has first a `gml:boundedBy` with a `gml:Box`: the limits of the map. Then each `feature` has a `geometry` with a GML shape (point, line, polygon or a group) and its values. One file is one layer, but it may mix kinds of shapes. Coordinates are in `gml:coordinates`: a comma between X and Y, and a space between points.

The projection, if there is one, is the attribute `srsName` of `gml:Box`.

Colour: if there is a text column `R_G_B`, it has the colour of the object as six hexadecimal digits, red first.

## Open questions and notes

- The date is the copyright year in the oldest source files, which come from Vivid Solutions. The program was made a little earlier; no dated release was opened.
- The reader also accepts the file packed as `.zip` or `.gz`.

## Sources

- [GDAL JML page](https://gdal.org/en/stable/drivers/vector/jml.html)
- [OpenJUMP GMLWriter.java](https://github.com/openjump-gis/openjump/blob/46ed782c1886231cd54ce1fdd8b2426a81dd64d9/src/com/vividsolutions/jump/io/GMLWriter.java)
- [OpenJUMP GMLReader.java](https://github.com/openjump-gis/openjump/blob/46ed782c1886231cd54ce1fdd8b2426a81dd64d9/src/com/vividsolutions/jump/io/GMLReader.java)
- [GDAL ogrjmllayer.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/jml/ogrjmllayer.cpp)
