---
id: mapletown-network
name: "Mapletown Network"
also_known_as: ["ML1", "NL3"]
kinds: ["raster"]
extensions: ["ml1", "mx1", "nl3"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["NOZOMU"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Mapletown Network"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mapletownNetwork"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Mapletown Network

Pictures from Mapletown Network, a Japanese online message board. They were posted there as text or as files, and seen on NEC PC-98 computers. There are several kinds: NL3 is an early one with 160×100 pixels, and ML1 allows other sizes.

## How to recognise it

| Extension | Begins with |
|---|---|
| `.ml1` | `100`, then `1A` |
| `.mx1` | `@@@` and a space |
| `.nl3` | `20 20 78 25` |

Names other tools give it: `Mapletown Network bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| NL1, "SHINOBU LOADER", NL2 | not found | Other kinds seen on the board | [emk.name](https://emk.name/2015/04/ml1.html) |
| NL3 | not found | 160×100 pixels, 64 colours | [RECOIL](https://github.com/pfusik/recoil) |
| ML1 | not found | Up to 128 colours. MX1 is the same data written as text, and can hold several pictures | [RECOIL](https://github.com/pfusik/recoil) |

## What opens it

| Program | What it does |
|---|---|
| [HTML5 ML1 viewer](https://emk.name/2015/04/ml1.html) (web page, in Japanese) | shows ML1, MX1 and NL3; its bookmark version also NL1, SHINOBU LOADER and NL2 |
| RECOIL | decodes ML1, MX1 and NL3 |
| [PictureFan](https://iooiau.net/picturefan/help/formats.html) (Windows, in Japanese) | reads ML1 and NL3; doesn't write them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [HTML5 ML1 viewer](https://emk.name/2015/04/ml1.html): has technical notes, in Japanese
- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html): names the author of ML1 and NL3, with the sizes and colours it reads, in Japanese

## Samples

- [dexvert samples: mapletownNetwork](https://sembiance.com/fileFormatSamples/image/mapletownNetwork/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

Colours come from a set of 729: the number is 81 × red + 9 × green + blue, each from 0 to 8, where 8 is the brightest.

**ML1** is a stream of bits, highest first. Numbers have the high bit first.

| Offset | Size | Field |
| ---: | ---: | --- |
| 0 | 4 | `100`, `1A` |
| 4 | 6 | skipped |
| 10 | 8 | left, top, right and bottom, 2 bytes each; the last column and row are part of the picture, so the width is right − left + 1 |
| 18 | 78 | skipped |
| 96 | | from here on, bits |

- **Mode**: 2 bits. Modes 1 and 2 are followed by 7 bits with the number of the last colour. In mode 0 it is 127.
- **Colours**: one for each number from 0 to the last. In modes 1 and 2 an entry starts with 7 bits, then come 10 bits for the colour. In mode 1 the 7 bits are the number that the colour gets. In mode 2 RECOIL ignores them and numbers the colours in order.
- **Lengths**: n bits of 1 and a 0, then a number v of n + 1 bits. The length is v + 2^(n+1) − 1, so at least 1.

The pixels are stored as chains, as in [PIC](../p/pic-yanagisawa.md) pictures. At the first pixel, and then at each colour change, there is:

1. a length: the distance to the next change, counted in pixels from this one, row by row
2. the new colour: 7 bits, or in mode 2 a length minus 1
3. a bit: 1 if the edge runs on through the rows below. Then for every row: `0` straight down, `100` one to the right, `101` one to the left, `1110` two to the right, `1111` two to the left, `110` end. The pixel reached gets the colour.

Pixels between two changes take the colour of the pixel before them. Where a chain from above has left a colour, that colour takes over. After the last pixel comes one more length: the number of pixels plus 1.

**MX1** starts each picture after a line that begins with `@@@ ` and ends with `lines) @@@`. The ML1 data follows as text with 7 bits per character, highest first. The values 0 to 127 are the characters from `!` to `~` without `"`, `'`, `,`, `@`, `\` and `` ` ``, then the bytes A1 to C8. Line ends and spaces are skipped. The bytes from A0 up can also be written as half-width katakana in UTF-8. RECOIL joins 4 or 16 pictures of the same size to a square, and puts others below each other.

**NL3** is text too. The characters `20` to `7E` stand for 0 to 94, and A0 to DF for 95 to 158. RECOIL also takes FD as 159 and FE as 160, but says this wasn't tested. Line ends are skipped, spaces are not. First come 64 colours of two characters, the first plus 128 times the second. Then come 160×100 pixels, column by column, each column from top to bottom. A value below 64 is one pixel. A value from 64 to 127 is a run: the colour is the value minus 64, and the next value plus 2 is the count.

## Open questions and notes

- PictureFan's help names NOZOMU as the author of ML1 and NL3. It calls NL3 "NLOADER3", version 1.2.
- An older kind of NL3 can have the byte 7F in its data. PictureFan doesn't read it, says its help. RECOIL's reader takes the characters 20 to 7E and A0 to DF, and FD and FE, so it stops at a 7F too.
- PictureFan reads ML1 only with 160×100 pixels. RECOIL's reader takes the size from the header.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mapletown_Network), CC0
- [recoil: `recoil.fu` line 9733](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9733)
- <https://emk.name/2015/04/ml1.html>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html)
