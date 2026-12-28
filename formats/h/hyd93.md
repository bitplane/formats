---
id: hyd93
name: "HYD93"
also_known_as: ["NGDC HYD93"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["National Geophysical Data Center"]
first_released: "1993"
date_basis: "sourced: laid down at a meeting in December 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["MIME type", "second reader"]
---

# HYD93

Depth soundings from surveys of the sea floor by the US National Ocean Service, given out by the National Geophysical Data Center. Each record holds one place, its depth and a code that says what is drawn on the chart there. Files come as text or in a short binary form.

## How to recognise it

- No mark is known. In the text form, all lines have the same length and begin with the survey's name, such as `H06188`

## Versions and variants

| Form | |
|---|---|
| text | lines of 37 characters |
| binary | records of 14 bytes |

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/hyd93/hyd93.htm) | commercial converter, reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the records](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/hyd93/Feature_Representation.htm)
- [Head of survey H06188](https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H06001-H08000/H06188/GEODAS/H06188_h93.htm), an example from the data centre
- [Glossary of Physical Oceanography and Related Disciplines](https://archive.org/details/glossary-of-physical-oceanography-and-related-disciplines): the full name is "Hydrographic Surveys Data Exchange Format". A task group laid it down at the data centre in December 1993

## Samples

The data centre keeps the surveys by number, with pages like the example above.

## Original software

None recorded yet.

## Related formats

- [CARIS NTX](../c/caris-ntx.md), for data of the same kind
- [S-57 (electronic navigational chart)](../s/s-57.md), charts
- MGD77, an older format for measurements at sea, which HYD93 is based on

## Technical specification

**Text form**, one line for each sounding:

| Columns | Contents |
|---|---|
| 1-8 | name of the survey |
| 9-17 | latitude in millionths of a degree |
| 18-27 | longitude in millionths of a degree |
| 28-33 | depth in tenths of a metre |
| 34 | 0 depth known; 1 under water; 2 awash; 3 visible |
| 35-37 | code of the chart, for example 711 for a sounding in metres and tenths |

The head of a survey gives the same as a Fortran format, `A8,F9.6,F10.6,F6.1,I1,I3`.

**Binary form**:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | latitude |
| 4 | 4 | longitude |
| 8 | 4 | depth in tenths of a metre |
| 12 | 2 | number in column 34, times 1000, plus the code |

An unknown depth is filled with 9s. A negative depth is a height above the water. Codes for lines, such as a coast, use the depth as a running number of the points instead.

A survey has a head of 24 numbered records with facts about it.

## Open questions and notes

- The order of bytes in the binary form is not known.
- The data centre has a full description, but its site doesn't let programs open it.

## Sources

- [FME's page on the records](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/hyd93/Feature_Representation.htm)
- [Head of survey H06188](https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H06001-H08000/H06188/GEODAS/H06188_h93.htm)
- Date: [Glossary of Physical Oceanography and Related Disciplines](https://archive.org/details/glossary-of-physical-oceanography-and-related-disciplines)
