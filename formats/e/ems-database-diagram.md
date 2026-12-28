---
id: ems-database-diagram
name: "Database diagram (XMLDiagram)"
also_known_as: []
kinds: ["vector"]
extensions: ["dbd"]
mime_types: []
platforms: ["Windows"]
developers: ["EMS Database Management Solutions"]
first_released: "<=2008"
date_basis: "sourced limit: the year given with the [copy of EMS SQL Manager 2007 for MySQL](https://archive.org/details/my-manager-full-setup)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "software that opens it"]
---

# Database diagram (XMLDiagram)

Diagram of the tables of a database, probably saved by EMS SQL Manager. TrID calls it "DataBase Diagram".

## How to recognise it

The file is XML and starts with `<XMLDiagram>`; `TDBADiagramController` follows. TrID's definition is made from 10 files ([list](https://mark0.net/soft-trid-deflist-d.html)).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| EMS SQL Manager (Windows, closed) | probably the program itself |

## Documentation

- [Saving/loading diagram](https://www.sqlmanager.net/products/db2/manager/documentation/hs912903.html): the maker's guide; a diagram is saved as `.dbd`

## Samples

- [db_diyagram.dbd](https://github.com/irfanevrens/stoklu-veresiye-takip/blob/91a9b6070e9db5e861f1ad9225471c67b8307c40/Program/db_diyagram.dbd)
- [db_diagrams.dbd](https://github.com/pliniofpa/Profiles_Project/blob/295ae20e65cdb8dbe497203bc65cf44de1969e88/CUSTOM/db_diagrams.dbd)

## Original software

- [EMS SQL Manager 2007 for MySQL](https://archive.org/details/my-manager-full-setup) at the Internet Archive

## Related formats

- [dbForge database diagram (DBD)](../d/dbforge-diagram.md): another diagram with the same ending

## Technical specification

Each table is a `TDBADiagramObject` with a number and the name of the table. Its `Geometry` gives left, top, width and height.

## Open questions and notes

- No sample names its program. That it is EMS SQL Manager follows from the ending, the use of XML and the purpose, and is not proven.

## Sources

- [Saving/loading diagram](https://www.sqlmanager.net/products/db2/manager/documentation/hs912903.html)
