---
id: metaedit-diagram
name: "MetaEdit diagram"
also_known_as: ["MetaEdit ERA diagram", "MetaEdit OODA class diagram", "MetaEdit SSA diagram"]
kinds: ["vector"]
extensions: ["era", "ocd", "ssa"]
mime_types: []
platforms: ["Windows"]
developers: ["MetaCase"]
first_released: "1993"
date_basis: "MetaEdit 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# MetaEdit diagram

Diagrams of MetaEdit, a program by MetaCase for drawing the plans of software. It isn't tied to one way of drawing: a file with the ending `.mof` tells it which boxes and lines a method has and what they look like. Each method has its own ending for its diagrams. MetaEdit+ followed in 1995.

## How to recognise it

The first bytes of the diagrams that TrID lists, in hexadecimal. The method's full and short name follow as plain text.

| Method | Ending | Starts with | Text |
|---|---|---|---|
| Entity-Relationship-Attribute Diagram | `.era` | `64 00 EB 03 25 00` | full name, `03 00`, `ERA` |
| OODA Class Diagram | `.ocd` | `64 00 EB 03 12 00` | full name, `03 00`, `OCD` |
| Structured Systems Analysis | `.ssa` | `64 00 EB 03 1B 00` | full name, `03 00`, `SSA` |

The method files, `.mof`, start with `64 00 EC 03`.

## Versions and variants

The three endings above are those of the methods that came with the shareware version. Users could make methods of their own, so there may be diagrams with other endings.

## What opens it

| Program | What it does |
|---|---|
| MetaEdit (Windows 3.x, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition of the ERA diagram](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/era-metaedit.trid.xml), from 4 files
- [TrID's definition of the class diagram](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/ocd-metaedit.trid.xml), from 6 files
- [TrID's definition of the SSA diagram](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/ssa-metaedit.trid.xml), from 6 files
- [TrID's definition of the method](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mof-metaedit.trid.xml), from 6 files
- [MetaEdit+ at Wikipedia](https://en.wikipedia.org/wiki/MetaEdit%2B): history of the program

## Samples

- `SAMPLE.ERA`, `SAMPLE.OCD` and `SAMPLE.SSA`, with their three method files, in [METAED10.ZIP](https://archive.org/details/METAED10_ZIP) at the Internet Archive

## Original software

- [MetaEdit 1.0 for Windows 3.x](https://archive.org/details/METAED10_ZIP) (1993, shareware) at the Internet Archive

It was not opened for this page, apart from its `README.TXT`.

## Related formats

None known.

## Technical specification

The first bytes fit this reading. Numbers have the least significant byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 100 in all known files, perhaps a version |
| 2 | 2 | kind of file: 1003 for a diagram, 1004 for a method |
| 4 | 2 | length of the method's name |
| 6 | that length | name of the method |
| then | 2 | length of the short name |
| then | that length | short name, also the ending of the diagram |

This was worked out from TrID's bytes for the three kinds of diagram. What comes after isn't known.

## Open questions and notes

- The three samples are 8 to 11 KB, and the program that made them comes with them.

## Sources

- Date: [MetaEdit+ at Wikipedia](https://en.wikipedia.org/wiki/MetaEdit%2B), which has version 1.0 as shareware in 1993; the copy at the [Internet Archive](https://archive.org/details/METAED10_ZIP) has the same year
- [TrID's definition of the ERA diagram](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/era-metaedit.trid.xml)
- [TrID's definition of the class diagram](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/ocd-metaedit.trid.xml)
- [TrID's definition of the SSA diagram](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/ssa-metaedit.trid.xml)
- [TrID's definition of the method](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mof-metaedit.trid.xml)
