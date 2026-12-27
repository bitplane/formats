---
id: xerox-ears-font
name: "Xerox EARS font"
also_known_as: ["EP font", "EL font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ep", "el"]
mime_types: []
platforms: ["Xerox Alto"]
developers: ["Xerox PARC"]
first_released: "<=1977"
date_basis: "sourced limit: a report of March 1977 describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "original software"]
---

# Xerox EARS font

Letters for EARS, an early laser printer at Xerox's research centre in Palo Alto. They can be packed. `.EP` files are for upright pages and `.EL` files for pages on their side. The report of 1980 already calls the format out of use.

## How to recognise it

No mark at the start. The file name ends in `.EP` or `.EL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| The software of EARS | printed with it |

No other reader was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf), report of 1 October 1980 by Bob Sproull, Dan Swinehart and Lyle Ramshaw, section 7.5, with an example
- [Font Representations and Formats, March 1977](https://archive.org/details/bitsavers_xeroxaltoptationsandFormatsMar77_1762159), 5 March 1977: an earlier form of the same report, by Bob Sproull

## Samples

None found. The [Xerox Alto file archive](https://xeroxalto.computerhistory.org/xerox_alto_file_system_archive.html) has no files with these endings.

## Original software

The report of March 1977 names Compress, a program that made these files from [`.CU` files](../x/xerox-xgp-font.md). Neither it nor the printer's own software was found in the [Xerox Alto file archive](https://xeroxalto.computerhistory.org/xerox_alto_file_system_archive.html).

## Related formats

- [Xerox PrePress font](../x/xerox-prepress-font.md): the master fonts these were made from

## Technical specification

From the report. The file is made of words of 16 bits, with the high byte first, and has four records.

**Record 0**, 64 words:

| Words | Meaning |
|---|---|
| 1 | length of record 2 in words |
| 1 | largest width in scan lines |
| 1 | largest height in bits |
| 1 | how far a tab goes |
| 1 | number of the usual font set |
| 3 | for the print spooler |
| 56 | empty |

**Record 1**, 8 words for each of 128 characters:

| Words | Meaning |
|---|---|
| 1 | place of the picture in record 2, in words |
| 1 | its length in words |
| 1 | how far the next character is moved |
| 1 | width of the box around the character |
| 1 | height of the box |
| 1 | y of the box from the origin (`.EP`) or x (`.EL`) |
| 1 | 0: no such character. Negative: packed. Positive: not packed, and the height in bytes |
| 1 | only for `.EL`: a value to line up the character |

**Record 2** has the pictures. The scan lines go from the left of the letter to its right, each from the bottom to the top.

- Not packed: each scan line is filled up to whole bytes, with the first pixel in the highest bit. A byte is added at the end if the number of bytes is odd.
- Packed: each scan line is given as runs or as changes. Runs are bytes in pairs: white, black, white, black. Seven bits have the length, and the highest bit is 1 in the last byte of the line. A longer run is split with a run of 0 between. Changes are groups of 4 bits, one for each run of the line before, to which they are added: 3 bits with a number from −4 to 3, and the highest bit is 1 in the first and in the last group. As a line has at least two runs, a first item with the highest bit set can only be a change. A line can have 8 runs at most.

**Record 3** has 4 words for each of the 128 characters, for the printer's hardware: the baseline (13 bits), a bit that is 1 if the picture is not packed, two bits for the end of a page and of a line; a word with the way to the next character; the width of the box less 1 (10 bits); its height in bytes less 1 (7 bits); and the place in record 2 (15 bits).

## Open questions and notes

None recorded yet.

## Sources

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf)
- [Font Representations and Formats, March 1977](https://archive.org/details/bitsavers_xeroxaltoptationsandFormatsMar77_1762159)
- [Xerox Alto file archive](https://xeroxalto.computerhistory.org/xerox_alto_file_system_archive.html)
