---
id: xlib-mode-x-font
name: "XLIB Mode X font (FNT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Themie Gouthas"]
first_released: "<=1993"
date_basis: "sourced limit: [version 3 of XLIB](https://archive.org/details/XLIB03_ZIP), of 1993, has a font file `6X8B.FNT`"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# XLIB Mode X font (FNT)

A bitmap font for XLIB, a free graphics library for the VGA mode called Mode X.

## How to recognise it

No signature. The length fits the header: 4 bytes, then one byte for each row of each character. Many other fonts end in `.fnt`.

## Versions and variants

Characters all have the same width, or since February 1993 each has its own. None is wider than 8 pixels.

## What opens it

| Program | What it does |
|---|---|
| [XLIB](https://github.com/sceners/grumpys-source-pack-collection/tree/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06) (C and assembler, source open) | the library itself |

## Documentation

- [xlibref1.doc](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/XLIBREF1.DOC): the manual of XLIB 6, with the layout
- [xtext.asm](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/XTEXT.ASM): also describes fonts with characters of different width

## Samples

- [XLIB 6](https://github.com/sceners/grumpys-source-pack-collection/tree/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06): nine fonts, such as [crisp6x9.fnt](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/CRISP6X9.FNT) and [varswisb.fnt](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/VARSWISB.FNT)

## Original software

- [XLIB 6](https://github.com/sceners/grumpys-source-pack-collection/tree/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06), with source code and demos
- [XLIB 3](https://archive.org/details/XLIB03_ZIP), 1993

## Related formats

- [XLIB Mode X bitmap](../x/xlib-mode-x-bitmap.md): the pictures of the same library

## Technical specification

| Bytes | Content |
|---|---|
| 0 to 1 | code of the first character |
| 2 | height |
| 3 | width; 0 if each character has its own |
| from 4 | the characters, one byte for each row |

If the width is 0, one more byte with the width follows the rows of each character.

## Open questions and notes

None recorded yet.

## Sources

- [xlibref1.doc](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/XLIBREF1.DOC)
- [xtext.asm](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/XTEXT.ASM)
