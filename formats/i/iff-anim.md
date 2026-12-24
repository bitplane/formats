---
id: iff-anim
name: "IFF ANIM"
also_known_as: []
kinds: ["animation"]
extensions: ["anim"]
mime_types: []
platforms: ["Amiga"]
developers: ["Sparta Inc."]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iffANIM"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# IFF ANIM

ANIM is the usual format for animations on the Amiga. It stores the first picture in full and then only what changes. Gary Bonham made it at Sparta Inc. in 1988.

## How to recognise it

Files begin with `FORM`, with `ANIMFORM` at offset 8 (TrID).

Names other tools give it: `IFF ANIM`, `deark: anim (IFF-ANIM)`.

## Versions and variants

Each picture says how its changes are stored:

| Method | What it is | Source |
|---|---|---|
| 0 | full picture | Wikipedia |
| 1 | XOR | Wikipedia |
| 2, 3, 4 | long, short and general delta | Wikipedia |
| 5 | byte vertical delta, the most common | Wikipedia |
| 6 | like 5, for 3D pictures; by Cryogenic Software | Wikipedia, [AmigaOS wiki](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations) |
| 7 | like 5, with larger units; by Wolfgang Hofer, July 1992 | Wikipedia, [AmigaOS wiki](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations) |
| 8 | the same idea, in a layout closer to 5; by Joe Porkka, January 1992 | Wikipedia, [AmigaOS wiki](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations) |
| J | Eric Graham's method for Sculpt 3D | Wikipedia |

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | unpacks methods 0, 3, 5, 7, 8 and J, and three more with the numbers 100, 101 and 108 |
| deark | recognises the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ANIM IFF CEL Animations](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations), AmigaOS wiki: the specification by Sparta and Aegis, with the later papers on methods 6, 7 and 8 and on the brushes of DeluxePaint III
- [Wikipedia: ANIM](https://en.wikipedia.org/wiki/ANIM)

## Samples

None recorded yet.

## Original software

- Videoscape and Video Titler, by Aegis Development, for the Amiga: the first programs to use it (Wikipedia)

## Related formats

- [ILBM](../i/ilbm.md): the picture format inside
- [AnimBrush](../a/animbrush.md): DeluxePaint's animated brushes, a kind of ANIM

## Technical specification

From the specification on the AmigaOS wiki. An IFF file of type `ANIM` with one [ILBM](../i/ilbm.md) form for each picture. Numbers have the high byte first.

The first form is a normal picture with `BMHD`, `CMAP` and `BODY`. It may have an `ANHD` for its timing. With methods 7 and 8 it can have a `DLTA` in place of the `BODY`, which then holds the changes from an all-zero screen. Each later form has an `ANHD` and a `DLTA` (a `BODY` with method 1), and may have a new `CMAP`, which stays in force until the next one. The size and the screen mode are assumed to stay the same.

The changes normally apply to the picture two before, because a player draws in two buffers in turn. The second picture is made from the first. For an endless loop, the last two pictures are the same as the first two, and the player goes on from the third.

**`ANHD`, 40 bytes:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | method |
| 1 | 1 | bit planes that have data (method 1 only) |
| 2 | 8 | width, height, x and y of the changed part (method 1 only) |
| 10 | 4 | time since the first picture; not used |
| 14 | 4 | time since the picture before, in 1/60 second |
| 18 | 1 | how many pictures back the changes apply to; 0 means 2 |
| 19 | 1 | not used |
| 20 | 4 | option bits |
| 24 | 16 | not used |

Option bits, for method 4: bit 0 long words instead of words, 1 XOR, 2 one list for all planes, 3 runs are packed, 4 vertical, 5 long offsets. Methods 7 and 8 use only bit 0.

**Method 1:** the `BODY` is the XOR of the two pictures, packed like a normal one.

**`DLTA`:** starts with 4-byte offsets, one for each bit plane: 8 of them for methods 2 and 3, and 16 for the others. For methods 2, 3 and 5, an offset of 0 means that the plane has no changes. Methods 5, 6 and 8 use only the first 8.

**Methods 2 and 3:** a list of 2-byte steps through the plane, counted in long words (2) or words (3). After a positive step comes one new value. A negative step is −(step + 2); after it come a count and that many values in a row. `FFFF` ends the list. The next step counts from the last place that was set by a single value. The specification doesn't say where it counts from after several values.

For method 3, FFmpeg puts the first of several values one word further, at −(step + 1) words from the last place, and then counts on from the last of them.

**Method 4:** the second 8 offsets point to lists of pairs, a position and a count, ended by `FFFF`. A position counts words or long words from the start of the plane, and both have 2 bytes; bit 5 presumably makes the positions 4 bytes long. The values are in a list of their own. With runs packed (bit 3), a positive count takes that many values and a negative one repeats a single value.

**Method 5:** each plane is split into columns one byte wide, from top to bottom. A column starts with the number of its commands, which can be 0.

| Command byte | Meaning |
|---|---|
| 1 to 127 | skip that many rows |
| 128 and up | the low 7 bits are a count; that many bytes follow |
| 0 | a count and a value follow; repeat the value |

**Method 6:** the same data as 5, but the changes apply to the picture four before. The second, third and fourth pictures are made from the first. Left and right views take turns.

**Method 7:** the commands of 5, on columns one word or long word wide. The values are apart from the commands: the first 8 offsets point to the commands and the second 8 to the values. With long words, FFmpeg treats a last column that is only one word wide specially: each value still takes 4 bytes in the list, and only the first 2 are used.

**Method 8:** as 5, but commands, counts and values are all words or long words. With long words, a last column that is only one word wide is stored in words. FFmpeg reads the number of commands and the commands of that column as long words all the same, and only the values and the counts of repeats as words. That looks like a slip.

**Method J:** the specification doesn't describe it; this is how FFmpeg reads it. There are no offsets at the start. The data is a row of blocks of 2-byte numbers, each beginning with its kind; 0 ends the data.

| Kind | Numbers that follow | Then for each group |
|---|---|---|
| 1 | XOR, rows, groups | a place (2 bytes), then for each row one byte for each plane |
| 2 | XOR, rows, bytes, groups | a place (2 bytes), then for each row and each plane that many bytes side by side |

If the XOR number is not 0, the bytes are combined with the old ones by XOR; otherwise they replace them. The place counts bytes from the start of a plane, with rows as long as the picture is wide. For pictures less than 320 pixels wide it counts in rows of 40 bytes, and (320 − width) / 16 is taken off. A group with an odd number of bytes is followed by one that is not used.

## Open questions and notes

- For method 4, the text calls the offsets in `DLTA` byte offsets "as before", but its example routine counts them in words. FFmpeg's method 108, which is built the same way, counts them in words too.
- For method 8, the text says that a literal command counts bytes, though the data is made of words or long words. That may be left over from the text for method 5: FFmpeg counts words or long words.

## Sources

- Date: [Wikipedia: ANIM](https://en.wikipedia.org/wiki/ANIM)
- FFmpeg: [`libavformat/iff.c`](https://github.com/FFmpeg/FFmpeg/blob/2e805fa820716a8576a967d7dd919cbc56bd5345/libavformat/iff.c) and [`libavcodec/iff.c`](https://github.com/FFmpeg/FFmpeg/blob/2e805fa820716a8576a967d7dd919cbc56bd5345/libavcodec/iff.c), the unpacking
- [Wikipedia: ANIM](https://en.wikipedia.org/wiki/ANIM)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF ANIM (Amiga delta/RLE encoded bitmap animation))
- [ANIM IFF CEL Animations](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations), AmigaOS wiki
