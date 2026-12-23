---
id: gnu-plotutils-metafile
name: "GNU plotutils metafile"
also_known_as: ["GNU graphics metafile", "libplot metafile"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: []
developers: ["GNU Project"]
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
needs: ["date", "samples"]
---

# GNU plotutils metafile

A record of drawing steps, written by the GNU plotting programs (`graph`, `plot`, `pic2plot`, `tek2plot`, `plotfont`) when they are asked for "raw" output. Every step of the drawing library libplot is one letter with its values.

## How to recognise it

Begins with the line `#PLOT 1` (binary) or `#PLOT 2` (text).

## Versions and variants

| First line | Kind |
|---|---|
| `#PLOT 1` | binary, the default: values are integers, single-precision numbers or text ending with a line end |
| `#PLOT 2` | portable: values are printed as text, one step on each line |

The binary kind depends on the type of machine, so the manual advises the portable kind for sending files elsewhere.

## What opens it

| Program | What it does |
|---|---|
| GNU `plot`, in [plotutils](https://www.gnu.org/software/plotutils/) (open source) | reads both kinds and turns them into other formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Graphics Metafile Format](https://www.gnu.org/software/plotutils/manual/en/html_node/Metafiles.html), appendix D of the plotutils manual

## Samples

None found yet.

## Original software

- [plotutils](https://ftp.gnu.org/gnu/plotutils/), free software, all versions

## Related formats

- [UNIX Plot Format](../u/unix-plot-format.md): the older format that GNU `plot` was made for

## Technical specification

There are 97 steps in all. `o` and `x` open and close a page, and `e` starts a new frame on it. Each of the others has a letter of its own too. A step has at most one piece of text, always as its last value.

## Open questions and notes

None recorded yet.

## Sources

- <https://www.gnu.org/software/plotutils/manual/en/html_node/Metafiles.html>
- Date: no source for the format; the oldest plotutils on the [GNU server](http://ftp.gnu.org/gnu/plotutils/) is 1.3, dated 1997
