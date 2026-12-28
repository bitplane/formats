---
id: scodl
name: "SCODL"
also_known_as: ["Scan Conversion Object Description Language"]
kinds: ["vector", "raster"]
extensions: ["scodl", "scd"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Imapro Corporation", "Agfa Matrix"]
first_released: "<=1988"
date_basis: "the guide of 1989 names an earlier guide of March 1988, for version 5.32"
registry_ids:
  just_solve: "SCODL"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# SCODL

SCODL (Scan Conversion Object Description Language) is a binary language that tells a film recorder or a colour printer what to draw. It was made for the plug-in board MVP+ (Master Vector Processor Plus) of Imapro in Ottawa, which turned lines, areas and pictures into rows of dots. The slide recorders of Matrix Instruments, later Agfa, used it. Many programs for charts and slides around 1990 could save it, so that a slide bureau could make the film.

## How to recognise it

Begins with the bytes `E0 01` (TrID, from 32 files). That is command 224, "control", with the number 1, which the guide of 1989 calls reserved.

A file may also hold the same data as hexadecimal digits in text. Then it can have a line `+BGN` at the start and `+END` at the end.

## Versions and variants

| Version | What is known |
|---|---|
| up to 3.2 | also had "compressed" and "decimal" forms, which later versions dropped |
| 5.32 | guide of March 1988 |
| 5.40 | guide of June 1989 |
| for MVP software 4.2 | 1992: pictures that the software can scale; older software cannot read them |

The numbers of the language (5.40) and of the MVP software (4.2) are two different counts.

There are two kinds of file: drawings made of lines and areas, and pictures stored as runs of equal dots, with 8 or 24 bits per dot.

## What opens it

| Program | What it does |
|---|---|
| Konvertor | named in its format list, depth unknown: closed Windows program; depth not stated |

| MVP software of Matrix and Agfa | original program: sends the file to the film recorder |
| CorelDRAW 2 | writes only, `.SCD` |
| Harvard Graphics 2.3 | writes only, with the printer driver "Matrix MVP SCODL" |
| Image Alchemy | writes only: pictures with 8 or 24 bits per dot |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SCODL Programmer's Guide](https://archive.org/details/SCODLProgrammersGuide), Imapro Corporation, revision 5.40, June 1989: the whole language, command by command
- [Image Alchemy User's Manual](https://archive.org/details/manualzilla-id-5894277), Handmade Software, page 216: the two kinds of picture and the faults of the MVP software
- [CorelDRAW 2.0 Technical Reference](https://archive.org/details/CorelDraw2.011991), 1990, page 64: what the export can and cannot do

## Samples

None recorded yet.

## Original software

The MVP software was not found. Programs that write the format:

- [WinWorld: Harvard Graphics](https://winworldpc.com/product/harvard-graphics)
- [WinWorld: CorelDRAW](https://winworldpc.com/product/corel-draw)
- None of them was opened for this page.

## Related formats

None known.

## Technical specification

Taken from the Programmer's Guide of 1989:

- A file is a row of commands. Each begins with one byte that names it, and most have a fixed length.
- Numbers for places take two bytes, the high byte first, with sign. They run from -32766 to 32766. The middle of the picture is (0, 0), x grows to the right and y grows upwards.
- A colour is one byte. It is looked up in four tables of 256 values each: neutral, red, green and blue.

| Command | Meaning |
|---|---|
| 0, 255 | nothing, 1 byte |
| 1 | line, 10 bytes |
| 2, 3 | arc, filled arc |
| 4, 5 | polygon, polygon that is a hole |
| 6 | area with several edges |
| 7 | fill everything with a colour, 6 bytes |
| 8 | polygon with short steps, one byte each |
| 9 to 11 | the same areas with curved edges |
| 128 | end of the picture |
| 212, 213 | picture as runs of dots: data, settings |
| 218 | background colour, 3 bytes |
| 219 to 221 | box with a picture: data, size, colour to leave out |
| 224 | control: clipping on or off, reset, scale of the coordinates |
| 227, 241 | begin and end of the definition of a macro; letters are macros |
| 234, 240 | begin a row of macros, such as a line of text; call one macro |
| 248 | load three colour tables, 770 bytes |
| 249, 250 | largest size of the drawing area, size of the result |
| 251 to 254 | load one colour table, 258 bytes |

Example from the guide: `01 17 00 00 29 04 2E E0 00 00` is a line of colour 23 from (0, 10500) to (12000, 0).

## Open questions and notes

- Who made it is told in two ways. The guide calls SCODL a trademark of Imapro. Datamation of 15 May 1990 calls Sam Bayer of the Matrix division of Agfa its developer
- In the same article Bayer says that programs write SCODL in different ways, so a file of one program often looks different in another
- The first version was not found. The guide speaks of releases up to 3.2 as old

## Sources

- [SCODL Programmer's Guide](https://archive.org/details/SCODLProgrammersGuide)
- [Image Alchemy User's Manual](https://archive.org/details/manualzilla-id-5894277)
- [CorelDRAW 2.0 Technical Reference](https://archive.org/details/CorelDraw2.011991)
- [Harvard Graphics 2.3, a book of 1991](https://archive.org/details/harvardgraphics20000grif), lines from the search in the text
- [Datamation, 15 May 1990](https://archive.org/details/micro_IA40706934_0272)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SCODL), CC0
- <https://www.logipole.com/formats-g-en.htm>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (SCODL image)
