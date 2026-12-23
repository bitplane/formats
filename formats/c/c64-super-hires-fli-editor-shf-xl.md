---
id: c64-super-hires-fli-editor-shf-xl
name: "C64 Super Hires FLI Editor / SHF-XL"
also_known_as: []
kinds: ["raster"]
extensions: ["shf", "shx"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["shfXLEdit"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# C64 Super Hires FLI Editor / SHF-XL

A detailed picture for the Commodore 64. Its colours change on every line, and movable objects (sprites) add more.

## How to recognise it

There is no signature. The extension is `.shf` or `.shx`.

## Versions and variants

| Extension | Program | Size | Picture |
|---|---|---|---|
| `.shf` | Super Hires FLI Editor | packed | 96 × 167 |
| `.shf` | Super Hires FLI Editor | 15,874 bytes | 208 × 167 |
| `.shx` | SHF-XL Edit | packed | 144 × 168 |
| `.shx` | SHF-XL Edit | 15,362 bytes | 144 × 168 |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed, one decoder each |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeShf` and `DecodeShx`

## Samples

- [dexvert samples: shfXLEdit](https://sembiance.com/fileFormatSamples/image/shfXLEdit/)

## Original software

None recorded yet.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [Super Hires Interlace FLI Editor](../c/c64-super-hires-interlace-fli-editor.md): two such pictures shown in turn

## Technical specification

From RECOIL's source. There are two colours for each group of 8 pixels on each line, and one bit per pixel. `.shf` pictures have two layers of sprites, `.shx` pictures one; each layer has one colour. Packed `.shf` files have their mark in the third byte and are read forwards. Packed `.shx` files are read from the end, and the mark is the last byte.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=12668>, a site that refuses automated readers
- [recoil: `recoil.fu` line 12142](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12142)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
