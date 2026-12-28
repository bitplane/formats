---
id: vivo-active-viv
name: "VivoActive video (VIV)"
also_known_as: ["VIV", "Vivo"]
kinds: ["video"]
extensions: ["viv"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Vivo Software"]
first_released: "<=1997"
date_basis: "sourced limit: the maker's download page of June 1997"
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

# VivoActive video (VIV)

An early video format for web pages, made for slow connections. The file starts with lines of text about the film. Then come small pieces of pictures and speech.

## How to recognise it

A first byte 0, a size of one or two bytes, two more bytes, and the text `Version:Vivo/`, followed by 0, 1 or 2.

## Versions and variants

- Vivo/1: pictures in a form of H.263, sound in G.723.1
- Vivo/0 and Vivo/2: other packings, `VIV2` for pictures and Siren for sound

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts Vivo/1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`vivo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/vivo.c): reader
- PNGCrushCS, [notes on Vivo](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Vivo/SPEC.md): description

## Samples

- FFmpeg's sample collection, [`vivo`](https://samples.ffmpeg.org/vivo/)

## Original software

- [VivoActive Player 2.1](https://archive.org/details/VivoActivePlayer-2), 1997, plug-in for Netscape Navigator, Windows
- [VivoActive Producer for Microsoft NetShow 2.0](https://archive.org/details/vivoactiveproducerformicrosoftnetshowv20_sw000025), 1997, Windows. This edition is for NetShow; not checked whether it also writes this format

## Related formats

None known.

## Technical specification

The file is a row of pieces without a common head:

| Size | Meaning |
| --- | --- |
| 1 | only sometimes: 0x82. Then a size follows in any case |
| 1 | upper half: kind, lower half: a running number |
| 0, 1 or 2 | size. The lower 7 bits of a byte count. If the highest bit is 1, a second byte follows with the lower 7 bits |
| | data |

| Kind | Data | Size |
| --- | --- | --- |
| 0 | text | in the piece |
| 1 | picture | 128 |
| 2 | picture | in the piece |
| 3 | sound | 40 |
| 4 | sound | 24 |

Pieces that follow each other with the same running number and the same sort of data (1 and 2, or 3 and 4) belong together. They make one picture or one packet of sound.

**Text.** The first pieces have the kind 0 and the running number 0. Their lines end with the bytes 13 and 10 and have the form `Name:Value`.

| Name | Value |
| --- | --- |
| `Version` | `Vivo/` and the version |
| `Width`, `Height` | size of the picture |
| `FPS` | pictures in a second |
| `TimeUnitNumerator`, `TimeUnitDenominator` | time of a picture: the first number / 1000, divided by the second one. Goes before `FPS` |
| `SamplingFrequency` | samples in a second, 8000 if it is missing |
| `Duration` | length in milliseconds |
| `Length` | size of the file |
| `NominalBitrate` | bits in a second |

Others such as `Title`, `Author` and `Copyright` are only shown. FFmpeg skips pieces of text above 1024 bytes. Without a speed it takes 25 pictures in a second.

**Pictures** of Vivo/1 are H.263 (ITU-T H.263). **Sound** of Vivo/1 is G.723.1.

## Open questions and notes

- The packings of version 2 aren't described here. The notes of PNGCrushCS name the library NihAV as a reader for them.

## Sources

- Date: [Vivo Software, trial of VivoActive Producer 2.0](https://web.archive.org/web/19970605081113/http://www.vivo.com:80/dldv2/dldprod.htm), June 1997 (archived copy)
- [`vivo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/vivo.c)
- [notes on Vivo](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Vivo/SPEC.md)
