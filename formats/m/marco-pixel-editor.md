---
id: marco-pixel-editor
name: "Marco Pixel Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["cpi"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "Marco Pixel Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cpi"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Marco Pixel Editor

Pictures from Marco Pixel Editor, a drawing program for 8-bit Atari computers.

## How to recognise it

There is no signature. The extension is `.cpi`, which other formats use too.

## Versions and variants

Only version 2.1 of the program, from 15 November 1995, was found.

The program can save a picture in two ways, and finds out by itself which one it loads (manual):

| Kind | Extension | Command |
|---|---|---|
| packed | `.cpi` | Write |
| plain | `.pic` or another | Save |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of Marco Pixel Editor 2.1](http://ftp.pigwa.net/stuff/collections/atari_forever/Tools%20-%20atr/MARCO%20PIXEL%20EDITOR%202.1/MPE.DOC), by the author, 1994–95: the screen mode, the colours and the two ways to save, but not the packing
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCpi` and `CpiStream`: the packing

## Samples

- [dexvert samples: cpi](https://sembiance.com/fileFormatSamples/image/cpi/)

## Original software

- [Marco Pixel Editor 2.1](https://archive.org/details/a8b_Marco_Pixel_Editor_v2.1_1995_11_15_Marco) on archive.org

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source and the manual. The picture is a Graphics 15 screen: 160×192 pixels of two bits, 40 bytes to a row, the highest bits left.

**Packing.** If a byte is followed by another one of the same value, a third byte n follows. The value is then written n + 1 times in all, so the two bytes in the file aren't counted extra. A byte whose neighbour is different stands for itself.

Unpacked there are 7,936 bytes. The picture takes the first 7,680; RECOIL doesn't use the last 256.

**Colours.** The file doesn't hold any that RECOIL knows of, and it always shows four greys: `00`, `0C`, `08` and `04` for the values 0 to 3. In the program the four colours can be changed. The manual gives 13, 9, 5 and 0 as the start values.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Marco_Pixel_Editor>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Marco_Pixel_Editor), CC0
- [recoil: `recoil.fu` line 17029](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17029)
- <https://archive.org/details/a8b_Marco_Pixel_Editor_v2.1_1995_11_15_Marco>
- [Manual of Marco Pixel Editor 2.1](http://ftp.pigwa.net/stuff/collections/atari_forever/Tools%20-%20atr/MARCO%20PIXEL%20EDITOR%202.1/MPE.DOC)
