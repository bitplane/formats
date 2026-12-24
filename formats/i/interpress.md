---
id: interpress
name: "Interpress"
also_known_as: ["IP", "Interpress master"]
kinds: ["document, catalogue or container"]
extensions: ["ip", "interpress", "ip2"]
mime_types: []
platforms: ["Xerox printers and workstations", "Unix"]
developers: ["Xerox"]
first_released: "<=1983"
date_basis: "sourced limit: the year of the maker's introduction"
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

# Interpress

Xerox's language for describing printed pages with text, line drawings and pictures. It works with a stack, like PostScript, but its files are binary. Two of its makers left Xerox to found Adobe, where they made PostScript.

## How to recognise it

The text `Interpress/Xerox/`, a version number such as `2.1` or `3.0`, and a space.

## Versions and variants

| Version | Source |
|---|---|
| 2.1 | standard of April 1984 |
| 3.0 | an example in Wikipedia's article |

Printers could support a part only. Wikipedia names three sets of features: Commercial, Publication and Professional Graphics.

## What opens it

| Program | What it does |
|---|---|
| [dipress](https://github.com/sergev/4.4BSD-Lite2/blob/50587b00e922225c62f1706266587f435898126d/usr/src/contrib/dipress/README) (Unix, C) | tools that write Interpress and turn it into readable text (`iptotext`). They came with 4.4BSD |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Interpress Electronic Printing Standard, version 2.1](https://bitsavers.org/pdf/xerox/interpress/610P72582_XSIS_048404_Interpress_Electronic_Printing_Standard_V2.1_198404.pdf), Xerox, April 1984
- [Introduction to Interpress](https://bitsavers.org/pdf/xerox/interpress/XSIG_038306_Introduction_to_Interpress_Jun1983.pdf), Xerox, June 1983
- [dipress: `iptokens.h`](https://github.com/sergev/4.4BSD-Lite2/blob/50587b00e922225c62f1706266587f435898126d/usr/src/contrib/dipress/include/iptokens.h), the numbers of all operators

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PostScript](../p/postscript.md): Adobe's language, from some of the same people

## Technical specification

From the standard of version 2.1, checked against dipress. In numbers of several bytes the high byte comes first.

**File.** The header text ends with a space. The rest is a row of tokens. A master is `BEGIN`, a preamble in `{ }`, one `{ }` for each page, and `END`. The preamble sets what all pages share, such as fonts.

**Tokens.** The first bits of a token give its kind.

| First byte | Token |
|---|---|
| `00` to `7F` | short number: two bytes. The value is their number less 4000, so −4000 to 28767 |
| `80` to `9F` | operator 0 to 31, in the low five bits |
| `A0` to `BF` | operator 0 to 8191: the low five bits, then one more byte |
| `C0` to `DF` | data. The low five bits are the type. One byte of length follows, then the data |
| `E0` to `FF` | the same with a length of three bytes |

The length counts the data only.

| Type | Data |
|---|---|
| 1 | string: characters. The byte `FF` and one more byte change the high byte of the characters after it. `FF FF 00` starts characters of two bytes |
| 2 | integer with sign, in as many bytes as the length says |
| 4 | rational number: numerator and denominator, half of the bytes each |
| 5 | identifier |
| 6 | comment |
| 7 | more data for the token before |
| 8 | large vector: the first byte is the number of bytes in each element |
| 9 | packed pixels |
| 10 | compressed pixels |
| 11 | name of a file to insert |
| 12 | adaptive pixels |

dipress also has type 3, a master to insert, and type 13, pixels packed as in fax group 4.

**Some operators.**

| Number | Name | Number | Name |
|---|---|---|---|
| 102 | `BEGIN` | 22 | `SHOW`: print text |
| 103 | `END` | 23 | `LINETO` |
| 105 | `PAGEINSTRUCTIONS` | 24 | `MASKSTROKE`: draw a line |
| 106 | `{` | 25 | `MOVETO` |
| 107 | `}` | 409 | `MASKFILL`: fill a shape |
| 10 | `SETXY` | 410 | `MASKRECTANGLE` |
| 147 | `FINDFONT` | 450 | `MAKEPIXELARRAY` |
| 149 | `FINDDECOMPRESSOR` | 452 | `MASKPIXEL`: paint with a picture |

**Pictures.** `MAKEPIXELARRAY` takes from the stack: number of pixels in x, number in y, samples per pixel, highest sample value, whether samples are interleaved, a transformation, and the samples. The first line of samples has x = 0, with y going up from 0. The transformation turns the picture upright, with its lower left corner at 0, 0. The unit of length is the metre.

## Open questions and notes

- The standard only suggests `Interpress` or `IP` as the ending. `.ip2` is from TrID.
- How packed, compressed and adaptive pixels are coded is not in the text above.

## Sources

- [Interpress Electronic Printing Standard, version 2.1](https://bitsavers.org/pdf/xerox/interpress/610P72582_XSIS_048404_Interpress_Electronic_Printing_Standard_V2.1_198404.pdf)
- Date limit: [Introduction to Interpress](https://bitsavers.org/pdf/xerox/interpress/XSIG_038306_Introduction_to_Interpress_Jun1983.pdf), June 1983
- History, and version 3.0: [Wikipedia, Interpress](https://en.wikipedia.org/wiki/Interpress)
- [dipress: `iptokens.h`](https://github.com/sergev/4.4BSD-Lite2/blob/50587b00e922225c62f1706266587f435898126d/usr/src/contrib/dipress/include/iptokens.h)
- `.ip2`: [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
