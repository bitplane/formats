---
id: ipl-intermec-programming-language
name: "IPL (Intermec Programming Language)"
also_known_as: ["Intermec Printer Language"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Intermec", "Honeywell"]
first_released: "<=1997"
date_basis: "sourced limit: the user's manual of the printers 4630 and 4830"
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

# IPL (Intermec Programming Language)

The language of the label printers by Intermec, today Honeywell. Formats for labels are stored in the printer, and only the text that changes is sent for each label. A picture can be loaded column by column as text, or sent in a packed form.

## How to recognise it

Commands stand between the bytes 2 (`STX`) and 3 (`ETX`). A packed picture starts with the byte 27 (`ESC`) and `g0` or `g1`.

## Versions and variants

Two modes change how a loaded picture is written: Emulation for programs made for the printers 86XX, and Advanced.

## What opens it

| Program | What it does |
|---|---|
| Label printers by Intermec and Honeywell | print the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Honeywell: [IPL Command Reference](https://www.ers-online.co.uk/files/products/files/IPL-EN-CR.pdf) (PDF), with a worked example for each kind of picture
- [4630 and 4830 Bar Code Label Printers User's Manual](https://archive.org/details/manualzilla-id-5663778), Intermec, 1997: a chapter on labels in IPL and a list of the commands
- [Intermec Printer Language Developer's Guide](https://archive.org/details/manualzilla-id-5886407), Intermec, 2007 to 2009

## Samples

None recorded yet.

## Original software

- [Intermec PB22, 203 dpi, IPL](https://www.bartendersoftware.com/resources/printer-drivers/intermec/intermec-pb22-203-dpi-ipl), a printer driver for Windows by Seagull Scientific, offered now. It was not opened for this page.

Intermec had a program of its own, [PrintSet](http://web.archive.org/web/20000118065049/http://www.intermec.com:80/products/printset.htm) 1.6 and 2.1, which loaded fonts, pictures and formats into the printers. No saved copy was found.

## Related formats

- [EPL (Eltron Programming Language)](../e/epl-eltron-programming-language.md) and [DPL](../d/dpl-datamax-programming-language.md): languages of other makers

## Technical specification

**Pictures by columns.** In program mode (`ESC P`) the command `G`*n*`;x`*w*`;y`*h* starts picture *n* with a width and a height. Then each column has a command `u`*c*`,`*data*, where *c* counts from 0.

- Advanced mode: each character holds 6 dots, from the top down. Bit 0 is the upper one. 64 is added, so the characters are `@` (64) to 127. The last character of a column is filled up with zeros.
- Emulation mode: a `0` or `1` for each dot.

1 is black. Letters of fonts are made the same way: `T`*n* starts a font, `x` and `y` set its largest size, `t`*code* starts a letter, `Z` sets the way to the next one, and the columns follow.

**Packed picture.** `ESC g0`, then the data. With `ESC g1` each byte is sent in two halves. The picture is built from columns, left to right. A column runs **from the bottom to the top**, and the point 0,0 is the lower left corner.

| Byte | Meaning |
|---|---|
| 0x21 *x y* | place of the next column |
| 0x22 | end of the column |
| 0x24 *n* | the column before comes *n* times more |
| 0x25 *n n …* | runs: black, white, black and so on |
| 0x26 *n n …* | runs: white, black, white and so on |
| 0x27 *data* | plain dots, 7 in a byte with the highest bit set. Bit 0 comes first |
| 0x28 | end of the picture |

A number up to 127 is one byte, with 128 added. A larger one, up to 8191, has a byte with 64 plus the upper part in front of it: 0x43 0xC2 is 3 × 128 + 66 = 450.

## Open questions and notes

- In the manual's example for plain dots the third byte is 0xD5. The manual finds the dots 14, 17 and 20. By its own rule they are 14, 16 and 20.
- The manual numbers the columns from 0 in the example, but gives 1 to 799 in the list of commands.
- How a byte is cut in two with `g1` isn't described.

## Sources

- Date: [manual of the 4630 and 4830](https://archive.org/details/manualzilla-id-5663778)
- [IPL Command Reference](https://www.ers-online.co.uk/files/products/files/IPL-EN-CR.pdf)
- [Driver for the PB22 in IPL](https://www.bartendersoftware.com/resources/printer-drivers/intermec/intermec-pb22-203-dpi-ipl)
- [PrintSet, January 2000](http://web.archive.org/web/20000118065049/http://www.intermec.com:80/products/printset.htm), archived copy
