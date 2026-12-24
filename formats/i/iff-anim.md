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
| FFmpeg | accepts the type; which methods it can unpack was not checked |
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

**Methods 2 and 3:** a list of 2-byte steps through the plane, counted in long words (2) or words (3). After a positive step comes one new value. A negative step is −(step + 2); after it come a count and that many values in a row. `FFFF` ends the list.

**Method 4:** the second 8 offsets point to lists of pairs, a position and a count, ended by `FFFF`. The values are in a list of their own. With runs packed (bit 3), a positive count takes that many values and a negative one repeats a single value.

**Method 5:** each plane is split into columns one byte wide, from top to bottom. A column starts with the number of its commands, which can be 0.

| Command byte | Meaning |
|---|---|
| 1 to 127 | skip that many rows |
| 128 and up | the low 7 bits are a count; that many bytes follow |
| 0 | a count and a value follow; repeat the value |

**Method 6:** the same data as 5, but the changes apply to the picture four before. The second, third and fourth pictures are made from the first. Left and right views take turns.

**Method 7:** the commands of 5, on columns one word or long word wide. The values are apart from the commands: the first 8 offsets point to the commands and the second 8 to the values.

**Method 8:** as 5, but commands, counts and values are all words or long words. With long words, a last column that is only one word wide is stored in words.

## Open questions and notes

- The specification doesn't describe method J.
- For method 4, the text calls the offsets in `DLTA` byte offsets "as before", but its example routine counts them in words.
- For method 8, the text says that a literal command counts bytes, though the data is made of words or long words. That may be left over from the text for method 5.

## Sources

- Date: [Wikipedia: ANIM](https://en.wikipedia.org/wiki/ANIM)
- <https://raw.githubusercontent.com/FFmpeg/FFmpeg/master/libavformat/iff.c>
- [Wikipedia: ANIM](https://en.wikipedia.org/wiki/ANIM)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF ANIM (Amiga delta/RLE encoded bitmap animation))
- [ANIM IFF CEL Animations](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations), AmigaOS wiki
