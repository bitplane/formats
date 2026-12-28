---
id: caris-ntx
name: "CARIS NTX"
also_known_as: ["NTX"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["ntx"]
mime_types: []
platforms: []
developers: ["CARIS"]
first_released: "<=1997"
date_basis: "sourced limit: copyright of the NTXShape converter"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
---

# CARIS NTX

An exchange format of CARIS, a system for sea charts, also used for topographic maps in Canada. It is a binary file read from start to end, with lines, soundings, symbols and names. Its exact layout is not known here.

## How to recognise it

- No mark is known. Files come with either order of bytes

## Versions and variants

| Form | |
|---|---|
| NTX | binary, with the lowest or the highest byte first |
| CARIS ASCII | the same data as text |

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ntx/ntx.htm) | commercial converter, reads and writes it |
| [NTXShape](https://ntxshape.sourceforge.net/user_manual.html) | old free converter to Esri's [Shapefile](../s/shapefile.md) |
| [PCI Geomatica](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N248.html) | commercial program, reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ntx/ntx.htm), [on its features](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ntx/Feature_Representation.htm) and [on the head](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ntx/Headers.htm)
- [Manual of NTXShape](https://ntxshape.sourceforge.net/user_manual.html), by ESRI Canada
- [Users' Guide to the Digital Topographic Data Base of New Brunswick](https://archive.org/details/manualzilla-id-6857685), version 1.1, January 1998: how the maps of a Canadian province were given out as NTX. The files are about half as large as those that CARIS works with and leave out which lines and areas touch

## Samples

None recorded yet.

## Original software

CARIS.

## Related formats

- [S-57 (electronic navigational chart)](../s/s-57.md), the standard format for sea charts

## Technical specification

Known from FME's description. The file starts with a main head of 184 bytes (198 in a form that FME calls NEMR), which holds:

- the size of the descriptors, normally 16
- the version of the format, normally 5
- a name of 12 characters and a title of 80
- a coordinate system of 4 characters
- factor and shift for x, y and z, as floating point numbers of 64 bits. They turn the whole numbers in the file into coordinates

The features follow:

| Kind | |
|---|---|
| packed line | |
| line from point to point | also dashed lines, circles and arcs |
| name, text, text with a place, block of text | |
| symbol | with a label |
| spot height, sounding | |

FME lists no areas.

Each feature has a code of up to 12 characters, a key, an origin and a theme, and marks such as closed, deleted, hidden or part of an arc.

The arrangement of the bytes is not known.

## Open questions and notes

- Maps of New Brunswick were sold on CD-ROM as `NBccnn.NTX`. Look for such a disc

## Sources

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ntx/ntx.htm)
- [on its features](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ntx/Feature_Representation.htm)
- [on the head](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ntx/Headers.htm)
- [Manual of NTXShape](https://ntxshape.sourceforge.net/user_manual.html)
- [Users' Guide to the Digital Topographic Data Base of New Brunswick](https://archive.org/details/manualzilla-id-6857685)
