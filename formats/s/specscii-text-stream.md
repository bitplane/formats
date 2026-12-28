---
id: specscii-text-stream
name: "SpecSCII text stream"
also_known_as: ["SPECSCII"]
kinds: ["text or character art"]
extensions: ["specscii", "C"]
mime_types: []
platforms: ["ZX Spectrum"]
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
needs: ["date", "original software"]
---

# SpecSCII text stream

A picture made of the letters and block characters of the ZX Spectrum, stored as the characters and control codes that the `PRINT` command of its BASIC takes. It is the Spectrum's counterpart of ANSI art. The name is also used for a different format with a header and its own letter shapes, see [ZX Spectrum SpecSCII](../z/zx-spectrum-specscii.md).

## How to recognise it

There is no signature, and the size isn't fixed. SpectraLab goes by the ending `.specscii`. The documentation of zx-image says that its files usually have the ending `.C`.

A file normally has many of the codes `10` to `17` (hexadecimal), each with its one or two values.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SpectraLab | reads and writes |
| zx-image | reads letters and four of the control codes |
| ZX-M8XXX | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the characters, control codes and block characters
- [SpectraLab's viewer](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_viewer.js): what it does with each code
- [zx-image: specscii](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/specscii.md) and [its reader](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/ZxImage/Plugin/Specscii/SpecsciiTokenParser.php). The repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [ZX-M8XXX's reader](https://github.com/Bedazzle/ZX-M8XXX/blob/d2d6cc7185838f97128903de2e33898c28abae7e/core/specscii.js). Some commits in its repository are marked as written with an AI assistant

## Samples

- [Examples in SpectraLab's repository](https://github.com/Bedazzle/SpectraLab/tree/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/examples/specscii)
- [`specscii.C`](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/example/specscii.C) in the repository of zx-image

## Original software

Not found. archive.org was searched, titles and full text, without a result. The BASIC of the computer makes such files too, because they hold what its `PRINT` command takes.

## Related formats

- [ZX Spectrum SpecSCII](../z/zx-spectrum-specscii.md): another format with nearly the same name, with the text `ZX_SSCII` at the start
- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md): a screen drawn with characters is often stored as a plain screen too
- [Scorpion GMX screen](../s/scorpion-gmx-screen.md): another ZX Spectrum picture with the ending `.c`

## Technical specification

The file is read from the start, byte by byte. The screen has 24 rows of 32 characters, 8 × 8 pixels each. After a character the place moves one to the right, and after the 32nd to the start of the next row. SpectraLab stops after the last row.

| Code | Values after it | Meaning |
| --- | --- | --- |
| `0D` | none | go to the start of the next row |
| `10` | 1 | ink, the colour of the letter, 0–7 |
| `11` | 1 | paper, the colour behind it, 0–7 |
| `12` | 1 | flash: 1 on, 0 off |
| `13` | 1 | bright: 1 on, 0 off |
| `14` | 1 | inverse: 1 swaps ink and paper |
| `15` | 1 | over: 1 draws on top of what is there |
| `16` | 2 | go to this row and column |
| `17` | 1 | go to this column |
| `20`–`7F` | none | a letter of the computer's own font |
| `80`–`8F` | none | a block character |

A block character splits the square into four parts. Each of the low four bits fills one: bit 0 the upper right, bit 1 the upper left, bit 2 the lower right, bit 3 the lower left.

The shapes of the letters aren't in the file. They come from the ROM of the computer, where `5E` is an arrow up, `60` a pound sign and `7F` a copyright sign.

SpectraLab skips the other codes below `20`, and moves places outside the screen to the last row or column.

## Open questions and notes

The readers differ:

- **Colours at the start.** SpectraLab starts with white on black, ZX-M8XXX with black on white, and zx-image with black on black. A file that sets both colours first looks the same in all three.
- **Codes from `90`.** SpectraLab draws every code from `80` to `FF` as a block character by its low four bits. ZX-M8XXX does that only up to `8F`. On the computer, higher codes are letters that the user can redefine, and words of the BASIC language.
- **Inverse, over and places.** zx-image acts on `10` to `13` only, so a file with the other codes comes out wrong there. SpectraLab can leave out the inverse code when it saves. ZX-M8XXX ignores "over".
- **Over.** On the computer it turns pixels around where the letter is set. SpectraLab only leaves the paper out and draws the letter over the old one.

## Sources

- Date: no source
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [SpectraLab's viewer](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_viewer.js)
- [zx-image: specscii](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/specscii.md)
- [its reader](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/ZxImage/Plugin/Specscii/SpecsciiTokenParser.php)
- [ZX-M8XXX's reader](https://github.com/Bedazzle/ZX-M8XXX/blob/d2d6cc7185838f97128903de2e33898c28abae7e/core/specscii.js)
