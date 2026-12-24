---
id: drakon-editor-drn
name: "DRAKON Editor diagram"
also_known_as: []
kinds: ["vector"]
extensions: ["drn"]
mime_types: []
platforms: ["Windows", "Mac OS X", "Linux"]
developers: ["Stepan Mitkin"]
first_released: "2011"
date_basis: "sourced: first release of DRAKON Editor, Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["second reader", "mime type"]
---

# DRAKON Editor diagram

Diagrams of DRAKON Editor. DRAKON is a way of drawing flowcharts that was made for the Soviet space shuttle Buran. One file holds many diagrams, and the program can turn them into source code.

## How to recognise it

A database of SQLite 3, so the file begins with `SQLite format 3`. The table `info` has a row with the key `type` and the value `drakon`.

## Versions and variants

The documentation describes version 1.5. In the table `info` it is written as `start_version` 1 and `version` 5. All versions 1.x can read each other's files. The program draws other diagrams as well, among them state machines, class diagrams and sequence diagrams; their items were not looked at.

## What opens it

| Program | What it does |
|---|---|
| [DRAKON Editor](https://drakon-editor.sourceforge.net/) | free, open source; the original program. It exports PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [drn_file_format.html](https://github.com/stepan-mitkin/drakon_editor/blob/a22609c4e5b1766c953cbfa2fa2234e69e38f9bd/docs/drn%20file%20format/drn_file_format.html), the author's description.
- [schema.sql](https://github.com/stepan-mitkin/drakon_editor/blob/a22609c4e5b1766c953cbfa2fa2234e69e38f9bd/scripts/schema.sql), the tables as the program creates them.

## Samples

- [drakon_editor](https://github.com/stepan-mitkin/drakon_editor), the program itself is written in `.drn` files.

## Original software

DRAKON Editor (Stepan Mitkin), written in Tcl/Tk. DrakonHub and Drakon.Tech are later programs for the browser.

## Related formats

None known.

## Technical specification

| Table | Columns | |
|---|---|---|
| `info` | `key`, `value` | `type`, `version`, `start_version`, `language` (the language of the generated code) |
| `diagrams` | `diagram_id`, `name`, `origin`, `description`, `zoom` | one row for each diagram. `origin` is the visible corner as text, `zoom` a percentage |
| `state` | `row`, `current_dia`, `description` | one row: the open diagram and a text on the whole file |
| `diagram_info` | `diagram_id`, `name`, `value` | further properties |
| `items` | `item_id`, `diagram_id`, `type`, `text`, `selected`, `x`, `y`, `w`, `h`, `a`, `b` | the parts of the diagrams. The program also creates `aux_value`, `color`, `format` and `text2` |
| `tree_nodes` | `node_id`, `parent`, `type`, `name`, `diagram_id` | folders and diagrams in the list at the side |

x runs to the right and y downwards. What the numbers of an item mean depends on its type:

| Type | |
|---|---|
| `action`, `beginend`, `case`, `commentin`, `insertion`, `loopstart`, `loopend`, `select` | box: `x` and `y` are its centre, `w` and `h` half its width and height |
| `horizontal` | line from its left end, `w` long |
| `vertical` | line from its upper end, `h` long |
| `arrow` | line with two corners: `x` and `y` are the upper end of the vertical part, `h` its height, `w` the length of the upper line, `a` that of the lower line. `b` is 0 if the arrow points left and 1 if right |
| `if` | question: a box, and to its right a line `a` long. `b` is 0 if the way out on the right is "yes" and 1 if it is "no" |
| `commentout` | comment beside the chart: a box with a line `a` long, `b` 0 for left and 1 for right |
| `branch`, `address` | head and foot of a branch: a box. `b` is 1 for the mark of a cycle |

Boxes and lines are not joined in the file. They belong together because they touch.

## Open questions and notes

- The description and the program are by the same author. No reader by anyone else was looked for in depth

## Sources

- Date: [DRAKON](https://en.wikipedia.org/wiki/DRAKON), Wikipedia.
- [drn_file_format.html](https://github.com/stepan-mitkin/drakon_editor/blob/a22609c4e5b1766c953cbfa2fa2234e69e38f9bd/docs/drn%20file%20format/drn_file_format.html)
- [schema.sql](https://github.com/stepan-mitkin/drakon_editor/blob/a22609c4e5b1766c953cbfa2fa2234e69e38f9bd/scripts/schema.sql)
