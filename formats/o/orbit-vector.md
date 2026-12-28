---
id: orbit-vector
name: "Orbit vector files (OXF, OVF, OVT, OVS)"
also_known_as: ["Orbit XML File", "Orbit Vector File", "Orbit Vector File Tiled", "Orbit Vector Symbol"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["oxf", "ovf", "ovt", "ovs"]
mime_types: []
platforms: []
developers: ["Orbit"]
first_released: "<=2002"
date_basis: "sourced limit: the maker's example of a symbol file is dated November 2002; the date of the other files is not known"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Orbit vector files (OXF, OVF, OVT, OVS)

Orbit is a program for maps that comes in a desktop version and a viewer. It has its own files for vector data: `.ovf`, the main format; `.ovt`, a tiled and indexed form of it for fast display; `.oxf`, an XML form; and `.ovs`, a small text file that draws one map symbol.

## How to recognise it

- `.oxf` is XML with the outermost element `root`, in it `models` and one or more `objects`.
- `.ovs` is plain text; its lines begin with words such as `description`, `authors`, `color` and `fill_line`.
- How `.ovf` and `.ovt` files begin is not known.

## Versions and variants

| Ending | What it is |
|---|---|
| `.ovf` | the main format, made for quick editing |
| `.ovt` | tiles with indexes on places and attributes, made for quick viewing; can't be edited, is made by exporting |
| `.oxf` | XML with the same structure |
| `.ovs` | one symbol, as text |
| `.osl` | a library of symbols |
| `.olg`, `.ord` | files that lie beside the data: the legend and the coordinate system |

## What opens it

| Program | What it does |
|---|---|
| Orbit 3DM Desktop | the maker's program reads all of these and writes `.ovf`, `.ovt` and `.oxf` |
| Orbit 3DM Viewer | the maker's viewer reads `.ovf`, `.ovt` and `.oxf` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Orbit XML File](https://kb.orbitgt.com/2110/technology/supported_formats/vector/oxf), the maker's page with the whole skeleton of an XML file
- [Orbit Vector File](https://kb.orbitgt.com/2110/technology/supported_formats/vector/ovf) and [Orbit Vector File Tiled](https://kb.orbitgt.com/2110/technology/supported_formats/vector/ovt), what these can hold, without a layout
- [Orbit Vector Symbol](https://kb.orbitgt.com/2110/technology/supported_formats/vector/ovs), with an example
- [Supported Generic Resources](https://kb.orbitgt.com/2210/technology/supported_formats/index), the maker's list of formats

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Orbit Multiresolution Image](orbit-multiresolution-image.md): the raster format of the same programs
- [Shapefile](../s/shapefile.md): the maker compares the structure of `.ovf` with it.
- [GeoJSON](../g/geojson.md), [GPS Exchange Format](../g/gpx.md) and [Mapbox Vector Tile](../m/mapbox-vector-tile.md): other formats for the same kind of data

## Technical specification

### Structure of the data

A dataset has one or more models. A model has objects of one kind, points, lines or areas, with two or three coordinates, and any number of attribute tables. An object has one or more parts: a part of a point object has one point, a part of a line at least two, a part of an area at least three. For each attribute table an object can have any number of rows.

### OXF

The encoding is UTF-8. This is the skeleton, in the order given by the maker:

- `root`
  - `models`
    - `model` with `id` and `name`
      - `modeldefinition` with `datatype` (`Point`, `Line` or `Area`) and `dimensions` (`2D` or `3D`)
        - `attributes`
          - `attributetable` with `id` and `name`
            - `attribute` with `id`, `name` and `datatype` (`String`, `Boolean`, `Integer1`, `Integer2`, `Integer4`, `Integer8`, `Float4` or `Float8`)
  - `objects` with `modelid`, once for each model
    - `object` with `id`
      - `spatial`
        - `part`, one or more
          - `point` with `x`, `y` and, in three dimensions, `z`
      - `attributerow` with `tableid` and `rowid`
        - `attribute` with `id` and `value`

### OVS

A symbol is drawn on a fixed grid. The text file gives a description, the authors, a date (`since`), a version, a colour and the lines. In the maker's example of an arrow the colour is `<FOREGROUND>`, which seems to stand for the colour chosen in the map, and the one drawing command is `fill_line` with four points as eight numbers between -0.5 and 0.5; the last point is the first one again. Other commands are not known.

### OVF and OVT

The maker calls them independent of the platform. The layout is not known.

## Open questions and notes

- The maker's skeleton of an OXF file has a surplus `</model>` in it, so it was typed by hand. No real file was seen.
- The maker's page says that a symbol text is "compiled" and renamed to `.osl`, although the page is about `.ovs`.

## Sources

- [Orbit XML File](https://kb.orbitgt.com/2110/technology/supported_formats/vector/oxf)
- [Orbit Vector File](https://kb.orbitgt.com/2110/technology/supported_formats/vector/ovf)
- [Orbit Vector File Tiled](https://kb.orbitgt.com/2110/technology/supported_formats/vector/ovt)
- [Orbit Vector Symbol](https://kb.orbitgt.com/2110/technology/supported_formats/vector/ovs)
- [Supported Generic Resources](https://kb.orbitgt.com/2210/technology/supported_formats/index)
