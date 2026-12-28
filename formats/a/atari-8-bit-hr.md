---
id: atari-8-bit-hr
name: "Atari 8-bit HR picture"
also_known_as: []
kinds: []
extensions: ["hr"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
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
needs: ["date", "samples", "original software", "documentation", "developer", "second reader"]
---

# Atari 8-bit HR picture

Two black and white pictures for the Atari 8-bit computers that are shown in turn, so that the eye sees a third shade, grey. The program that made these files is not known.

## How to recognise it

There is no signature. RECOIL accepts files of exactly 16,384 bytes with the ending `.hr`. Other formats use the same ending, for example [HR (TRS-80)](../h/hr-trs-80.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [RECOIL](https://recoil.sourceforge.net/) | decodes the picture; mixes both pictures into one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil.fu, `DecodeAtari8Hr`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu): RECOIL's reader
- [RECOIL's list of formats](https://recoil.sourceforge.net/formats.html): gives size and number of colours

## Samples

None recorded yet.

## Original software

Not found. The program is not known. The list of Atari graphics programs at [atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika) was looked through.

## Related formats

- [Hard Interlace Picture](../h/hard-interlace-picture.md): also two pictures in turn, with shades of grey
- [Atari 8-bit ANTIC / GTIA screen dump](../a/atari-8-bit-antic-gtia-screen-dump.md): single screens of the same computers

## Technical specification

From RECOIL's source. No second reader was found.

| Offset | Size | Content |
|---|---|---|
| 0 | 7,648 | first picture |
| 7,648 | 544 | not read |
| 8,192 | 7,648 | second picture |
| 15,840 | 544 | not read |

Each picture is 256 × 239 pixels, 1 bit per pixel, 32 bytes per line, from top to bottom. The highest bit is the left pixel. 0 is black and 1 is white. There are no colours in the file. A point that is white in only one of the two pictures looks grey.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil.fu, `DecodeAtari8Hr`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [RECOIL's list of formats](https://recoil.sourceforge.net/formats.html)
