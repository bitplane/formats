---
id: hires-interlace
name: "Hires Interlace"
also_known_as: []
kinds: ["raster"]
extensions: ["hlf"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Hires Interlace"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hlf"]
opened_by: "open tool"
status: researched
needs: []
---

# Hires Interlace

Hires Interlace is a graphics program for the Commodore 64.

## How to recognise it

Extension `.hlf`. Files begin with `00 20`, the load address, and are 24,578 bytes long (RECOIL).

## Versions and variants

RECOIL also reads two similar files with other sizes: `.hle` from the [Hireslace Editor](../c/c64-hireslace-editor.md) and `.vhi` from the [Vertical Hires Interlace Editor](../c/c64-vertical-hires-interlace-editor.md).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, under "Hires-Interlace v1.0 (by Feniks)"

## Samples

- [dexvert samples: hlf](https://sembiance.com/fileFormatSamples/image/hlf/)

## Original software

- [Highres Interlace 1.0](https://csdb.dk/release/?id=84444), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

A file has 24,578 bytes: two bytes of load address (`$2000`) and two pictures of 320 by 200 pixels that are shown in turn, one bit for each pixel.

| Offset | Memory | Content |
|---|---|---|
| 2 | `$2000` | bitmap of the first picture |
| 9,218 | `$4400` | colours, 1,000 bytes; for the second picture in RECOIL |
| 10,242 | `$4800` | colours, 1,000 bytes; for the first picture in RECOIL |
| 16,386 | `$6000` | bitmap of the second picture |

Each byte of colours is for one square of 8 × 8 pixels: the high half for the set bits, the low half for the clear bits.

## Open questions and notes

- The C64 format list gives the colours at `$4400` to the first picture and those at `$4800` to the second, the other way round than RECOIL. It also says that the load address is `$4000`, which doesn't fit its own table.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Hires_Interlace>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hires_Interlace), CC0
- [recoil: `recoil.fu` line 11039](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11039)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
