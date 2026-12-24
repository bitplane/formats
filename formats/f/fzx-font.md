---
id: fzx-font
name: "FZX font"
also_known_as: ["FZX"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fzx"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Andrew Owen", "Einar Saukas"]
first_released: "2013"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["samples"]
---

# FZX font

A small bitmap font format for the ZX Spectrum with characters of different widths. It is made so that a short machine code routine can print text at any pixel.

## How to recognise it

There is no signature. A file starts with three bytes: height, letter spacing and the number of the last character.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [z88dk](https://github.com/z88dk/z88dk/blob/ac9450986a6584065635b10ea33365e42af648f2/libsrc/font/fzx/zx/z80/asm_fzx_putc.asm) | a compiler for Z80 machines with a library that prints these fonts |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/retro/fzx.py) | reads and writes the format and converts it to other font formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [z88dk, `README.md` of the FZX library](https://github.com/z88dk/z88dk/blob/ac9450986a6584065635b10ea33365e42af648f2/libsrc/font/fzx/README.md): the text of the FZX standard
- [z88dk, `asm_fzx_putc.asm`](https://github.com/z88dk/z88dk/blob/ac9450986a6584065635b10ea33365e42af648f2/libsrc/font/fzx/zx/z80/asm_fzx_putc.asm): the driver
- [monobit, `fzx.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/retro/fzx.py): a second reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[Amiga bitmap font (strike)](../a/amiga-bitmap-font.md) is another font format with characters of different widths.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | height: how far the next line of text is below this one |
| 1 | 1 | letter spacing: pixels added after each character |
| 2 | 1 | number of the last character |
| 3 | 3 for each character | table for the characters from 32 to the last |
| | 2 | end mark of the table |
| | | pictures |

**An entry of the table** starts with a number of 2 bytes, low byte first. Its low 14 bits are the distance to the picture, counted from the first byte of this entry. Its top 2 bits say how many pixels, 0 to 3, the character moves to the left before it is drawn. The third byte has the number of empty rows above the picture in its high 4 bits, and the width minus 1 in its low 4 bits.

**The end mark** has only the first 2 bytes of an entry. Its distance leads to the byte after the last picture.

**Pictures.** Each row takes 1 byte for widths up to 8 and 2 bytes for 9 to 16. The top row comes first and the highest bit is the leftmost pixel. The number of rows isn't stored: a picture ends where the next one starts. Empty rows at the bottom are left out, so the space may have no picture at all.

A font has 224 characters at most, up to 16 pixels wide and 192 pixels high.

## Open questions and notes

- The standard contradicts itself: one sentence counts the distance from the start of the table. Its example, a remark under the example and both readers count from the entry.
- monobit reads the letter spacing as a number with a sign.

## Sources

- Date: [z88dk, `README.md` of the FZX library](https://github.com/z88dk/z88dk/blob/ac9450986a6584065635b10ea33365e42af648f2/libsrc/font/fzx/README.md)
- [z88dk, `asm_fzx_putc.asm`](https://github.com/z88dk/z88dk/blob/ac9450986a6584065635b10ea33365e42af648f2/libsrc/font/fzx/zx/z80/asm_fzx_putc.asm)
- [monobit, `fzx.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/retro/fzx.py)
