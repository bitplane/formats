---
id: sigmaplot-notebook
name: "SigmaPlot notebook"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["jnb"]
mime_types: []
platforms: ["Windows"]
developers: ["Jandel Corporation", "SPSS", "Systat Software", "Inpixon", "Grafiti"]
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
needs: ["date", "samples", "second reader"]
---

# SigmaPlot notebook

Notebook of SigmaPlot, a program for scientific graphs. One file holds tables, graphs and reports. The tables are partly understood; how the graphs are stored is not described anywhere that was found.

## How to recognise it

An [OLE2 compound file](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-cfb/53989ce4-7b05-4f8d-829b-d08d6148375b), the container that old Microsoft Office files use too. Inside are streams with the names `JNBContents` and `JNBSummaryInformation`.

## Versions and variants

The version number of a table changes from 8324 to 8334 with SigmaPlot 11.

## What opens it

| Program | What it does |
|---|---|
| SigmaPlot | the original program, sold by Grafiti |
| Origin | sold by OriginLab; imports the tables |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [import-jnb.md](https://github.com/Electrochemistry-Undergrads/OriginRust/blob/24930188f85d795a76ff654ac53b6ab367616756/docs/spec/import-jnb.md), notes on the tables, made with AI help. They rest on the import script that comes with the program Origin.

## Samples

None recorded yet.

## Original software

SigmaPlot. Jandel made it first; SPSS, Systat Software, Inpixon and Grafiti followed as owners.

## Related formats

None known.

## Technical specification

Each table is a stream `JNBContents` with a `JNBSummaryInformation` beside it. Numbers have the lowest byte first. Other streams with the same name, whose first byte is not 0, hold text and other parts of the notebook.

| Offset | |
|---|---|
| 0 | 360704, so the first byte is 0 |
| 4 | length of the table less 8 |
| 8 | 28674 |
| 12 | 16 |
| 16 | `JSDataWorksheet` |
| 32 | version, 8324 or 8334 |
| 34 | flag, 3, 4, 5 or 8 |
| 36 | number of a type, 12 or 16; the type 8 exists too but is not explained |
| 48, 68 or 72 | highest column: 48 in old files, 68 in new files of type 12, 72 in new files of type 16 |

The first record comes after 56 in old files, after 76 in new files of type 12 and after 80 in those of type 16. The reader looks for it in steps of 5 bytes (old) or 4 (new) by its beginning: 1 or 2, then `20 05 00`. A record has a type of one byte, three further bytes, a length of 4 bytes and its data. Type 134 ends the table.

| Type | |
|---|---|
| 1 | data of a column: column at 12, flag at 28, last row at 44, then a place that is skipped and one place of 16 bytes for each row |
| 2 | name of a column: 256 bytes of text at 16, column at 280 |

The last byte of a place says what is in it:

| Last byte | |
|---|---|
| 22 | 8-byte floating point number |
| 0 to 15 | text of that length |
| 32 | longer text. Its length stands at 4, and the text follows with a zero at its end |
| 18, 21, 255 | empty |

Graphs, their axes, lines and symbols are not described.

## Open questions and notes

- A reader can get the numbers out of the file, but not the picture
- The notes don't say where the first four numbers stand. The offsets here follow from their sizes, because the version comes at 32
- No second description was found to check the table against

## Sources

- Date: no source
- History: [SigmaPlot](https://en.wikipedia.org/wiki/SigmaPlot), Wikipedia.
- [import-jnb.md](https://github.com/Electrochemistry-Undergrads/OriginRust/blob/24930188f85d795a76ff654ac53b6ab367616756/docs/spec/import-jnb.md)
