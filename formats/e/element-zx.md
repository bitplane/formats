---
id: element-zx
name: "eLeMeNt ZX (HGFX / HiResColor)"
also_known_as: []
kinds: ["raster"]
extensions: ["hgl", "hgh", "shr", "hrc", "546", "skl", "xkl", "hrx"]
mime_types: []
platforms: ["eLeMeNt ZX"]
developers: []
first_released: "~2021"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["elementZX"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# eLeMeNt ZX (HGFX / HiResColor)

Screen pictures for the eLeMeNt ZX, a modern computer based on the ZX Spectrum, with more colours and finer pixels than the original.

## How to recognise it

There are no signatures. RECOIL tells the kinds apart by extension and size.

## Versions and variants

| Extension | Picture | Source |
|---|---|---|
| `.hgl` | 256 by 192, 2 to 256 colours | RECOIL |
| `.hgh` | 512 by 192, 2 to 256 colours | RECOIL |
| `.shr` | 512 by 384, 2 to 16 colours | RECOIL |
| `.hrc` | 512 by 192, 15,360 bytes | RECOIL |
| `.hrx` | 512 by 192, 32 colours, 15,456 bytes | RECOIL |
| `.skl`, `.xkl` | two layers, one with a see-through colour; 13,825 and 30,913 bytes | RECOIL |
| `.546` | 720 by 546, 4 colours, 98,292 bytes | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: all the kinds above; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: elementZX](https://sembiance.com/fileFormatSamples/image/elementZX/)

## Original software

No program was found. The items of the Internet Archive were searched by the name of the computer. The forum of Spectrum Computing, which has a thread about the format, refuses automated readers.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: `.hgl`, `.hgh` and `.shr` files are bitplanes, one after the other, then the palette with 3 bytes per colour. `.hrx` files have a bitmap, one byte of colours for each 8 by 4 pixels, and a palette of 32 colours. No compression.

## Open questions and notes

Pages about the computer that were tried could not be opened.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 7455](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7455)
