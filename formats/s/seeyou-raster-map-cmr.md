---
id: seeyou-raster-map-cmr
name: "SeeYou Raster Map (CMR)"
also_known_as: ["CMR", "U.S. Sectional Chart Map"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["cmr"]
mime_types: []
platforms: ["Windows"]
developers: ["Naviter"]
first_released: "<=2012"
date_basis: "sourced limit: the copyright line of the SeeYou help, 1995 to 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# SeeYou Raster Map (CMR)

A map picture for SeeYou, the flight planning program of Naviter for glider pilots. The file holds the picture together with its calibration, so the map lies in the right place as soon as it is opened. Naviter's help calls the format proprietary.

## How to recognise it

TrID's rule, made from 7 files, is the text `CUMAP` at the start of the file. The extension is `.cmr`.

## Versions and variants

The converter in SeeYou can pack the picture as JPG, with a chosen rate, or keep it as BMP.

## What opens it

| Program | What it does |
|---|---|
| [SeeYou](https://naviter.com/) | the maker's program; File > Open shows a map, Tools > Raster Maps > Convert to CMR makes one from a BMP or JPG picture |

## Documentation

- [SeeYou help](http://download.naviter.com/docs/seeyou.pdf) (PDF, 1995 to 2012), Naviter: what a CMR map is and how to make one
- [TrID: SeeYou Raster Map](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cmr-seeyou.trid.xml): the first bytes

## Samples

None recorded yet.

## Original software

- [SeeYou](https://naviter.com/), from the maker

## Related formats

- [SeeYou map description file](../s/seeyou-map-description-mds.md): the text file that places an ordinary picture as a map in SeeYou

## Technical specification

There is no public description of the bytes. The help shows what the converter asks for: a file name, a caption, the height and width of the smallest tile, the largest number of layers, JPG or BMP, and the compression rate for JPG. So the picture is kept in tiles and in several layers. The source map must be in geographic projection.

## Open questions and notes

- Naviter's help says that satellite pictures of many parts of the world could be downloaded in this format. It was not checked whether they still can.

## Sources

- [SeeYou help](http://download.naviter.com/docs/seeyou.pdf)
- [TrID: SeeYou Raster Map](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cmr-seeyou.trid.xml)
