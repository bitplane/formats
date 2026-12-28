---
id: dpl-datamax-programming-language
name: "DPL (Datamax Programming Language)"
also_known_as: ["Datamax Programming Language"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Datamax"]
first_released: "<=2004"
date_basis: "sourced limit: the manual that was read is of 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# DPL (Datamax Programming Language)

The language of the label printers by Datamax. It has short text commands. A picture is first loaded into the printer under a name, and then used on labels. There is also a picture format of its own, made of hexadecimal text.

## How to recognise it

Commands start with the byte 2 (`STX`) or 1 (`SOH`) and a letter. A picture is loaded with the byte 2 and `I`. The picture format of Datamax is text: nearly every line starts with `80`, and the last line is `FFFF`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| Label printers by Datamax | print the data |
| [datamax-dpl](https://github.com/bitranox/datamax-dpl) (Python) | shows labels as a picture, and reads and writes the picture format of Datamax |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Datamax: [Class Series Programmer's Manual](http://web.archive.org/web/20050528122708id_/http://www.datamaxcorp.com:80/_assets/library/pdf/class_series_programmers_manual_c.pdf), 2004 (PDF, archived). Appendix O describes the picture format
- Printronix: [Programmer's Reference Manual for DGL](https://fs.tscprinters.com/en/dl/1/6573) (PDF), printers of another maker that understand DPL
- datamax-dpl: [`image_records.py`](https://github.com/bitranox/datamax-dpl/blob/3b50194b58fecc50acc8106dd8d8f7b56d5e1779/src/datamax_dpl/domain/image_records.py), a reader and writer of the picture format, with notes on what a real printer did

## Samples

None recorded yet.

## Original software

- [Datamax-O'Neil Accessories CD 9.6](https://archive.org/details/1237-23022018), 2013: the maker's label program Netira, a tool to set up the printers, and the manuals of the language
- [QualSoft Datamax DPL driver](https://archive.org/details/dmx95_zip), 2000, a printer driver for Windows 95

## Related formats

- [PCX](../p/pcx.md) and [BMP](../b/bmp.md): formats that the printer takes, too

## Technical specification

**Loading a picture**: byte 2, `I`, letter of the memory (1), `A` if the data is sent as hexadecimal text (1, may be missing), format (1), name (up to 16 letters), carriage return, data.

| Format | Data |
|---|---|
| `F` | the format of Datamax, below |
| `B`, `b` | BMP, black and white |
| `I`, `i` | IMG, black and white |
| `P`, `p` | PCX, black and white |

With a capital letter the printer flips the picture, with a small letter it takes it as it is. For data with 8 bits, byte 1 and `D` must be sent first.

**Format of Datamax.** Hexadecimal text. Each line ends with a carriage return.

| Line | Meaning |
|---|---|
| `80` *nn* *data* | one row of dots. *nn* is the number of bytes, each written with two digits |
| `0000FF` *nn* | the row before comes *nn* times more |
| `FFFF` | end |

The highest bit of a byte is the dot on the left, and 1 is black. The first row is the **bottom** one, says datamax-dpl.

**On the label** a picture is a line in the form `1Y` *c d* `000` *row column name*. *c* and *d* enlarge it across and down: 1 to 9, then `A` to `O`. *row* and *column* have 4 digits and count from the lower left corner of the label. Lines and boxes have an `X` in place of the `Y`.

## Open questions and notes

- The manual doesn't say if a bit of 1 is black, which bit is on the left, or which row comes first. This comes from datamax-dpl. Its author tried the order of the rows on a printer, an Allegro 2. On the same printer pictures with lines `0000FF` came out wrong.
- The manual says that the printer stores BMP and PCX pictures in a packed form with the name RLE-2. It doesn't describe it.
- The first row goes to the place on the label, and the next rows above it, says the manual of Printronix. So a picture that is taken "as it is" comes out upside down.

## Sources

- Date: <http://web.archive.org/web/20050528122708id_/http://www.datamaxcorp.com:80/_assets/library/pdf/class_series_programmers_manual_c.pdf>
- [Class Series Programmer's Manual](http://web.archive.org/web/20050528122708id_/http://www.datamaxcorp.com:80/_assets/library/pdf/class_series_programmers_manual_c.pdf)
- [Programmer's Reference Manual for DGL](https://fs.tscprinters.com/en/dl/1/6573)
- [`image_records.py`](https://github.com/bitranox/datamax-dpl/blob/3b50194b58fecc50acc8106dd8d8f7b56d5e1779/src/datamax_dpl/domain/image_records.py)
