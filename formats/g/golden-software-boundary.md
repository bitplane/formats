---
id: golden-software-boundary
name: "Golden Software Boundary"
also_known_as: ["GSB", "Golden Software Binary Boundary"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gsb"]
mime_types: []
platforms: ["Windows"]
developers: ["Golden Software"]
first_released: "<=1991"
date_basis: "sourced limit: a magazine of March 1991 names the boundary files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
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
- [Surfer 8 User's Guide](https://archive.org/details/manualzilla-id-6856456), page 586: the file holds lines, areas and points, without their look. The samples `Demogrid.gsb` and `CA.GSB` came with the program

## Samples

None recorded yet.

## Original software

Surfer and Grapher by Golden Software.

- [Surfer 6](https://archive.org/details/surfer-6) (1996) and [Surfer 7](https://archive.org/details/surfer-7) (1999) at the Internet Archive
- [Surfer 9](https://archive.org/details/surfer-9) (version 9.1.352, 2009, for Windows 2000 and later), in the same place
- [Surfer 6.04](https://archive.org/details/SurferforWindowsVer604271997) (July 1997), five floppy disks, in the same place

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

- Date: [Computer Graphics World, March 1991](https://archive.org/details/computer-graphics-world-march-1991), which says that MapViewer imports Golden Software boundary files. It does not give their ending
- [GSI, GSB: file description](https://surferhelp.goldensoftware.com/subsys/subsys_gsigsb_hid_gsigsb_filedesc.htm)
- [GSB export](https://grapherhelp.goldensoftware.com/Gsb-Export.htm)
- [Surfer 8 User's Guide](https://archive.org/details/manualzilla-id-6856456)
- [Surfer 6](https://archive.org/details/surfer-6)
- [Surfer 7](https://archive.org/details/surfer-7)
- [Surfer 9](https://archive.org/details/surfer-9)
