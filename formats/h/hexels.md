---
id: hexels
name: "Hexels drawing"
also_known_as: ["Marmoset Hexels"]
kinds: ["vector", "raster", "animation"]
extensions: ["hxl", "xml"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Marmoset"]
first_released: "<=2016"
date_basis: "sourced limit: Hexels on Steam, 15 February 2016"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Hexels drawing

Drawings of Hexels, a paint program by Marmoset whose canvas is a grid of shapes: hexagons, triangles, squares or others. A brush stroke fills cells of the grid, so the drawing is made of clean shapes. A file can also have layers of ordinary pixels and a timeline for animation. Hexels can export the drawing as XML.

## How to recognise it

By TrID's list:

| File | How it starts | Made from |
|---|---|---|
| drawing, `.hxl` | `HEXELS!` | 12 files |
| exported drawing, `.xml` | XML with the element `<hexport version="1">` | 6 files |
| settings of the program, `.xml` | XML with the element `<HexelPrefs>` | 4 files |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Hexels 3 (Windows, macOS, closed) | the program itself; it exports SVG, PSD with layers and sheets of sprites |

## Documentation

No description was found.

- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/h/hxl-hexels.trid.xml), from 12 files
- [TrID's definition of the export](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xml-hexels-exp.trid.xml), from 6 files
- [TrID's definition of the settings](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xml-hexels.trid.xml), from 4 files
- [Hexels 3 at itch.io](https://marmoset.itch.io/hexels), the maker's own page
- [Hexels 3 on Steam](https://store.steampowered.com/app/428340)
- [Hexels](https://marmoset.co/hexels/) at the maker's site (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

- [Hexels 3 at itch.io](https://marmoset.itch.io/hexels), for sale
- [Hexels 3 on Steam](https://store.steampowered.com/app/428340), for sale

Neither was opened for this page.

## Related formats

- [Aseprite](../a/aseprite.md): animated pixel drawings with layers of another program
- [PSD](../p/psd.md): one of the exports

## Technical specification

The layout of `.hxl` isn't known beyond the first seven bytes.

The export is XML text and can be read as it is. A program that reads the export would get at the shapes without knowing `.hxl`. The texts that TrID found in it speak of kinds of grid (standard, custom, Voronoi, shards, trixel and pixel), and of outlines and glow.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Hexels 3 on Steam](https://store.steampowered.com/app/428340), released there on 15 February 2016
- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/h/hxl-hexels.trid.xml)
- [TrID's definition of the export](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xml-hexels-exp.trid.xml)
- [TrID's definition of the settings](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xml-hexels.trid.xml)
- [Hexels 3 at itch.io](https://marmoset.itch.io/hexels)
