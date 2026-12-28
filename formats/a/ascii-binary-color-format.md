---
id: ascii-binary-color-format
name: "ASCII and Binary Color Format"
also_known_as: ["ACF", "BCF"]
kinds: ["vector"]
extensions: ["acf", "bcf"]
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: []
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
needs: ["samples", "date", "developer", "second reader", "specification"]
---

# ASCII and Binary Color Format

A printed colour book as a text file (ACF) or in a shorter form with the same content (BCF). Each colour can have several sets of values, one for each kind of colour.

## How to recognise it

Both forms begin with letters: `ACF 1.0` or `ACF 2.1`. The binary form may also begin with `BCF 2.0`.

In the text form the third line begins with `LibraryVersion:`. In the binary form the title starts at byte 8 and is filled with zeros.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker, text](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_acf.py) (Python) | reads |
| [SwatchBooker, binary](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_bcf.py) (Python) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [adobe_acf.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_acf.py) and [adobe_bcf.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_bcf.py) of SwatchBooker
- [Help of Adobe FrameMaker 2015](https://help.adobe.com/en_US/framemaker/2015/using/using-framemaker-2015/frm_graphics_gr/Manage_color_libraries-.htm): it takes colour libraries in ACF up to version 2.1 and BCF version 2.0, and can't save BCF

## Samples

None recorded yet.

## Original software

SwatchBooker files both under Adobe, together with the formats of Photoshop. Which programs wrote them is not said there.

## Related formats

- [Adobe Color Book](../a/adobe-color-book.md), the colour books of Photoshop
- [QuarkXPress Color Library](../q/quarkxpress-color-library.md), those of QuarkXPress

## Technical specification

Text is in the Macintosh character set, Mac Roman.

### Text form

| Line | Content |
|---|---|
| 1 | `ACF 1.0` or `ACF 2.1` |
| 2 | title |
| 3 | `LibraryVersion:` |
| 4 | `Copyright:` |
| 5 | `AboutMessage:` |
| 6 | `Names:` with `Full` or `Partial` |
| 7 | `Rows:` |
| 8 | `Columns:` |
| 9 | `Entries:` with the number of colours |
| 10 | `Prefix:`, words before each name |
| 11 | `Suffix:`, words after each name |
| 12 | `Type:` with `hifi`, `Process`, `Spot` or `Mixed` |
| 13 | `Models:` with a list out of `hifi`, `Lab`, `RGB` and `CMYK` |
| 14 | `PreferredModel:` |

In 2.1 a line `Inks:` with a number follows, and then one line for each ink. In both versions the reader passes over one more line before the colours.

A colour has one line for each entry of `Models:`, in that order, with the values parted by blanks. RGB runs from 0 to 65535. In a book of type `Mixed` a line follows that says whether it is a spot colour. The last line is the name.

### Binary form

Numbers have two bytes, the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | version, as letters |
| 8 | 32 | title |
| 40 | 8 | version of the book |
| 48 | 32 | copyright |
| 80 | 512 | text about the book |
| 592 | 2 | form of the names |
| 594 | 4 | columns and rows; which is first is not certain |
| 598 | 2 | number of colours |
| 600 | 12 | words before each name |
| 612 | 4 | words after each name |
| 616 | 2 | type; 8 and 16 mean books with other inks |
| 618 | 6 | whether there are XYZ, CMYK and RGB values, 1 for yes |
| 624 | 2 | preferred kind: 1 RGB, 2 CMYK, 8 other inks, 16 mixed |

The two newer versions go on with more fields.

| Size | Meaning |
|---|---|
| 2 | 1 if 100 more bytes of text about the book follow here |
| 2 | 1 if there is a list of inks |
| 2 | number of inks |
| 2 | 1 if the first values of a colour are Lab and not XYZ |
| 24 | not known |
| 54 for each ink | two texts of 10 bytes, a number, a text of 32 bytes |

### A colour of the binary form

| Size | Meaning |
|---|---|
| 6 | X, Y, Z from 0 to 65535 for 0 to 100; or L, a, b with a sign |
| 8 | cyan, magenta, yellow, black from 0 to 65535 |
| 6 | red, green, blue from 0 to 65535 |
| 34 | newer versions with type 8 or 16 only: number of inks, then 8 places of 4 bytes with the number of the ink and its amount |
| 2 | 1 for a spot colour |
| 2 | newer versions with type 8 or 16 only: preferred kind |
| 32 | name |

Places for values that the head doesn't announce are there but are passed over. An entry without a name and with only zeros is an empty place on the page.

## Open questions and notes

- SwatchBooker calls the value of `Rows:` its number of columns and the value of `Columns:` its number of rows. In the binary form it reads columns first. So the binary form probably has the rows first.
- The reader unpacks an ink as 10, 10, 2 and 32 bytes, which makes 54. No file was opened to see if that is right.
- A second reader was not looked for in the code of other projects.
- Still to find: the length of an ink entry

## Sources

- Date: no source
- [adobe_acf.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_acf.py)
- [adobe_bcf.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_bcf.py)
