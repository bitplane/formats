---
id: delorme-map-file
name: "DeLorme map file"
also_known_as: ["Street Atlas USA map file", "Topo North America project", "DeLorme transfer file"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["saf", "tpx", "dmt"]
mime_types: []
platforms: ["Windows"]
developers: ["DeLorme"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# DeLorme map file

The saved workspace of DeLorme's map programs for Windows. It keeps the middle of the map, the zoom level and the display settings, and it names the files with the user's drawings and routes. The maps themselves aren't in it. Street Atlas USA calls it a map file, and Topo North America calls it a project.

## How to recognise it

| File | Ending | Made by |
|---|---|---|
| map file | `.saf` | Street Atlas USA |
| project | `.tpx` | Topo North America |
| transfer file | `.dmt` | both |

By TrID's list, from 10 files, a transfer file is an OLE compound file (`D0 CF 11 E0 A1 B1 1A E1`) with entries named `DeLormeComponents`, `DeLorme.Annotate.Workspace` and `Annotate.Filenames`. No first bytes are known for the other two.

## Versions and variants

- **Map file** and **project** only point to the drawings (`.an1`) and routes (`.anr`), which are files of their own.
- **Transfer file**: the map file and all that it uses, packed into one file to send or copy. It holds no maps either.

## What opens it

| Program | What it does |
|---|---|
| Street Atlas USA (Windows, closed) | opens `.saf` only, and imports `.dmt` |
| Topo North America (Windows, closed) | opens `.tpx`, and imports `.dmt` |

## Documentation

No description of the layout was found.

- [Street Atlas USA 2015 user guide](https://static.garmin.com/pumac/Street_Atlas2015.pdf) (PDF), "Using Map Files"
- [Topo North America 9.0 user guide](https://static.garmin.com/pumac/TopoNA9Manual.pdf) (PDF), 8 June 2010
- [TrID's definition of the transfer file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dmt.trid.xml), from 10 files

## Samples

None recorded yet.

## Original software

Copies of the map programs at archive.org:

- [Street Atlas USA 2005](https://archive.org/details/delorme-street-atlas-usa-2005-program-data-disc-earthmate-gps)
- [Topo USA 4.0](https://archive.org/details/topo-usa-4) (2002)

None of them was opened for this page, and it isn't known which endings these versions use.

## Related formats

- [DeLorme drawing layer](../d/delorme-draw-an1.md): the drawings that a map file points to
- [DeLorme symbol set](../d/delorme-symbol-set.md): the symbols placed on the maps

## Technical specification

Only the container of the transfer file is known.

## Open questions and notes

- By the guide, a map file saved in Street Atlas USA 2015 can't be opened in older versions any more.

## Sources

- Date: no source
- [Street Atlas USA 2015 user guide](https://static.garmin.com/pumac/Street_Atlas2015.pdf)
- [Topo North America 9.0 user guide](https://static.garmin.com/pumac/TopoNA9Manual.pdf)
- [TrID's definition of the transfer file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dmt.trid.xml)
