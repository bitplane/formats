---
id: zx-spectrum-profi
name: "ZX Spectrum Profi"
also_known_as: []
kinds: ["raster"]
extensions: ["grf"]
mime_types: []
platforms: ["ZX Profi"]
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["profi"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ZX Spectrum Profi

Pictures for the Profi, a Soviet computer of 1991 that works like the [ZX Spectrum](../s/scr-zx-spectrum.md) but can show more pixels.

## How to recognise it

The size is always 30848 bytes, and the file starts with `00 02 F0 00 04 00 80 00 01 13`.

## Versions and variants

Only one kind is described: 512x240 pixels with 16 colours. zx-image's notes name other modes that the format has room for (Profi-mono, Profi-color, CGA and VGA), but neither zx-image nor RECOIL reads them. No source for their layout was found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the 512x240 kind; no writing |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zx-image: grf.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/grf.md): the header; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [RECOIL's `recoil.fu`, line 7274](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7274): a reader

## Samples

- [dexvert samples: profi](https://sembiance.com/fileFormatSamples/image/profi/)

## Original software

None found.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

The header has 128 bytes. Numbers have the low byte first. The names of the fields are from zx-image, the values from RECOIL, which accepts no others.

| Offset | Size | Meaning | Value |
|---|---|---|---|
| 0 | 2 | width in pixels | 512 |
| 2 | 2 | height in rows | 240 |
| 4 | 1 | bits per pixel | 4 |
| 5 | 1 | how colours are stored: 0 is pixel and colour bytes in turn, 1 a colour for each pixel | 0 |
| 6 | 2 | bytes per row | 128 |
| 8 | 1 | length of the header, in units of 128 bytes | 1 |
| 9 | 1 | `13` (hex) if a palette follows | `13` (hex) |
| 10 | 16 | palette, one byte for each colour: bits 5 to 7 green, 2 to 4 red, 0 and 1 blue | |
| 26 | 102 | reserved | |

The rows follow from the top. Every 8 pixels have two bytes. The first says which pixels are set, the highest bit for the left one. The second gives the two colours: bits 0 to 2 and bit 6 (as the highest bit) are the colour of the set pixels, bits 3 to 5 and bit 7 (as the highest bit) that of the others.

Each row is shown twice as high as a pixel is wide, about: RECOIL draws it twice, zx-image stretches the picture by 1.6384.

## Open questions and notes

- zx-image's notes call the kind it reads "AMOD=1", but by their own table that would be a colour for each pixel. RECOIL reads only files with 0 there, which fits the table and the way both tools read the pixels.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 7274](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7274)
- <https://en.wikipedia.org/wiki/List_of_ZX_Spectrum_clones>
- [zx-image: grf.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/grf.md)
