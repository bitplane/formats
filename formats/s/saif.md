---
id: saif
name: "Spatial Archive and Interchange Format"
also_known_as: ["SAIF", "SAIF/ZIP", "CAN/CGSB-171.1"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["saf", "zip"]
mime_types: []
platforms: ["Windows", "Solaris"]
developers: ["Surveys and Resource Mapping Branch, Province of British Columbia", "Safe Software"]
first_released: "1990"
date_basis: "sourced: release 0.1, [Wikipedia](https://en.wikipedia.org/wiki/Spatial_Archive_and_Interchange_Format)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Spatial Archive and Interchange Format

An exchange format for maps and other data tied to places, made in British Columbia, Canada. It was approved as a Canadian national standard in 1993. A file holds both a description of its kinds of objects and the objects themselves, in two small languages, and is packed as a ZIP archive. The name is said like "safe"; the company Safe Software is named after it.

## How to recognise it

- The file is a ZIP archive. It always holds the files `GLOBMETA.OSN`, `CLASDEFS.CSN` and `EXPORTS.DIR`, and at least one more ending in `.OSN`
- The name of the archive normally ends in `.zip`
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

The model doesn't depend on how it is stored. The usual form is called SAIF/ZIP, which is compressed text. A binary form with XDR was planned first, and SAIF/ZIP replaced it. Release 2.0 of the description of SAIF/ZIP is of October 1994.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/saif/saif.htm) | commercial converter, reads it |
| [SAIF Toolkit 1.1](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/toolkit/) (1994, source in C++) | library that reads and writes. The program `OSNPRET2` that comes with it writes the objects of an archive out as text |

The licence of the toolkit allows copying and use of its source, with the notice kept. Building it needs the class library Tools.h++ 6.0, which was sold separately.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification of release 3.1](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/html/saif/saif31spec.html), 1994, by the makers. It allows copying with a reference
- [Questions and answers about SAIF](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/html/saif/saiffaq.html), by the makers
- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/saif/saif.htm)
- [Article on Wikipedia](https://en.wikipedia.org/wiki/Spatial_Archive_and_Interchange_Format)
- [SAIF/ZIP Dataset File Format, release 2.0](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/related/saiffile.rtf), October 1994, 28 pages (RTF): the files inside the archive, with a small example written out in full. The same folder has it [for Word](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/related/saiffile.doc) and as PostScript
- [SAIF Toolkit programmer's reference manual, release 1.1](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/related/stkapi.rtf) (RTF)
- [Release 3.1 of the specification](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/spec3.1-unix/) in 17 parts as PostScript, and [as two ZIP archives](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/spec3.1-dos/)
- [SAIF Profile 1](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/related/PROFILE1.TXT): the rules for map data of British Columbia

## Samples

By the [readme](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/toolkit/readme.txt) of the toolkit, its packages hold a sample archive `SAMPLE.ZIP`, the classes of release 3.2 (`SAIF32.CSN`) and the classes for maps at 1:20,000 (`TRIM32.CSN`), in the folder `TESTDATA`:

- [`stkwin.zip`](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/toolkit/stkwin.zip) for Windows
- [`stksol.zip`](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/toolkit/stksol.zip) for Solaris

They were not opened.

## Original software

The makers offered the SAIF Toolkit, a library for programs that read and write the format. Safe Software wrote it for the province. Release 1.1 of 29 November 1994 is in the [archive of standards at Berkeley](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/toolkit/):

- `stkwin.zip` for Windows 3.1
- `stksol.zip` for Solaris 2.3
- `stksrc.zip`, the source

None of them was opened for this page.

## Related formats

- [MOEP map file](../b/bc-moep.md), an older map format from British Columbia
- [Geography Markup Language](../g/gml-geography-markup-language.md), another format that carries maps as objects in text

## Technical specification

### Files in the archive

By the description of release 2.0:

| File | Contents |
|---|---|
| `GLOBMETA.OSN` | one object `GlobalMetadata`: release of SAIF, profile, time, version of the toolkit |
| `CLASDEFS.CSN` | all classes used, also the standard ones, written in CSN |
| `NAME00.OSN`, `NAME01.OSN` … | the data, written in OSN. Files with the same name before the two last characters are read as one long text. The characters count `00` to `09`, `0A` to `0Z`, `10` and so on up to `ZZ` |
| `EXPORTS.DIR` | list of the objects that a reader can show: name, class, file and offset in it |
| `INTERNALS.DIR` | list of objects that others in the archive refer to. Left out if there are none. The example in the description calls it `INTERNAL.DIR` |
| `IMPORTS.DIR` | list of objects that are in other archives. Left out if there are none |
| any other name | pictures and other files. An object `ExternalReference` with the address `STK_EMBEDDED_FILE:` and the name points to them |

The three lists are written in OSN too.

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

- Both notations come from the maker's documents alone
- The number of classes is given as about 300 by the makers and as 285 by Wikipedia

## Sources

- [SAIF/ZIP Dataset File Format, release 2.0](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/related/saiffile.rtf)
- [Readme of the SAIF Toolkit 1.1](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/toolkit/readme.txt), 29 November 1994
- [Readme of the folder with documents](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SAIF/related/saifreadme.txt)
- [Specification of release 3.1](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/html/saif/saif31spec.html)
- [Questions and answers about SAIF](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/html/saif/saiffaq.html)
- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/saif/saif.htm)
- [Article on Wikipedia](https://en.wikipedia.org/wiki/Spatial_Archive_and_Interchange_Format)
