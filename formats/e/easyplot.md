---
id: easyplot
name: "EasyPlot save file"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["ep", "epw", "ezp", "txt"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Stuart Karon (MIT Lincoln Laboratory)", "Spiral Software"]
first_released: "~1988"
date_basis: "EasyPlot appeared a year after work began in February 1987, Lincoln Laboratory Journal"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "original software"]
---

# EasyPlot save file

Graphs of EasyPlot, a program for plotting and studying measured data on the IBM PC. A save file is a text with the commands that build the graph, and it can hold the data as well.

## How to recognise it

A text file with this line at its start:

```
******** EasyPlot save file ********
```

Lines of data about a measurement may stand before it: a reader looks for the line in the first 1024 characters.

## Versions and variants

- With the data in the same file, as in the first and last example below
- With the data in another file, which `/ac` names

Differences between the versions of the program were not found.

## What opens it

| Program | What it does |
|---|---|
| [Stoner](https://github.com/stonerlab/Stoner-PythonCode/blob/7eb87001d1dbafe9945b0471022b27ace4353755/Stoner/formats/data/rigs.py) | a Python package for measured data. It takes over the numbers, the axis titles, the graph title, the legends and the meaning of the columns. It keeps the other commands as text and draws nothing from them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [rigs.py](https://github.com/stonerlab/Stoner-PythonCode/blob/7eb87001d1dbafe9945b0471022b27ace4353755/Stoner/formats/data/rigs.py), the reader of the Stoner package (`load_easyplot`).
- [An Interactive Plotting and Data-Analysis Package for the IBM PC](https://archive.ll.mit.edu/publications/journal/pdf/vol02_no2/2.2.5.interactiveplotting.pdf), an article by the program's author from 1989. It describes the program and not the file, but says that a letter sequence stands for each button of the menus, and that the program can read such sequences from a file.

No description by the makers was found. The table below was read from four examples. In three of them the program has written a comment after most of the commands.

## Samples

- [Old-Xray-EasyPlot.txt](https://github.com/stonerlab/Stoner-PythonCode/blob/7eb87001d1dbafe9945b0471022b27ace4353755/sample-data/Old-Xray-EasyPlot.txt), an X-ray measurement with its data.
- [Reflections_db.plt](https://github.com/lafefspietz/nist_MM4250_calibration_data_2025/blob/d50f9d44e7805016c657103386d0481cca2c7231/paper_figure_data/Fig3/Reflections_db.plt), a graph with its data elsewhere and with comments.
- [DilFridge_MC_DUT_S11_uncertainties_db.plt](https://github.com/lafefspietz/nist_MM4250_calibration_data_2025/blob/d50f9d44e7805016c657103386d0481cca2c7231/paper_figure_data/Fig6/Fig6a/DilFridge_MC_DUT_S11_uncertainties_db.plt), another of the same kind, with a computed curve.
- [modified_winter_plot.sav](https://github.com/nkatsinas/vibrationdata_matlab/blob/5b1ce3ca556c75e4669ea991639d43dc95696fc6/modified_winter_plot.sav), several curves with data and comments.

## Original software

EasyPlot for the IBM PC. Its author wrote it at the Lincoln Laboratory of MIT, and MIT licensed it to Spiral Software of Brookline, Massachusetts, to sell it and develop it further.

## Related formats

- [XWIN-PLOT layout](../x/xwinplot-layout.md) and [Tecplot layout](../t/tecplot-layout.md), other plots kept as commands in a text

## Technical specification

Text, one command on a line. Lines with eight asterisks on both sides divide the file: `open new graph`, `graph attributes`, `x-axis`, `y-axis`. A command starts with `/` or `//`; its values follow, separated by blanks. Texts stand in quotes. A semicolon starts a comment.

| Command | Meaning |
|---|---|
| `/fpo pd 9.00 7.00` | size of the page |
| `/fpo po OFF` | upright page |
| `/fpo co ON`, `/fpo lw 1` | colour, line weight |
| `/fpo pt`, `gt`, `at`, `an`, `lt` | size of text: base size, graph title, axis title, annotation, legend |
| `/fpo sc ON` | text grows with the graph |
| `/sf "Times New Roman"` | font. `/sf b`, `/sf i` and `/sf u` with `ON` or `OFF` are bold, italic and underlined |
| `/ag` | no comment in the examples; seems to add a graph |
| `//pos 0 0 1 1` | seems to be the place of the graph on the page |
| `/st OFF` | three-dimensional view |
| `/sm`, `/sc`, `/sd`, `/sb` with `ON` or `OFF` | data marks, connected points, dashed lines, bars |
| `/se x OFF`, `/se y OFF` | error bars |
| `/sa d`, `/sa t`, `/sa b` with a number | size of data marks, size of tics, distance of bars |
| `/sa m 1 2` | mark, dash and colour for column 2 |
| `/sa n 100 2` | mark every 100th point |
| `/sa l "text" 5` | legend for column 5 |
| `//cwt 1 2` | line weight for a column |
| `//style` | styles for a column |
| `/td "xyyy"` | what each column is |
| `/ac "file"` | file or equation to plot |
| `/tr`, `/or x` before an equation | number of points of a computed curve, range of computing |
| `//nc` | end of a curve |
| `//degrees` | unit of angles |
| `/et x "text"`, `/et y`, `/et g` | title of an axis or of the graph |
| `/or x 0 15` | range of an axis |
| `/oaas y -60 10 1` | labelling of an axis |
| `/oaam x ON`, `/oaamm x ON` | small and large tics |
| `/em x -60` | place of an axis |
| `/ogs x h`, `/og OFF` | grid style, grid |
| `/oll` with two numbers | place of the legend |
| `/ol y ON`, `/fl` | no comment in the example; not known |

Data lines hold numbers with a comma or blanks between them. The reader named above takes the first line that starts with a digit or a minus sign as the start of the data. In titles a backslash marks special characters, for example `"2\q"`.

## Open questions and notes

- The list of commands is not complete: it holds only what the four examples use
- Whether files with the ending `epw` differ was not found

## Sources

- Date, author, publisher: [The Lincoln Laboratory Journal 2 (2), 1989](https://archive.ll.mit.edu/publications/journal/pdf/vol02_no2/2.2.5.interactiveplotting.pdf)
- [rigs.py](https://github.com/stonerlab/Stoner-PythonCode/blob/7eb87001d1dbafe9945b0471022b27ace4353755/Stoner/formats/data/rigs.py)
