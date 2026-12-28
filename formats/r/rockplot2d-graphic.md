---
id: rockplot2d-graphic
name: "RockPlot2D graphic (RockWorks)"
also_known_as: ["RockWorks graphic", "RKW", "RK6", "Rw2D"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["rkw", "rk6", "rw2d"]
mime_types: []
platforms: ["Windows"]
developers: ["RockWare"]
first_released: "<=1999"
date_basis: "sourced limit: the year in the name RockWorks99, whose RKW files a later manual mentions"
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

# RockPlot2D graphic (RockWorks)

Drawings made by RockWorks, a program for geologists. They hold maps, borehole logs, cross sections, and rose and stereonet diagrams. RockPlot2D, a part of RockWorks, shows and edits them.

## How to recognise it

By the ending. RockWare says that the newest kind, `.Rw2D`, is binary. No first bytes are known.

## Versions and variants

| Ending | Made by | Source |
|---|---|---|
| `.rkw` | RockWorks99, and RockWorks2002 to 2004 | [manual of RockWorks14](https://archive.org/details/manualzilla-id-5969674), [RockWorks help](https://help.rockware.com/rockworks/WebHelp/rw_files.htm) |
| `.rk6` | RockWorks2006 to RockWorks15 | [RockWorks help](https://help.rockware.com/rockworks/WebHelp/rw_files.htm) |
| `.Rw2D` | later versions; also stores the type of the diagram, the coordinate system and the units | [RockWorks help](https://help.rockware.com/rockworks/WebHelp/rw_files.htm) |

The 3D drawings of RockWorks are other files: `.Rw3D`, and `.R3DXML` in older versions. RockWare describes `.Rw3D` as text in XML. Page layouts from its ReportWorks part end in `.RwRpt`.

## What opens it

| Program | What it does |
|---|---|
| RockWorks (RockPlot2D) | the original program; also opens the two older kinds and saves them as `.Rw2D` |
| Conversion Tool | comes with RockWorks; turns many `.rk6` files into `.Rw2D` at once |

## Documentation

- [RockWorks help: files](https://help.rockware.com/rockworks/WebHelp/rw_files.htm): what each kind of file holds
- [RockWorks help: opening older files](https://help.rockware.com/rockworks/WebHelp/rp2d_open_older.htm): the versions
- [RockWorks14 manual](https://archive.org/details/manualzilla-id-5969674): RKW files become RK6 when opened

## Samples

No sample to download by itself was found. RockWorks puts some into its project folder, among them `Tutorial_PointMap.Rw2D` and `Tutorial_ContourMap.Rw2D`, by [RockWare's own lesson](https://help.rockware.com/rockworks/WebHelp/tut_rp2d_openzoom.htm). The free trial below should have them.

## Original software

- [Free trial of RockWorks](https://www.rockware.com/downloads/rockware-freetrial-downloads/), two weeks, for Windows
- RockWare also keeps [older versions](https://www.rockware.com/support/rockworks-support/rockworks-downloads/rockworks-archived-versions/), from RockWorks17 (build of January 2020) on

These are of the time of `.Rw2D`. No copy of a program that wrote `.rkw` or `.rk6` was found.

## Related formats

None known.

## Technical specification

Not described.

## Open questions and notes

None recorded yet.

## Sources

- [RockWorks help: files](https://help.rockware.com/rockworks/WebHelp/rw_files.htm)
- [RockWorks help: opening older files](https://help.rockware.com/rockworks/WebHelp/rp2d_open_older.htm)
- [RockWorks14 manual](https://archive.org/details/manualzilla-id-5969674)
- [RockWare: free trials](https://www.rockware.com/downloads/rockware-freetrial-downloads/)
- [RockWare: older versions](https://www.rockware.com/support/rockworks-support/rockworks-downloads/rockworks-archived-versions/)
