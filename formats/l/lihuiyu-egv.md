---
id: lihuiyu-egv
name: "Lihuiyu EGV laser file"
also_known_as: ["EGV", "LHYMICRO-GL"]
kinds: ["vector"]
extensions: ["egv"]
mime_types: []
platforms: ["Windows"]
developers: ["Lihuiyu Studio Labs"]
first_released: "<=2013"
date_basis: "sourced limit: the year in the version number 2013.02"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Lihuiyu EGV laser file

A job for the small K40 laser cutters with a control board by Lihuiyu. It holds the commands for the board as text: move, laser on, laser off. The path of the laser is the drawing.

## How to recognise it

The file is text and starts with `Document type : LHYMICRO-GL file`. A line with `%0%0%0%0%` comes before the commands.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [MeerK40t](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/lihuiyu/parser.py) | loads the file as a job for the laser, turns the commands back into lines, and writes files |
| [K40 Laser Buddy](https://github.com/mjklopfer/k40-laser-buddy/blob/1a97fc2d183ecceba667edd116846d878972172c/egv_export.py) | writes files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MeerK40t, `parser.py`](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/lihuiyu/parser.py): the meaning of the commands
- [MeerK40t, `loader.py`](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/lihuiyu/loader.py) and [`device.py`](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/lihuiyu/device.py): the header, read and written

## Samples

None recorded yet.

## Original software

- [LaserDRW, CorelLASER and mLaserArt 2024.11](http://www.3wcad.com/download.asp) (Lihuiyu Studio Labs, November 2024, Windows): the maker's download page
- [LaserDRW 2013.02](https://web.archive.org/web/20201112031104/http://www.3wcad.com/download/LaserDRW%202013.02.rar) (Windows)
- [CorelLASER 2013.02](https://web.archive.org/web/20201114020106/http://www.3wcad.com/download/CorelLASER%202013.02.rar) (Windows): the add-on for CorelDRAW

None of them was opened for this page.

## Related formats

None known.

## Technical specification

**Header.** It is a few lines of text: the kind of document, `File version: 1.0.01`, a copyright, the name of the program, an empty line and `%0%0%0%0%`. MeerK40t doesn't look at the words. It skips everything up to the place where at least three line ends and five `%` have gone by.

**Commands** are single letters.

| Letter | Meaning |
|---|---|
| `I` | start: forget distances and leave the fast mode |
| `B`, `T` | direction right, left |
| `R`, `L` | direction down, up |
| `M` | diagonal, in the last two directions |
| `D`, `U` | laser on, laser off |
| `C`, `V` | speed. After `V` come groups of digits |
| `G` | three digits: distance between the lines of a picture that is scanned |
| `W` | three digits: power in tenths of a percent. Only for newer boards |
| `S` | one digit: mode. `S1` starts the fast mode with the current direction as the main one |
| `E` | do it: go to the mode that was set |
| `N` | leave the fast mode and make the move |
| `P` | pause. Two of them in one packet for the board send the laser head home |
| `F` | finish |
| `@` | reset |

**Distances** add up until a command makes the move. One unit is a thousandth of an inch.

| Text | Distance |
|---|---|
| `a` to `y` | 1 to 25 |
| `z` | 255 |
| <code>&#124;</code> and a letter | 25 more. After it `z` is only 26, so the pair makes 51 |
| three digits | that number |

In the fast mode every command first makes the move that has added up. With the laser on, the move is a line of the drawing.

When a picture is scanned and the direction turns round (`B` and `T`, or `R` and `L` when the scan goes up and down), the head also moves on by the step of `G`.

## Open questions and notes

- The page rests on MeerK40t alone for the meaning of the commands. A search of public code found other programs that write the format, but no second reader that explains it.
- Newer boards also take binary data. K40 Laser Buddy mentions it. It isn't described here.

## Sources

- Date: the [maker's download page](http://www.3wcad.com/download.asp) offers LaserDRW and CorelLASER 2013.02. It was not checked that these versions write EGV files
- [MeerK40t, `parser.py`](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/lihuiyu/parser.py)
- [MeerK40t, `loader.py`](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/lihuiyu/loader.py)
- [`device.py`](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/lihuiyu/device.py)
