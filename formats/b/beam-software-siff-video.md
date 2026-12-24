---
id: beam-software-siff-video
name: "SIFF video (Beam Software)"
also_known_as: ["VBV1", "FCPK", "Beam Video", "VBC"]
kinds: ["animation"]
extensions: ["vbc"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Beam Software"]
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

# SIFF video (Beam Software)

The films in PC games by Beam Software. They use the company's container SIFF. Tiles of 4 × 4 pixels are copied with moves, filled, or drawn with one of 64 patterns.

## How to recognise it

The file starts with `SIFF`. `VBV1` or `FCPK` stands at offset 8.

## Versions and variants

| Name at 8 | Version in the head | Meaning |
|---|---|---|
| `FCPK` | | older films with 256 colours |
| `VBV1` | 1 | 256 colours |
| `VBV1` | 2 | 15-bit colours |
| `SOUN` | | only sound |
| `PXAN` | | pictures, see [Beam Software SIFF image](../b/beam-software-siff-image.md) |

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | shows and converts `VBV1` of version 1 |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts all of them |
| [OpenKrush](https://github.com/IceReaper/OpenKrush) | plays them in a remake of the KKnD games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FFmpeg, `vb.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vb.c): a reader for the pictures
- [FFmpeg, `siff.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/siff.c): the parts of the file
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/siff.rs`: another reader
- [OpenKrush, `Vbc.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/Vbc.cs) and [`VbcFrame.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/VbcFrame.cs): a reader for the films of the KKnD games

## Samples

None recorded yet.

## Original software

The games KKnD: Krush, Kill 'n' Destroy and KKnD2: Krossfire, with films named `.vbc`.

## Related formats

[Beam Software SIFF image](../b/beam-software-siff-image.md) uses the same container.

## Technical specification

The sizes of the parts have the high byte first, all other numbers the low byte.

The file starts with `SIFF`, the size of the rest (4 bytes) and the kind. Then come two parts, each with a name (4 letters) and the size of the data (4): the head and `BODY` with the frames.

**`VBHD`,** the head of `VBV1`, 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version, 1 or 2 |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 4 | unknown |
| 10 | 2 | number of frames |
| 12 | 2 | low byte: bits of a sample. 0x100 = two channels |
| 14 | 2 | samples in a second, 0 = no sound |
| 16 | 16 | zeros |

**Frame of `VBV1`:** size with these 4 bytes (4), flags (2), then the pieces that the flags name, in this order:

| Flag | Piece |
|---|---|
| 1 | general move: columns and rows (2 bytes each, with a sign) |
| 4 | sound: size with these 4 bytes (4), samples |
| 8 | picture: size with these 4 bytes (4), data |
| 0x10 | palette: size with these 4 bytes (4), first colour (1), number of colours (1, 0 = 256), red, green, blue up to 255. In version 2 the size is followed by colours of 2 bytes |
| 0x20 | time of the frame in thousandths of a second (2). Without it the tool takes 80 |
| 0x40 | text (subtitles): size with these 4 bytes (4), letters |

**`FCHD`,** the head of `FCPK`: flags (2), width (2), height (2), number of frames (2), 8 unknown bytes. Each frame has: size with these 2 bytes (2), size of the sound (2), time (2), number of colours (2); if this isn't 0, the first colour (2) and the colours, red, green, blue up to 255; the sound, 8 bits without a sign, 22,050 samples in a second; if the flag 0x2000 is set in the head, a general move (2 and 2); the picture. The tool shows 12.5 frames in a second.

**Picture.** For each tile, from left to right and from top to bottom, there is a code of 2 bits. A byte holds four of them, the highest first. It is read when it is needed, between the other data.

| Code | Meaning |
|---|---|
| 0 | copy from the last picture, moved by the general move |
| 1 | a byte m follows. 0: 16 plain pixels. Otherwise copy; the low half of m is added to the general move to the side, the high half to the one downwards, both from −8 to 7 |
| 2 | the tile is filled with the colour that follows |
| 3 | a byte follows: the low 6 bits are the number of a pattern, the high 2 bits the kind |

| Kind | Meaning |
|---|---|
| 0 | two colours follow. A bit 0 is the first one, 1 the second |
| 1 | one colour follows. It is drawn for a bit 1; for a 0 the pixel is copied as with code 0 |
| 2 | the same with 0 and 1 changed |
| 3 | isn't allowed |

Patterns go row by row, the lowest bit first. Patterns 0 to 63, 16 in a row:

```
0660 FF00 CCCC F000 8888 000F 1111 FEC8 8CEF 137F F731 C800 008C 0013 3100 CC00
00CC 0033 3300 0FF0 6666 00F0 0F00 2222 4444 F600 8CC8 006F 1331 318C C813 33CC
6600 0CC0 0066 0330 F900 C88C 009F 3113 6000 0880 0006 0110 CC88 FC00 00CF 88CC
003F 1133 3311 F300 6FF6 0603 08C6 8C63 C631 6310 C060 0136 136C 36C8 6C80 324C
```

In version 2 a frame with a palette of its own has pixels of 1 byte, numbers in this palette of 15-bit colours. The palette stands **after** the picture. A frame without a palette has pixels of 2 bytes. In both red is the highest part.

## Open questions and notes

- FFmpeg shows 12 frames in a second. The NihAV tool works out the rate from the times of the first 16 frames.
- Where a copy would leave the picture, FFmpeg takes the colour 0, and the NihAV tool stops with an error.
- OpenKrush shows films of 640 × 240 pixels with each row twice. In later releases of the KKnD games the sound and the text of a film stand in a second file, one for each language, with the same number of frames.
- The films often stand in `.gob` archives.

## Sources

- Date: no source
- [FFmpeg, `vb.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vb.c)
- [FFmpeg, `siff.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/siff.c)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [OpenKrush, `Vbc.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/Vbc.cs)
- [OpenKrush, `VbcFrame.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/VbcFrame.cs)
