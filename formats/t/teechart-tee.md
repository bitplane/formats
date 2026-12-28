---
id: teechart-tee
name: "TeeChart chart"
also_known_as: ["TeeChart Office graphics data", "native TeeChart format"]
kinds: ["vector"]
extensions: ["tee"]
mime_types: []
platforms: ["Windows"]
developers: ["David Berneda", "Steema"]
first_released: "<=2001"
date_basis: "sourced limit: the dates of the samples; the copyright in the manual of TeeChart Pro 3 begins in 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "documentation", "second reader"]
---

# TeeChart chart

Chart saved by TeeChart, a set of programming tools that draws charts in other programs. A file holds the settings of the chart and, if wanted, its data. TeeChart Office, a program by the same maker, opens and changes such files. ArcGIS uses them for its graphs.

## How to recognise it

Not known. TeeChart's own reader rejects other files with the message "Wrong *.tee file format".

## Versions and variants

- **Binary** files, the usual form.
- **Text** files, which are larger but can be read by people.
- Both can be saved with or without the values, colours and labels of the points.
- TeeChart can also write charts as XML. Its normal reader doesn't take these.

## What opens it

| Program | What it does |
|---|---|
| [TeeChart](https://www.steema.com/) | commercial tools for programmers, reads and writes |
| ArcGIS Desktop | commercial, writes the format for its graphs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Exporting charts](https://www.steema.com/docs/teechart/vclfmx/tutorials/UserGuide/Tutorials/tutorial12.htm), tutorial by the maker
- [SaveChartToFile](https://www.steema.com/docs/teechart/vclfmx/tutorials/Library/SaveChartToFile.html) and [the unit TeeStore](https://www.steema.com/docs/teechart/vclfmx/tutorials/Library/TeeStore.html), the functions that save, load and convert the files
- [Exporting a graph to a native format](https://desktop.arcgis.com/en/arcmap/10.3/map/graphs/exporting-a-graph-to-a-native-format.htm), help of ArcGIS

## Samples

- 41 charts of 2001 in the folder `Samples` of TeeChart Office below, such as `Bar.tee`, `Pie.tee` and `Contour.tee`

## Original software

TeeChart and TeeChart Office by Steema.
- [TeeChart Office](https://archive.org/details/tucows_199038_TeeChart_Office) (2001) for Windows, at the Internet Archive. It was not opened for this page

## Related formats

None recorded yet.

## Technical specification

Not known. The maker describes the functions that write a file, not its layout. `ConvertTeeFileToText` turns a binary file into a text file and `ConvertTeeFileToBinary` does the reverse, so the two forms are meant to hold the same things.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- XML files and the error message: [Steema support forum](https://www.steema.com/support/viewtopic.php?p=74666)
- [Exporting charts](https://www.steema.com/docs/teechart/vclfmx/tutorials/UserGuide/Tutorials/tutorial12.htm)
- [SaveChartToFile](https://www.steema.com/docs/teechart/vclfmx/tutorials/Library/SaveChartToFile.html)
- [the unit TeeStore](https://www.steema.com/docs/teechart/vclfmx/tutorials/Library/TeeStore.html)
- [Exporting a graph to a native format](https://desktop.arcgis.com/en/arcmap/10.3/map/graphs/exporting-a-graph-to-a-native-format.htm)
- [TeeChart Office at the Internet Archive](https://archive.org/details/tucows_199038_TeeChart_Office)
- [Manual of TeeChart Pro 3, 1997](https://archive.org/details/manualzilla-id-5967613)
