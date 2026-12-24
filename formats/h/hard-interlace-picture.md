---
id: hard-interlace-picture
name: "Hard Interlace Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["hip", "hps"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Hard Interlace Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hip"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Hard Interlace Picture

Hard Interlace Picture is a picture mode for the Atari 8-bit computers. It shows two pictures in turn, one with 9 shades and one with 16, so that the eye sees more shades of grey.

## How to recognise it

There is no signature. The size depends on the height: 80 bytes for each line, and 12 more if there are headers.

## Versions and variants

| Extension | Kind | Source |
|---|---|---|
| `.hip` | plain, with or without the headers of an Atari program file | RECOIL |
| `.hps` | packed | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Altirra Hardware Reference Manual](https://www.virtualdub.org/downloads/Altirra%20Hardware%20Reference%20Manual.pdf), Avery Lee, chapter 6: the two screen modes that the format mixes. It doesn't name the format
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17767), `DecodeHip` and `DecodeHps`: a reader

## Samples

- [dexvert samples: hip](https://sembiance.com/fileFormatSamples/image/hip/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: two pictures of the same height, at most 240 lines. Each has 40 bytes per line and 4 bits per pixel, so 80 pixels across. One uses the computer's GTIA mode 9, where the value is one of 16 shades. The other uses mode 10, where the value 0 to 8 is the number of a colour register. The computer shows mode 10 half a pixel further right than mode 9.

| Kind of file | Order |
|---|---|
| with headers | 6-byte header, mode 10 picture, 6-byte header, mode 9 picture |
| without headers | mode 9 picture, mode 10 picture, and sometimes 9 bytes with the colours for mode 10 |

A header is `FF FF`, then the first and last address in memory, low byte first. Without colours in the file, the nine registers hold the greys `00 00 02 04 06 08 0A 0C 0E`. RECOIL mixes the two pictures in equal parts.

A `.hps` file unpacks to one of these. The packing is the one described on [Atari 8-bit ANTIC / GTIA screen dump](../a/atari-8-bit-antic-gtia-screen-dump.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hard_Interlace_Picture), CC0
- [recoil: `recoil.fu` line 17767](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17767)
- [Altirra Hardware Reference Manual](https://www.virtualdub.org/downloads/Altirra%20Hardware%20Reference%20Manual.pdf)
