---
id: myeclipse-er-diagram
name: "MyEclipse entity-relationship diagram"
also_known_as: []
kinds: ["vector"]
extensions: ["mer"]
mime_types: []
platforms: []
developers: ["Genuitec"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "second reader", "documentation"]
---

# MyEclipse entity-relationship diagram

Diagrams of database tables and the links between them, made with the ER-Designer of MyEclipse. The file is plain XML with the columns of each table and its place in the picture.

## How to recognise it

XML in UTF-8 with the root element `<ERDiagram version="1.1">`.

## Versions and variants

Only version 1.1 was seen.

## What opens it

| Program | What it does |
|---|---|
| MyEclipse | the original program; can export the diagram as a JPEG picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Designing an entity-relation diagram](https://www.genuitec.com/docs/persistence/designing-entity-relation-diagram/), the maker's guide. It names the ending `.mer` but doesn't describe the file

## Samples

- [charity.mer](https://github.com/yannan15/Charity-App-API-J2EE/blob/509f53e8a9b03569cc4e4190cf90a5342670d628/charity.mer)
- [OPTICAR.mer](https://github.com/asabo/hzzo/blob/d8ce2bc4119818291574c2ef81017e469a24d086/OPTICAR.mer), with 38 tables
- [proj90007.mer](https://github.com/kankaiz/proj90007/blob/5573900e049ea38fcca189da500a5200915f520c/DBdump/proj90007.mer), with a line that was bent by hand

## Original software

MyEclipse, a commercial package for the Java editor Eclipse, by Genuitec.

## Related formats

- [pgAdmin ERD](../p/pgadmin-erd.md)
- [Eclipse UML2 Tools diagram](../e/eclipse-uml2-tools-diagram.md)

## Technical specification

Read from six files in public code repositories.

| Element | Attributes and content |
|---|---|
| `Connection` | `session` and `database`: names of the connection and the database |
| `Drawing` | switches of the whole diagram: `gridVisible`, `snapOn`, `fastRouting`, `labelsVisible` |
| `Tables` | one `Table` for each box |
| `Relationships` | one `Relationship` for each line |

A `Table` has a `name`, then:

- `Drawing` with `expanded` (whether the columns are shown), `location="x,y"` and `dimensions="width,height"`
- `Columns`, each a `Column` with `name`, `primary_key`, `foreign_key`, `required` and `unique`, and inside it `Data` with the SQL `type` and, for most types, the `size`

A `Relationship` has a `name`, then:

- `Details` with `primary_table` and `foreign_table`, and the lists `PrimaryKeys` and `ForeignKeys` of `ColumnName` elements
- `Drawing` with `routingType`: 0 when the program chooses the way of the line, which is the case for nearly all. The one line with type 1 also has a list `Bendpoints` of `Point` elements, each with a `location`

Colours, fonts and line styles are not in the file.

## Open questions and notes

- The unit of the places and sizes isn't stated; they look like pixels
- No file was seen in which a table is closed

## Sources

- Date: no source
- [Designing an entity-relation diagram](https://www.genuitec.com/docs/persistence/designing-entity-relation-diagram/)
