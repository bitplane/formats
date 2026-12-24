---
id: saif
name: "Spatial Archive and Interchange Format"
also_known_as: ["SAIF", "SAIF/ZIP", "CAN/CGSB-171.1"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["saf", "zip"]
mime_types: []
platforms: []
developers: ["Surveys and Resource Mapping Branch, Province of British Columbia"]
first_released: "1990"
date_basis: "sourced: release 0.1, [Wikipedia](https://en.wikipedia.org/wiki/Spatial_Archive_and_Interchange_Format)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "second reader", "software that opens it"]
---

# Spatial Archive and Interchange Format

An exchange format for maps and other data tied to places, made in British Columbia, Canada. It was approved as a Canadian national standard in 1993. A file holds both a description of its kinds of objects and the objects themselves, in two small languages, and is packed as a ZIP archive. The name is said like "safe"; the company Safe Software is named after it.

## How to recognise it

- The file is a ZIP archive. How to tell it from other ZIP archives isn't known here
- The objects are text such as `StreamSection::MS ( position: SpatialObject ( … ) )`

## Versions and variants

| Release | |
|---|---|
| 0.1 | 1990 |
| 1.0 | 1991 |
| 2.0 | 1992 |
| 3.0 | 1993 |
| 3.1 | 1994 |
| 3.2 | January 1995, CAN/CGSB-171.1-95 |

The model doesn't depend on how it is stored. The usual form is called SAIF/ZIP, which is compressed text. A binary form with XDR was considered.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/saif/saif.htm) | commercial converter, reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification of release 3.1](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/html/saif/saif31spec.html), 1994, by the makers. It allows copying with a reference
- [Questions and answers about SAIF](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/html/saif/saiffaq.html), by the makers
- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/saif/saif.htm)
- [Article on Wikipedia](https://en.wikipedia.org/wiki/Spatial_Archive_and_Interchange_Format)
- The ways of storing SAIF are in a second volume, "Encoding Schemes". It wasn't found

## Samples

None recorded yet.

## Original software

The makers offered the SAIF Toolkit, a library for programs that read and write the format.

## Related formats

- [MOEP map file](../b/bc-moep.md), an older map format from British Columbia
- [Geography Markup Language](../g/gml-geography-markup-language.md), another format that carries maps as objects in text

## Technical specification

### Files in the archive

FME describes three parts:

| Part | |
|---|---|
| Folder | the objects that can be looked up: name, class and place in the file |
| Schema | the classes, written in CSN |
| Objects | the data, written in OSN, in groups called object sets |

Pictures in JPEG or GIF and sounds can be stored too. The names of the files inside the archive aren't known here.

### Object Syntax Notation (OSN)

The data. A file is a row of objects. Spaces and line ends only separate words, and `//` starts a comment.

```
StreamSection::MS (
  position: SpatialObject (
    geometry: ArcDirected (
      pointList: List {
        Point ( position: CoordXYZ ( x: 497560 y: 5431050 z: 132 ) )
      } ) )
  substrate: gravelly
  bankFullWidth: 7.3 )
```

- An object is a class name and a list of attributes in round brackets. Class names start with an upper case letter, attributes with a lower case letter and end with a colon
- `::MS` after a class name says which schema it belongs to
- A value is a whole number, a decimal number, a text in double quotes, a word from a fixed list without quotes, `true`, `false`, `nil`, an object, a collection or a reference
- A collection is a word and its members in curly brackets: `List`, `Set`, `Multiset`, `IsoList`, `IsoSet` or `Relation`
- An object that others refer to has a name as its first attribute: `objectIdentifier: *47`. Others write `*47` in its place. The name is a star and a number or a text

### Class Syntax Notation (CSN)

The schema. A class is a block in angle brackets. It names the class it is based on, itself, and its attributes with their types. It can narrow inherited attributes and carry comments.

```
< GeographicObject
  subclass: ForestStand::MS
  attributes: majorSpecies String(20)
  restricted: position.geometry:Polygon >

< Enumeration
  subclass: Composition::MS
  values: gravelly sandy fineGrained >
```

The standard brings about 300 classes: points, arcs, polygons, grids, texts, symbols, times, coordinate systems and more.

### Shapes

- A line is `ArcDirected` with a list of points
- An area is a closed path of `OrientedArc`, each with a reference to a line and a direction (`traversalDirection: backward` for a line used from end to start). The area lies on the right of its border
- `SpatialReferencing` names the coordinate system, for example UTM with zone, half of the globe and datum

## Open questions and notes

- Both notations come from the maker's documents alone; no other reader's source was found
- The number of classes is given as about 300 by the makers and as 285 by Wikipedia

## Sources

- [Specification of release 3.1](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/html/saif/saif31spec.html)
- [Questions and answers about SAIF](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/html/saif/saiffaq.html)
- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/saif/saif.htm)
- [Article on Wikipedia](https://en.wikipedia.org/wiki/Spatial_Archive_and_Interchange_Format)
