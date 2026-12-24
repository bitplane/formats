---
id: true-paint-i
name: "True Paint I"
also_known_as: []
kinds: ["raster"]
extensions: ["mci", "mcp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: "True Paint I"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["truePaint"]
opened_by: "open tool"
status: researched
needs: []
---

# True Paint I

True Paint I is a graphics program for the Commodore 64. It was created by Fatum Pijakz and Robert 'GrABBA' Grabowski.

## How to recognise it

`.mci` files are exactly 19434 bytes long.

There also exists 'packed' versions of `.mci` files which share the same extension. Some websites assign an arbitrary extension of `.mcp` to the packed versions.

## Versions and variants

| Kind | Size |
|---|---|
| plain | 19434 bytes |
| packed | smaller; the same extension, or `.mcp` |

RECOIL finds both kinds only under `.mci`. It takes a `.mcp` file for a [McPainter](../m/mcpainter.md) picture from an 8-bit Atari, which is another format of 16,008 bytes.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | reads both kinds; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout below is from the wiki; RECOIL reads the same places in the file.

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout
- [GoDot: TruePaint loader](https://www.godot64.de/german/l_trupnt.htm): the parts of the file, and what the packed kind is like (in German)

## Samples

- [dexvert samples: truePaint](https://sembiance.com/fileFormatSamples/image/truePaint/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The file starts with a two-byte memory address, which the table below leaves out. It has two pictures in the many-colour mode of the Commodore 64. They are shown in turn, with the second one moved sideways by one pixel, so that the eye sees more colours and finer detail.

### Packed files

From RECOIL's source. The file is read from its last byte towards its start, and the picture is also written from its end to its start. A table of up to nine marks stands at offsets 129 to 137, counted from the start of the file with the memory address. The kind of mark number n is at 120 + n. RECOIL looks for a byte in the table from the last mark to the first. A byte that isn't a mark stands for itself.

| Kind | Meaning |
| --- | --- |
| `00` | the byte at offset 133 + n, twice |
| `07` | next byte: a count; the byte at offset 79, count + 2 times |
| `0B` | the byte at offset 79, three times |
| `11` | next byte: a count, then a byte that is repeated count + 2 times |
| `17` | the next byte, three times |
| `19` | the next byte stands for itself |

What the ArchiveTeam wiki says:

### Format

```
$0000 - $03E8:  Screen-RAM 1
$03E8        :  Background color
$0400 - $2340:  Bitmap 1
$2400 - $4340:  Bitmap 2
$4400 - $47E8:  Screen-RAM 2
$4800 - $4BE8:  Color-RAM
```

The load address is `$9C00`; GoDot's page also names `$1C00`. The C64 format list and GoDot's page have the same layout as above. In both pictures two bits are a pixel: 00 the background, 01 the high half of the screen colour, 10 its low half, 11 the colour memory, which both pictures share. On disk, the name has 16 characters with `MCI` at the end, and a plain file takes 77 blocks. A packed file is a program that shows the picture by itself.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=31593>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/True_Paint_I), CC0
- [dexvert: `src/format/image/truePaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/truePaint.js)
- [recoil: `recoil.fu` line 11066](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11066)
- [RECOIL's `recoil.fu`, line 11053](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11053)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: TruePaint loader](https://www.godot64.de/german/l_trupnt.htm)
