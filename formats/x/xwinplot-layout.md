---
id: xwinplot-layout
name: "XWIN-PLOT layout"
also_known_as: ["XWinPlot layout"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xwp"]
mime_types: []
platforms: ["Windows"]
developers: ["Bruker"]
first_released: "<=2004"
date_basis: "sourced limit: installation guide of the program package"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "software that opens it", "second reader"]
---

# XWIN-PLOT layout

Page layout of XWIN-PLOT, the plot program that belongs to Bruker's program XWIN-NMR for nuclear magnetic resonance spectra. The file says where on the paper a spectrum, its axes, titles and pictures stand. The measured data are not in it.

## How to recognise it

Text that begins with `#!XWinPlot` and a version number, for example `#!XWinPlot 4.7`.

## Versions and variants

The one example seen says version 4.7. Other versions were not seen.

## What opens it

XWIN-PLOT itself opens the files, and the command `autoplot` of XWIN-NMR prints a spectrum with a saved layout. No other program that reads them was found.

## Documentation

- [XWIN-PLOT](https://users.wfu.edu/wrightmw/xwinplot.html), a guide for users at Wake Forest University. It shows how layouts are saved and used, not what is in them.
- [service-dept.xwp](https://github.com/CamNMRService/cam-ts3/blob/30a4ef21c9c92d2f299e46428b5f12799601bbf7/layouts/service/service-dept.xwp), a layout of a university service. The section below was read from it.
- [XWIN-NMR Processing Manual](https://archive.org/details/manualzilla-id-5769578), Bruker: the commands `xwinplot` and `autoplot`

## Samples

- [cam-ts3](https://github.com/CamNMRService/cam-ts3/blob/30a4ef21c9c92d2f299e46428b5f12799601bbf7/layouts/service/service-dept.xwp), one layout.

## Original software

XWIN-PLOT and XWIN-NMR (Bruker).
Bruker's installation guide of 2004 for Windows XP lists XWIN-PLOT as a part of the package NMR SUITE 3.5. No copy of the program was found.

## Related formats

None known.

## Technical specification

Text with one object or setting on each line. The first word names it, and values follow, separated by blanks. Pairs stand in round brackets with a bar, `(a|b)`. Texts stand in quotes. `t` and `f` seem to mean yes and no.

| Line | |
|---|---|
| `#!XWinPlot 4.7` | version of the program |
| `PrinterSetup 0.6 …` | command for printing, command for the preview, printer, size of paper such as `"A3"`, numbers |
| `LayoutSetup 0.2 0` | not known |
| `ObjectList` | the objects follow |
| `DispVersion 1.33` | not known |
| `GC 1024 …` | a set of drawing settings with a number of its own. Objects refer to that number |
| `NMRMeta 0 1024 (x\|y) (width\|height) … "name"` | a picture or a drawing of a molecule from another file |
| `Spec1DGraph 1027 1030 … (x\|y) (width\|height) …` | a spectrum with its frame and the limits of its axis, for example 218.349 and -18.349 |
| `Title …` | the title of the spectrum |

The number after the name in the first lines looks like a version of that kind of line. Sizes look like hundredths of a millimetre: a size of 423.33 in the example is 12 points in that unit.

## Open questions and notes

- The layout was read from one file. Most of the numbers are not explained anywhere that was found
- A layout can't be shown without its spectrum, because the file only names the data

## Sources

- Date: [NMR SUITE 3.5 Installation Guide, 2004](https://archive.org/details/manualzilla-id-5677616)
- [XWIN-PLOT](https://users.wfu.edu/wrightmw/xwinplot.html)
- [service-dept.xwp](https://github.com/CamNMRService/cam-ts3/blob/30a4ef21c9c92d2f299e46428b5f12799601bbf7/layouts/service/service-dept.xwp)
- [Bruker: XWIN-NMR Processing Manual](https://archive.org/details/manualzilla-id-5769578)
- [Bruker: NMR SUITE 3.5 Installation Guide for Windows XP, 2004](https://archive.org/details/manualzilla-id-5677616)
