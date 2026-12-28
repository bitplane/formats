---
id: c64-uifli-editor
name: "C64 UIFLI-editor"
also_known_as: []
kinds: ["raster"]
extensions: ["uif", "ufi", "uf2"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Crest"]
first_released: "<=1998"
date_basis: "sourced limit: the date of a disk with the first version"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# C64 UIFLI-editor

Two UFLI pictures for the Commodore 64 in one file. They are shown in turn, so that their colours mix.

## How to recognise it

There is no signature. The extension is `.uif`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed from the end, two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeUif`
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout of both pictures

## Samples

None recorded yet.

## Original software

- [UIFLI Editor 1.0](https://archive.org/download/Commodore_C64_TOSEC_2012_04_23/Commodore_C64_TOSEC_2012_04_23.zip/Commodore%20C64%20%5BTOSEC%20v2012-04-23%5D/Applications/Commodore%20C64%20-%20Applications%20-%20%5BD64%5D%20%28TOSEC-v2012-04-08_CM%29/UIFLI%20Editor%20v1.0%20%2819xx%29%28Crest%29.zip) (Crest): a disk image from TOSEC's collection
- [UIFLI Editor 1.0, the program alone](https://archive.org/download/Commodore_C64_TOSEC_2012_04_23/Commodore_C64_TOSEC_2012_04_23.zip/Commodore%20C64%20%5BTOSEC%20v2012-04-23%5D/Applications/Commodore%20C64%20-%20Applications%20-%20%5BPRG%5D%20%28TOSEC-v2012-04-14_CM%29/UIFLI%20Editor%20v1.0%20%2819xx%29%28Crest%29.zip)

## Related formats

- [UFLI-editor](../c/c64-ufli-editor.md): the single picture

## Technical specification

The file is packed. After the load address, the third byte is the mark. The data is read from the end of the file towards the start, and the picture is written from its end as well: the mark is followed by a count, where 0 means 256, and the byte to repeat. So in the file the byte comes first, then the count, then the mark. Other bytes stand for themselves.

Unpacked there are 32,576 bytes, two pictures of 16,384 bytes each, the second one cut off after its bitmap:

| Place in a picture | Memory (first, second) | Content |
|---|---|---|
| 0 | `$4000`, `$C000` | four sets of colours, 1,024 bytes apart |
| 4,096 | `$5000`, `$D000` | 60 sprites of 64 bytes |
| 7,936 | `$5F00`, `$DF00` | a sprite that covers the first 24 pixels |
| 8,000 | `$5F40`, `$DF40` | an empty sprite |
| 8,176 | `$5FF0`, `$DFF0` | colour of the sprites |
| 8,177 | `$5FF1`, `$DFF1` | colour of the border |
| 8,192 | `$6000`, `$E000` | bitmap, 8,000 bytes |

Colours, sprites and bitmap work together as in a [UFLI picture](../c/c64-ufli-editor.md). Each picture shows 288 × 200 pixels, and RECOIL mixes the colours of the two.

## Open questions and notes

- The colour of the sprites: the C64 format list has it at 8,176 of each picture. RECOIL reads the byte at 4,080 of the first picture for both.
- The list gives the extensions `.ufi` and `.uf2`, RECOIL reads `.uif`. The list calls the load address unknown.

## Sources

- Date, as a limit: the disk magazine News Press 17b of 16 February 1998 has `UIFLI-EDITOR V.1`, by the disk lists of `Derbyshire_Ram_Collection_Complete_Public_Version.b` in the [Scenebase collection](https://archive.org/details/scenebase-complete_202508)
- [recoil: `recoil.fu` line 12217](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12217)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
