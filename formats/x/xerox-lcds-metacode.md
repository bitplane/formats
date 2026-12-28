---
id: xerox-lcds-metacode
name: "Xerox LCDS and Metacode"
also_known_as: ["Line Conditioned Data Stream", "DJDE"]
kinds: ["document, catalogue or container"]
extensions: ["img", "lgo", "fnt"]
mime_types: []
platforms: ["printers"]
developers: ["Xerox"]
first_released: "<=1980"
date_basis: "sourced limit: a manual of the Xerox 9700 with DJDE commands, June 1980"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples"]
---

# Xerox LCDS and Metacode

The print data of Xerox's large laser printers. LCDS is text in lines, in which some lines hold commands called DJDE. Metacode is the printer's inner language: codes between the characters that move the print position, choose fonts and turn the text. Fonts, logos and pictures are separate files on the printer's disk.

## How to recognise it

Lines with `DJDE` after a sign that the user has chosen

## Versions and variants

- **LCDS**: lines of text with DJDE commands.
- **Metacode**: the same with codes in the lines, also called native mode.
- Oracle's tools tell apart two ways to put the lines into a file: that of the program BARR and that of Xerox's own servers, where a length of 2 bytes stands before each line.

## What opens it

| Program | What it does |
|---|---|
| Xerox printers | print the data |
| [BARR2EPS](https://docs.oracle.com/cd/E41183_01/UI/help/Utils/B/BARR2EPS.html), Oracle | changes Metacode files from one wrapping to the other |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Xerox 9700 Electronic Printing System Reference Manual](https://bitsavers.org/pdf/xerox/9700/910002D-1_Xerox_9700_Electronic_Printing_System_Reference_Manual_w_upd_198006.pdf), with changes up to June 1980 (PDF): the DJDE commands of the first years
- [Xerox: Print Description Language Reference for the 4050, 4090, 4450 and 4650](https://bitsavers.org/pdf/xerox/laser_printing_systems/DocuPrint/720P94090_LPS4050-4090-4450-4650_PDLRef_199504.pdf), 1995 (PDF): DJDE commands, how pictures are sent, and what Metacode is
- [Xerox: Tape Formats Manual](https://bitsavers.org/pdf/xerox/laser_printing_systems/600P86176_Xerox_Tape_Formats_Manual_199901.pdf), 1999 (PDF): the tapes these printers read
- [Precisely: Metacode Print Streams](https://docs.precisely.com/docs/sftw/e1-enrichment/7.4.2/en-us/webhelp/DevelopersGuideDITA/PrintStreams/metacode_print_streams.html): what the commands do
- [Wikipedia: Page description language](https://en.wikipedia.org/wiki/Page_description_language): names LCDS and Metacode as one print stream format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Interpress](../i/interpress.md): another print language of Xerox

## Technical specification

None found for the Metacode commands or the picture files. Xerox's PDL reference describes how a picture travels with a print job:

- A picture is an `.IMG` file. A line `DJDE GRAPHIC` must stand right before it.
- Pictures can come before the first text of a report, after the text of each page, or alone (batch mode, with a `DJDE IMAGE` line for size and place).
- The bytes of the picture are cut into the same lines or blocks as the text. The file itself says how many bytes it has; what is left over in the last line is ignored.
- Sent over a cable, each line of the picture ends with one extra byte, which must be the same in all of them.

## Open questions and notes

- Made for: Xerox 9700
- Made for: Xerox DocuPrint and other Xerox printers for data centres

## Sources

- Date: [Xerox 9700 Reference Manual](https://bitsavers.org/pdf/xerox/9700/910002D-1_Xerox_9700_Electronic_Printing_System_Reference_Manual_w_upd_198006.pdf)
- [Xerox: Print Description Language Reference for the 4050, 4090, 4450 and 4650](https://bitsavers.org/pdf/xerox/laser_printing_systems/DocuPrint/720P94090_LPS4050-4090-4450-4650_PDLRef_199504.pdf)
- [Xerox: Tape Formats Manual](https://bitsavers.org/pdf/xerox/laser_printing_systems/600P86176_Xerox_Tape_Formats_Manual_199901.pdf)
- [Precisely: Metacode Print Streams](https://docs.precisely.com/docs/sftw/e1-enrichment/7.4.2/en-us/webhelp/DevelopersGuideDITA/PrintStreams/metacode_print_streams.html)
- [Wikipedia: Page description language](https://en.wikipedia.org/wiki/Page_description_language)
