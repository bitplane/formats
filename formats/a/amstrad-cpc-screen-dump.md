---
id: amstrad-cpc-screen-dump
name: "Amstrad CPC screen dump"
also_known_as: ["SCR"]
kinds: ["raster"]
extensions: ["scr", "cpc"]
mime_types: []
platforms: ["Amstrad CPC"]
developers: ["Amstrad"]
first_released: "1984"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Amstrad CPC screen dump

A copy of the screen memory of an Amstrad CPC home computer. Many programs for it saved pictures this way.

## How to recognise it

There is no signature for the plain kind. Files are usually 16,384 bytes long, plus 128 with the computer's disk header. Packed files start with `PKSL`, `PKUL`, `PKVL`, `PKVP`, `PKSP` or similar.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Normal screen, 16,384 bytes | not found | 320 × 200 pixels | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| Small screen, 15,872 bytes | not found | 256 × 192 pixels | as above |
| Large screen, 31,936 bytes | not found | 384 × 272 pixels, filling the border | as above |
| Packed screens | not found | The same three sizes, packed, with a four-letter mark in front | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: colours come from a second file (.pal) when there is one |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAmstradScr`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Amstrad plus SCR + KIT](../a/amstrad-plus-scr-kit.md): the same with 4,096 colours to choose from
- [Advanced Art Studio](../a/advanced-art-studio.md): a program that saves this kind of file

## Technical specification

From RECOIL's source. The file holds the screen memory as it is. The colours and the screen mode are not in it: they come from a `.pal` file with the same name, 239 bytes long, whose first byte is the mode.

- mode 0: 160 × 200 pixels, 16 colours
- mode 1: 320 × 200 pixels, 4 colours
- mode 2: 640 × 200 pixels, 2 colours

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Amstrad CPC](https://en.wikipedia.org/wiki/Amstrad_CPC) (the year the computer came out)
- [recoil: `recoil.fu` line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 42
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAmstradScr`
