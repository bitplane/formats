---
id: mapguide-sdl
name: "Autodesk MapGuide SDL"
also_known_as: ["SDL"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["sdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
first_released: "<=1997"
date_basis: "sourced limit: an article of 1997 in the magazine CAD Világ names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "specification"]
---

# Autodesk MapGuide SDL

A text format for the map objects of Autodesk MapGuide. The name is short for "Spatial Data Loader": the program SDF Loader turned these files and others into the maps of MapGuide. A file holds points, lines or areas, each with a name, a number and a web address.

## How to recognise it

Text files ending in `.sdl`. Not enough is known about the content to tell them apart from other text files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SDF Loader (Windows), Autodesk | reads it and makes `.sdf` files, say two articles in CAD Világ |
| FME | reads and writes the format (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME, MapGuide SDL reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/sdl/sdl.htm): what a file can hold.
- [FME, how SDL objects are represented](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/sdl/Feature_Representation.htm): the three kinds of object and the values that go with them.
- [`SDFLOAD.DOC`](https://archive.org/download/Autodesk_AutoCAD_Map_Release_3_Autodesk_1999_12903-014808-0010/Autodesk%20AutoCAD%20Map%20Release%203%20%28Autodesk%29%281999%29%2812903-014808-0010%29.iso/SDFLOADR/SDFLOAD.DOC) (366,080 bytes) on the CD of AutoCAD Map Release 3, by its name the manual of the SDF Loader. It was not read

## Samples

None recorded yet.

## Original software

The SDF Loader of Autodesk MapGuide, a free program for Windows. "This utility is freely distributable and will not time out", says the [maker's page of 1999](https://web.archive.org/web/19990429053052/http://www.mapguide.com:80/docs/sdf_load.htm).

- [SDF Loader, release 6](https://web.archive.org/web/20011206075607/http://www.mapguide.com:80/Downloads/MG_R6/En/SDFLoader/MGSDFLoader60.exe) (13.5 MB), archived in December 2001. It was not run
- [CD of AutoCAD Map Release 3](https://archive.org/details/Autodesk_AutoCAD_Map_Release_3_Autodesk_1999_12903-014808-0010), 1999: its folder `SDFLOADR` holds an SDF Loader of early 1998

## Related formats

- [Spatial Data File (Autodesk MapGuide SDF)](../m/mapguide-sdf.md), the later map file of MapGuide.

## Technical specification

The line-by-line syntax isn't described in any source found. What FME's manual says:

- The format is ASCII text.
- One data set is a folder with one or more `.sdl` files.
- An object is a point, a line or a polygon. Objects without a shape are possible as well.
- Positions have two or three coordinates.
- Each object has a list of points, a name, an ID and a web address. The address may be empty.
- A file for MapGuide has only one kind of object.

## Open questions and notes

- Two searches found no description from Autodesk to read, and a search of public code found no reader.

## Sources

- Date, as a limit: [CAD Világ](https://archive.org/details/cadvilag_1997_2008), issue 1997/1, in Hungarian: "SDL (Spatial Data Loader Files)" among the formats that MapGuide knows. The issue 1998/2 calls it an ASCII text file
- [SDF Loader](https://web.archive.org/web/19990429053052/http://www.mapguide.com:80/docs/sdf_load.htm), Autodesk's page of 1999
- [FME, MapGuide SDL reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/sdl/sdl.htm)
- [FME, how SDL objects are represented](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/sdl/Feature_Representation.htm)
