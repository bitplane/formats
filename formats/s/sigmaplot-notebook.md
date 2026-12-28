---
id: sigmaplot-notebook
name: "SigmaPlot notebook"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["jnb", "jnt", "jfl"]
mime_types: []
platforms: ["Windows"]
developers: ["Jandel Corporation", "SPSS", "Systat Software", "Inpixon", "Grafiti"]
first_released: "<=1997"
date_basis: "sourced limit: a manual of 1997 has a chapter on notebooks"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "reverse engineering"]
---

# SigmaPlot notebook

Notebook of SigmaPlot, a program for scientific graphs. One file holds tables, graphs, reports, equations and macros. The tables are partly understood; how the graphs are stored is not described anywhere that was found.

## How to recognise it

An [OLE2 compound file](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-cfb/53989ce4-7b05-4f8d-829b-d08d6148375b), the container that old Microsoft Office files use too. Inside are streams with the names `JNBContents` and `JNBSummaryInformation`.

## Versions and variants

The version number of a table changes from 8324 to 8334 with SigmaPlot 11.

| Extension | |
|---|---|
| `.jnb` | notebook; the library of macros is one too |
| `.jnt` | notebook with templates for pages and layouts |
| `.jfl` | notebook with a library of equations for curve fitting |

SigmaPlot for Windows 1.0 and 2.0 saved `.spw` files, and version 8.0 can still export a page with its data in that form. The versions for DOS used `.spg` and `.sp5`.

## What opens it

| Program | What it does |
|---|---|
| SigmaPlot | the original program, sold by Grafiti |
| Origin | sold by OriginLab; imports the tables |
| [jnb-recover](https://github.com/edwardsage419/jnb-recover/tree/a79aa4806b97d830cceecf99af1429fe246ed9d1) (Python, MIT licence) | reads the tables and saves them as CSV or JSON |
| SYSTAT 12 (Windows, closed) | imports the first table of a notebook |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SigmaPlot 8.0 User's Guide](https://archive.org/details/manualzilla-id-6858864) (2002): what a notebook holds, its extensions, and in an appendix the list of file types in `SPW.INI`
- [SigmaPlot 8.0 Programming Guide](https://archive.org/details/manualzilla-id-5757824): the parts of a notebook as objects for macros
- [import-jnb.md](https://github.com/Electrochemistry-Undergrads/OriginRust/blob/24930188f85d795a76ff654ac53b6ab367616756/docs/spec/import-jnb.md), notes on the tables, made with AI help. They rest on the import script that comes with the program Origin.
- [jnb-recover](https://github.com/edwardsage419/jnb-recover/tree/a79aa4806b97d830cceecf99af1429fe246ed9d1): the source code of a reader for the tables

## Samples

- The CD [PC Shop 252](https://archive.org/details/PCSHOP252) (2000) has SigmaPlot 5.05 with notebooks in its folder `Samples`: [`SigmaPlot Macro Library.jnb`](https://archive.org/download/PCSHOP252/000328_2006.ISO/SigmaPlot%205.05%2FSamples%2FSigmaPlot%20Macro%20Library.jnb), [`XFMS.JNB`](https://archive.org/download/PCSHOP252/000328_2006.ISO/SigmaPlot%205.05%2FSamples%2Fxfms%2FXFMS.JNB), the templates [`TEMPLATE.JNT`](https://archive.org/download/PCSHOP252/000328_2006.ISO/SigmaPlot%205.05%2FSamples%2FTEMPLATE.JNT), `Northam.jnt` and `Internat.jnt`, and the equations [`Standard.jfl`](https://archive.org/download/PCSHOP252/000328_2006.ISO/SigmaPlot%205.05%2FSamples%2FStandard.jfl)
- `XRD DATA PLOTS.JNB`, graphs of a deep sea drilling expedition: [folder of the publisher](https://publications.iodp.org/proceedings/386/SUPP_MAT/XRD/SigmaPlot%20File%20%28used%20to%20make%20XRD%20figures%29) (not checked: the site refuses automated readers)

## Original software

SigmaPlot. Jandel made it first; SPSS, Systat Software, Inpixon and Grafiti followed as owners.

- SigmaPlot 5.05 for Windows (1999) in the folder `SigmaPlot 5.05` of the CD [PC Shop 252](https://archive.org/details/PCSHOP252) at the Internet Archive
- [SigmaPlot 5.0 for DOS](https://archive.org/details/sigmaplot-5.0-for-dos) (1992) and [SigmaPlot 3.10](https://archive.org/details/sigmaplot-3.10) (1988) are older than the notebooks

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

- Date: [SigmaPlot: exact graphs for exact science](https://archive.org/details/sigmaplotexactgr0000unse) (1997), found by full-text search; the book can only be borrowed
- [SigmaPlot 8.0 User's Guide](https://archive.org/details/manualzilla-id-6858864)
- [SigmaPlot 8.0 Programming Guide](https://archive.org/details/manualzilla-id-5757824)
- [SYSTAT 12: Data](https://archive.org/details/dli.scoerat.13991systat12data) (2007), the chapter on import
- List of files on the CD [PC Shop 252](https://archive.org/details/PCSHOP252)
- History: [SigmaPlot](https://en.wikipedia.org/wiki/SigmaPlot), Wikipedia.
- [import-jnb.md](https://github.com/Electrochemistry-Undergrads/OriginRust/blob/24930188f85d795a76ff654ac53b6ab367616756/docs/spec/import-jnb.md)
- [jnb-recover](https://github.com/edwardsage419/jnb-recover/tree/a79aa4806b97d830cceecf99af1429fe246ed9d1)
