---
id: rambrandt
name: "RAMbrandt"
also_known_as: []
kinds: ["raster"]
extensions: ["rm0", "rm1", "rm2", "rm3", "rm4"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "RAMbrandt"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rambrandt"]
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# RAMbrandt

Pictures from RAMbrandt, a painting program from 1985 for Atari's 8-bit computers. The last digit of the extension gives the screen mode.

## How to recognise it

There is no signature. Files that are not packed have 8,192 bytes. The extensions are `.rm0` to `.rm4`.

## Versions and variants

| Extension | Atari screen mode | Source |
|---|---|---|
| `.rm0` | 7 | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18203) |
| `.rm1` | 9 | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18203) |
| `.rm2` | 10 | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18203) |
| `.rm3` | 11 | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18203) |
| `.rm4` | 15 | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18203) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all five modes, packed or not |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: rambrandt](https://sembiance.com/fileFormatSamples/image/rambrandt/)

## Original software

None recorded yet.

## Related formats

- [Koala MicroIllustrator](../k/koala-microillustrator.md): files packed in the same way

## Technical specification

From RECOIL's source. The program itself wrote to disks with its own kind of folder: ten pictures on a disk, with names of 32 letters and no extension. A plugin wrote packed files.

A picture has the pixels, the colours, and a list of changes: at a given row, one colour is replaced by another. This way a screen can show more colours than usual.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/RAMbrandt>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RAMbrandt), CC0
- [recoil: `recoil.fu` line 18203](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18203)
