---
id: scratch-1-project-and-sprite
name: "Scratch 1 project and sprite"
also_known_as: ["Scratch 1.4 project", "BYOB sprite", "Scratch object table"]
kinds: ["raster image", "animation"]
extensions: ["sb", "sprite"]
mime_types: []
platforms: []
developers: []
first_released: "2007"
date_basis: "sourced: Scratch 1.0, Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "platform", "developer"]
---

# Scratch 1 project and sprite

The files of Scratch 1, a programming language for children. A project (`.sb`) or a single figure (`.sprite`) holds pictures, sounds and scripts together. Each picture is a bitmap of the Squeak system, in which Scratch 1 was written, or a JPEG file. BYOB, a changed Scratch, uses the same structure.

## How to recognise it

- A project starts with `ScratchV02`, or `ScratchV01` in version 1.2 and before. BYOB writes `BloxExp01`.
- A sprite starts at once with an object table: `ObjS`, a byte of 1, `Stch`, a byte of 1.

## Versions and variants

- **`.sb`:** a small table with the author, notes and a small picture of the project, then a table with the project
- **`.sprite`:** only one table. It holds a stage with the figure in it, not only the figure
- Scratch 2 (`.sb2`) and Scratch 3 (`.sb3`) use other formats.

## What opens it

| Program | What it does |
|---|---|
| [scratch-sb1-converter](https://github.com/scratchfoundation/scratch-sb1-converter/blob/d8be8d7625b23f854847852fd5bfca08033bb396/src/sb1-file.js) | the Scratch project's own converter to the format of Scratch 2, a JavaScript library |
| [kurt](https://github.com/tjvr/kurt/blob/fcccd80cae11dc233f6dd02b40ec9a388c62f259/kurt/scratch14/fixed_objects.py) | Python library that reads and writes projects; pictures with 16 bits per pixel are missing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scratch Wiki: Scratch File Format (1.4)](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4)), with pages on the [object table](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4)/Object_Table), the [project file](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4)/Project_File), the [sprite file](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4)/Sprite_File) and the [classes](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4)/User-class_Objects)
- [squeak-image.js](https://github.com/scratchfoundation/scratch-sb1-converter/blob/d8be8d7625b23f854847852fd5bfca08033bb396/src/coders/squeak-image.js), the picture decoder of the Scratch project's converter
- [fixed_objects.py](https://github.com/tjvr/kurt/blob/fcccd80cae11dc233f6dd02b40ec9a388c62f259/kurt/scratch14/fixed_objects.py), [inline_objects.py](https://github.com/tjvr/kurt/blob/fcccd80cae11dc233f6dd02b40ec9a388c62f259/kurt/scratch14/inline_objects.py) and [objtable.py](https://github.com/tjvr/kurt/blob/fcccd80cae11dc233f6dd02b40ec9a388c62f259/kurt/scratch14/objtable.py) of kurt

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Squeak Form file](../s/squeak-form.md): the same kind of picture, with the same packing, in a file of its own

## Technical specification

Numbers have the high byte first.

**Project:** `ScratchV02`, size of the first table (4 bytes), the first table, the second table. The first table is a dictionary with the keys `thumbnail`, `author`, `comment`, `history` and `scratch-version`. The second starts with the stage.

**Object table:** the 10 bytes of the start, the number of objects (4 bytes), then the objects. Objects point to each other by their number in the table, counted from 1.

**Values inside objects.** A byte gives the type:

| Type | Then |
|---|---|
| 1, 2, 3 | nothing: no value, true, false |
| 4 | number, 4 bytes, signed |
| 5 | number, 2 bytes, signed |
| 6, 7 | big positive or negative number: length (2 bytes), then its bytes, the lowest first |
| 8 | floating point number, 8 bytes |
| 99 | number of another object, 3 bytes |

**Objects.** A byte gives the class. Those needed for a picture:

| Class | Content |
|---|---|
| 11 | bytes: length (4), then the bytes. A packed bitmap or a JPEG file |
| 13 | bitmap that isn't packed: number of 32-bit words (4), then the words |
| 20 | list: number of values (4), then the values |
| 30 | colour: 4 bytes, from the top 2 unused bits, then 10 bits each for red, green and blue |
| 31 | the same, then 1 byte for opacity |
| 34 | picture: five values, for width, height, bits per pixel, an offset, and the bitmap (class 11 or 13) |
| 35 | the same with a sixth value, the list of colours |
| 162 | costume or background, see below |

Classes from 100 on start with a version byte and a byte with the number of values. A costume (162) has six:

| Value | Content |
|---|---|
| 1 | name |
| 2 | picture (class 34 or 35) |
| 3 | the point around which it turns |
| 4 | text on the picture |
| 5 | JPEG file |
| 6 | a second picture, with the text drawn on it |

The converter takes the sixth if there is one, then the JPEG file, then the second.

**Bitmap.** Rows go from the top, each filled up to a whole number of 32-bit words. The first pixel is in the highest bits of a word.

| Bits per pixel | Meaning |
|---|---|
| 1, 2, 4, 8 | number in the list of colours, or in Squeak's own list if the picture has none |
| 16 | 1 bit unused, then 5 bits each for red, green and blue; 0 is see-through |
| 32 | 8 bits unused or for opacity, then red, green, blue |

In 32-bit pictures the converter treats 0 as see-through and every other value as solid, whatever its top byte says. Kurt takes the opacity from the top byte, but counts a top byte of 0 as solid if the colour isn't black.

Squeak's own list of colours starts with white (or see-through), black, white, grey, red, green, blue, cyan, yellow and magenta. After 30 greys comes a cube of 6 × 6 × 6 colours from 40 on, where green changes fastest, then blue, then red. In 1-bit pictures, 0 is white and 1 is black.

**Packed bitmap.** Numbers in it are written in a short form: a first byte up to 223 is the number itself; from 224 to 254 it is (byte - 224) × 256 + the next byte; after 255 the number follows in 4 bytes. The data starts with the number of words in the bitmap. Then come runs until all words are there. Each run starts with a number: its lowest two bits are the kind, the rest is the length *n* in words.

| Kind | Then | Result |
|---|---|---|
| 0 | nothing | *n* words left out; both readers fill them with 0 |
| 1 | 1 byte | *n* words with this byte in all four places |
| 2 | 4 bytes | *n* times this word |
| 3 | *n* × 4 bytes | *n* words as they are |

## Open questions and notes

None recorded yet.

## Sources

- Date and endings: [Wikipedia: Scratch](https://en.wikipedia.org/wiki/Scratch_(programming_language))
- BYOB as a changed Scratch: [Wikipedia: Snap!](https://en.wikipedia.org/wiki/Snap!_(programming_language))
- [Scratch Wiki: Scratch File Format (1.4)](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4))
- [object table](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4)/Object_Table)
- [project file](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4)/Project_File)
- [sprite file](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4)/Sprite_File)
- [classes](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(1.4)/User-class_Objects)
- [squeak-image.js](https://github.com/scratchfoundation/scratch-sb1-converter/blob/d8be8d7625b23f854847852fd5bfca08033bb396/src/coders/squeak-image.js)
- [fixed_objects.py](https://github.com/tjvr/kurt/blob/fcccd80cae11dc233f6dd02b40ec9a388c62f259/kurt/scratch14/fixed_objects.py)
- [inline_objects.py](https://github.com/tjvr/kurt/blob/fcccd80cae11dc233f6dd02b40ec9a388c62f259/kurt/scratch14/inline_objects.py)
- [objtable.py](https://github.com/tjvr/kurt/blob/fcccd80cae11dc233f6dd02b40ec9a388c62f259/kurt/scratch14/objtable.py)
