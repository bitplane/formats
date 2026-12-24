---
id: hires-fli-designer
name: "Hires FLI Designer"
also_known_as: []
kinds: ["raster"]
extensions: ["hfc"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Hires FLI Designer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hiresFLIDesigner"]
opened_by: "open tool"
status: researched
needs: []
---

# Hires FLI Designer

Hires FLI Designer is a graphics program for the Commodore 64.

## How to recognise it

Extension `.hfc`. Files are exactly 16,386 bytes long (RECOIL).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, under "Hires FLI (by Crest)"

## Samples

- [dexvert samples: hiresFLIDesigner](https://sembiance.com/fileFormatSamples/image/hiresFLIDesigner/)

## Original software

- [Hires FLI Designer](https://csdb.dk/release/?id=98268), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md): the graphics trick that it uses

## Technical specification

Two bytes of load address (`$4000`), then:

| Offset | Memory | Content |
|---|---|---|
| 2 | `$4000` | bitmap, 1 bit for each pixel, 8 bytes for each square from top to bottom |
| 8,194 | `$6000` | eight sets of colours, 1,024 bytes apart, one for each line of a square |

The file has 16,386 bytes. A set bit takes the high half of the colour byte, a clear bit the low half. The C64 format list gives this layout, and RECOIL reads the same places. RECOIL leaves out the first three squares of each row, where the video chip can't show new colours, and shows only 112 lines, so its picture has 296 by 112 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=178628>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hires_FLI_Designer), CC0
- [recoil: `recoil.fu` line 10817](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10817)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
