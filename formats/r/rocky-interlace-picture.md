---
id: rocky-interlace-picture
name: "Rocky Interlace Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["rip"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Rocky Interlace Picture"
  pronom: ["fmt/1746"]
  wikidata: []
  loc: []
  dexvert: ["rockyInterlace"]
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Rocky Interlace Picture

Pictures for Atari's 8-bit computers. Many of them are two pictures shown in turn, so that the eye sees more colours than the computer has.

## How to recognise it

`.rip` files begin with ASCII "`RIP`".

Names other tools give it: `Rocky Interlace Picture bitmap`.

## Versions and variants

Byte 7 gives the kind of picture:

| Byte 7 | What it is | Source |
|---|---|---|
| `0E`, `0F`, `4F`, `8F`, `CF` | one picture, in the Atari's modes 15, 8, 9, 10 and 11 | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18007) |
| `1E`, `10` | two pictures in mode 15, with one or two palettes | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18007) |
| `20` | one picture in mode 10 and one in mode 9 | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18007) |
| `30` | the same, with new colours every two rows ("Multi RIP") | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18007) |

PRONOM has one entry, [fmt/1746](https://pronom.nationalarchives.gov.uk/fmt/1746).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all these kinds, packed or not |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: rockyInterlace](https://sembiance.com/fileFormatSamples/image/rockyInterlace/)

## Original software

None recorded yet.

## Related formats

- [RIPscrip](../r/ripscrip.md): a different format with the same extension

## Technical specification

From RECOIL's source.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 3 | `RIP` |
| 7 | 1 | kind of picture |
| 9 | 1 | way of packing; 0 is none |
| 11 | 2 | length of the header, little-endian |
| 13 | 1 | bytes in a row |
| 15 | 1 | rows |
| 17 | 1 | length of the title |
| 18 | 2 | `T:`, and then the title |

After the title come `09`, `CM:` and nine colours. The pixels begin where the header ends.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Rocky_Interlace_Picture), CC0
- [recoil: `recoil.fu` line 18007](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18007)
