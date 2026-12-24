---
id: corel-palette
name: "Corel palette"
also_known_as: ["CPL"]
kinds: ["vector", "raster"]
extensions: ["cpl"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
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
needs: ["samples", "date", "a description from Corel"]
---

# Corel palette

A palette of CorelDRAW and Corel's other programs. There are palettes a user made and the printed colour books that came with the programs. Newer versions use XML; see [Corel XML palette](../c/corel-xml-palette.md).

## How to recognise it

The first two bytes tell the form.

| Bytes, hexadecimal | Form | Program version, by UniConvertor's source |
|---|---|---|
| CC DC | plain list | CorelDRAW 7 |
| CC BC | plain list, names in UTF-16 | found in version 12 |
| DC DC | plain list with a title | 8 to 11 |
| CD DC | with a list of parts | some palettes of version 10 |
| CD BC | with a list of parts | 12 to X4, for spot colours |
| DD DC | with a list of parts | 12 to X4, palettes of the user |
| CD DD | with a list of parts | X4, for spot colours |

Windows also has control panel parts with the ending `.cpl`. Those are programs and begin with `MZ`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/corel_cpl.py) (Python) | reads all seven forms |
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/cpl/cpl_model.py) (Python) | reads all seven forms, writes DD DC |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [corel_cpl.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/corel_cpl.py) of SwatchBooker
- [cpl_model.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/cpl/cpl_model.py) and [cpl_const.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/cpl/cpl_const.py) of UniConvertor

## Samples

None recorded yet.

## Original software

CorelDRAW, Corel PHOTO-PAINT.

## Related formats

- [Corel XML palette](../c/corel-xml-palette.md), the later form
- [CorelDRAW](../c/coreldraw.md) and [Corel Photo-Paint image](../c/corel-photo-paint-image.md), the files of the programs

## Technical specification

Numbers have the low byte first. A name has one byte with its length in characters and then the characters.

### Start

| Form | After the two bytes |
|---|---|
| DC DC | title as a name in Latin-1; 2 bytes with the number of colours; the colours |
| CC BC, CC DC | 2 bytes with the number of colours; the colours |
| the others | 4 bytes with the number of parts; for each part 4 bytes with its number and 4 with its place in the file |

### Parts

| Number | Content |
|---|---|
| 0 | title as a name; Latin-1 in CD DC, otherwise UTF-16 with the low byte first |
| 1 | 2 bytes with the type of the book |
| 2 | 2 bytes with the number of colours, then the colours |
| 3 | 2 bytes with the number of inks, then 2 bytes for each |
| 4 | 4 bytes, named "colour spaces" by UniConvertor |
| 5 | 2 bytes with the columns and 2 with the rows |

Parts 3, 4 and 5 may be missing. The number of a part says what it is, not its place in the list.

### A colour

| Size | Meaning |
|---|---|
| 4 | number of the colour; only in the long form |
| 12 | first value |
| 12 | second value; only in the long form |
| | name |
| 12 | only in CD DD: 4 bytes row, 4 bytes column, 4 bytes that UniConvertor names "version" |

The long form is used in CD BC, CD DC and CD DD if the type of the book is below 38 and not 5 or 16.

Names are in Latin-1 in DC DC and CC DC, and in CD DC except for type 16. Otherwise they are in UTF-16, low byte first.

### A value, 12 bytes

Bytes 0 and 1 give the kind, bytes 2 and 3 are not known, and the rest depends on the kind.

| Kind | Colour | Bytes from 8 on |
|---|---|---|
| 1 | spot colour, only in UniConvertor's list | |
| 2 | CMYK | four bytes in percent |
| 3, 17 | CMYK | four bytes from 0 to 255 |
| 4 | CMY | three bytes from 0 to 255 |
| 5, 21 | RGB | blue, green, red |
| 6 | HSB | 2 bytes hue in degrees, saturation and brightness from 0 to 255 |
| 7 | HLS | 2 bytes hue in degrees, lightness and saturation from 0 to 255 |
| 8 | black and white, only in UniConvertor's list | |
| 9 | gray | one byte, 255 for white |
| 11 | YIQ | Y; I and Q with 100 added, in steps of 1/128 |
| 12 | Lab | lightness from 0 to 255; a and b with a sign |
| 15 | six inks | already from byte 6 on: yellow, orange, magenta, cyan, green, black in percent |
| 18 | Lab | lightness from 0 to 255; a and b with 128 added |
| 20 | colour for all plates, only in UniConvertor's list | |

### Where the readers disagree

- **Long form.** UniConvertor uses it for every colour of CD DD, whatever the type of the book is.
- **Names in CD DC.** UniConvertor always reads them as Latin-1.
- **Kind 12.** UniConvertor reads it like kind 18, so without a sign.
- **YIQ.** UniConvertor takes I and Q as steps of 2/255 with 127.5 for zero.
- **Kind 21.** UniConvertor lists it as a spot colour, with a question mark. Kind 15 it doesn't turn into a colour.

### Empty places

A colour whose name contains `UNASSIGNED` or `NONASSIGNED` is an empty place on the page.

## Open questions and notes

- If the second value has the same kind as the first, SwatchBooker passes over it. Otherwise it keeps both.
- By the type of the book SwatchBooker also guesses which books hold spot colours and how many columns a page has.
- When it writes, UniConvertor fills bytes 2 to 7 of a value with 5, 5, 0, 0, 0, 0, or for Lab with 13 and five zeros. What they mean is not known.

## Sources

- Date: no source
- [corel_cpl.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/corel_cpl.py)
- [cpl_model.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/cpl/cpl_model.py)
- [cpl_const.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/cpl/cpl_const.py)
