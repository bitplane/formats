---
id: fiberworks-dtx
name: "Fiberworks draft (DTX)"
also_known_as: []
kinds: ["vector"]
extensions: ["dtx"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Fiberworks"]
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

# Fiberworks draft (DTX)

A weaving draft of Fiberworks PCW, a weaving program for Windows and Mac. It is a text file with the threading, tie-up and treadling or lift plan, the thread colours and the notes. The picture of the cloth isn't in the file; a program works it out.

## How to recognise it

A text file with section names that start with `@@`. DrawBoy wants a line `@@StartDTX` and a section `@@Contents`; dtx_to_wif asks for neither.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Fiberworks PCW](http://www.fiberworks-pcw.com/) | its own file |
| [dtx_to_wif](https://github.com/r-owen/dtx_to_wif) (Python, MIT) | reads it and writes [WIF](../w/weaving-information-file.md) |
| [DrawBoy](https://github.com/MtnViewJohn/DrawBoy) (C++, BSD-2-Clause) | reads it and drives a loom |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dtx_to_wif: `dtx_reader.py`](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/dtx_to_wif/dtx_reader.py). Fiberworks gave its author the layout; the maker's text itself isn't published there
- [DrawBoy: `dtx.cpp`](https://github.com/MtnViewJohn/DrawBoy/blob/4ea5e162d032e30a07613c485bfaf3156fef2e84/DrawBoy/dtx.cpp)

## Samples

- [dtx_to_wif, `basic_dtx`](https://github.com/r-owen/dtx_to_wif/tree/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/test_data/basic_dtx) has 7, each with a WIF of the same draft. Those in [`bad_dtx`](https://github.com/r-owen/dtx_to_wif/tree/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/test_data/bad_dtx) are broken on purpose

## Original software

- [Fiberworks PCW](http://www.fiberworks-pcw.com/download.htm), from its maker. Saving and printing are off until it is bought

## Related formats

- [WIF](../w/weaving-information-file.md) is the shared file of weaving programs. Fiberworks opens and saves it too.
- [WeavePoint WPO](../w/weavepoint-draft.md), [TempoWeave TWA](../t/tempoweave-draft.md) and [ProWeave WRK](../p/proweave-draft.md) are drafts of other programs.

## Technical specification

Lines with a section name start with `@@`. Lines that start with `%%` hold a name and, mostly, a value. All other lines are data. Threads, shafts and treadles count from 1, and colours from 0.

| Section | Holds |
|---|---|
| `Contents` | the names of the sections in the file, one to a line |
| `Info` | `%%shafts`, `%%treadles`, `%%ends` (warp threads) and `%%picks` (weft threads) |
| `Description` | the name of the draft in the first line |
| `Imprint` | the program and its version in the first line |
| `Threading` | the shaft of each warp thread |
| `Tieup` | a row of `0` and `1` for each shaft, one character for each treadle. The last row is shaft 1 |
| `Treadling` | the treadles pressed for each weft thread. Several treadles of one thread have commas between them, and 0 means none |
| `Liftplan` | a row of `0` and `1` for each weft thread, one character for each shaft, from shaft 1 |
| `Color Palet` | a line `red,green,blue` for each colour, 0 to 255. dtx_to_wif also takes `Color Palette` |
| `Warp Colors`, `Weft Colors` | the colour of each thread, as a place in the palette |
| `Warp Spacing`, `Weft Spacing` | the space of each thread, in steps of 0.053 cm. dtx_to_wif takes 4 steps if there is none |
| `Notes` | text |

Threading, treadling, colours and spacing are numbers with spaces between them, over any number of lines.

A file needs a `Liftplan`, or a `Tieup` with a `Treadling`. A line `%%%%sinking`, with four percent signs, in the tie-up or the lift plan means that the shafts go down and not up.

How to draw the cloth from this is told on the [WIF page](../w/weaving-information-file.md).

## Open questions and notes

- If no colours were chosen, the file has none. DrawBoy then draws a white warp and a blue weft.
- The two readers part ways on small points. DrawBoy ends a section at an empty line and wants the names of sections written exactly as above; dtx_to_wif passes over empty lines and doesn't mind capitals. If a file has both a lift plan and a treadling, DrawBoy uses the lift plan.

## Sources

- Date: not found.
- [dtx_to_wif: `dtx_reader.py`](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/dtx_to_wif/dtx_reader.py)
- [dtx_to_wif: documentation](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/docs/index.md)
- [DrawBoy: `dtx.cpp`](https://github.com/MtnViewJohn/DrawBoy/blob/4ea5e162d032e30a07613c485bfaf3156fef2e84/DrawBoy/dtx.cpp)
- [Fiberworks: questions and answers](http://www.fiberworks-pcw.com/faqs.htm) (DTX is the program's own file type)
