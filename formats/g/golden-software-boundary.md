---
id: golden-software-boundary
name: "Golden Software Boundary"
also_known_as: ["GSB", "Golden Software Binary Boundary"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gsb"]
mime_types: []
platforms: ["Windows"]
developers: ["Golden Software"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "second reader"]
---

# Golden Software Boundary

Outlines of areas, lines and points for maps, in the binary form of Golden Software's programs, such as Surfer and Grapher.

## How to recognise it

Two signatures are known only from TrID's list: the text `Golden Software Boundary` at the start, and a longer one, `Golden Software Binary Boundary File`, after an empty line.

## Versions and variants

There are several versions. Grapher can write versions 3, 4 and 5.

## What opens it

| Program | What it does |
|---|---|
| Surfer, Grapher | the maker's own programs read and write it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GSI, GSB: file description](https://surferhelp.goldensoftware.com/subsys/subsys_gsigsb_hid_gsigsb_filedesc.htm), Surfer's help
- [GSB export](https://grapherhelp.goldensoftware.com/Gsb-Export.htm), Grapher's help

## Samples

None recorded yet.

## Original software

Surfer and Grapher by Golden Software.

## Related formats

- [Golden Software Surfer grid](../g/golden-software-surfer-grid.md), the grids of the same programs
- GSI, the same kind of data as text

## Technical specification

The maker calls the format proprietary, and says that its layout isn't published. What its help tells about the content:

| Part | Note |
|---|---|
| Objects | areas, curves and points |
| Names | each object has a primary and a secondary ID |
| Position | information on the map projection can be stored |
| Look | colours, line kinds and other attributes aren't stored |

In a contour map saved as GSB, the height of a line becomes an ID with the name `ZLEVEL`. When Grapher writes a file, it can break compound areas apart into simple ones.

## Open questions and notes

The bytes of the format are not known.

## Sources

- Date: no source
- [GSI, GSB: file description](https://surferhelp.goldensoftware.com/subsys/subsys_gsigsb_hid_gsigsb_filedesc.htm)
- [GSB export](https://grapherhelp.goldensoftware.com/Gsb-Export.htm)
