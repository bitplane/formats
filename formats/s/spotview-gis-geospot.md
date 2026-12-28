---
id: spotview-gis-geospot
name: "SPOTView GIS-GEOSPOT"
also_known_as: ["SPOTView", "GIS-Geospot"]
kinds: ["scientific or geospatial"]
extensions: ["bil", "hdr", "rep", "clr", "blw", "flt", "spv"]
mime_types: []
platforms: []
developers: ["Spot Image"]
first_released: "<=1994"
date_basis: "sourced limit: a question about a SPOTView tape on the GRASS mailing list, 4 January 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# SPOTView GIS-GEOSPOT

A form in which Spot Image delivered satellite pictures ready for use in a map program. The pixels are in a `.bil` file and a text file describes them.

## How to recognise it

A `.hdr` file whose first line is `! GIS FORMAT HEADER FILE`, next to a `.bil` file with the pixels. The set is spread over two levels of folders.

## Versions and variants

CATALYST's help names the versions 1.5 and 4.0, and ElViz, a height product with 16 bits per pixel.

## What opens it

| Program | What it does |
|---|---|
| [CATALYST and PCI Geomatica](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N285.html) | read and write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CATALYST: SPOTView GIS-GEOSPOT](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N285.html)
- [Question on the GRASS mailing list](https://lists.osgeo.org/pipermail/grass-user/1994-January/019011.html), January 1994, with nearly the whole header of one product

## Samples

None recorded yet.

## Original software

Not found, and there may be none: this is a form in which pictures were delivered. Archive.org has nothing under the name SPOTView, and the start pages of Spot Image's sites of [1998](http://web.archive.org/web/19981203124612/http://www.spotimage.fr:80/) and 1999 name no program for it.

## Related formats

- [ESRI BIL / BIP / BSQ labelled raw](../e/esri-bil-bip-bsq-labelled-raw.md), which shares many of the keywords
- [Spot DIMAP](../s/spot-dimap.md)
- [SPOT satellite scene (CEOS)](../s/spot-satellite-scene.md)

## Technical specification

The names of the fields come from the header in the mailing list, the use of the files from CATALYST's help. The meanings are read from the names and values of that one example. No format description was found.

| File | Holds |
|---|---|
| `.bil` | the pixels only |
| `.hdr` | size, order of the pixels and place on the map |
| `.clr` | a colour table, for pictures with 8 bits |
| `.rep`, `.blw`, `.flt` | not described |

The header is text, one keyword and its value on a line. Lines that begin with `!` name a block:

| Block | Keywords |
|---|---|
| Identification | `PRODUCT_NAME`, `SCENE_ID`, `CORRECTION_LEVEL` |
| Image information | `NCOLS`, `NROWS`, `ULXMAP`, `ULYMAP`, `MAPUNITS`, `XDIM`, `YDIM`, `NBANDS`, `NBITS`, `LAYOUT`, `BYTEORDER`, `SKIPBYTES`, `BANDROWBYTES`, `TOTALROWBYTES`, `BAND_RGB` |
| Map information | `MAP_NAME`, `UL_LON/LAT`, `LR_LON/LAT`, `PROJECTION`, `PROJ_MERIDIAN`, `PROJ_PARALLEL`, `UTM_ZONE`, `DATUM` |

In the example a picture of 3636 by 3450 pixels has three bands of 8 bits. `LAYOUT` is `BIL`, so each line is stored band after band. `BANDROWBYTES` is 3636 and `TOTALROWBYTES` 10908, three times as much. `BAND_RGB` is `321`. `XDIM` and `YDIM` are 20 metres.

## Open questions and notes

None recorded yet.

## Sources

- [CATALYST: SPOTView GIS-GEOSPOT](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N285.html)
- [Question on the GRASS mailing list](https://lists.osgeo.org/pipermail/grass-user/1994-January/019011.html)
