---
id: pgl-printronix-graphics-language
name: "PGL (Printronix Graphics Language)"
also_known_as: ["IGP/PGL"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Printronix"]
first_released: "<=1995"
date_basis: "sourced limit: the manual that was read is of 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "software that opens it", "samples"]
---

# PGL (Printronix Graphics Language)

A language for forms and labels on printers by Printronix. A form is described once with lines, boxes, bar codes, text and logos, and then printed with changing text.

## How to recognise it

Text in lines. Commands start with a control character that can be set, often `~`, such as `~LOGO;TAPEHOLD;36;40`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| Printers by Printronix | print the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Printronix: [IGP/PGL Programmer's Reference Manual](https://archive.org/download/manualsonline-id-655dffd0-bc39-415e-8b0b-a2d605c2408a/655dffd0-bc39-415e-8b0b-a2d605c2408a.pdf), 1995 (PDF)

## Samples

None recorded yet.

## Original software

- [Printronix P8000 - PGL](https://www.bartendersoftware.com/resources/printer-drivers/printronix/printronix-p8000-pgl), a printer driver for Windows by Seagull Scientific, offered now. It was not opened for this page.

## Related formats

- [TIFF](../t/tiff.md) and [PCX](../p/pcx.md): the two formats a logo can have

## Technical specification

A logo is loaded once under a name of up to 12 letters. In a form the command `LOGO` with the row, the column and the name prints it, with the upper left corner at that place. In the tables `~` stands for the control character.

**Logo made of dots**

1. `~LOGO;`*name*`;`*height*`;`*width*, up to 252 rows and 240 columns
2. a line for each row that has black dots: the number of the row, then dots and runs of dots, split by `;`. A run is written with its first and last dot, for example `14;2-14;17-23`
3. `END`

Rows count from the top, dots from the left, both from 1. There are 72 rows and 60 columns in an inch.

**Logo from a file**

1. `~LOGO;`*name*`;PCX` or `~LOGO;`*name*`;TIFF`
2. the whole file, right after the end of the line
3. `~RASTEREND`, then `END`

The file must be black and white. PCX may be packed or not. TIFF may be plain or have PackBits.

With `;DISK` at the end of the first line the logo is stored on the memory card.

## Open questions and notes

- This rests on the manual alone. No reader was found.

## Sources

- Date: <https://archive.org/download/manualsonline-id-655dffd0-bc39-415e-8b0b-a2d605c2408a/655dffd0-bc39-415e-8b0b-a2d605c2408a.pdf>
- [IGP/PGL Programmer's Reference Manual](https://archive.org/download/manualsonline-id-655dffd0-bc39-415e-8b0b-a2d605c2408a/655dffd0-bc39-415e-8b0b-a2d605c2408a.pdf)
- [Driver for the P8000 in PGL](https://www.bartendersoftware.com/resources/printer-drivers/printronix/printronix-p8000-pgl)
