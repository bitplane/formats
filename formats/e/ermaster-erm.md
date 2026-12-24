---
id: ermaster-erm
name: "ERMaster diagram"
also_known_as: ["Entity Relationship Diagram Model"]
kinds: ["vector"]
extensions: ["erm"]
mime_types: []
platforms: ["Eclipse", "Windows", "Linux", "macOS"]
developers: ["ERMaster project"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "versions"]
---

# ERMaster diagram

Database diagrams made with ERMaster, an addition to the programming environment Eclipse. The file holds the tables with their columns, the lines between them, and the places and colours of everything on the drawing.

## How to recognise it

An XML file in UTF-8 whose outer element is `<diagram>`, with `<settings>`, `<dictionary>` and `<contents>` inside.

## Versions and variants

Several people continue the program in their own copies, such as ERMasterR. Differences between their files were not studied.

## What opens it

| Program | What it does |
|---|---|
| ERMaster | the original; it exports the diagram as a picture |
| ERMasterR | a continued version with public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ERMaster manual](https://ermaster.sourceforge.net/content/manual/en/index.html): the program, and that an `.erm` file is XML.
- [PersistentXmlImpl.java](https://github.com/roundrop/ermasterr/blob/3814220ebf821feb18a0ca981742314a17f7a066/src/org/insightech/er/editor/persistent/impl/PersistentXmlImpl.java) of ERMasterR: writes every element of the file. [XMLLoader.java](https://github.com/roundrop/ermasterr/blob/3814220ebf821feb18a0ca981742314a17f7a066/src/org/insightech/er/editor/persistent/impl/XMLLoader.java)is the matching reader.

## Samples

None recorded yet.

## Original software

- [ERMaster](https://ermaster.sourceforge.net/), project page.

## Related formats

- [draw.io diagram](../d/drawio-diagram.md)

## Technical specification

Inside `<diagram>` come, among others:

| Element | Holds |
| --- | --- |
| `dbsetting` | server, port, user and password of the database |
| `page_setting` | paper size, direction, scale, margins |
| `zoom`, `x`, `y` | the view |
| `default_color`, `font_name`, `font_size` | standard look; colour as `r`, `g`, `b` |
| `settings` | kind of database, notation, view mode, categories |
| `dictionary` | words: names and types that columns refer to |
| `contents` | everything on the drawing |
| `column_groups` | groups of columns used in several tables |
| `tablespace_set`, `test_data_list`, `sequence_set`, `trigger_set`, `change_tracking_list` | data for the database, not drawn |

**On the drawing** there are `table`, `view`, `note` and `image`. Each has `id`, `height`, `width`, `font_name`, `font_size`, `x`, `y`, `color` and `connections`. A table has its names and `columns`. A note has `text`. An image has its picture data in Base64, with hue, saturation, brightness and transparency.

**Lines** are stored under `connections` of the object where they end: `relation` between tables, `comment_connection` for notes. Both have an `id`, `source` and `target` (ids of the two objects), the places where the line meets them (`source_xp`, `source_yp`, `target_xp`, `target_yp`), and corners as `bendpoint` with `relative`, `x` and `y`. A relation also has the numbers at its ends, `parent_cardinality` and `child_cardinality`.

## Open questions and notes

- The password of the database is written into the file as plain text. Look for it before sharing a diagram.

## Sources

- Date: no source
- [ERMaster manual](https://ermaster.sourceforge.net/content/manual/en/index.html)
- [PersistentXmlImpl.java](https://github.com/roundrop/ermasterr/blob/3814220ebf821feb18a0ca981742314a17f7a066/src/org/insightech/er/editor/persistent/impl/PersistentXmlImpl.java)
- [XMLLoader.java](https://github.com/roundrop/ermasterr/blob/3814220ebf821feb18a0ca981742314a17f7a066/src/org/insightech/er/editor/persistent/impl/XMLLoader.java)
