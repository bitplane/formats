---
id: ethornell-bgi
name: "Ethornell BGI raw picture"
also_known_as: ["BGI/Ethornell picture", "Buriko General Interpreter picture"]
kinds: ["raster"]
extensions: ["bgi", "bg", "_bg"]
mime_types: []
platforms: ["Windows"]
developers: ["Buriko"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Ethornell BGI raw picture

The plain picture of Ethornell, also called Buriko General Interpreter (BGI), a Japanese engine for visual novels. It is 16 bytes of header and then the pixels. The files often have no ending, and they normally sit in the engine's archives.

## How to recognise it

There is no signature. [GARbro](https://github.com/crskycode/GARbro) takes a file for this format when the width and height are above 0, the bits per pixel are 8, 24 or 32, the next number is 0 or 1 and the eight bytes after it are zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture, plain or scrambled |
| [msg-tool](https://github.com/lifegpc/msg-tool) | reads and writes the picture |
| [OpenBGI](https://github.com/Cytlan/openbgi) | a rebuild of the engine; its `dump` command turns pictures into PNG and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenBGI, `pictures.md`](https://github.com/Cytlan/openbgi/blob/e6e9e24790d72ed3c4162092062f7425e82223ab/docs/dev/formats/pictures.md): describes the raw picture and the packed one
- [GARbro, `ImageBGI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ethornell/ImageBGI.cs): the scrambled kind too
- [msg-tool, `img.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/bgi/image/img.rs)

## Samples

None recorded yet.

## Original software

- [Sen no Hatou, Tsukisome no Kouki, trial](https://august-soft.com/hatou/trial.html), August, 2016, the maker's page with the trial, for Windows
- [Fortune Arterial, trial](https://august-soft.com/fa/download.html), August, 2011, the maker's page with the trial, for Windows
- [Aokana: Four Rhythms Across the Blue at Steam](https://store.steampowered.com/app/1044620/Aokana__Four_Rhythms_Across_the_Blue/), Sprite, for Windows, for sale

Which of the two kinds of picture each game holds was not checked

## Related formats

- [CompressedBG picture](../e/ethornell-compressedbg.md): the packed picture of the same engine
- [BF_Movie frame sequence](../e/ethornell-bf-movie.md): its moving pictures
- [BGI image](../b/bgi-image.md): the picture of Borland's graphics library, which has the same three letters and is another format

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | bits per pixel: 8, 24 or 32 |
| 6 | 2 | 0: plain, 1: scrambled |
| 8 | 8 | zero for GARbro; OpenBGI says that later games keep flags and a place (x and y) here for their figures |
| 16 | | pixels |

**Plain.** The rows go from top to bottom without filling bytes. Pixels are grey (8 bits), blue, green, red (24 bits) or blue, green, red, alpha (32 bits).

**Scrambled.** The channels follow one after the other, blue first, each for the whole picture. A stored byte is the difference to the value before it, starting from 0 for each channel. The path through the picture is a snake: the first row from left to right, the second from right to left, and so on.

## Open questions and notes

OpenBGI's description takes the bits per pixel as a number of four bytes and doesn't mention the scrambled kind. GARbro and msg-tool have a number of its own at offset 6.

## Sources

- Date: no source
- [OpenBGI, `pictures.md`](https://github.com/Cytlan/openbgi/blob/e6e9e24790d72ed3c4162092062f7425e82223ab/docs/dev/formats/pictures.md)
- [GARbro, `ImageBGI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ethornell/ImageBGI.cs)
- [msg-tool, `img.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/bgi/image/img.rs)
