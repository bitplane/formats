---
id: ascon-animation
name: "Ascon animation (AN15)"
also_known_as: ["Ascaron film", "Elisabeth I film"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Ascon"]
first_released: "<=1997"
date_basis: "sourced limit: the year on the item of the [disc of Gloriana](https://archive.org/details/gloriana)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "extension", "samples"]
---

# Ascon animation (AN15)

Films from games by the German company Ascon, later Ascaron, among them Elisabeth I (also sold as Gloriana). A frame has either a brightness for each pixel and two small colour planes, or 24-bit colours packed with an LZ packing that works across the frames.

## How to recognise it

The first four letters are `AN15`. Two numbers later stands `V0.9`. The parts of the file are named `BILD` (picture), `SAMP` (sound) and `ENDE` (end).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ascon.rs`

## Samples

Perhaps the `.ANM` files in `ELISABET/ANI` on the [disc of Gloriana](https://archive.org/details/gloriana), such as `T03.ANM` (April 1996) and `GAL02.ANM` (August 1996). They were chosen by their names only and not opened.

## Original software

- [Gloriana](https://archive.org/details/gloriana), a disc image, for DOS
- [Gloriana](https://archive.org/details/msdos_Gloriana_1996), for DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first, unless something else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `AN15` |
| 0x04 | 4 | size of the header without these 8 bytes, at least 64 |
| 0x08 | 4 | 0 |
| 0x0C | 4 | the same size again |
| 0x10 | 4 | `V0.9` |
| 0x14 | 4 | number of pictures |
| 0x18 | 4 | number of sound parts |
| 0x1C | 4 | unknown |
| 0x20 | 4 | offset of the end |
| 0x24 | 4 | another offset |
| 0x28 | 12 | unknown |
| 0x34 | 4 | 0xBBA2 |
| 0x38 | 8 | unknown |
| 0x40 | 4 | frames in a second × 100 |
| 0x44 | 4 | unknown |

After the header come the parts, each with a name (4 letters), the size of the data (4 bytes) and the data.

**`SAMP`:** check sum (4), size of the head of this part (4), samples in a second (3 bytes), channels (1), bits of a sample, 8 without or 16 with a sign (1). The samples follow after the head.

**`BILD`:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 0 |
| 0x04 | 4 | size of the head of this part |
| 0x08 | 2 | width, a multiple of 4 |
| 0x0A | 2 | height, a multiple of 4 |
| 0x0C | 2 | kind of picture: 2, 3, 4 or 16 |
| 0x0E | 4 | size of the brightness |
| 0x12 | 4 | size of the first colour plane |
| 0x16 | 4 | size of the second colour plane |
| 0x1A | 8 | unknown |
| 0x22 | 11 | unknown, only if the head has 0x2E bytes or more |
| 0x2D | 1 | bits b of a brightness, 5 or 6, only if the head has 0x2E bytes or more. 0 or missing means 5 |

After the head come the brightness, the first and the second colour plane. The colour planes have a quarter of the width and height.

- **Kind 2**, whole picture: b bits for each brightness, the highest bit first. The value is shifted up so that it fills a byte. The colour planes have one byte for each value.
- **Kind 3**, changes: the reader skips the first 32 bits of the brightness. Then b bits are read. If they aren't 0, they are shifted up like above and added to the old value (overflow is dropped), and it goes on with the next pixel. If they are 0, a number n follows: 8 bits if the next bit is 0, otherwise 16 bits, of which the highest is dropped. n + 1 pixels stay as they were. The colour planes work in the same way with whole bytes: a byte other than 0 is added, after a 0 comes n in 1 byte or, if its highest bit is set, in 2 bytes, high byte first, again without the highest bit. A colour plane whose size is width × height / 16 is plain, as in kind 2.
- **Kind 4**, moved squares and changes: before the brightness stand 19 bits for each square of 8 × 8 pixels, the highest bit first, filled up to a whole byte. The first 9 bits are y and the other 10 are x of the place in the old brightness from which the square is taken. Then the changes follow as in kind 3.
- **Kind 16**, 24-bit colours: the data of the brightness hold everything, see below.

**Colours of kinds 2 to 4**, with y the brightness, u and v the values of the first and second plane less 128: red = y + 1.772 v, green = y − 0.344 u − 0.714 v, blue = y + 1.402 u.

**Kind 16.** The pixels are red, green and blue, one byte each. They are written into a ring buffer of 128,000 pixels that stays from frame to frame. A byte holds 8 flags, the lowest first. 1 means that one pixel follows. 0 means a copy: a distance (2 bytes) and a length less 3 (1 byte), both counted in pixels. If the distance is greater than 0x5555, 0x5555 is added to it. The copy may run over the end of the ring. When the data are used up, the last width × height pixels that were written are the picture.

## Open questions and notes

- The formulas for red and blue are given as the tool writes them. In its code the value y + 1.402 u is called red and y + 1.772 v is called blue, as is usual, but the two are then written in the order blue, green, red into a picture that is meant to hold red first. That looks like a slip, so red = y + 1.402 u and blue = y + 1.772 v is probably right.
- This rests on one reader. No search for a second one was made.
- Another format of the same company is described at [ascaron-ani](../a/ascaron-ani.md).

## Sources

- Date: the year on the item of the [disc of Gloriana](https://archive.org/details/gloriana)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
