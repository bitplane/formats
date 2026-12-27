---
id: lidil-hp-deskjet
name: "LIDIL (HP DeskJet)"
also_known_as: ["LIDIL"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["HP"]
first_released: "<=2015"
date_basis: "sourced limit: the last copyright year in HP's driver"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "software that opens it", "second reader"]
---

# LIDIL (HP DeskJet)

Print data of some HP inkjet printers. The computer does nearly all the work: the file does not hold rows of a picture but the dots for each sweep of the print head, together with the way the head has to move.

## How to recognise it

Packets that begin and end with a dollar sign (24). The stream starts with 24 01 00 00 07 00 00 00 08 00, the first packet for finding the start.

## Versions and variants

- **Version 1**: strips 2 bytes wide.
- **Version 2**: strips 4 bytes wide, and longer commands for a sweep.

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [HPLIP](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/Lidil.cpp) | HP's own free driver writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Lidil.cpp](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/Lidil.cpp) and [Lidil.h](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/Lidil.h): HP's writer
- [LidilCompress.cpp](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LidilCompress.cpp) and [LidilCompress.h](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LidilCompress.h): the packing
- [PrinterCommands.h](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/PrinterCommands.h): the fixed packets

## Samples

None recorded yet.

## Original software

- [HPLIP](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/Lidil.cpp), HP's free driver for Linux, writes the format. Its source is public. The Internet Archive keeps [many versions of it](https://archive.org/details/archlinux_pkg_hplip) as Arch Linux packed them

## Related formats

- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): HP's older language for rows of dots
- [HP ThinkJet raster](../h/hp-thinkjet-raster.md): another HP inkjet format

## Technical specification

From HP's own driver. No reader was found. Numbers have the high byte first.

**Packet**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `$` |
| 1 | 2 | size of the packet without its data, at least 16 |
| 3 | 1 | 0 |
| 4 | 1 | kind: 0 command, 6 reset, 7 for finding the start, 8 end of that |
| 5 | 1 | command |
| 6 | 2 | running number of the packet |
| 8 | 2 | size of the data |
| 10 | | values of the command, filled up with FF, then `$` |

The data comes behind the closing `$`.

| Command | Meaning |
|---|---|
| 0 | start (0), end (1) or stop (2) a job |
| 1 | load a sheet: paper type, source, quality, width and height |
| 2 | push out the sheet |
| 3 | sweep of the head |
| 4 | dots for the sweep |
| 5 | question to the printer |
| 7 | comment |
| 8 | commands for the ink cartridge |
| 12 | control: continue, prepare to stop |

All lengths and positions are in steps of 1/2400 inch.

**Sweep.** The command gives the size of all its dots, the position from the top, the left margin, the direction (0 left to right, 1 right to left), the speed, and one bit for each ink that is used: 1 black, 2 cyan, 4 magenta, 8 yellow, 10 (hex) light cyan, 20 light magenta, 40 light black. For each ink follow the left and right edge, the resolution, and the first and last nozzle.

**Dots.** One or more packets with command 4 follow, each with up to 2,048 bytes before packing; the packet names that size. The picture is cut into upright strips, 2 or 4 bytes wide. The strips come in the direction of the sweep. For each strip the inks follow one after the other, and for each ink the rows of the strip from top to bottom. A 1 bit is a dot.

In better print qualities several sweeps go over the same place. Each prints only every second dot of a pattern like a chessboard, and its rows may begin in the middle of the strip and go on at the top.

**Packing.** It works on 2-byte words. A control word has the command in its high 4 bits, and the number of words less one in the rest:

| Control word (hex) | Meaning |
|---|---|
| 1nnn | n + 1 words 0000 |
| 2nnn | n + 1 words FFFF |
| 3nnn | the next word, n + 1 times |
| 4nnn | n + 1 words follow as they are |

The header file also names 5nnn and 6nnn, for odd and even words. HP's driver does not write them.

## Open questions and notes

None recorded yet.

## Sources

- [Lidil.cpp](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/Lidil.cpp)
- [Lidil.h](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/Lidil.h)
- [LidilCompress.cpp](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LidilCompress.cpp)
- [LidilCompress.h](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LidilCompress.h)
- [PrinterCommands.h](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/PrinterCommands.h)
