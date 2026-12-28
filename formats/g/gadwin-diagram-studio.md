---
id: gadwin-diagram-studio
name: "Gadwin Diagram Studio diagram"
also_known_as: ["DiagramStudio document", "DiagramStudio library"]
kinds: ["vector"]
extensions: ["dsd", "dsl"]
mime_types: []
platforms: ["Windows"]
developers: ["Gadwin Systems"]
first_released: "<=2003"
date_basis: "sourced limit: DiagramStudio 3.0 in Tucows' collection, 18 November 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "reverse engineering"]
---

# Gadwin Diagram Studio diagram

Diagrams of Diagram Studio by Gadwin Systems, a Windows program for flowcharts, organisation charts, network plans, floor plans and street maps. Shapes come from libraries and are dragged into the drawing. Lines stay tied to the shapes when these move.

## How to recognise it

By TrID's list:

| File | How it starts | Made from |
|---|---|---|
| document, `.dsd` | compound file (`D0 CF 11 E0 A1 B1 1A E1`), with the text `DiagramStudio Document` | 12 files |
| library, `.dsl` | `DSL` and a zero byte | 18 files |

## Versions and variants

The maker says that the extra libraries on its site need DiagramStudio 2.0 or later.

## What opens it

| Program | What it does |
|---|---|
| Diagram Studio (Windows 7 and later, closed) | the program itself; it exports JPEG, Windows bitmaps and metafiles |

## Documentation

No description of the bytes was found.

- [TrID's definition of the document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dsd-ds.trid.xml), from 12 files
- [TrID's definition of the library](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dsl-ds.trid.xml), from 18 files
- [Overview of Diagram Studio](https://www.gadwin.com/ds/) by the maker
- [List of features](https://www.gadwin.com/ds/features.htm) by the maker

## Samples

- [Extra libraries for Diagram Studio](https://www.gadwin.com/download/dslib.htm) on the maker's site, as `.dsl`: electrical parts (37 symbols), integrated circuits (36), logic gates (35), flags of countries and more

No document (`.dsd`) was found.

## Original software

- [Diagram Studio](https://www.gadwin.com/ds/) at the maker's site, still offered
- [Diagram Studio 3.0](https://archive.org/details/tucows_214199_Diagram_Studio) (2003) at the Internet Archive

None of them was opened for this page.

## Related formats

- [Visio](../v/visio.md): a larger program for the same work
- [SmartDraw](../s/smartdraw.md): another one

## Technical specification

The document is a compound file, so its streams can be listed with an ordinary program for such files. What is in the streams isn't known. The library has a layout of its own.

## Open questions and notes

- The libraries on the maker's site are small, 56 to 80 KB for the three that were noted, and the page shows the number of symbols in each. That makes them good for finding out the layout.

## Sources

- Date: [Tucows' copy of Diagram Studio](https://archive.org/details/tucows_214199_Diagram_Studio), dated 18 November 2003, with a file named `DiagramStudio30_Setup.exe`
- [Extra libraries](https://www.gadwin.com/download/dslib.htm)
- [TrID's definition of the document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dsd-ds.trid.xml)
- [TrID's definition of the library](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dsl-ds.trid.xml)
- [Overview of Diagram Studio](https://www.gadwin.com/ds/)
- [List of features](https://www.gadwin.com/ds/features.htm)
