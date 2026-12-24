---
id: ldpic
name: "LdPic"
also_known_as: ["SvPic"]
kinds: ["raster"]
extensions: ["bbg"]
mime_types: []
platforms: ["BBC Micro"]
developers: ["David Acton", "Bruce Smith"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "LdPic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ldpic"]
opened_by: "open tool"
status: researched
needs: []
---

# LdPic

A packed BBC Micro screen, saved by the SvPic program and loaded by LdPic. Both were by David Acton and Bruce Smith and were published in the October 1986 issue of Acorn User magazine.

## How to recognise it

RECOIL checks for no signature. The first byte is the number of bits per value (1 to 8) and the second is the BBC screen mode.

## Versions and variants

J.G. Harston's rewritten programs, version 2.10 of 23 December 2017, can add colours with 12 bits after the picture. Older loaders ignore what follows the picture.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: bit-packed BBC Micro screens in modes 0, 1, 2, 4 and 5 |
| [libbeebimage](https://github.com/ribbons/libbeebimage/blob/7dee05e33fd7b14c76d5e7a668c3359664e6111b/BbcImageLoader.cpp) | a C++ library that decodes the picture in modes 0, 1, 2, 4 and 5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LdPic / SvPic file format](https://nerdoftheherd.com/projects/libbeebimage/ldpic/) by Matt Robinson, worked out from the program
- [LDPIC.txt, in Archive.zip](https://mdfs.net/Mirror/Archive/JGH/Archive.zip): full description by J.G. Harston, with the added parts

## Samples

- [dexvert samples: ldpic](https://sembiance.com/fileFormatSamples/image/ldpic/)

## Original software

The source code is in Acorn User, issue 51, October 1986, pages 126 to 128.

## Related formats

- [BBC Micro ScrSave screen](../b/bbc-micro-scrsave.md): another packed screen of the same computer
- [BBC Micro mode image](../b/bbc-micro-mode-image.md): the plain screen memory

## Technical specification

The file is a stream of bits, not bytes, and the bits of each number are in reverse order.

| Bits | Field |
|---|---|
| 8 | bits per value |
| 8 | screen mode; RECOIL reads 0, 1, 2, 4 and 5 |
| 64 | 16 colours, 4 bits each, colour 15 first |
| 8 | step between bytes in screen memory |
| 8 | bits per repeat count |

The first bit read is the lowest of its number. Then, over and over: a 1 bit, a count and a value, or a 0 bit and a single value. The count is the whole number of copies. Bytes are not stored in order. The first goes to place step − 1, and each next one a step further. When the end is reached, it goes on at step − 2, and so on down to 0. The screen has 20,480 bytes in modes 0 to 2 and 10,240 in modes 4 and 5.

The part added in 2017 begins at the next full byte after the picture and is optional. First come 24 bytes with 16 colours of 4 bits each for red, green and blue, colour 15 first. Then come blocks of one length byte and that many bytes; the first block holds control values for the graphics add-on nULA. Bits are reversed here as well. The description says that a file may stop at any point, also in the middle of the picture; libbeebimage does not accept such a file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/LdPic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LdPic), CC0
- [recoil: `recoil.fu` line 5662](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5662)
- <https://nerdoftheherd.com/projects/libbeebimage/ldpic/>
- [LDPIC.txt, in Archive.zip](https://mdfs.net/Mirror/Archive/JGH/Archive.zip)
