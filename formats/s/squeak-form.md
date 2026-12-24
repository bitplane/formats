---
id: squeak-form
name: "Squeak Form file"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Squeak", "Pharo"]
developers: []
first_released: "1996"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# Squeak Form file

A picture saved by Squeak or Pharo, two versions of the Smalltalk programming system. Smalltalk calls a picture in memory a Form, and this file is a Form written to disk.

## How to recognise it

The first byte is 2, or 1 in the older kind. There is no longer signature.

## Versions and variants

| First byte | Meaning |
|---|---|
| 1 | older kind |
| 2 | newer kind, described below |

## What opens it

| Program | What it does |
|---|---|
| Squeak and Pharo (open source) | read and write the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pharo: Form.class.st](https://github.com/pharo-project/pharo/blob/Pharo12/src/Graphics-Display%20Objects/Form.class.st) and [Bitmap.class.st](https://github.com/pharo-project/pharo/blob/Pharo12/src/Graphics-Primitives/Bitmap.class.st): the source, which is the best description
- [Squeak wiki, page 1165](https://wiki.squeak.org/squeak/1165)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

None known.

## Technical specification

From Pharo's source. The high byte comes first.

| Size | What it is |
|---|---|
| 1 | 2 |
| 1 | bits per pixel: 1, 2, 4, 8, 16 or 32 |
| 2 | width |
| 2 | height |
| 2 | horizontal offset; negative numbers have 65536 added |
| 2 | vertical offset, the same way |

Then come the pixels, as 32-bit words. If the next byte is 128, they are packed. If not, a 32-bit number gives the count of words, which follow as they are. A count of zero or less means an older packing.

Packed pixels begin with the length of the packed data and the number of words after unpacking. Then come pairs: a number, and the data for it. The run length counts words. The number is four times the run length, plus a code:

| Code | Data |
|---|---|
| 0 | none: these words are skipped |
| 1 | one byte, which fills every byte of the words |
| 2 | one word, repeated |
| 3 | the words themselves |

Numbers from 0 to 223 take one byte. A first byte from 224 to 254 means (byte − 224) × 256 plus the next byte. A first byte of 255 means that the number is in the next four bytes. The length of the packed data and the number of words are written in the same way.

Rows go from top to bottom, and each is filled up to whole words. The highest bits of a word are the left pixel.

## Open questions and notes

- Squeak's `.image` file is a copy of the whole running system, not a picture.

## Sources

- Date, the year Squeak came out: <https://en.wikipedia.org/wiki/Squeak_(programming_language)>
- [Pharo: Form.class.st](https://github.com/pharo-project/pharo/blob/Pharo12/src/Graphics-Display%20Objects/Form.class.st)
- [Pharo: Bitmap.class.st](https://github.com/pharo-project/pharo/blob/Pharo12/src/Graphics-Primitives/Bitmap.class.st)
- <https://wiki.squeak.org/squeak/1165>
- [Squeak developers' list, April 2002](https://lists.squeakfoundation.org/pipermail/squeak-dev/2002-April/038622.html)
