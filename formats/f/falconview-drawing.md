---
id: falconview-drawing
name: "FalconView drawing"
also_known_as: ["FalconView File"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["drw", "mdb", "accdb"]
mime_types: []
platforms: ["Windows"]
developers: ["Georgia Tech Research Institute"]
first_released: "<=2000"
date_basis: "sourced limit: a description of the format of 15 May 2000 is named in a manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation"]
---

# FalconView drawing

Drawings laid over the maps of the program FalconView. A drawing is a Microsoft Access database with one table, in which each line holds one piece of a shape as text.

## How to recognise it

- The file is a Microsoft Access database with the table `Main`. A `.drw` file is the same under another name

## Versions and variants

| Kind | |
|---|---|
| Drawing | one table, `Main` |
| Threats | points with data about them; one database with three tables, and one with a single table that ties them together |

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/falconview/falconview.htm) | commercial converter, reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/falconview/falconview.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/falconview/Feature_Representation.htm)
- [Moving-Map Composer, manual of version 3.5](https://archive.org/details/DTIC_ADA415697), US Naval Research Laboratory, June 2003: says that the drawings are Microsoft Access files and names the description of the format
- [ViewPoint User's Guide 2.1.2](https://archive.org/details/manualzilla-id-6866008): a program that imports the `.drw` files

## Samples

None recorded yet.

## Original software

FalconView.

## Related formats

- [C2PC overlay](../c/c2pc-mgc.md), drawings of another map program

## Technical specification

The table `Main` has three columns: the number of the feature, a type and the data. A feature is made of several rows with the same number.

| Shape | Data besides the common ones |
|---|---|
| line | start and end point, style |
| ellipse | middle, two radii and an angle |
| text | middle, words, font |
| bullseye | middle, number of rings, radius and distance of the rings; perhaps an airport or radio beacon with a bearing and distance, from which the middle was worked out |
| rectangle | middle, height and width |
| axis of advance | cross with the ratio of its two widths |

All shapes can have a name, a comment, a label with its position, a help text, a tooltip, and two colours as numbers from 0 to 255.

A place is written as latitude and longitude in degrees, such as `N50.123456W85.123456`.

The numbers of the types, and how size and style are written, are not known.

## Open questions and notes

- Still to find: Falconview Drawing File Format Interface Control Document, 15 May 2000, for FalconView 3.1.1

## Sources

- Date: [Moving-Map Composer, manual of version 3.5](https://archive.org/details/DTIC_ADA415697), which names that description
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/falconview/falconview.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/falconview/Feature_Representation.htm)
- [ViewPoint User's Guide 2.1.2](https://archive.org/details/manualzilla-id-6866008)
- [Wikipedia: FalconView](https://en.wikipedia.org/wiki/FalconView): the maker and the platform
