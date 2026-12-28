---
id: logplot-lpt
name: "LogPlot compiled log"
also_known_as: ["LPT"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["lpt"]
mime_types: []
platforms: ["Windows"]
developers: ["RockWare"]
first_released: "<=2002"
date_basis: "sourced limit: the manual of LogPlot 2003 has a copyright of 1983 to 2002; the older form of LogPlot 98 is not dated"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
---

# LogPlot compiled log

Finished drawings of boreholes from the program LogPlot: columns with depths, rock patterns, curves and notes. The program compiles them from a data file and a design. How the file is built is not known.

## How to recognise it

Not known. The manual calls it a "binary proprietary format".

## Versions and variants

- **LogPlot 2001 to LogPlot 7** (2001, 2003, 2005 and 7): LogPlot 7 opens the files of all of these
- **LogPlot 98 and older**: the files have another structure, and the view window of LogPlot 7 can't open them. Its log designer does open `.lpt` files of LogPlot 98 and converts them to a design

## What opens it

| Program | What it does |
|---|---|
| LogPlot; LogView | the original programs; LogView only shows files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LogPlot 7 manual](https://www.rockware.com/downloads/documentation/logplot/logplot7_manual.pdf), by RockWare. It says what the file holds, not how
- [LogPlot 2003 manual](https://archive.org/details/manualzilla-id-5693492): says that the format changed, and that LogPlot 2003 and LogView do not show logs compiled with LogPlot 98 or older
- [LogPlot User Manual](https://archive.org/details/manualzilla-id-6883756) (copyright up to 2007)

## Samples

None recorded yet.

## Original software

LogPlot by RockWare, for Windows.

## Related formats

- [Surfer grid](../g/golden-software-surfer-grid.md), also from geology

## Technical specification

Not described. The manual says only what is inside:

- the log as it was drawn, with its depth scale, page size and direction of the paper
- if the user chooses so, the patterns and symbols that are used; otherwise the file only points to the pattern and symbol libraries of the computer
- bitmaps, either inside the file or as links

The files that a log is made from are separate: the data in `.dat`, and the design in `.ldfx` (an XML-like text, since LogPlot 7) or `.ldf` (LogPlot 2001 to 2005).

## Open questions and notes

None recorded yet.

## Sources

- Date: [LogPlot 2003 manual](https://archive.org/details/manualzilla-id-5693492), with the years of its copyright
- [LogPlot 7 manual](https://www.rockware.com/downloads/documentation/logplot/logplot7_manual.pdf)
- [LogPlot 2003 manual](https://archive.org/details/manualzilla-id-5693492)
- [LogPlot User Manual](https://archive.org/details/manualzilla-id-6883756)
