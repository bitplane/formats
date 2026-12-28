---
id: hi-pic-creator
name: "Hi-Pic Creator"
also_known_as: []
kinds: ["raster"]
extensions: ["hpc"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Oxyron"]
first_released: "<=1992"
date_basis: "sourced limit: version 1.0 in circulation, 26 October 1992"
registry_ids:
  just_solve: "Hi-Pic Creator"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hiPic"]
opened_by: "open tool"
status: researched
needs: []
---

# Hi-Pic Creator

Hi-Pic Creator is a graphics program for the Commodore 64.

## How to recognise it

Files start with `0x0060` and are 9003 bytes in length.

Names other tools give it: `Koala Paint`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: hiPic](https://sembiance.com/fileFormatSamples/image/hiPic/)

## Original software

- [Hi-Pic Creator 1.0](https://archive.org/details/d64_Hi-Pic_Creator_v1.0_1992-10-26_Oxyron), Commodore 64, by Oxyron, disk image

It was not opened for this page.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: two bytes of load address, 8,000 bytes of pixels, and the colours from offset 8,002. One byte is left over at the end.

## Open questions and notes

- The [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived list, name Oxyron as the maker and say that the format is undocumented.

## Sources

- Date, maker: [the disk of version 1.0 at archive.org](https://archive.org/details/d64_Hi-Pic_Creator_v1.0_1992-10-26_Oxyron)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hi-Pic_Creator), CC0
- [recoil: `recoil.fu` line 10710](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10710)
