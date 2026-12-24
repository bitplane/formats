---
id: xplot
name: "xplot plot file"
also_known_as: []
kinds: ["vector"]
extensions: ["xpl", "xplot"]
mime_types: []
platforms: ["Unix"]
developers: ["Tim Shepard, MIT"]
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

# xplot plot file

A plot as a list of simple text commands: points, lines, arrows and labels. It was made for the program xplot, which Tim Shepard wrote for his thesis on the study of network traffic, and is meant to be written by small scripts.

## How to recognise it

No signature. The first line has two words that name the kind of numbers on the x and y axis, such as `timeval unsigned` or `double double`. A line `new_plotter` may stand before it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [xplot](https://github.com/blitz/xplot/blob/5ea25478c4ea1867d8bf8ae5d60dc71bf519d8d1/xplot.c) | shows the plots in a window under X11 and saves them as PostScript |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README of xplot](https://github.com/blitz/xplot/blob/5ea25478c4ea1867d8bf8ae5d60dc71bf519d8d1/README): the kinds of numbers and the use of the program. It says that there isn't much documentation beside the source.
- [xplot.c](https://github.com/blitz/xplot/blob/5ea25478c4ea1867d8bf8ae5d60dc71bf519d8d1/xplot.c): the reader (`get_input`).

## Samples

- [demo.0](https://github.com/blitz/xplot/blob/5ea25478c4ea1867d8bf8ae5d60dc71bf519d8d1/demo.0): a test file of the program that shows most commands.

## Original software

- [xplot](https://github.com/blitz/xplot/tree/5ea25478c4ea1867d8bf8ae5d60dc71bf519d8d1), a copy of the source.

## Related formats

None known.

## Technical specification

**First line.** The kinds are `double`, `dtime` (both floating point), `signed`, `unsigned` and `timeval` (seconds since 1970 with a fraction).

**Commands.** One per line, words separated by blanks or tabs. A line has at most 999 characters. A line that starts with `;` is a comment; empty lines are passed over.

| Command | Meaning |
| --- | --- |
| `x`, `dot` or `.`, `+`, `plus`, `box`, `diamond` | Mark at a point: `box x y` |
| `utick`, `dtick`, `ltick`, `rtick`, `htick`, `vtick` | Short line up, down, left, right, both ways across, both ways up and down |
| `uarrow`, `darrow`, `larrow`, `rarrow` | Arrow head |
| `line x1 y1 x2 y2` | Line |
| `dline x1 y1 x2 y2` | Line with a small cross at both ends |
| `ctext`, `atext`, `btext`, `ltext`, `rtext` | Text on, above, below, left of or right of a point. The text is the next line |
| `title`, `xlabel`, `ylabel`, `xunits`, `yunits` | Title, names and units of the axes. The text is the next line |
| `invisible x y` | A point that isn't drawn but counts for the size of the plot |
| `aspect_ratio r` | Ratio of the two axes; both must be of the same kind |
| `go` | End of the file |
| `new_plotter` | Another plot begins, with its own first line |

**Colours.** A name can stand at the end of a drawing command and then holds for that command. A name alone on a line holds for all commands after it. The names are `white`, `green`, `red`, `blue`, `yellow`, `purple`, `orange`, `magenta`, `pink` and `gray20`. `white` stands for the colour that the user has set for the foreground.

## Open questions and notes

- Several other programs are called xplot; the README says so too.

## Sources

- Date: no source
- [README of xplot](https://github.com/blitz/xplot/blob/5ea25478c4ea1867d8bf8ae5d60dc71bf519d8d1/README)
- [xplot.c](https://github.com/blitz/xplot/blob/5ea25478c4ea1867d8bf8ae5d60dc71bf519d8d1/xplot.c)
