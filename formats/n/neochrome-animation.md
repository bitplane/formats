---
id: neochrome-animation
name: "NEOchrome Animation"
also_known_as: []
kinds: ["animation"]
extensions: ["ani"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Atari"]
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NEOchrome Animation"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# NEOchrome Animation

A short animation from NEOchrome, the paint program for the Atari ST. A part of the screen is stored again and again, once for each step.

## How to recognise it

Begins with `BA BE EB EA`. The extension is `.ani`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the frames, in shades of grey, since the file has no colours. It warns that they may be wrong |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NEOchrome Animation](https://temlib.org/AtariForumWiki/index.php/NEOchrome_Animation_file_format), Atari Forum Wiki: the layout, and how to switch on the hidden animation part of the program
- [Atari ST Graphics Formats](https://www.fileformat.info/format/atari/egff.htm), Encyclopedia of Graphics File Formats

## Samples

- [BIRD2.ANI](http://cd.textfiles.com/atarilibrary/atari_cd01/CYBER/DEMO.67/BIRD2.ANI)
- [dexvert samples: neochromeAnimation](https://sembiance.com/fileFormatSamples/video/neochromeAnimation/)

## Original software

The program was not found. Archive.org has papers about NEOchrome, but the titles searched there gave no disk of it:

- [NEOchrome manual](https://archive.org/details/neochrome-atari), 1986
- [NEOchrome flyer](https://archive.org/details/Atari_NEOchrome_flyer_1985), 1985

## Related formats

- [NEOchrome](../n/neochrome.md): the program's still pictures

## Technical specification

All numbers are big-endian. The header is 22 bytes long:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `BABEEBEA` |
| 4 | 2 | width in bytes, always a multiple of 8 |
| 6 | 2 | height in rows |
| 8 | 2 | size of one frame in bytes, plus 10 |
| 10 | 2 | horizontal position, less 1 |
| 12 | 2 | vertical position, less 1 |
| 14 | 2 | number of frames |
| 16 | 2 | speed: screen refreshes between frames |
| 18 | 4 | zero |

The frames follow, in the layout of the screen's memory with 16 colours. There is no palette in the file.

## Open questions and notes

- Where the colours should come from is not described. The wiki and deark both leave it open.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NEOchrome_Animation), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- <https://temlib.org/AtariForumWiki/index.php/NEOchrome_Animation_file_format>
- <https://www.fileformat.info/format/atari/egff.htm>
