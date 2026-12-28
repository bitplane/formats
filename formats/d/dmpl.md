---
id: dmpl
name: "DMPL"
also_known_as: ["DM/PL"]
kinds: ["vector"]
extensions: ["dmpl"]
mime_types: []
platforms: []
developers: ["Houston Instrument"]
first_released: "<=1984"
date_basis: "estimate, with a sourced limit of <=1984"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date"]
---

# DMPL

DM/PL (Digital Microprocessor/Plotting Language) is the command language of Houston Instrument's pen plotters, later also used on cutters. Files are plain text commands sent to the plotter. It is not compatible with HP-GL.

## How to recognise it

Text. A plot often starts with `;:`, as in `;:H A EC1`.

## Versions and variants

The commands differ between plotters, and not every model knows them all. The 1984 manual is listed for the models DMP-3, 4, 6 to 9, 40 to 42, 51 and 52, among others.

## What opens it

| Program | What it does |
|---|---|
| [dmpl-builder](https://github.com/nielsiano/dmpl-builder) (PHP) | writes only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

No program that turns DM/PL into a picture was found.

## Documentation

- [DM/PL Command Language](https://archive.org/details/hi-dmpl-command-language), Houston Instrument, 1984: the maker's manual
- [M-28 and M-600 DMPL commands](https://downloads.ioline.com/support/600/M-28_M-600-DMPL_Commands.pdf) (PDF; linked from Wikipedia, not opened)
- [Wikipedia: DMPL](https://en.wikipedia.org/wiki/DMPL)
- Manuals of plotters by Houston Instrument: [DMP-51 and DMP-52](https://archive.org/details/hi-dmp-51-52-operation-manual) (1985), [DMP-60](https://archive.org/details/houston-instruments-dmp-60-manual) (1990) and [DMP-160](https://archive.org/details/houston-instrument-dmp-160-series-plotters-operation-manual)

## Samples

- [DMPL sample files](https://web.archive.org/web/20171216020007/http://www.winline.com/evalpen_dmpl.html) from WinLINE (archived page)

## Original software

- Written by CAD programs and plotter drivers, for example EAGLE (Wikipedia)

## Related formats

- HP-GL: another maker's plotter language, with different commands

## Technical specification

Text commands of one or two letters, with numbers between commas. From the 1984 manual:

| Command | Meaning |
|---|---|
| `A`, `R` | positions that follow are absolute, or relative to the last one |
| `U`, `D` | pen up, pen down |
| `H` | go to the home position, lower left |
| `O` | set the origin |
| `EC` | unit: 0.001 inch, 0.005 inch, 0.025 mm or 0.1 mm |
| `W` | window limits |
| `Z` | reset |

Plain pairs of numbers move the pen: after `D`, `0,600,600,600` draws two lines. Circles, arcs, curves and ellipses have their own commands.

## Open questions and notes

None recorded yet.

## Sources

- <https://en.wikipedia.org/wiki/DMPL>
- Date: [manual, copyright 1984](https://archive.org/details/hi-dmpl-command-language)
- [dmpl-builder](https://github.com/nielsiano/dmpl-builder)
- [DMP-51 and DMP-52](https://archive.org/details/hi-dmp-51-52-operation-manual)
- [DMP-60](https://archive.org/details/houston-instruments-dmp-60-manual)
- [DMP-160](https://archive.org/details/houston-instrument-dmp-160-series-plotters-operation-manual)
