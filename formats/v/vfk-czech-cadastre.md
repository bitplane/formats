---
id: vfk-czech-cadastre
name: "VFK (Czech cadastral exchange format)"
also_known_as: ["Výměnný formát katastru", "Výměnný formát ISKN v textovém tvaru", "NVF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["vfk"]
mime_types: []
platforms: []
developers: ["Český úřad zeměměřický a katastrální (Czech office for surveying, mapping and cadastre)"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# VFK (Czech cadastral exchange format)

The text format in which the Czech land registry gives out its data: parcels, buildings, owners and the lines and points of the cadastral map. It is a dump of database tables, and a program has to join several tables to get the shape of a parcel.

## How to recognise it

Text lines that begin with `&`. The first line begins with `&HVERZE;`. The last line is `&K`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 5.0 | 2013 | maker's description |
| 5.5, 5.6 | 2021 | maker's description |
| 6.0 | the text is always UTF-8; before that ISO 8859-2 or Windows-1250 | maker's description, GDAL source |
| 6.1 | the version described here | maker's description |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the blocks and builds points, lines and polygons with the help of a SQLite database |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Popis VF ISKN, version 6.1](https://cuzk.gov.cz/Katastr-nemovitosti/Poskytovani-udaju-z-KN/Vymenny-format-KN/Vymenny-format-ISKN-v-textovem-tvaru/Popis_VF_ISKN-v6_1.aspx): the maker's full description with all tables (Czech, PDF)
- [Main page of the format](https://www.cuzk.gov.cz/Katastr-nemovitosti/Poskytovani-udaju-z-KN/Vymenny-format-KN/Vymenny-format-ISKN-v-textovem-tvaru.aspx): current and older versions (Czech)
- [GDAL VFK page](https://gdal.org/en/stable/drivers/vector/vfk.html): options of the reader
- [GDAL vfkreader.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/vfk/vfkreader.cpp): reading of the lines and of the character set

## Samples

- [Anonymised files from the maker](https://services.cuzk.cz/vfk/anonym/)
- Test files of GDAL: [bylany.vfk](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/vfk/bylany.vfk) (16,530 bytes)

## Original software

There is no original program: the files are how the land registry gives out its data.

## Related formats

None known.

## Technical specification

The file has a header, data blocks and the end mark `&K`. Lines end with CR LF. Fields are split by `;`. Texts and dates stand in double quotes, and a quote inside a text is doubled. If a text itself has a line break, the character `¤` stands before it and the text goes on in the next line. The decimal mark is a point, and a zero before it is left out (`.2`). Dates are written `"DD.MM.YYYY HH:MI:SS"`.

**Header.** Each line is `&H`, a name and values: `VERZE` (version), `VYTVORENO` (date), `PUVOD` (origin), `CODEPAGE`, `SKUPINA` (groups of tables in the file), `JMENO` (who made it), `PLATNOST` (time the data is valid for) and `ZMENY` (1 if the file holds only changes). Lines that begin with `&D` in the header give the rows of a small table, such as the list of cadastral areas.

**Data block.** A line `&B` gives the table and its columns, each with a type: `N` number, `T` text, `D` date, with the length behind it.

    &BPAR;ID N30;STAV_DAT N2;...

Then each row is a line that starts with `&D` and the same table name, `&DPAR;` here. There is no checksum.

**Tables for the map.**

| Table | Contents |
|---|---|
| `SOBR` | points of the map picture. The Y value stands before the X value |
| `SPOL` | measured points |
| `SBP` | the order in which `SOBR` points are joined to lines |
| `SBM` | further lines of the map; these rows have their own coordinates |
| `PAR` | parcels |
| `BUD` | buildings |

A parcel has no list of points. Its border is found by collecting all lines that belong to it and joining them end to end.

## Open questions and notes

- Most tables hold owners, rights and proceedings, not map data. They are listed in full in the maker's description.

## Sources

- Date: no source
- [Popis VF ISKN, version 6.1](https://cuzk.gov.cz/Katastr-nemovitosti/Poskytovani-udaju-z-KN/Vymenny-format-KN/Vymenny-format-ISKN-v-textovem-tvaru/Popis_VF_ISKN-v6_1.aspx)
- [Main page of the format](https://www.cuzk.gov.cz/Katastr-nemovitosti/Poskytovani-udaju-z-KN/Vymenny-format-KN/Vymenny-format-ISKN-v-textovem-tvaru.aspx)
- [GDAL VFK page](https://gdal.org/en/stable/drivers/vector/vfk.html)
- [GDAL vfkreader.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/vfk/vfkreader.cpp)
