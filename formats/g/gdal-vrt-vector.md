---
id: gdal-vrt-vector
name: "GDAL virtual format for vector data"
also_known_as: ["OGR VRT", "VRT"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["vrt"]
mime_types: []
platforms: []
developers: ["GDAL project"]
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
needs: ["date", "samples"]
---

# GDAL virtual format for vector data

A small XML file that describes vector data kept in other files. It has no shapes of its own. Its best known use is to turn a table with two columns of coordinates into points on a map, without changing the table.

## How to recognise it

XML text with the root element `<OGRVRTDataSource>`. A `.vrt` file with the root `<VRTDataset>` describes pictures and is another format of the same project.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | the maker's own reader; there is no writer, the file is typed by hand or made by other programs |
| iTowns | open viewer for the web. An example in its source reads the simplest case, points from the columns of a table |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL VRT page](https://gdal.org/en/stable/drivers/vector/vrt.html): all elements, with examples
- [ogrvrt.xsd](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/vrt/data/ogrvrt.xsd): the schema
- [iTowns, CSVnVRTParser.js](https://github.com/iTowns/itowns/blob/0815003bce43966092c9ee1c1d1b0ac324cfc184/examples/jsm/plugins/CSVnVRTParser.js): a second, small reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The root holds one or more layers and may have `<Metadata>`. There are three kinds of layer:

| Element | Meaning |
|---|---|
| `<OGRVRTLayer name="…">` | takes a layer from another file |
| `<OGRVRTWarpedLayer>` | a layer moved into another coordinate system, given by `<TargetSRS>` |
| `<OGRVRTUnionLayer name="…">` | several layers put together |

The last two contain layers of any of the three kinds.

The main elements of `<OGRVRTLayer>` are:

| Element | Meaning |
|---|---|
| `<SrcDataSource>` | name of the file with the data. With `relativeToVRT="1"` it is counted from the folder of the `.vrt` file |
| `<SrcLayer>` or `<SrcSQL>` | a layer in that file, or a query on it; one of the two |
| `<GeometryType>` | kind of shape, such as `wkbPoint` or `wkbPolygon` |
| `<LayerSRS>` | coordinate system |
| `<GeometryField>` | where the shape comes from, see below |
| `<Field>` | one field: `name`, `src` (name in the source), `type`, `width`, `precision` |
| `<FID>` | the field with the number of the feature |
| `<Style>` | the field with a drawing style |
| `<SrcRegion>` | only data inside this area |
| `<FeatureCount>`, `<ExtentXMin>`, `<ExtentYMin>`, `<ExtentXMax>`, `<ExtentYMax>` | values that are known already, to save time |

`encoding` of `<GeometryField>` can be:

- `Direct` (the normal case) or `None`: the shape of the source is used, or there is none
- `WKT`, `WKB` or `Shape`: the shape is in the field that `field` names, in one of these three forms
- `PointFromColumns`: `x`, `y` and, if wanted, `z` and `m` name the columns with the coordinates

## Open questions and notes

- The file can only be drawn together with the data that it names.

## Sources

- Date: no source
- [GDAL VRT page](https://gdal.org/en/stable/drivers/vector/vrt.html)
- [ogrvrt.xsd](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/vrt/data/ogrvrt.xsd)
- [iTowns, CSVnVRTParser.js](https://github.com/iTowns/itowns/blob/0815003bce43966092c9ee1c1d1b0ac324cfc184/examples/jsm/plugins/CSVnVRTParser.js)
