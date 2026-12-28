---
id: graphpad-prism
name: "GraphPad Prism (PZF, PZFX, PRISM)"
also_known_as: ["Prism project"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["pzf", "pzfx", "pzm", "pzt", "pzb", "pzc", "prism"]
mime_types: ["application/x-graphpad-prism-pzf", "application/x-graphpad-prism-pzfx"]
platforms: ["Windows", "macOS"]
developers: ["GraphPad Software"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: "http://fileformats.archiveteam.org/wiki/PRISM"
  pronom: ["fmt/576", "fmt/2017"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "specification"]
---

# GraphPad Prism (PZF, PZFX, PRISM)

Projects of Prism, a program for statistics and graphs that is common in medicine and biology. One file holds the tables, the analyses, the graphs and the page layouts.

## How to recognise it

| Ending | Versions | Start of the file |
|---|---|---|
| `.pzm` | 3 and older | `PCFFGRAF` |
| `.pzf` | 4 and later | `PCFFGRA4` |
| `.pzfx` | 5 to 9 | XML text, then `<GraphPadPrismFile` |
| `.prism` | from 10 | ZIP, `PK` |

## Versions and variants

Templates end in `.pzt`. Prism 9 and older do not open `.prism`, which is the usual file from version 10 on.

## What opens it

| Program | What it does |
|---|---|
| GraphPad Prism (closed) | the original program |
| Text editor | the tables in `.pzfx` are plain XML |
| ZIP programs | the tables in `.prism` are CSV text |

## Documentation

- [How to recognize a Prism file](https://www.graphpad.com/support/faq/how-can-a-prism-file-be-identified/), GraphPad
- [MIME types](https://www.graphpad.com/support/faq/mime-types-for-prism-files/), GraphPad
- [PZF and PZFX](https://www.graphpad.com/guides/prism/latest/user-guide/pzf_vs__pzfx_file_format.htm), GraphPad
- [The .prism format](https://www.graphpad.com/guides/prism/latest/user-guide/prism_file_format.htm), GraphPad
- [Prism 10 files in older versions](https://www.graphpad.com/support/faq/opening-new-file-format-in-old-prism-versions/), GraphPad
- [fmt/576](https://pronom.nationalarchives.gov.uk/fmt/576) and [fmt/2017](https://pronom.nationalarchives.gov.uk/fmt/2017) in PRONOM
- [PRISM](http://fileformats.archiveteam.org/wiki/PRISM) on the file formats wiki

## Samples

None recorded yet.

## Original software

- [Prism updates](https://www.graphpad.com/updates/), from the maker: installers of Prism 11 for Windows and macOS
- [Free trial](https://www.graphpad.com/free-trial), from the maker

None of them was opened for this page.

## Related formats

- [SigmaPlot notebook](../s/sigmaplot-notebook.md): the same kind of file from a rival

## Technical specification

In `.prism`, GraphPad says, tables are CSV files and the analyses with their results are JSON files. The file formats wiki adds that binary parts in the older PZF layout are still in there.

In `.pzfx`, GraphPad has published an XML schema for the tables. The graphs are not described.

## Open questions and notes

- GraphPad started in 1989. The year of the first Prism was not found in a source that was opened.

## Sources

- Date: no source
- [How to recognize a Prism file](https://www.graphpad.com/support/faq/how-can-a-prism-file-be-identified/)
- [MIME types](https://www.graphpad.com/support/faq/mime-types-for-prism-files/)
- [PZF and PZFX](https://www.graphpad.com/guides/prism/latest/user-guide/pzf_vs__pzfx_file_format.htm)
- [The .prism format](https://www.graphpad.com/guides/prism/latest/user-guide/prism_file_format.htm)
- [Prism 10 files in older versions](https://www.graphpad.com/support/faq/opening-new-file-format-in-old-prism-versions/)
- [fmt/576](https://pronom.nationalarchives.gov.uk/fmt/576)
- [fmt/2017](https://pronom.nationalarchives.gov.uk/fmt/2017)
- [PRISM](http://fileformats.archiveteam.org/wiki/PRISM)
