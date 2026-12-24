---
id: brother-p-touch-raster
name: "Brother P-touch / QL raster"
also_known_as: ["Brother label printer raster", "P-touch raster command data"]
kinds: ["raster"]
extensions: ["prn", "bin"]
mime_types: []
platforms: ["Brother label printers"]
developers: ["Brother"]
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

# Brother P-touch / QL raster

The black-and-white pictures that are sent to the label printers of Brother: the P-touch (PT) tape printers and the QL label printers. The picture goes line by line, plain or run-length packed, between short commands. Some QL models can print black and red.

## How to recognise it

There is no signature that all files share. The data often starts with 200 or more zero bytes that empty the printer's buffer, then `1B 40` (start again) and commands that begin with `1B 69`. The page ends with `1A` or `0C`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| PT printers | lines begin with `G`, with a length of two bytes, low byte first | brother_ql, printer-driver-ptouch |
| QL printers | lines begin with `g`, a byte 0 and a length of one byte | brother_ql, printer-driver-ptouch |
| QL printers with two colours (QL-800 series) | lines begin with `w`, then 1 for black or 2 for red, then a length of one byte | brother_ql |
| older printers without lines | strips of 24 pixels with `ESC * '` | printer-driver-ptouch |

## What opens it

| Program | What it does |
|---|---|
| [brother_ql](https://github.com/pklaus/brother_ql) | writes the data for QL printers and some PT printers, and can turn a saved file back into PNG pictures |
| [printer-driver-ptouch](https://github.com/philpem/printer-driver-ptouch) | driver for CUPS; writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- brother_ql, [`reader.py`](https://github.com/pklaus/brother_ql/blob/0dee94b5fc3721159bae556b8bd2d975f92b7b8b/brother_ql/reader.py) and [`raster.py`](https://github.com/pklaus/brother_ql/blob/0dee94b5fc3721159bae556b8bd2d975f92b7b8b/brother_ql/raster.py): reader and writer
- printer-driver-ptouch, [`rastertoptch.c`](https://github.com/philpem/printer-driver-ptouch/blob/78ef24cc7217e9fe6595efc8479116241eb1c5f0/rastertoptch.c): the writer; its long comment lists the commands. It warns that the list isn't an official one
- [Undocumented Printing: Brother P-Touch](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/brother_p-touch) (archived page; the site is gone): the same list, with a table of models

## Samples

- The folder [`Examples`](https://github.com/philpem/printer-driver-ptouch/blob/78ef24cc7217e9fe6595efc8479116241eb1c5f0/Examples) of printer-driver-ptouch has printer files for three models, each with a PNG picture of the label

## Original software

None recorded yet.

## Related formats

- [Brother P-touch Editor label](../p/p-touch-editor-label.md): the label files of Brother's own program
- [Epson Printer Bitmaps](../e/epson-printer-bitmaps.md): the origin of the command `ESC *`

## Technical specification

All numbers are in hexadecimal unless marked. `##` is one byte.

| Bytes | Meaning |
|---|---|
| `00` | does nothing |
| `1B 40` | start again |
| `1B 69 61 ##` or, on older models, `1B 69 52 ##` | kind of commands; 1 is raster |
| `1B 69 53` | ask the printer for its state |
| `1B 69 7A` + 10 bytes | label and quality, see below |
| `1B 69 4D ##` | bit 6 cuts by itself, bit 7 mirrors; on tape printers bits 0 to 4 set the feed |
| `1B 69 41 ##` | cut after this many labels |
| `1B 69 4B ##` | on QL printers: bit 0 two colours, bit 3 cut at the end, bit 6 twice the lines per inch. On PT printers bit 2 is a half cut |
| `1B 69 64` + 2 bytes | margin in lines, low byte first |
| `1B 69 44 ##` | darkness, 1 to 5 |
| `4D ##` | packing: 2 packs, 0 doesn't |
| `5A` | an empty line |
| `47`, `67`, `77` | a line, see the table of variants |
| `0C` | print; more pages follow |
| `1A` | print and push out the last page |

The 10 bytes after `1B 69 7A`: one byte of flags (which of the next values count; bit 6 is high quality), the kind of label (0A endless, 0B cut to size), the width and length in millimetres, the number of lines in four bytes (low byte first), 0 for the first page and 1 for later ones, and a zero.

**Lines:** one bit for each pixel, eight in a byte, and a set bit is black. The width is fixed by the print head, for example 720 pixels (90 bytes) for most QL printers and 128 pixels (16 bytes) for many PT printers. The line is sent mirrored: the first bit is the rightmost pixel of the label. Lines go from the top to the bottom.

**Packing** (PackBits): each line is packed by itself. A count byte with a sign comes first. 0 to 127: that number plus 1 bytes follow as they are. −1 to −127: the next byte is repeated 1 minus the count times, so FF (−1) means twice. The length in front of the line counts the packed bytes.

## Open questions and notes

- The comment in printer-driver-ptouch gives 0 or 1 as the kind of label; brother_ql writes 0A and 0B.
- With `w`, brother_ql writes a black and a red line for every line of the picture.
- Brother publishes command references for its models; printer-driver-ptouch has a copy of one in its folder `Examples`.

## Sources

- Date: no source
- [`reader.py`](https://github.com/pklaus/brother_ql/blob/0dee94b5fc3721159bae556b8bd2d975f92b7b8b/brother_ql/reader.py)
- [`raster.py`](https://github.com/pklaus/brother_ql/blob/0dee94b5fc3721159bae556b8bd2d975f92b7b8b/brother_ql/raster.py)
- [`rastertoptch.c`](https://github.com/philpem/printer-driver-ptouch/blob/78ef24cc7217e9fe6595efc8479116241eb1c5f0/rastertoptch.c)
- [Undocumented Printing: Brother P-Touch](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/brother_p-touch)
