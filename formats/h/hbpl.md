---
id: hbpl
name: "HBPL (Host Based Printer Language)"
also_known_as: ["HBPL version 1", "HBPL version 2", "HBPL2"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: []
first_released: "<=2011"
date_basis: "sourced limit: the first copyright year in the free decoder"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "developer", "second reader"]
---

# HBPL (Host Based Printer Language)

Print data of small colour printers sold by Dell, Epson, Fuji Xerox and Xerox. The file is the list of records that the printer gets, with the finished picture of each page. Two very different versions exist under the same name.

## How to recognise it

The line `@PJL ENTER LANGUAGE=HBPL`. In version 2 the next byte is an escape character (1B), in version 1 it is the letter `A` (41) or another record letter.

## Versions and variants

- **Version 1**: full tones, packed with a run and difference coding of its own. Dell 1250c and C1660w, Epson AcuLaser C1700, Fuji Xerox CP105b.
- **Version 2**: single dots for each ink, packed with [JBIG](../j/jbig.md). Dell 1355c, Fuji Xerox DocuPrint CM205, Xerox WorkCentre 6015.

HP's free driver has a class with the name Hbpl1, but the drawing is done in a closed add-on. Whether it is the same language is not known.

## What opens it

| Program | What it does |
|---|---|
| [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hbpldecode.c) | the program `hbpldecode` lists the records and saves the pages: version 1 as PPM or PGM, version 2 as one PBM for each ink |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [hbpldecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hbpldecode.c): the decoder for both versions
- [hbpl.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hbpl.h) and [foo2hbpl2.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2hbpl2.c): the writer for version 2
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/hbpl): a wiki page, archive copy

## Samples

None recorded yet.

## Original software

The drivers of the printers write the files:

- [Driver for the Dell 1250c](https://archive.org/details/1250c_driver), Windows, version A05: version 1 of the format
- [Disc of the Xerox WorkCentre 6015](https://archive.org/details/xerox-workcentre-6015-301e63181-rev-a), Windows XP, Vista and 7, 2012: version 2 of the format

Neither was opened for this page.

## Related formats

- [Zenographics ZjStream](../z/zjstream.md), [QPDL and SPL (Samsung)](../q/qpdl-samsung.md): printer languages for the same task
- [JBIG](../j/jbig.md): the packing of version 2

## Technical specification

From foo2zjs's source. No second reader was found. All numbers have the low byte first.

### Version 2

A record is: 1B, two letters, one byte with the size of the data, data. `JP` (settings of the job) always has 60 bytes of data, whatever its size byte says. `DM` is another settings record, `PS` starts a page, `PE` ends it. `1B 25 2D` (`ESC %-`) ends the document.

**`PS` record**, offsets from the byte 1B:

| Offset | Size | Meaning |
|---|---|---|
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | a total size |
| 16 | 4 | size of the picture data after the record |
| 20 | 1 | paper: 0 custom, 1 A4, 2 B5, 3 A5, 4 letter, 5 executive, 7 legal, others |
| 21 | 1 | paper type: 1 plain, 2 bond, 5 labels, 6 envelope, others |
| 22 | 1 | 1 means colour |
| 24 | 2 | dots per inch |
| 26, 30, 34, 38 | 4 each | size of each plane with its JBIG header |

The planes follow each other in the order yellow, magenta, cyan, black. Each is a 20-byte JBIG header and the JBIG data. A black and white page has only the fourth one.

### Version 1

A record is one byte. Some records have items, up to a certain last item:

| Record (hex) | Items |
|---|---|
| 41 | up to item 83 |
| 43 | up to item A2 |
| 52 | up to item A4, then the picture data |
| 20, 44, 51, 53 | none |
| 42 | end |

An item is its number (1), a byte for the form of the value, and the value. Forms: A1 one byte, A2 two bytes, A4 and C3 four bytes, C2 two 2-byte numbers, C4 two 4-byte numbers. B1 is skipped, and the next byte is the form.

| Item (hex) | Meaning |
|---|---|
| 94 | paper: 0 letter, 1 legal, 2 A4, 3 executive, 11 B5, 15 A5, others |
| 95 | custom paper size, width and height, in 0.1 mm |
| 99 | number of the page |
| 9D | 9 means black and white, other values colour |
| 9A, A2 | width and height of the picture |
| A4 | size of the picture data |

**Picture data.** At offset 32 stand four 4-byte sizes, and at offset 48 the first of up to five bit streams begins, one directly after the other. Stream 0 has the codes; its size is the first number. Streams 1 to 4 have the differences for black, cyan, magenta and yellow. A black and white picture has only stream 1. Bits are read from the highest one down.

Before the first dot, all values are 0 for black and white and 255 for colour. The codes of stream 0 are read with one of two tables, and the first table is active at the start:

| Bits, first table | Bits, second table | Code |
|---|---|---|
| `0` | `10` | 0 |
| `110` | `110` | 1 |
| `11100` | `11100` | 2 |
| `11101` | `11101` | 3 |
| `11110` | `11110` | 4 |
| `10` | `0` | 5 |
| `11111` | `11111` | 6 |

- **Code 6**: skip one more bit and change to the other table.
- **Code 5**: one new dot. Each ink is the ink of the dot on the left plus a difference from its own stream.
- **Codes 0 to 4**: a run of dots copied from an earlier place. The length of the run follows in stream 0. The place comes from a list of five, which at the start is: the dot on the left, the one above, above left, above right, and two to the right of the one above. In black and white pictures the fifth place is eight dots to the left. The position in the list is the code, plus 1 if the item before was a run shorter than 17,057. The place that was used then moves to the front of the list.

Rows follow each other without a break, so a run can go on in the next row.

| Bits | Run length | Bits | Difference |
|---|---|---|---|
| `00` | 1 | `000` | 0 |
| `010`, `011` | 2, 3 | `001`, `010` | +1, −1 |
| `100` + 1 bit | 4 to 5 | `011` s + 1 bit | 2 to 3 |
| `101` + 2 bits | 6 to 9 | `100` s + 2 bits | 4 to 7 |
| `110` + 4 bits | 10 to 25 | `101` s + 3 bits | 8 to 15 |
| `111` + 3 bits + more | from 26, see below | `110` s + 5 bits | 16 to 47 |
| | | `1110` s + 5 bits | 48 to 79 |
| | | `1111` s + 6 bits | 80 to 128 |

The bit s is 1 for a negative difference. For long runs, the three bits after `111` choose the smallest length and the number of further bits: 26 + 3 bits, 34 + 3, 42 + 3, 50 + 4, 66 + 5, 98 + 6, 162 + 9, 674 + 14.

To show the picture: red is (255 − black) × (255 − cyan) / 255, and in the same way green with magenta and blue with yellow.

## Open questions and notes

None recorded yet.

## Sources

- [hbpldecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hbpldecode.c)
- [hbpl.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hbpl.h)
- [foo2hbpl2.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2hbpl2.c)
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/hbpl)
