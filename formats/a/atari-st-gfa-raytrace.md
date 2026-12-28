---
id: atari-st-gfa-raytrace
name: "Atari ST GFA Raytrace"
also_known_as: ["GFA Raytrace"]
kinds: ["raster"]
extensions: ["sul", "scl", "suh", "sch", "sal", "sah"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "<=1999"
date_basis: "sourced limit: XnView's format list of October 1999 names it; our estimate without a source: about 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gfaRaytraceBitmap"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Atari ST GFA Raytrace

Pictures and short animations made by GFA Raytrace, a program for the Atari ST that computed pictures of 3D scenes. By changing the colours several times on each line it shows more of them than the computer normally can.

## How to recognise it

The file starts with three letters and a line end (`0D 0A`): `sul`, `scl`, `sal` or `sah`. TrID also knows `suh` and `sch`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.sul` | not found | Low resolution, not packed | [Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/GFA_Raytrace_file_format) |
| `.scl`, `.sch` | not found | Low and high resolution, packed | as above |
| `.suh` | not found | High resolution, not packed; like a DEGAS `.pi3` file | as above |
| `.sal`, `.sah` | not found | Animation of up to 10 pictures, packed | as above |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: listed as "GFA Raytrace" |
| XnView | named in its format list, depth unknown |
| nconvertWine (run by dexvert, wine) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: GFA Raytrace](https://temlib.org/AtariForumWiki/index.php/GFA_Raytrace_file_format)
- [zView: `gfartimg.c`](https://github.com/th-otto/zview/blob/1cf03620ec3517f9a9a88e0d4f56cdabdf186ee7/zview/plugins/gfartimg/gfartimg.c), a reader for the Atari with the code to unpack
- [wuimg: `atari.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/atari.c), a reader

## Samples

- [dexvert samples: gfaRaytraceBitmap](https://sembiance.com/fileFormatSamples/image/gfaRaytraceBitmap/)

## Original software

None recorded yet.

## Related formats

- [DEGAS](../d/degas-image.md): `.suh` files have the layout of its `.pi3` files

## Technical specification

From the Atari Forum Wiki and wuimg's source, for single pictures.

- the three letters and a line end
- a digit and a line end: 1, 2, 4 or 8, by which the height is divided
- in `.scl` files the colours and then the packed picture; in `.sul` files the picture and then the colours

The colours take 18,400 bytes divided by the digit and are never packed. The picture unpacks to 32,000 bytes divided by the digit, as in the Atari's screen memory. The wiki gives the colours first for both kinds, but zView and wuimg read `.sul` the other way round.

The wiki says that the packing is not described, but zView and wuimg have code for it. Bits are read from the highest down and give the picture in 16-bit words:

- `0`: a word of 0
- `10`: a word of `FFFF`
- `11`: the next 16 bits are the word

**Colours** (low resolution): there are 46 of 2 bytes for each row. Which one a pixel uses depends on its number c (0 to 15) and its column x (from 0). From wuimg's source:

1. If c is 0, k is 1. If c is 15 and x is 0, k is 0.
2. Otherwise let h be half of c, rounded down, times 20, and let l be the lowest bit of c. k is c + 1. Add 15 if x is more than h + 4 × l + 40, and 15 more if x is more than h + 16 × l + 188.
3. The colour is number 46 × y + k − 63 in the file, with the rows y counted from 0. In an animation it is 46 × y + k − 47. If the number is below 0, the colour is black.

Animations have a longer header: at offset 5 the number of pictures less 1 and at 9 the divisor, 4 bytes each with the high byte first. The two sources differ on the rest. wuimg takes 10 packed lengths of 4 bytes at offset 13, and the pictures from 53 on. The wiki gives one size at 13 and 10 offsets after it. Each picture has its own colours in front, except in `.sah` files.

## Open questions and notes

- The wiki says that `.suh` files begin like DEGAS files, but TrID found the letters `suh` in 2 files.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/19991001211954/http://perso.wanadoo.fr:80/pierre.g/html/formats.html), archived 1 October 1999
- [wuimg: `src/lib/atari.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/atari.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 171
- [dexvert: `src/format/image/gfaRaytraceBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gfaRaytraceBitmap.js)
- [Atari Forum Wiki: GFA Raytrace](https://temlib.org/AtariForumWiki/index.php/GFA_Raytrace_file_format)
- [wuimg: `atari.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/atari.c)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `GFA Raytrace Compressed image`, `GFA Raytrace Uncompressed image`
