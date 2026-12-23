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

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: cpi](https://sembiance.com/fileFormatSamples/image/cpi/)

## Original software

- [Marco Pixel Editor 2.1](https://archive.org/details/a8b_Marco_Pixel_Editor_v2.1_1995_11_15_Marco) on archive.org

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Unpacked, the file is 7,936 bytes: 160×192 pixels of two bits, 40 bytes to a row. The four colours are fixed greys. To unpack it: when the same byte comes twice in a row, the next byte says how many more there are.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Marco_Pixel_Editor>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Marco_Pixel_Editor), CC0
- [recoil: `recoil.fu` line 17029](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17029)
- <https://archive.org/details/a8b_Marco_Pixel_Editor_v2.1_1995_11_15_Marco>
