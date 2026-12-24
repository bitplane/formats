---
id: hp-ppa
name: "HP PPA (Printing Performance Architecture)"
also_known_as: ["PPA", "HP Printing Performance Architecture"]
kinds: ["raster"]
extensions: ["ppa"]
mime_types: []
platforms: ["HP DeskJet 710C, 712C, 720C, 722C, 820C, 1000C"]
developers: ["Hewlett-Packard"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# HP PPA (Printing Performance Architecture)

The data for a few HP inkjet printers that leave most of the work to the computer. It doesn't hold a page. It holds the movements of the print head, each with the dots for every nozzle. HP kept it secret; Tim Norman worked it out.

## How to recognise it

The data is a chain of packets that all start with `$` (hex 24). Next come a channel, mostly 0 or 1, and a length with the high byte first.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| DeskJet 820C | commands with small numbers in the older frame, "SCP" | pbmtoppa |
| DeskJet 710C, 712C, 720C, 722C | commands in the frame "SCP2" | pbmtoppa |
| DeskJet 1000C | commands in the frame "SCP3", with two more commands at the start | pbmtoppa |

## What opens it

| Program | What it does |
|---|---|
| Netpbm [`pbmtoppa`](https://netpbm.sourceforge.net/doc/pbmtoppa.html) | writes, in black only |
| [pnm2ppa](http://pnm2ppa.sourceforge.net) | writes, also in colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: pbmtoppa](https://netpbm.sourceforge.net/doc/pbmtoppa.html): history, printers and calibration
- An unofficial mirror of Netpbm: [`ppa.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmtoppa/ppa.c) for the packets and the packing, [`cutswath.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmtoppa/cutswath.c) for the order of the dots
- A copy of pnm2ppa: [`cutswath.c`](https://github.com/Vodzo/pnm2ppa/blob/2072cbe169745ca777bc4348f1b8976c61a2072e/cutswath.c), with the order of the colour dots
- [Undocumented Printing: PPA](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/ppa) (archived page; the site is gone): packets and commands

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): what HP's other printers use

## Technical specification

Numbers have the high byte first.

**Packet:** `$`, one byte channel (0 picture, 1 commands, 2 state, 128 waiting), two bytes length, then the data. Channels 2 and 128 come from the printer. A picture is split into packets of at most 16,384 bytes.

**Command** in channel 1, "SCP2" (720 series) and "SCP3" (1000): two bytes number, two bytes length, one byte priority, a zero, two bytes reference, four bytes with the size of the picture that belongs to it, four fixed bytes, then the data. On the 820: number, reference, priority, zero and length of the data, eight bytes in all.

| Number (hex; 820 in decimal) | Meaning |
|---|---|
| 186 (35), 18F (101), 183 (21) | start |
| 18C, 1A1 | start, only on the 1000 |
| 181 (19) | take in or put out a sheet |
| 180 (18) | print a sweep |

The dots of a sweep are sent first, then the command that prints them.

**Sweep**, 80 bytes for black and 144 for colour:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | 1: the dots are packed |
| 2 | 1 | 1 right to left, 2 left to right |
| 3 | 1 | 1 black, 14 colour |
| 4 | 4 | size of the dots as sent |
| 8 | 8 | 0 |
| 16 | 4 | place down the page |
| 20 | 2 | fixed for each model |
| 22, 24 | 2 each | left and right edge |
| 26 to 31 | 6 | fixed for each model |
| 32 | 14 | direction, colour and edges of the next sweep, or zeros |
| 46 | 1 | 8 |
| 47 | 1 | number of nozzle groups: 2 for black, 6 for colour |
| 48 | 16 each | nozzle groups: dots per inch, half the number of nozzles used, first unused nozzle, first nozzle, half the number again, left and right edge, one byte delay, 0 |

**Order of the dots** for black: a set bit is a dot. Every byte holds eight pixels beside each other. The lines of the sweep are split into two groups, lines 1, 3, 5 and so on, and lines 2, 4, 6 and so on. From left to right, there is one stack of bytes for each eight pixels: first the bytes of the even lines from the top down, then those of the odd lines. The odd lines lag behind by 12 bytes at 600 dots per inch and 6 at 300, because the two rows of nozzles stand apart. Empty stacks fill the start and the end. Going right to left, everything is in the opposite order, but the stacks still run from the top down.

**Packing:** each stack is packed by itself, that is half as many bytes as the sweep has lines.

| Byte (hex) | Meaning |
|---|---|
| 00 | 128 zero bytes |
| 01 to 7F | that many zero bytes |
| 80 | the next byte 64 times |
| 82 to BF | the next byte 2 to 63 times (value − 80) |
| C0 | 64 bytes follow as they are |
| C1 to FF | 1 to 63 bytes follow as they are (value − C0) |

## Open questions and notes

- The author of the Undocumented Printing page hadn't worked out the packing. It is in the source of pbmtoppa.
- In colour the stacks of cyan, magenta and yellow are mixed at the start and end of a sweep, because the nozzles of the colours stand apart. pnm2ppa has this order as tables.
- pbmtoppa and pnm2ppa go back to the same work. No program that turns PPA back into a picture was found.
- The three articles about PPA in the Hewlett-Packard Journal of June 1997 are named on the archived page.

## Sources

- Date: <https://netpbm.sourceforge.net/doc/pbmtoppa.html> ("PPA was new in 1997")
- [Netpbm: pbmtoppa](https://netpbm.sourceforge.net/doc/pbmtoppa.html)
- [`ppa.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmtoppa/ppa.c)
- [`cutswath.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmtoppa/cutswath.c)
- [`cutswath.c`](https://github.com/Vodzo/pnm2ppa/blob/2072cbe169745ca777bc4348f1b8976c61a2072e/cutswath.c)
- [Undocumented Printing: PPA](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/ppa)
