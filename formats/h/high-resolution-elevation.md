---
id: high-resolution-elevation
name: "High Resolution Elevation (HRE)"
also_known_as: ["HRE", "HREGP", "HRE80", "HRE40", "HRE20", "HRE10", "HRE05", "HRE02", "HRE01"]
kinds: ["scientific or geospatial"]
extensions: [".hr1", ".hr2", ".hr3", ".hr4", ".hr5", ".hr6", ".hr7", ".hr8", ".hrz"]
mime_types: []
platforms: []
developers: ["National Geospatial-Intelligence Agency"]
first_released: "~2009"
date_basis: "sourced: the date in the file name of version 1.0 of the specification, 23 October 2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# High Resolution Elevation (HRE)

Height maps from the US mapping agency NGA. Each file is a [NITF](../n/national-imagery-transmission-format.md) 2.1 file that keeps to extra rules. HRE took the place of the levels 3 to 6 of [DTED](../d/dted.md).

## How to recognise it

A NITF 2.1 file, so it begins with `NITF02.10`. The title in the header begins with `HRE`, and the file name follows the pattern below.

## Versions and variants

| Ending | Product | Grid |
|---|---|---|
| `.hr1` | HREGP | latitude and longitude, for large areas |
| `.hr2` | HRE80 | UTM |
| `.hr3` | HRE40 | UTM |
| `.hr4` | HRE20 | UTM |
| `.hr5` | HRE10 | UTM |
| `.hr6` | HRE05 | UTM |
| `.hr7` | HRE02 | UTM |
| `.hr8` | HRE01 | UTM |

The number in the name is the distance between two points in tenths of a metre, cut to two digits.

## What opens it

| Program | What it does |
|---|---|
| [CATALYST and PCI Geomatica](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/HRE.html) | read |
| [ArcGIS](https://resources.arcgis.com/en/help/main/10.1/000n/000n00000018000000.htm) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CATALYST: High Resolution Elevation](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/HRE.html), names, segments and header fields
- [ArcGIS help: military data](https://resources.arcgis.com/en/help/main/10.1/000n/000n00000018000000.htm), names the specification NGA.IP.0002_1.0

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [National Imagery Transmission Format](../n/national-imagery-transmission-format.md)
- [DTED](../d/dted.md)

## Technical specification

From CATALYST's help. The specification itself was not read. The parts of the file are laid out as in NITF.

| Part | Content |
|---|---|
| Heights | one band of 32-bit floating point numbers |
| Regions, optional | one band of 8-bit integers |
| Scale factors for random errors, optional | one band of 32-bit floating point numbers |
| Error covariance, optional | three bands |
| Error correlation, optional | three bands |
| `XML_DATA_CONTENT` | one data extension with the description in XML |

In the header of the heights the image category is `MATR` and the representation `NODISPLY`. The compression is `NC` (none) or `NM` (a table masks pixels out). The extension `PIAPRD` names each image: `HRE` for heights, `REG`, `RSF`, `COV` and `COR` for the others, each followed by two characters for the product and a date.

A file name looks like `HRErrtDDMMSShDDDMMSSe_cxx.hrz`:

| Part | Meaning |
|---|---|
| `rr` | product: `GP`, `80`, `40` and so on |
| `t` | kind of data, a letter: `A` to `C` from pictures, `F` to `H` from radar interferometry, `K` to `P` from lidar, `T` to `V` from radar, `X` and `Y` source unknown |
| `DDMMSSh`, `DDDMMSSe` | latitude and longitude of the south-west corner |
| `c`, `xx` | secrecy class and release code |
| `z` | level, 1 to 8 |

## Open questions and notes

None recorded yet.

## Sources

- [CATALYST: High Resolution Elevation](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/HRE.html)
- [ArcGIS help: military data](https://resources.arcgis.com/en/help/main/10.1/000n/000n00000018000000.htm)
