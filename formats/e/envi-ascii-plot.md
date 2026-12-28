---
id: envi-ascii-plot
name: "ENVI ASCII plot file"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["txt", "asc"]
mime_types: []
platforms: ["Windows"]
developers: ["NV5 Geospatial Solutions"]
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
needs: ["date"]
---

# ENVI ASCII plot file

A table of numbers behind a graph, saved as text by ENVI, a program for satellite pictures. It is mostly used for spectra: how much light a mineral, a plant or a pixel sends back at each wavelength.

## How to recognise it

- The first line starts with `ENVI ASCII Plot File`, followed by the date and time in square brackets
- Then lines with `Column 1:`, `Column 2:` and so on

## Versions and variants

- With or without a colour for each curve, see below

## What opens it

| Program | What it does |
|---|---|
| [RStoolbox](https://github.com/bleutner/RStoolbox) | R package; reads and writes the files |
| [hylite](https://github.com/hifexplo/hylite) | Python library; reads and writes the files. The repository has files for AI tools (`AGENTS.md`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Import Plot Data](https://www.nv5geospatialsoftware.com/docs/ImportPlotData.html), ENVI's help, with an example
- [readSLI.R](https://github.com/bleutner/RStoolbox/blob/4885c8be152a2db452957e333041f7a1d3910a45/R/readSLI.R), RStoolbox's reader and writer
- [libraries.py](https://github.com/hifexplo/hylite/blob/d59d9580df849c2271b228b20a8b2dffd08baa36/hylite/io/libraries.py), hylite's reader and writer

## Samples

- [monthly-near-avg-roof.txt](https://github.com/davidfrantz/building-height-deu/blob/1e5c03ba0cdf0c033eda2bb9bbf283af48bed794/plots/monthly-near-avg-roof.txt), a curve over the band numbers, with Windows line ends

## Original software

- [ENVI 3.1](https://archive.org/details/1998-envi-31), Research Systems, 1998, for Windows, with IDL 5.1.1. Whether this version already saved such files was not checked

## Related formats

- [ENVI labelled raster](../e/envi-labelled-raster.md) is the picture format of the same program

## Technical specification

Text:

```
ENVI ASCII Plot File [Fri Oct 18 09:23:12 2013]
Column 1: Wavelength
Column 2: scene (626,696)~~2##255,0,0
Column 3: scene (769,665)~~22##0,128,0
  485.000000  200.000000  196.000000
  560.000000  275.000000  262.000000
```

- **Column 1** has the values for the horizontal axis: a wavelength or the number of a band. Each other column is one curve
- After the name of a curve there can be `~~` with a number and `##` with a colour as red, green and blue from 0 to 255
- Then one row per point. The numbers are separated by blanks, with 6 digits after the point in the files seen

hylite also accepts commas between the numbers.

## Open questions and notes

- The meaning of the number after `~~` isn't explained in the sources. RStoolbox writes the number of the column there. In ENVI's own example it is 2, 22 and 4 for the columns 2, 3 and 4
- One example read has line ends of Windows, another those of Unix
- ENVI's help lets the user choose which column is the horizontal axis, so it needn't be the first

## Sources

- Date: no source
- Examples: [a spectrum of nontronite](https://github.com/openplanetary/planetarygeology-book/blob/66e4fc6e376af913f052f15c7222714cb8f83c09/spectral_input/nontronite-CBJB26-RELAB.txt)
- [Import Plot Data](https://www.nv5geospatialsoftware.com/docs/ImportPlotData.html)
- [readSLI.R](https://github.com/bleutner/RStoolbox/blob/4885c8be152a2db452957e333041f7a1d3910a45/R/readSLI.R)
- [libraries.py](https://github.com/hifexplo/hylite/blob/d59d9580df849c2271b228b20a8b2dffd08baa36/hylite/io/libraries.py)
