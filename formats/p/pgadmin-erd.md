---
id: pgadmin-erd
name: "pgAdmin ERD project"
also_known_as: ["pgAdmin entity relationship diagram"]
kinds: ["vector"]
extensions: ["pgerd"]
mime_types: []
platforms: []
developers: ["pgAdmin Development Team"]
first_released: "<=2021"
date_basis: "sourced limit: pgAdmin 4 version 4.30 was the first with the ERD tool"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# pgAdmin ERD project

Diagram of the tables of a database and the links between them, saved by the ERD tool of pgAdmin 4, a program to manage PostgreSQL. The file is JSON. It holds the place of each table on the page and the full definition of its columns.

## How to recognise it

Text in JSON. The outer object has the two keys `version` and `data`. Inside `data`, one of the `layers` has the type `diagram-links` and the other `diagram-nodes`.

## Versions and variants

None recorded. The file carries the version number of pgAdmin. On opening, pgAdmin only checks that there is one: a file without it, or with 0, isn't loaded.

## What opens it

| Program | What it does |
|---|---|
| [pgAdmin 4](https://www.pgadmin.org/) | free, reads and writes; also exports SQL and a picture |
| [pgerd-to-drawio-diagram-converter](https://github.com/bertyhell/pgerd-to-drawio-diagram-converter) | free, makes a draw.io diagram |
| [pgsql-erd](https://github.com/gabrielmtzcarrillo/pgsql-erd) | free, reads and writes; written with the help of an AI tool |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ERD Tool](https://github.com/pgadmin-org/pgadmin4/blob/74a4471828a4b7181179c56de03e1310ead9266d/docs/en_US/erd_tool.rst), the manual
- [ERDCore.js](https://github.com/pgadmin-org/pgadmin4/blob/74a4471828a4b7181179c56de03e1310ead9266d/web/pgadmin/tools/erd/static/js/erd_tool/ERDCore.js) and [TableNode.jsx](https://github.com/pgadmin-org/pgadmin4/blob/74a4471828a4b7181179c56de03e1310ead9266d/web/pgadmin/tools/erd/static/js/erd_tool/nodes/TableNode.jsx), where pgAdmin builds the file
- [pgerd.types.ts](https://github.com/bertyhell/pgerd-to-drawio-diagram-converter/blob/207f5b1c10bb1ea00a1234b7b766c68a38dc3df5/src/pgerd.types.ts), a list of all fields by the author of a converter

## Samples

None recorded yet.

## Original software

pgAdmin 4 from version 4.30 (2021).

## Related formats

None recorded yet.

## Technical specification

| Key | Content |
|---|---|
| `version` | version of pgAdmin as a number, 0 if not known |
| `data` | the diagram as the library react-diagrams stores it |

`data` has an `id`, `offsetX`, `offsetY`, `zoom`, `gridSize` and the list `layers`. In each layer, `models` is an object whose keys are the ids of its parts.

**Links** (`diagram-links`): `source` and `target` are ids of tables, `sourcePort` and `targetPort` the ids of the places where the line begins and ends, and `points` is the list of bends with `x` and `y`. There are also `color`, `width` and `curvyness`. Inside `data` stand the ids of the two tables and the numbers of the two columns that the foreign key joins.

**Tables** (`diagram-nodes`): `x`, `y`, `color`, a list of `ports`, and `otherInfo` with these parts:

| Key | Content |
|---|---|
| `data` | the table: `name`, `schema`, `columns`, `primary_key`, `foreign_key`, `unique_constraint` and more, with the names that PostgreSQL uses in its own catalogue |
| `note` | a note by the user |
| `metadata` | `fillColor` and `textColor`, the colours of the table. The rest is state of the program |

pgAdmin adds no size of its own to a table. It draws every table 180 pixels wide.

Files are written in one line, or with an indent of 4 blanks if the user has chosen that in the settings.

## Open questions and notes

None recorded yet.

## Sources

- Date: [pgAdmin 4 v4.30 released](https://www.postgresql.org/about/news/pgadmin-4-v430-released-2158/)
- [ERD Tool](https://github.com/pgadmin-org/pgadmin4/blob/74a4471828a4b7181179c56de03e1310ead9266d/docs/en_US/erd_tool.rst)
- [ERDCore.js](https://github.com/pgadmin-org/pgadmin4/blob/74a4471828a4b7181179c56de03e1310ead9266d/web/pgadmin/tools/erd/static/js/erd_tool/ERDCore.js)
- [TableNode.jsx](https://github.com/pgadmin-org/pgadmin4/blob/74a4471828a4b7181179c56de03e1310ead9266d/web/pgadmin/tools/erd/static/js/erd_tool/nodes/TableNode.jsx)
- [pgerd.types.ts](https://github.com/bertyhell/pgerd-to-drawio-diagram-converter/blob/207f5b1c10bb1ea00a1234b7b766c68a38dc3df5/src/pgerd.types.ts)
