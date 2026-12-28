---
id: electronic-arts-film
name: "Electronic Arts film"
also_known_as: ["EA Multimedia", "WVE", "UV2", "EA DCT", "EA MPC"]
kinds: ["video"]
extensions: ["wve", "uv", "uv2", "tgq", "tgv", "mad", "dct", "mpc", "cmv"]
mime_types: []
platforms: ["DOS", "Windows", "PlayStation", "game consoles"]
developers: ["Electronic Arts"]
first_released: "<=1994"
date_basis: "sourced limit: [NHL 95](https://archive.org/details/nhl-hockey-95-0mhz) is of 1994; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Electronic Arts film

The film file of games by Electronic Arts from the time of DOS to that of the PlayStation 2. It is a chain of blocks with sound and pictures. The pictures can be packed in about eight ways, and the names of the blocks tell which one it is.

## How to recognise it

A block name as in the table below at the start, followed by a size of at least 8 and below 1 MB. The first name is one of `1SNh`, `SCHl`, `SEAD`, `SHEN`, `kVGT`, `MADk`, `MPCh`, `MVhd`, `MVIh` and `AVP6`.

## Versions and variants

- [Electronic Arts CMV](../e/electronic-arts-cmv.md): blocks `MVIh` and `MVIf`
- [Electronic Arts TGV](../e/electronic-arts-tgv.md): `kVGT` and `fVGT`
- [Electronic Arts TGQ](../e/electronic-arts-tgq.md): `TGQs` and `pQGT`
- [Electronic Arts TQI](../e/electronic-arts-tqi.md): `pIQT`
- [Electronic Arts MAD](../e/electronic-arts-mad.md): `MADk`, `MADm` and `MADe`
- DCT: `mTCD`, pictures as on the PlayStation
- MPC: `MPCh`, pictures in MPEG-2
- VP6: `MVhd`, `MV0K` and `MV0F`, with a second film for transparency in `AVhd`, `AV0K` and `AV0F`

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`electronicarts.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/electronicarts.c): reader

## Samples

- [Demo of Privateer 2](https://archive.org/details/P2DEMO_201407): `MOVIES/ORIGIN.TGV`, `INTEL_S.TGV` and others
- [NHL 98](https://archive.org/details/nhl-98): `NHL98/VIDEO/ANA_HEBE.DCT`, `BOS_LACH.DCT` and others
- [MPlayer samples: ea-mad](http://samples.mplayerhq.hu/game-formats/ea-mad/): films of Need for Speed 3 to 6
- [MPlayer samples: ea-cmv](http://samples.mplayerhq.hu/game-formats/ea-cmv/): `TITLE.CMV` from NHL 95

## Original software

- [NHL 95](https://archive.org/details/nhl-hockey-95-0mhz), Electronic Arts, 1994, the CD-ROM, for DOS
- [Privateer 2: The Darkening, demo](https://archive.org/details/P2DEMO_201407), Origin, 1996, for DOS
- [Need for Speed II, demo](https://archive.org/details/NFS2SEA), 1997, for Windows
- [Wing Commander: Prophecy, demo](https://archive.org/details/WCPDEMO), Origin, December 1997, for Windows
- [NHL 98](https://archive.org/details/nhl-98), 1997, for Windows
- [Need for Speed III: Hot Pursuit](https://archive.org/details/need-for-speed-iii-hot-pursuit-cdrom), 1998, for Windows

## Related formats

- [On2 VP6](../v/vp6-video.md) and [MPEG-2 video](../m/mpeg-2-video.md), codes of some of the films

## Technical specification

**Blocks**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | name |
| 4 | 4 | size, these 8 bytes included |
| 8 | | data |

The size has the low byte first, or on some game consoles the high byte first. FFmpeg finds this out from the first block: if the number is larger than the same number with its bytes turned around, the high byte comes first.

**Picture blocks.** The names are given as the letters stand in the file.

| Name | Meaning |
| --- | --- |
| `MVIh`, `kVGT`, `pQGT`, `TGQs`, `MADk`, `pIQT`, `MPCh`, `MV0K`, `AV0K` | key pictures |
| `MVIf`, `fVGT`, `MADm`, `MADe`, `MV0F`, `AV0F` | pictures with changes |
| `mTCD` | picture of the kind DCT |
| `MVhd`, `AVhd` | head of a film in VP6 |

**DCT.** The data of `mTCD` starts with 4 bytes of unknown use, width (2) and height (2). The rest is one picture in the way of the PlayStation's own chip (MDEC). There are 15 pictures in a second if the sound head doesn't say anything else.

**MPC.** The data of `MPCh` is a stream of MPEG-2 (ISO/IEC 13818-2).

**VP6.** The data of `MVhd` and `AVhd`:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | name of the packing, not read by FFmpeg |
| 4 | 4 | not read |
| 8 | 4 | number of frames |
| 12 | 4 | not read |
| 16 | 4 | pictures in a second, number above the line |
| 20 | 4 | the same, number below the line |

The pictures are frames of the packing VP6 by On2.

**Sound blocks**

| Head | Data | End |
| --- | --- | --- |
| `1SNh` | `1SNd` | `1SNe` |
| `SCHl` | `SCDl` | `SCEl` |
| `SEAD` | `SNDC` | `SEND` |
| `SHEN` | `SDEN` | `SEEN` |

`1SNh` starts with `EACS`, samples in a second (4), bytes in a sample (1), channels (1) and kind of packing (1): 0 plain, 1 µ-law, 2 a form of ADPCM. After 32 bytes it already holds sound. `SEAD` starts with samples in a second, bytes in a sample and channels, 4 bytes each.

`SCHl` and `SHEN` start with `PT`, a byte for the game machine and a byte 0, or with `GSTR` and 4 more bytes. If the first letter is neither `P` nor that of `GSTR`, FFmpeg takes 4 more bytes and finds the machine in the third of these. Then come entries: a byte for the kind, a byte for the size of a number, and the number with the high byte first. The kind 0xFF ends the list. The kind 0xFD has no number but starts a part about the sound, with the kinds 0x82 channels, 0x83 packing, 0x84 samples in a second and 0x85 number of samples. The kind 0x1B gives the pictures in a second. The ways of packing sound aren't described here.

After an end block another part of the film can follow. FFmpeg looks for the next sound head.

## Open questions and notes

- This rests on one reader. No search for a second one was made.
- The names in the lists above are those of FFmpeg. What the file endings stand for was only partly found: FFmpeg names `.tgq` for `TGQs`, `.uv` for `pQGT`, and `.uv2` and `.wve` for `pIQT`.

## Sources

- Date: [NHL 95](https://archive.org/details/nhl-hockey-95-0mhz) is of 1994; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) names it
- [`electronicarts.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/electronicarts.c)
