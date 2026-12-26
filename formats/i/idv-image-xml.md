---
id: idv-image-xml
name: "IDV image XML (XIMG)"
also_known_as: ["XIMG"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["ximg"]
mime_types: []
platforms: ["Java"]
developers: ["Unidata"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# IDV image XML (XIMG)

A small XML file that puts ordinary pictures on a map in Unidata's Integrated Data Viewer (IDV). It names a picture and gives the longitude and latitude of its corners. It can also bundle many pictures, make a time series of them, or stand a picture upright in the atmosphere as a cross section.

## How to recognise it

XML with `image`, `collection`, `group` or `shape` elements. The ending is `.ximg`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Integrated Data Viewer | reads XIMG and can write it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IDV user's guide, Image XML](https://docs.unidata.ucar.edu/idv/6.1u2/userguide/data/ImageXml.html): all elements, with examples
- [IDV, `ImageXmlDataSource.java`](https://github.com/Unidata/IDV/blob/d3793329f59993a3699717d6ce1c05abb3802f9c/src/ucar/unidata/data/imagery/ImageXmlDataSource.java): the reader and writer, with attributes the guide leaves out

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Shapefile](../s/shapefile.md): what the `shape` element points to

## Technical specification

| Element | Meaning |
|---|---|
| `image` | one picture. `url` is its address, whole or relative to the file; `name` is the name shown |
| `collection` | a named group for the list on the screen; can hold others |
| `group` | pictures that belong together. If each has a `date`, they are the steps of a time series; without dates they are shown as one |
| `shape` | a zipped shapefile to draw as well |

**Place.** The corners are attributes made of two parts: `ul`, `ll`, `ur` or `lr` for upper left to lower right, and `lat`, `lon` or `alt`. Upper left and lower right are enough for a flat picture, which is taken to be in plain longitude and latitude. With heights (`ulalt` and so on) the picture is placed in space; the unit is written behind the number, as in `20000[feet]`, and is metres without one. Corners that are missing are worked out from the others.

**Dates** are read by the pattern in the `format` attribute of the group. The program uses `yyyyMMddHH Z` if there is none.

The reader also takes a `base` attribute, an address put in front of relative ones, and pictures stored inside the XML itself. In that case `id` takes the place of `url`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [IDV user's guide, Image XML](https://docs.unidata.ucar.edu/idv/6.1u2/userguide/data/ImageXml.html)
- [IDV, `ImageXmlDataSource.java`](https://github.com/Unidata/IDV/blob/d3793329f59993a3699717d6ce1c05abb3802f9c/src/ucar/unidata/data/imagery/ImageXmlDataSource.java)
