---
id: makh-shevet-sma
name: "SMA animation (Armed & Delirious)"
also_known_as: ["SMA", "Dementia SMA"]
kinds: ["animation"]
extensions: ["sma"]
mime_types: []
platforms: ["Windows"]
developers: ["Makh-Shevet"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# SMA animation (Armed & Delirious)

Animations in the adventure game Armed & Delirious, also called Dementia. A frame changes only some rows of the last one, and each row says how it is packed.

## How to recognise it

There is no signature. The first bytes are `10 01 00`: a byte that is always 0x10 and the version, which is always 1.

## Versions and variants

None recorded.

## What opens it

Only the game itself is known to read it.

## Documentation

- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=SMA)

## Samples

None recorded yet.

## Original software

- [Armed & Delirious](https://archive.org/details/armeddelirious), Makh-Shevet, 1997, for Windows 95, the American version on five CDs
- [Dementia, or Granny](https://archive.org/details/DEMENTIA_201712), the European version, five disc images
- [Manual](https://archive.org/details/Armed_and_Delirious) and a [walkthrough](https://archive.org/details/armed-delirious-complete-walkthrough) from the site of its publisher Sir-Tech

None of them was opened for this page. The lists of files of the first three European discs show no loose `.sma` files. Discs 2 and 3 have one file of about 650 MB, `ADVENT.RES`.

## Related formats

None known.

## Technical specification

The description doesn't tell the byte order. The first bytes above are for the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0x10 |
| 1 | 2 | version, 1 |
| 3 | 2 | width |
| 5 | 2 | height |
| 7 | 1 | unknown |
| 8 | 4 | number of frames |

At 12 follows a table with two numbers of 4 bytes for each frame. The first is usually 0, the second is the size of the data of the frame.

**Frame.** The first byte is the kind. 3 and 32 probably mean that nothing changes. 4 has its own way, see below. All others:

1. right and bottom corner, 2 bytes each, such as 639 and 479
2. parts, each with the number of rows to skip and the number of rows that follow, 2 bytes each

Each row starts with a byte:

| Byte | Way |
|---|---|
| 0 | plain pixels |
| 1 | codes with a sign: below 0 that many pixels follow, above 0 the next byte is repeated, 0 ends the row |
| 2 | below 0 that many pixels follow, above 0 pixels are skipped, 0 ends the row |
| 3 | below 0 that many pixels follow, above 0 the next byte is repeated. After 0 a byte tells how many pixels to skip, and 0xFF ends the row |
| 4 | the row stays as it was |
| 7 | like 2, with a number of 2 bytes in front |
| 8 | like 3, with a number of 2 bytes in front |

**Kind 4.** The size of the frame and of a tile come first, 2 bytes for each number. Each tile starts with a byte:

| Byte | Way |
|---|---|
| 0 | the tile stays as it was |
| 1 | plain pixels |
| 2 | runs with 16 colours |
| 3, 4, 8 | the same way for 64, 16 or 8 colours, see below |

A tile with way 2, 3, 4 or 8 begins with a list of colours: a byte with their number and the colours. If the byte is 0xFF, the last list stays.

- **Way 2:** a byte with two halves: how many pixels to copy and how many get one colour. The number of the colour for the run comes first, then those of the copied pixels. All are numbers in the list with 4 bits.
- **Ways 3, 4 and 8:** the lower 6, 4 or 3 bits of a byte are a number in the list, the bits above them how many pixels get it. A 0 there means that a byte with the number of pixels to skip follows.

## Open questions and notes

- This rests on one description. It leaves open which half byte of way 2 comes first, and whether the numbers in ways 1 to 3 stand for themselves or for one more.
- "The number of pixels to skip" in ways 3, 4 and 8 is how the description has it.

## Sources

- Date: <https://en.wikipedia.org/wiki/Armed_%26_Delirious>
- [description](https://wiki.multimedia.cx/index.php?title=SMA)
- [Armed & Delirious](https://archive.org/details/armeddelirious) at the Internet Archive: system, maker, number of discs
