---
id: ccogif
name: "CCOGIF"
also_known_as: ["Canadian Council on Geomatics Interchange Format", "Standard File Exchange Format for Digital Spatial Data"]
kinds: ["vector", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Canadian Council on Geomatics"]
first_released: "<=1990"
date_basis: "sourced limit: a conference paper of 1990 describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# CCOGIF

A Canadian format for handing over digital maps between offices. It stores points, lines and areas with their attributes, and can also say how they touch each other. The file is a row of text records.

## How to recognise it

A text file whose first record starts with the code `VDR`. Its last record has the code `EOVR`.

## Versions and variants

- **CCSM format.** The older name, after the Canadian Council on Surveying and Mapping.
- **Version 2.3** of October 1994 is the one that FME describes.

## What opens it

| Program | What it does |
|---|---|
| FME | reads the format, and older versions of it write it as well (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME, CCOGIF reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/ccogif.htm): the structure of a volume. It names the standard: version 2.3, October 1994.
- [FME, CCOGIF metadata records](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Metadata_Features.htm): the list of records. The pages beside it list the fields of each record: [volume](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Volume_Descriptor_Record.htm), [data set](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Data_Set_Header_Record.htm), [data group](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Data_Group_Header_Record.htm), [theme](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Data_Theme_Header_Record.htm).
- [FME, CCOGIF entities](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Entity_Features.htm): what all objects share, with pages for [points](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Point_Entity_Features.htm), [lines](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Line_Entity_Features.htm) and [areas](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Area_Entity_Features.htm).
- [GIS 90, papers of a symposium in Victoria, Canada](https://archive.org/details/micro_IA40243308_2431), 1990: a paper on Canadian exchange formats has a paragraph on it
- [Spatial data library documentation](https://archive.org/details/micro_IA40243306_1638), 1997, section 4.2: a group of public offices, companies and universities made the format in the 1980s

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A file is one volume. A volume has data sets, a data set has data groups, a data group has themes, and a theme has objects of one kind with the same attributes. In a group the point themes come first, then the line themes, then the area themes.

| Record | Content |
|---|---|
| VDR | Volume descriptor, the first record: name, number, date, country and office |
| UFLR | Free text of the user |
| DSHR | Start of a data set: name, date, place, types and units of the coordinates, projection, number of groups |
| EMDR | Source and quality of the data; one or more after each DSHR |
| DGHR | Start of a group: its name, and the number of point, line and area themes |
| DTHR | Start of a theme: `POINT`, `LINE` or `AREA`, the number of objects, the number of attributes, the length of the fixed records |
| ADR | Names and types of the attributes in the theme |
| PFLR, PVLR | A point: fixed part and variable part |
| LFLR, LVLR | A line: fixed part and variable part |
| AFLR, AVLR | An area: fixed part and variable part |
| EOVR | End of the volume, the last record |

- **Point:** the fixed part has the number, the position and a direction in degrees, counted against the clock from the x axis. The variable part lists the lines that touch the point.
- **Line:** the fixed part has the number, the points at both ends, and the areas to the left and right. The coordinates are in the variable part.
- **Area:** the fixed part has the number and one point inside. The variable part lists the numbers of the lines around it; the area has no coordinates of its own.
- **Coordinates:** the data set says for x, y and z whether they are `INT`, `REAL` or `DMS`. DMS is text of the form `+ddd mm ss.sss`, degrees, minutes and seconds. A height of −9999 means that it isn't known.

FME's lists give a width for each field, for instance 4 characters for the record code, 64 for the name of a data set and 16 for a number. They don't say at which column a field starts.

## Open questions and notes

- The standard itself wasn't found online.

## Sources

- [FME, CCOGIF reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/ccogif.htm)
- [FME, CCOGIF metadata records](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Metadata_Features.htm)
- [volume](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Volume_Descriptor_Record.htm)
- [data set](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Data_Set_Header_Record.htm)
- [data group](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Data_Group_Header_Record.htm)
- [theme](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Data_Theme_Header_Record.htm)
- [FME, CCOGIF entities](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Entity_Features.htm)
- [points](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Point_Entity_Features.htm)
- [lines](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Line_Entity_Features.htm)
- [areas](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/ccogif/Area_Entity_Features.htm)
- Date: [GIS 90, papers of a symposium in Victoria, Canada](https://archive.org/details/micro_IA40243308_2431) (1990)
- [Spatial data library documentation](https://archive.org/details/micro_IA40243306_1638)
