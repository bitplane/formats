---
id: dbforge-diagram
name: "dbForge database diagram (DBD)"
also_known_as: []
kinds: ["vector"]
extensions: ["dbd"]
mime_types: []
platforms: ["Windows"]
developers: ["Devart"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# dbForge database diagram (DBD)

Diagram of the tables of a database, saved by dbForge Studio.

## How to recognise it

An XML text in UTF-8. Near its start stands `<!-- Devart (www.devart.com), the Database Diagram File -->`, and the outer element is `<DevartDatabaseDiagram>`. Other programs use `.dbd` too.

## Versions and variants

The element `<SchemaVersion>` gives the version. 1.2 and 1.3 were seen.

## What opens it

| Program | What it does |
|---|---|
| dbForge Studio (Windows, closed) | the program itself |

## Documentation

- [Save and restore a diagram](https://docs.devart.com/studio-for-sql-server/designing-databases-with-database-designer/saving-restoring-diagram.html): the maker's guide

## Samples

- [`mitJobTracker DB Diagram1.dbd`](https://github.com/cnikula/MITJobTracking/raw/63800e3d72e2bb263f699e4695e98cd89d4b3eda/mitJobTracker%20DB%20Diagram1.dbd) (6,663 bytes)
- [`Diagram1.dbd`](https://github.com/fatura-brigitta/Adatb-zisProjekt/raw/cee5ca4d4159a9bfbf0f428b331a5a33e2742fe3/Diagram1.dbd) (8,236 bytes)
- [`Diagram1.dbd`](https://github.com/holbok-peter/DB_Sakk/raw/74abb6d26cbde52bfce2000ae2b1c39561aa7be8/Diagram1.dbd) (10,647 bytes)
- [`db_20171001.dbd`](https://github.com/tnsogs02/notatsukinotanoshi/raw/ca26b61f9339f6ab3fd0280b936b507206413a49/database/_deprecated/db_20171001.dbd) (12,988 bytes): the older version 1.2

## Original software

- [dbForge Studio for SQL Server](https://www.devart.com/dbforge/sql/studio/), from the maker

## Related formats

- [Database diagram (XMLDiagram)](../e/ems-database-diagram.md): another diagram with the same ending

## Technical specification

The maker doesn't describe the layout. In the files under Samples, the outer element holds `<SchemaVersion>`, `<DatabaseProvider>` with an identifier, `<Connection>` with the address of the server, and `<Settings>` with margins, paper size and view. After these come the contents of the diagram.

The guide says that the file keeps the connection to the server, the names and owners of the objects, the names of foreign keys, and the layout.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Save and restore a diagram](https://docs.devart.com/studio-for-sql-server/designing-databases-with-database-designer/saving-restoring-diagram.html)
- The files under Samples: the start and the layout
