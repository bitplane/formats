---
id: plot-10
name: "PLOT-10"
also_known_as: ["Tektronix 4010/4014 graphics", "Tek4014"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: []
developers: ["Tektronix"]
first_released: "1972"
date_basis: "sourced"
registry_ids:
  just_solve: "PLOT-10"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PLOT-10

PLOT-10 is a set of vector-graphic commands for 1970s-era Tektronix 4010-series graphic terminals, which were mostly used as streamed data sent to such a terminal, but sometimes stored as a file format as well. They were usually used in conjunction with [FORTRAN](https://fileformats.archiveteam.org/wiki/FORTRAN) programs. These terminals differed from the more common raster-based video displays (which use bit-maps where each pixel of the screen corresponds to a group of bits in memory) in that there were no directly memory-mapped pixels, but rather, the terminal took commands to draw points, lines, and shapes in particular positions and directions, which then physically persisted on the phosphor screen without needing to be refreshed from memory; the only way to remove a shape was to clear the whole screen, making this sort of monitor unsuitable for animation.

Details on the format associated with such long-obsolete devices could be difficult to come by; as FileFormat.info puts it, "If you need this information, you really need it badly, and good luck." However, the efforts of historical archives such as the Internet Archive have made some of the original documentation accessible now.

## How to recognise it

No signature: the file is a copy of what was sent to the terminal.

## Versions and variants

There is no single file layout. Tektronix gave no rules for saving the commands, so each program made its own kind of file ([FileFormat.info](http://www.fileformat.info/format/plot10/egff.htm)).

## What opens it

| Program | What it does |
|---|---|
| GNU plotutils tek2plot | reads saved terminal files and turns them into other plotter and picture formats; not files that ask the terminal questions |
| [xterm](https://github.com/ThomasDickey/xterm-snapshots) | free, shows the graphics in a window of its own (the "Tek window") and can save what it received to a file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [FileFormat.info page](http://www.fileformat.info/format/plot10/egff.htm)
- [Page about PLOT-10](http://www.gaeinc.com/plot10.html)
- [Tektronix PLOT-10 user manual](https://archive.org/details/bitsavers_tektronixp0AdvancedGraphingIIUsersManualFeb82_5136332)
- [Tektronix PLOT-10 Terminal Control System user manual](https://archive.org/details/bitsavers_tektronixp0TerminalControlSystemUsersManualNov81_3038450)
- [Tektronix PLOT-10 software brochure](http://www.computerhistory.org/collections/catalog/102646117)
- [4010/4014 mode](https://www.vt100.net/docs/vt3xx-gp/chapter13.html), chapter 13 of DEC's Programmer Reference Manual for the VT330 and VT340, terminals that also understand these commands
- [Tekproc.c](https://github.com/ThomasDickey/xterm-snapshots/blob/1a584f73eb983ef0041b9325c22930afbdac1a53/Tekproc.c) and [TekPrsTbl.c](https://github.com/ThomasDickey/xterm-snapshots/blob/1a584f73eb983ef0041b9325c22930afbdac1a53/TekPrsTbl.c), the part of xterm that carries out the commands

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A stream of 7-bit control codes, coordinates and text for a drawing terminal. What follows is the command set of the 4010 and 4014 as DEC's manual and the source of xterm give it. Both describe terminals that imitate the Tektronix models.

**Screen.** Points are counted from the bottom left corner. With 10-bit coordinates the picture is 1024 points wide and 768 high, with 12-bit coordinates 4096 by 3072. Y values above that are allowed, but that part isn't visible.

**Codes that change the mode:**

| Bytes | Name | Meaning |
|---|---|---|
| `1D` | GS | Draw lines. The first point after it only moves the pen, each further point draws a line to it |
| `1C` | FS | Draw single points |
| `1B 1C` | ESC FS | The same, with a byte for the brightness before each point. DEC's manual doesn't have it, and xterm skips the byte |
| `1E` | RS | Draw in single steps |
| `1F` or `0D` | US or CR | Back to text |
| `1B 0C` | ESC FF | Clear the screen and go back to text |
| `1B 1A` | ESC SUB | Show the cross-hairs and wait for the user |

In xterm, a BEL (`07`) straight after GS makes the first point draw a line as well.

**Coordinates.** A point takes up to five bytes, always in this order:

| Byte | Bits 7 and 6 | Lower five bits |
|---|---|---|
| High Y | 01 | the highest five bits of Y |
| Extra | 11 | only for 12-bit coordinates: bits 4 and 3 are the lowest two bits of Y, bits 2 and 1 those of X |
| Low Y | 11 | the next five bits of Y |
| High X | 01 | the highest five bits of X |
| Low X | 10 | the next five bits of X |

Bits are numbered from 1, the lowest, to 7. High Y and High X have the same mark, and so do Extra and Low Y. The order tells them apart: a byte with the mark 01 is High X if a Low Y came before it, and of two bytes with the mark 11 the first is Extra.

Low X is always sent and ends the point. The others can be left out if they haven't changed. If High X is sent, Low Y has to be sent as well, and the same goes for Extra.

**Kind of line**, `ESC` and a letter:

| Normal | Bold | Line |
|---|---|---|
| `` ` `` | `h` | solid |
| `a` | `i` | dotted |
| `b` | `j` | dots and dashes |
| `c` | `k` | short dashes |
| `d` | `l` | long dashes |

**Size of the text**, `ESC` and a character:

| Character | Lines | Characters per line |
|---|---|---|
| `8` | 35 | 74 |
| `9` | 38 | 81 |
| `:` | 58 | 121 |
| `;` | 64 | 133 |

**Single steps.** After RS, a blank lifts the pen and `P` puts it down. Each of these letters moves one point of the 4096 by 3072 grid:

| `D` | `E` | `A` | `I` | `H` | `J` | `B` | `F` |
|---|---|---|---|---|---|---|---|
| up | up right | right | down right | down | down left | left | up left |

A file that xterm saves begins with the codes for the size of the text and the kind of line, followed by everything the program has sent since the screen was last cleared.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PLOT-10>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PLOT-10), CC0
- <https://www.gnu.org/software/plotutils/manual/en/html_node/tek2plot.html>
- <https://www.fileformat.info/format/plot10/egff.htm>
- <http://www.gaeinc.com/plot10.html>
- [4010/4014 mode](https://www.vt100.net/docs/vt3xx-gp/chapter13.html)
- [Tekproc.c](https://github.com/ThomasDickey/xterm-snapshots/blob/1a584f73eb983ef0041b9325c22930afbdac1a53/Tekproc.c)
- [TekPrsTbl.c](https://github.com/ThomasDickey/xterm-snapshots/blob/1a584f73eb983ef0041b9325c22930afbdac1a53/TekPrsTbl.c)
