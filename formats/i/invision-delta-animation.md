---
id: invision-delta-animation
name: "Invision Elite animation"
also_known_as: ["Invision delta animation", "A01"]
kinds: ["animation", "raster"]
extensions: ["a01", "r01", "bru", "fnr", "cnf"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Power Thought Software", "DMC Publishing"]
first_released: "<=1992"
date_basis: "sourced limit: the year given for the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# Invision Elite animation

Films of Invision Elite, a paint and animation program in black and white for the Atari ST. A film keeps its first picture whole, and after that only what changes. The program's single pictures, brushes and picture fonts are described here too.

## How to recognise it

- **Film, `.a01`:** the text `INVISION DELTA ANIMATION`
- **Brushes, `.bru`:** the text `INVISION BRUSHES 1.0`
- **Settings, `.cnf`:** the text `INVISION CONFIGURATIO`, by TrID's list
- **Picture, `.r01`, and font, `.fnr`:** no mark. They start with their width and height

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Invision Elite (Atari ST, closed) | the program itself |

## Documentation

No description by the maker was found.

- [Readme of the demo](http://cd.textfiles.com/crawlycrypt2/crm_demo/inv_demo/readme.txt): what the program can do
- TrID's definitions of [the film](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/a01-invision.trid.xml), [the brushes](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bru-invision.trid.xml) and [the settings](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cnf-invision.trid.xml)

## Samples

- [Folder of the demo](http://cd.textfiles.com/crawlycrypt2/crm_demo/inv_demo/) on the CD Crawly Crypt 2: two films, four sets of brushes, many pictures and some fonts

## Original software

- [Demo of Invision Elite](http://cd.textfiles.com/crawlycrypt2/crm_demo/inv_demo/), `invidemo.prg` in the same folder
- [Invision Elite at Atarimania](https://www.atarimania.com/utility-atari-st-invision-elite_22835.html) (1992), version 1.13
- [Invision Elite at Atari Up To Date](https://atariuptodate.de/en/663/invision-elite), which gives version 2.0

The program was not run for this page.

## Related formats

- [DEGAS Elite brush](../d/degas-elite-brush.md): brushes of another paint program for the Atari ST

## Technical specification

No description was found. This was worked out from the files of the demo. Both films unpack to their last byte, and their pictures look right. Numbers have the high byte first. A set bit is black, and the first pixel is in the highest bit.

**Film**

| Offset | Type | Meaning |
|---|---|---|
| 0 | 24 bytes | `INVISION DELTA ANIMATION` |
| 24 | u16 | 1, not known |
| 26 | u16 | number of pictures, 35 in both samples |
| 28 | u16 | width, 352 |
| 30 | u16 | height, 200 |
| 32 | 3 × u16 | 1, 2 and a number that wasn't worked out |
| 38 | | the first picture, not packed: width / 8 bytes for each row |

Then come the changes for each further picture, until the number of pictures is reached. They run over the picture's bytes from top left:

| Byte | Meaning |
|---|---|
| `00` to `7F` | go on by that many bytes without a change |
| `80` to `FF` | take the lower 7 bits as a number n. The next n bytes are combined by XOR with the bytes of the picture |

The changes of one picture end when they have reached the end of the picture. If nothing changes in 352 × 200 pixels, there are 69 bytes `7E` and one `6A`.

**Picture, `.r01`:** u16 width, u16 height, then the rows without packing. Each row is filled up to a whole number of 16 bits. This was checked with two files, 382 × 140 and 544 × 32.

**Font, `.fnr`:** starts like a picture, with all letters in one row. In the one sample it is 765 × 32. After it come some numbers, the name `System Font` and a table with 6 bytes for each letter: the letter and its first and last column.

**Brushes, `.bru`:** the text with a zero byte, 7 as a byte, and then 2,048 bytes of patterns. How they are divided wasn't worked out.

## Open questions and notes

- The numbers at 24, 32 and 36 of a film
- The rest of the font file and the size of a brush
- Pictures wider than one screen, and films in other sizes

## Sources

- [Invision Elite at Atarimania](https://www.atarimania.com/utility-atari-st-invision-elite_22835.html)
- [Invision Elite at Atari Up To Date](https://atariuptodate.de/en/663/invision-elite)
- [Folder of the demo](http://cd.textfiles.com/crawlycrypt2/crm_demo/inv_demo/)
- [Readme of the demo](http://cd.textfiles.com/crawlycrypt2/crm_demo/inv_demo/readme.txt)
- [TrID's definition of the film](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/a01-invision.trid.xml)
- [TrID's definition of the brushes](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bru-invision.trid.xml)
- [TrID's definition of the settings](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cnf-invision.trid.xml)
