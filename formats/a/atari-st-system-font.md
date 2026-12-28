---
id: atari-st-system-font
name: "Atari ST system font (FNT)"
also_known_as: ["Atari ST 8x16 font", "DEGAS Elite font", "Warp9 font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# Atari ST system font (FNT)

A plain list of 128 or 256 letters of 8 × 16 pixels for the text screen of the Atari ST. The files have no header.

## How to recognise it

Only the length tells: 4096 or 4098 bytes for 256 letters, or 2048 or 2050 bytes for 128 letters. The extension is `.fnt`, which other Atari fonts have too.

## Versions and variants

| Letters | Used by |
|---|---|
| 128 | the painting program DEGAS Elite |
| 256 | Warp9 |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | shows all letters as one picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeStFnt`
- Atari-Forum Wiki: [DEGAS Elite font](https://temlib.org/AtariForumWiki/index.php?title=DEGAS_Elite_Font_file_format&action=raw) and [Warp9 font](https://temlib.org/AtariForumWiki/index.php?title=Warp9_Font_file_format&action=raw)

## Samples

None recorded yet.

## Original software

- [DEGAS Elite 1.1](https://archive.org/details/degas-elite-v1.1), Tom Hudson, 1986, Atari ST, disk image. It is one of the programs that use such fonts, says the Atari-Forum Wiki

## Related formats

- [Atari ST GDOS font](../a/atari-st-gdos-font.md): fonts of any size, with a header

## Technical specification

From the source of RECOIL and the Atari-Forum Wiki, which agree. Each letter has 16 bytes, one for each row from the top. The highest bit is the left pixel.

A file with 2050 or 4098 bytes has two more bytes at the end. They are a number, high byte first: 1 if the font also looks good at half its height, 0 if not.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [DEGAS Elite font](https://temlib.org/AtariForumWiki/index.php?title=DEGAS_Elite_Font_file_format&action=raw)
- [Warp9 font](https://temlib.org/AtariForumWiki/index.php?title=Warp9_Font_file_format&action=raw)
