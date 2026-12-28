---
id: videogram-vgm
name: "VideoGram (VGM, VG2)"
also_known_as: ["VGM", "VG2", "XVD"]
kinds: ["video"]
extensions: ["vgm", "vg2", "vgx"]
mime_types: []
platforms: ["Windows", "Java"]
developers: ["Alaris", "XVD Corporation"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples"]
---

# VideoGram (VGM, VG2)

A video format for short clips on the web and in mail. Two forms of the file are known. This page describes how the parts are found, and the packing of the pictures only in outline.

## How to recognise it

- First form: the letters `head` at 8
- Second form: the letters `VGM2` at the start

## Versions and variants

- VGM1, numbers with the high byte first
- VGM2, numbers with the low byte first
- Packings of pictures: `VTLP`, `VGMV` (V2K-II), Domen
- `.vgx` isn't a film. The one file that was opened is a line of text with the web address of a `.vgm` film, so that a player can fetch it

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | library in C# that takes the streams out, but can't show the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [notes on VGM](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Vgm/SPEC.md): description of both forms, made from the maker's own players
- MultimediaWiki, [VGM](https://wiki.multimedia.cx/index.php?title=VGM): older description of both forms
- MultimediaWiki, [VGM Video](https://wiki.multimedia.cx/index.php?title=VGM_Video): the packings of the pictures

## Samples

- FFmpeg's sample collection, [`internets/bha-xvd-vg2`](https://samples.ffmpeg.org/internets/bha-xvd-vg2/)
- [`qvdemo.vgx`](https://archive.org/download/qvdemo/qvdemo.vgx), 42 bytes. The film that it points to was on the maker's site

## Original software

- [Alaris QuickVideo Demo](https://archive.org/details/qvdemo) (1996) for Windows. The package was not unpacked for this page.
- [Videogram Creator](https://archive.org/details/tucows_258869_Videogram_Creator) (2002) for the Macintosh

In 1996 "Videograms" were also sent around as Windows programs with film and player in one, such as [a part of a television show by c|net](https://archive.org/details/cnet_20210921). Whether they hold films in this format isn't known.

## Related formats

None known.

## Technical specification

### First form

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size of the file, can be 0 |
| 4 | 4 | length in milliseconds |
| 8 | 4 | `head` |
| 12 | 4 | size of what follows up to `data` |
| 16 | 1 | number of streams |
| 17 | | streams |

Each stream has the size of its name (1), the name, its number (1), its packing (4), a rank (4), the size of its own head (4) and that head. The own head has the **low** byte first: for pictures width (2) and height (2) and more, for sound 2 bytes, channels (2) and samples in a second (4).

After `data` (4) come packets: number of the stream (1), time in milliseconds (4), size (4), data.

### Second form

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `VGM2` |
| 4 | 4 | size of the file, can be 0 |
| 8 | 4 | length in milliseconds |
| 12 | 1 | number of streams |
| 13 | 1 | size n of a remark |
| 14 | n + 1 | remark and one more byte |
| 15 + n | | streams |

Each stream has its kind (1), its packing (4), the size of its own head (4) and that head.

| Kind | Meaning |
| --- | --- |
| 0 | list of places to start from |
| 1 | sound |
| 2 | pictures |
| 5 | end of the file, with the text `VG2-END` |
| 6 | data |
| 0xA5 | not used by the player |
| 0xE6 | access control |

The own head has 8 bytes first. Then come width (2) and height (2) for pictures, or 2 bytes, channels (2) and samples in a second (4) for sound.

**Packet:**

| Size | Meaning |
| --- | --- |
| 1 | number of the stream, by its place in the list |
| 1 | flags: 1 playing can start here, 2 sizes have 4 bytes, 4 the time has 4 bytes, others unknown |
| 2 or 4 | time in milliseconds |
| 2 or 4 | size of the packet with this head |
| 2 or 4 | only for pictures: another number, 0 in all known files |
| | data |

### Packings of the pictures

All use blocks of 8 × 8 pixels and a cosine transform. From Domen on, blocks can also be moved over from the picture before.

| Packing | How it works |
| --- | --- |
| VT | the oldest: codes for the kind of block, then blocks or plain differences |
| Domen | fixed code tables. Marks for blocks are stored as lengths of runs of equal bits |
| V2K | arithmetic coding with a fixed model for each kind of value |
| V2K-II | arithmetic coding, where the neighbours choose the model, or code tables. Whole pictures can use wavelets instead |
| XVD | the last: cosine transform only, with binary or arithmetic coding |

The wiki gives the order of the fields of a picture for all but VT. It gives no code tables.

## Open questions and notes

- Both descriptions of the outer layer agree on the order of the fields. They differ on two kinds of stream in the second form. For the wiki, 6 probably holds the list of places to start from, and values above 128 are filling. The table follows the newer description, which was tried on eleven files.
- The wiki gives the numbers of the packings: 0x010001 VT, 0x010002 Domen, 0x010006 V2K, 0x010007 V2K-II, 0x010027, 0x110027 and 0x210027 XVD.
- The packings of the pictures rest on one description. No reader for the pictures was found in repositories or with a web search.

## Sources

- Date: no source
- [notes on VGM](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Vgm/SPEC.md)
- [VGM](https://wiki.multimedia.cx/index.php?title=VGM)
- [VGM Video](https://wiki.multimedia.cx/index.php?title=VGM_Video)
- [`qvdemo.vgx`](https://archive.org/download/qvdemo/qvdemo.vgx)
