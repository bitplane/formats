---
id: iff-ssa
name: "IFF-SSA"
also_known_as: ["ClariSSA", "Super Smooth Animation"]
kinds: ["animation"]
extensions: ["anim", "ssa", "ssad"]
mime_types: []
platforms: ["Amiga"]
developers: ["proDAD"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "IFF-SSA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# IFF-SSA

IFF-SSA is an animated graphics format that was used on Amiga computers. Created by ProDad's ClariSSA program. SSA stands for Super Smooth Animation.

## How to recognise it

The file starts with `FORM`, a size of 4 bytes, and `SSA `, `SSA5` or `SSAd`.

## Versions and variants

| Name at offset 8 | What is known |
|---|---|
| `SSA ` | the kind described below. With a block `MDHD` in place of `ANIM` it is a project file that names other animations |
| `SSA5` | read in the same way by the program below |
| `SSAd` | known by name only, no reader |

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts it. Its list of formats says that pictures with HAM6 aren't always right yet |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

The wiki says that no known modern player or converter exists. The program above is one.

## Documentation

- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=Adorage_ClariSSA) of the blocks and both ways of packing
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/ssa.rs`: a reader

## Samples

- a folder iffSSA is on the dexvert sample site

## Original software

An archive.org search for ClariSSA found no copy.

## Related formats

- [Adorage animation (FEE)](../a/adorage-ssa.md): the earlier kind by the same maker

## Technical specification

Numbers have the high byte first. The file is an IFF file: blocks with a name of 4 letters, a size of 4 bytes and the data, filled up to an even size. After the block `ANIM` comes a `FORM` with the name `DLTA` for each frame.

**ANIM**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | unknown |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | number of planes: 1 to 6 or 8 |
| 14 | 4 | screen mode of the Amiga |
| 18 | 8 | unknown |

In the screen mode 0x4 means interlaced, 0x80 a half-bright picture and 0x800 HAM. The reader takes a frame for 2/25 of a second if the bits 0x21000 (PAL) are set, otherwise for 1/15.

**Blocks in DLTA**

| Name | Data |
|---|---|
| `DSCR` | way of packing (1 byte): 1 is called SSA, 3 RLE. Then a byte for the palettes: 1, 2, 3 or 33 |
| `COST` | palettes |
| `BEST` | codes |
| `DAST` | words of 2 bytes that the codes use |

**COST.** A byte for the first colour, a byte with the number of colours less 1, then 6 bytes for each colour: its number (2 bytes), a 0, red, green and blue. With 2 in `DSCR` this is the second palette, with 3 the first palette and then, in the same form, the second. Otherwise it is the first. In interlaced pictures the second palette is for the rows 1, 3, 5 and so on.

**Picture.** The codes go through the planes one after another, the lowest bit first. The changes are made in the last frame. A word is 16 pixels, and the highest bit is the left one. Words go from left to right, and the first row is the top one. A plane can end early, and the rest of it stays as it was. In the tables n is the byte after the code in `BEST`.

**Way 1, SSA**

| Code | Meaning |
|---|---|
| 0x00 | end of the plane |
| 0x02 | skip, n tells how far, see the notes |
| 0x04 | skip, a word of `DAST` tells how far |
| 0x06, 0x08 | copy 2n + 2 or 2n + 3 words of `DAST` |
| 0x0A, 0x0C | write one word of `DAST` 2n + 2 or 2n + 3 times |
| 0x0E–0x1C | copy 1 to 8 words |
| 0x1E–0x2A | write one word 2 to 8 times |
| 0x2C–0x3A | skip 1 to 8 words |
| 0x3C–0x9C | skip n **bytes**, then copy 1 to 49 words |
| 0x9E–0xDC | skip n bytes, then write one word 1 to 32 times |

All codes are even, so a step of 2 in the code is one more word.

**Way 3, RLE**

| Code | Meaning |
|---|---|
| 0x00 | a word of `DAST` tells how many bytes to skip. 0 is the end of the plane |
| 0x01–0x7F | skip n bytes, then copy this many words |
| 0x80–0xFF | skip n bytes, then a run, see the notes |

If a plane is filled to its end, the code for the end may still follow.

## Open questions and notes

- **Codes 0x02 and 0x04 of way 1.** By the description they skip n + 1 (or the number in `DAST` + 1) units of 4 bytes. The reader skips n words of 2 bytes, without adding 1.
- **Runs of way 3.** By the description one word is written 256 − code times, and only the codes up to 0x3F and from 0xF0 on exist. The reader takes two words and writes them in turn, (256 − code) / 2 times each.
- In way 3 the reader passes over the first byte of `BEST`. The description doesn't mention such a byte.
- The description and the reader are by the same person.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IFF-SSA), CC0
- <https://wiki.multimedia.cx/index.php?title=Adorage_ClariSSA>
- <https://nihav.org/na_eofdec-0.1.5.tar.bz2>
