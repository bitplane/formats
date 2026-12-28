---
id: unix-plot-format
name: "UNIX Plot Format"
also_known_as: ["plot(5)"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Unix"]
developers: []
first_released: "<=1975"
date_basis: "sourced; in the manual of Version 6 Unix"
registry_ids:
  just_solve: "UNIX Plot Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# UNIX Plot Format

A list of steps for drawing lines, circles and short texts, made by programs on early Unix systems. The command `plot` turns it into what a certain screen or printer understands.

## How to recognise it

There is no signature and no usual extension.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Version 6 Unix | May 1975 | The oldest manual found; the low byte of a number comes first | [Manual](http://man.cat-v.org/unix-6th/6/plot), [Wikipedia](https://en.wikipedia.org/wiki/Version_6_Unix) |
| Version 7 Unix | 1979 | A step for drawing on from the last point; the dotted line of the older manual is gone | [Manual](http://man.cat-v.org/unix_7th/5/plot), [Wikipedia](https://en.wikipedia.org/wiki/Version_7_Unix) |
| ASCII kind | not found | Numbers as text; rare | [GNU](https://www.gnu.org/software/plotutils/manual/en/html_node/plot-Invocation.html) |

GNU's own metafile, which begins with `#PLOT 1` or `#PLOT 2`, and the plot files of Plan 9 are different formats.

## What opens it

| Program | What it does |
|---|---|
| GNU plotutils `plot` | reads all three kinds and converts to other formats; the user must say which kind it is |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [plot(5)](http://man.cat-v.org/unix_7th/5/plot), manual of Version 7 Unix: the format's description
- [plot(VI)](http://man.cat-v.org/unix-6th/6/plot), manual of Version 6 Unix
- [Using plot](https://www.gnu.org/software/plotutils/manual/en/html_node/plot-Invocation.html), GNU plotutils
- [The GNU Graphics Utilities](http://www.math.utah.edu/docs/info/graphics_1.html)
- [PLOT3.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FBRL%2FPLOT3.TXT): manual page of BRL-CAD's variant with three dimensions, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Plot 10](../p/plot-10.md): for screens by Tektronix, which `plot` could draw on
- [GNU plotutils metafile](../g/gnu-plotutils-metafile.md): the format of the GNU programs
- [Plan 9 plot](../p/plan-9-plot.md): the text form in Plan 9

## Technical specification

Each step is a letter and then numbers of 2 bytes, x before y. Their byte order depends on the computer.

| Letter | Numbers | Meaning |
|---|---|---|
| `s` | 4 | size of the drawing area |
| `m` | 2 | go to a point |
| `n` | 2 | draw a line from the last point |
| `l` | 4 | draw a line between two points |
| `p` | 2 | draw a point |
| `c` | 3 | circle: middle and radius |
| `a` | 6 | arc: middle, start and end |
| `t` | text | write the text; a new line ends it |
| `f` | text | kind of line, such as `dotted` |
| `e` | none | a new page |

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/UNIX_Plot_Format), CC0
- <https://www.gnu.org/software/plotutils/manual/en/html_node/plot.html>
- Date: <http://man.cat-v.org/unix-6th/6/plot>
- <http://man.cat-v.org/unix_7th/5/plot>
- <https://www.gnu.org/software/plotutils/manual/en/html_node/plot-Invocation.html>
- <https://www.gnu.org/software/plotutils/manual/en/html_node/Metafiles.html>
- <http://man.cat-v.org/plan_9/6/plot>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
