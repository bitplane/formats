---
id: atari-8-bit-super-irg-font
name: "Atari 8-bit Super-IRG font"
also_known_as: ["SIF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sif"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Bill Kendrick"]
first_released: "?1990"
date_basis: "unsourced estimate"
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

# Atari 8-bit Super-IRG font

A set of letters for Atari 8-bit computers with nearly twice the usual number of colours. Two fonts are shown in turn, so fast that their colours mix. The files come from SIFE, Bill Kendrick's Super IRG Font Editor.

## How to recognise it

There is no signature. The file has 2,048 bytes, or 2,052 with colours. The extension is `.sif`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 2,048 bytes, two blended fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [New Breed Software: SIFE](https://newbreedsoftware.com/atari/), what the editor does
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Sif`
- [SIFE.TXT](http://ftp.pigwa.net/stuff/collections/atari_forever/Tools%20-%20atr/Super%20IRG%20Font%20Editor/SIFE.TXT), Bill Kendrick, November 1997: the manual of the editor, with the size of its files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Interlace Character Editor](../a/atari-8-bit-interlace-character-editor.md): a later editor that also has this mode

## Technical specification

From RECOIL's source. Two fonts of 1,024 bytes follow each other. Each has 128 characters of 8 bytes, with two bits per pixel, so letters are 4 pixels wide. Showing the two in turn gives up to ten colours.

By the manual, four bytes with colours follow the letters. RECOIL takes only files of exactly 2,048 bytes and uses red, green and blue. When the editor loads a plain font of 1,024 bytes, it uses it for both halves.

## Open questions and notes

- The manual and RECOIL disagree about the size: 2,048 bytes and four colours, or 2,048 bytes alone. Which versions of the editor write the shorter file isn't known.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 18575](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18575)
- [New Breed Software](https://newbreedsoftware.com/atari/)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Sif`
- [SIFE.TXT](http://ftp.pigwa.net/stuff/collections/atari_forever/Tools%20-%20atr/Super%20IRG%20Font%20Editor/SIFE.TXT)
