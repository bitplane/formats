---
id: psftools-font-text
name: "PSF Tools font text"
also_known_as: ["psf2txt", "%PSF2"]
kinds: ["game graphics, sprite or bitmap font", "text or character art"]
extensions: ["txt"]
mime_types: []
platforms: []
developers: ["John Elliott"]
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
needs: ["date", "samples"]
---

# PSF Tools font text

A [PC Screen Font (PSF)](../p/pc-screen-font.md) as plain text, to be changed in a text editor. The programs `psf2txt` and `txt2psf` in John Elliott's PSF Tools turn a font into this and back.

## How to recognise it

The first line is `%PSF2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PSF Tools](https://www.seasip.info/Unix/PSF/index.html) (C) | `psf2txt` and `txt2psf` |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/psf2txt.py) (Python) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `psf2txt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/psf2txt.py), source of another reader and writer

## Samples

None recorded yet.

## Original software

- [PSF Tools](https://www.seasip.info/Unix/PSF/index.html)

## Related formats

- [PC Screen Font (PSF)](../p/pc-screen-font.md): the font itself
- [hexdraw font text](../h/hexdraw-font.md): letters drawn with the same signs

## Technical specification

From the source of monobit, which writes it so:

```
%PSF2
Version: 0
Flags: 1
Length: 256
Width: 8
Height: 16
%
// Character 0
Bitmap: -------- \
        --####-- \
Unicode: [00000041];
```

- Flag 1 means that the characters have Unicode numbers.
- A line with `%` stands before every character.
- `#` is a pixel that is on and `-` one that is off. All rows but the last end with a space and a backslash.
- Lines with `//` are comments.
- After `Unicode:` comes each number in brackets with a semicolon behind it, in hex.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [monobit: `psf2txt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/psf2txt.py)
