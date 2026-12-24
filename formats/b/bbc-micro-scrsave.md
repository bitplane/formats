---
id: bbc-micro-scrsave
name: "BBC Micro ScrSave screen"
also_known_as: ["ScrLoad picture"]
kinds: []
extensions: []
mime_types: []
platforms: ["BBC Micro", "BBC Master"]
developers: ["J.G. Harston"]
first_released: "<=1992"
date_basis: "sourced limit: the description that comes with version 1.08 is dated 15 December 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# BBC Micro ScrSave screen

A screen of the BBC Micro, packed by the command `*ScrSave` and shown again by `*ScrLoad`. Mode and colours are not in the file itself, but in the two addresses that the disk system keeps for each file.

## How to recognise it

There is no signature. The execution address tells it: its upper 12 bits are `FFF` for a plain screen and `000` for a packed one, and the fifth hex digit is the screen mode. A copy without the addresses can only be guessed.

## Versions and variants

| Kind | When |
|---|---|
| packed | the normal case |
| plain | when packing would make the file longer |

## What opens it

| Program | What it does |
|---|---|
| [libbeebimage](https://github.com/ribbons/libbeebimage/blob/7dee05e33fd7b14c76d5e7a668c3359664e6111b/BbcImageLoader.cpp) | a C++ library by Matt Robinson; its function `LoadScrLoad` unpacks the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScrLdSv.txt, in Archive.zip](https://mdfs.net/Mirror/Archive/JGH/Archive.zip): the author's own description, with the layout
- [BbcImageLoader.cpp](https://github.com/ribbons/libbeebimage/blob/7dee05e33fd7b14c76d5e7a668c3359664e6111b/BbcImageLoader.cpp): libbeebimage's reader

## Samples

None recorded yet.

## Original software

`*ScrSave` and `*ScrLoad` by J.G. Harston, for BBC Micro and Master. They are in the same archive.

## Related formats

- [LdPic](../l/ldpic.md): another packed screen of the same computer
- [BBC Micro mode image](../b/bbc-micro-mode-image.md): the plain screen memory and the order of its pixels

## Technical specification

From the author's description. The two addresses are 32-bit numbers, written here as hex digits:

| Address | Digits | Content |
|---|---|---|
| load, `FFFFabbb` | a | not used |
| | bbb | colours 7, 6, 5 and 4, 3 bits each, 7 highest; only in the 16-colour mode |
| execution, `iiipmccc` | iii | `000` packed, `FFF` plain |
| | p | packed files: number of passes, 0 for one, 1 for two, 2 for eight; else `F` |
| | m | screen mode |
| | ccc | colours 3, 2, 1 and 0, 3 bits each, 3 highest |

In a 16-colour mode the first 4 bytes of the screen are replaced with the colours 8 to 15. The loader then gives these 4 bytes the values of the next 4.

Packed data are pairs of a count and a value; a count of 0 means 256. The description does not say how the passes divide the screen memory.

## Open questions and notes

- The author's description puts the count first in each pair. libbeebimage reads the value first and then the count. Which one is right was not tested on a file.
- libbeebimage reads the data in one pass only and does not use the addresses.

## Sources

- [ScrLdSv.txt, in Archive.zip](https://mdfs.net/Mirror/Archive/JGH/Archive.zip)
- [BbcImageLoader.cpp](https://github.com/ribbons/libbeebimage/blob/7dee05e33fd7b14c76d5e7a668c3359664e6111b/BbcImageLoader.cpp)
