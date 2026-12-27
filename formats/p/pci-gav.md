---
id: pci-gav
name: "Generic ASCII Vector (GAV)"
also_known_as: ["GAV"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gav", "txt"]
mime_types: []
platforms: ["Windows"]
developers: ["PCI Geomatics"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# Generic ASCII Vector (GAV)

A way to load any table of positions into PCI Geomatica and its successor CATALYST. The data stay in their own text file; a second small file, the schema, says which column is what.

## How to recognise it

The schema starts with a line `GAV`. The data file has no mark of its own.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| CATALYST Professional | reads and writes the format (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CATALYST, Generic ASCII Vector](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N182.html): the two files, with an example.
- [CATALYST, GAV introduction](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb4N183.html): how the two files are named together.
- [CATALYST, GAV schema file](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb4N184.html): all keys of the schema, each with its own page and examples.

## Samples

None recorded yet.

## Original software

- [CATALYST Professional](https://catalyst.earth/about/), the program of today, by PCI Geomatics: closed; the page has a form to ask for a free trial
- Geomatica, the program before it. It came out in 2000 and joined EASI/PACE, OrthoEngine, SPANS, PAMAP and ACE, [says Earth Observation Magazine](https://www.eomonline.com/Common/Archives/Sep00/paul.htm). No copy was found

## Related formats

- [GDB Text Export (GTE)](../p/pci-gte.md): the fuller text form of the same maker.

## Technical specification

**Data file:** text with one record on each line, and at most one point on a line. Files that the program writes itself have a semicolon between the columns.

**Schema**, with the ending `.gav`. The first line holds only the word `GAV`. After it comes one `KEY: value` on each line. Lines starting with `!` are comments, and the keys may be in small or capital letters.

| Key | Meaning |
|---|---|
| `NAME` | Name of the layer, for information only |
| `CATEGORY` | `VARIABLE`: the columns are split by a separator. `FIXED`: they stand at fixed places |
| `OFFSET(ROWS)`, `OFFSET(BYTES)` | Lines or bytes to skip at the start of the data file |
| `SEPARATOR_CHARS` | Characters between two columns, in quotes; `\t` is a tab |
| `SEPARATORCHARS_ASONE` | 1: several separators in a row count as one |
| `HAS_COORDFIELD` | Keep the coordinates as attributes as well |
| `COMMENT_CHARS` | More characters that start a comment, beside `!` |
| `MAPUNITS` | Unit or projection, such as `"UTM 20 E000"`; metres if it is left out |
| `DATA` | One column of the data, see below |
| `METADATA(ROWS)`, `METADATA(BYTES)` | Length of a header with extra facts |
| `METADATA_SEPARATOR` | Characters between name and value in that header |
| `ROWS` | Number of data lines in the next layer |
| `LAYER_END`, `LAYER_END_REUSE` | Text that ends a layer, and whether that line already belongs to the next one |

A `DATA` line says what a column is and where it stands: `TYPE(X) POSITION(1)` means that column 1 is x. For files with fixed places there is `COLUMNS(16-19)` instead of `POSITION`. The type is `X`, `Y`, `Z`, or the type of an attribute, such as `STRING` or `FLOAT`; `ATTRIBUTE(name)` gives its name, and `PRECISION` how exact it is written.

## Open questions and notes

- The maker's pages differ on the name of the schema if none is given: one says a file named just `.gav` in the current folder, the other a file with the name of the data file and the ending `.gav`.
- One page says that a file holds one segment, while the schema has keys for the end of a layer and the start of the next.

## Sources

- Date: no source
- [CATALYST, Generic ASCII Vector](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N182.html)
- [CATALYST, GAV introduction](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb4N183.html)
- [CATALYST, GAV schema file](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb4N184.html)
- [CATALYST, about](https://catalyst.earth/about/)
- [Earth Observation Magazine, September 2000](https://www.eomonline.com/Common/Archives/Sep00/paul.htm)
