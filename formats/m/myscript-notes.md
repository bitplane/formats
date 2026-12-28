---
id: myscript-notes
name: "MyScript Notes page"
also_known_as: []
kinds: ["vector"]
extensions: ["notes"]
mime_types: []
platforms: ["Windows"]
developers: ["Vision Objects"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification", "documentation"]
---

# MyScript Notes page

Handwritten pages of MyScript Notes, a program that turns handwriting into text. It came with the Medion pen pad and could open the pad's own files. A page is plain text with the points of every stroke, and the areas in which text was read.

## How to recognise it

The first line is `v2.0`, the second has two numbers, the third is `3` and the fourth `1`.

## Versions and variants

Only version 2.0 is known from the source.

## What opens it

| Program | What it does |
|---|---|
| TopScribe | turns pages into SVG; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TopScribe's reader](https://sourceforge.net/p/topscribe/code/14/tree/trunk/TopScribe/source/net/sf/topscribe/NotesParser.java): all that is known of the lines.
- [TopScribe's page](https://topscribe.sourceforge.net/): where the program came from.

## Samples

None recorded yet.

## Original software

- [Intellipen Manual and Disk Archive](https://archive.org/details/intellipen-archive), 2008: the CD of MyScript Notes 2.2 for Windows, as it came with the Intellipen digital pen, in the folder `MyScript Notes 2.2 Disk (MS2201)`, and the pen's own software and manual
- [MyScript Notes 2.2](http://web.archive.org/web/20160914164316/http://acecad.com.tw/download/MyScriptNotes2201.zip), for Windows, from the site of the pen maker AceCad, saved in September 2016
- `myscriptnotes1808.exe` in the folder `pub/techsupport/io_pen` of [Logitech's download server](https://archive.org/details/logitech-ftp-20250822), a copy of the whole server in one ZIP file

## Related formats

- [WALTOP Digital Ink Pad page](../w/waltop-digital-ink-top.md), the files of the pad.

## Technical specification

The file is text. Its lines are, in order:

| Line | Meaning |
| --- | --- |
| `v2.0` | version |
| `2100 2970` | probably the size of the page in tenths of a millimetre, A4 here; `2095 2794` in a file made from a page of the pad |
| `3` | not known |
| `1` | not known |
| number | how many strokes follow |
| for each stroke | a line such as `4278190080 3 3 0`, a line with the number of points, then one line `x y` for each point |
| `0 0` | not known |
| number | how many text areas follow |
| for each area | a line of numbers, for example `396 360 703 688 8 0 1` |
| `70`, `0`, `0` | not known |

The first number of a stroke looks like a colour with opacity, red, green and blue in 8 bits each: 4278190080 is FF000000, black. The other three aren't known.

## Open questions and notes

- The names of the fields are guesses of TopScribe's author, or taken from the values.
- The recognised text itself isn't in the lines that the reader names.

## Sources

- Maker: [Intellipen Manual and Disk Archive](https://archive.org/details/intellipen-archive)
- Date: the year in TopScribe's source; MyScript Notes itself is older.
- [TopScribe's reader](https://sourceforge.net/p/topscribe/code/14/tree/trunk/TopScribe/source/net/sf/topscribe/NotesParser.java)
- [TopScribe's page](https://topscribe.sourceforge.net/)
