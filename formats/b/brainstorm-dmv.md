---
id: brainstorm-dmv
name: "DMV video (Brainstorm Technology)"
also_known_as: []
kinds: ["animation"]
extensions: ["dmv", "mov"]
mime_types: []
platforms: ["DOS"]
developers: ["Brainstorm Technology"]
first_released: "<=1996"
date_basis: "sourced limit: the dates of the films on the CD of F1 Manager"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DMV video (Brainstorm Technology)

A video format with 256 colours for trailers, games and interactive videos. Every block of the file holds two frames that share a palette and a list of small tiles, and the sound for both.

## How to recognise it

There is no signature. The length of the file is a multiple of 0xAB15 (43,797) bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/dmv.rs` and `FORMATS.md`
- [MultimediaWiki: DMV](https://wiki.multimedia.cx/index.php/DMV), with the layout and a list of games

## Samples

- [F1 Manager](https://archive.org/details/f1-manager): `F1/MOVIE/INTRO.MOV` of 8 March 1996 and 22 more in `F1Manager.ISO`. The sizes seen are whole multiples of 43,797 bytes (not opened)

## Original software

- [F1 Manager](https://archive.org/details/f1-manager), Software 2000 and Europress, 1996, for DOS
- [Mystery of Plastic City, part II](https://archive.org/details/msdos_Mystery_of_Plastic_City_Part_II_The_1996), 1996, for DOS
- [Software 2000 demo CD](https://archive.org/details/democd_202512), 1995, German. Whether it holds such films was not checked

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file has no header. It is a row of blocks, each 0xAB15 bytes long:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the colour list |
| 2 | 2 | size of the packed tile numbers |
| 4 | 765 | palette for colours 1 to 255: red, green and blue from 0 to 63. Colour 0 is black |
| 0x301 | | colour list, then right after it the packed tile numbers |
| 0x9D4D | 3528 | sound: 22,050 samples a second, 8 bits without a sign, one channel |

The two frames have 320 × 200 pixels each and are shown at 12.5 frames a second.

**Tile numbers** unpack to 16,000 bytes, one for each square of 2 × 2 pixels, from left to right and from top to bottom. One number stands for the square in both frames at once, so for 8 pixels. They are packed like this. The upper 3 bits of a byte are the command and the lower 5 bits a number c:

| Command | What follows | Meaning |
|---|---|---|
| 0 | | c + 1 plain bytes |
| 1 | a byte h | h × 32 + c + 1 plain bytes |
| 2 | distance (1 byte) | copy c + 4 bytes |
| 3 | a byte h, distance (1 byte) | copy h × 32 + c + 4 bytes |
| 4 | distance (2 bytes) | copy c + 4 bytes |
| 5 | a byte h, distance (2 bytes) | copy h × 32 + c + 4 bytes |

A copy starts at (distance + length) bytes before the current place, so it never overlaps what it writes.

**Tiles:** tile numbers go from 1 to 154. Each stands for a fixed pattern of 8 digits, given below in order. The digits are for the upper left, upper right, lower left and lower right pixel of the first frame, then for the same four of the second frame. A digit d means the colour d places after the current place in the colour list. After each tile the place moves on by the number of different digits.

```
00000000 00001111 00110011 01010101 00001122 00001212 00110022 00112211 00112222 00120012
01010202 01012121 01012222 01020102 01210121 01220122 00001123 00001213 00001232 00001233
00110023 00112233 00112311 00112323 00120013 00120032 00120033 00123312 00123333 01010203
01012131 01012233 01012323 01020103 01020302 01020303 01023132 01023333 01210131 01210323
01213121 01213131 01213333 01220133 01220322 01223122 01223322 01223333 01230123 00001234
00112234 00112324 00112343 00112344 00120034 00123314 00123342 00123344 00123412 00123414
00123432 00123434 01012234 01012324 01012343 01012344 01020304 01023134 01023142 01023144
01023342 01023344 01023432 01023434 01210324 01210343 01210344 01213141 01213324 01213344
01213424 01213434 01220134 01220343 01220344 01223134 01223144 01223344 01223422 01223434
01230124 01230143 01230144 01230423 01230424 01234123 01234143 01234423 01234444 00112345
00123345 00123415 00123435 00123452 00123454 00123455 01012345 01023145 01023345 01023435
01023452 01023454 01023455 01210345 01213345 01213425 01213435 01213454 01213455 01220345
01223145 01223345 01223435 01223454 01223455 01230145 01230425 01230453 01230454 01230455
01234125 01234145 01234153 01234155 01234425 01234453 01234455 01234523 01234525 01234543
01234545 00123456 01023456 01213456 01223456 01230456 01234156 01234456 01234526 01234546
01234563 01234565 01234566 01234567
```

## Open questions and notes

- The reader treats the commands 6 and 7 like 1. Whether they occur isn't known.
- MultimediaWiki speaks of a palette of 253 colours, with the first three colours unused. The reader in NihAV takes 255 colours.

## Sources

- Date: the list of files of [F1 Manager](https://archive.org/details/f1-manager)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
