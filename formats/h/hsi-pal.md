---
id: hsi-pal
name: "HSI PAL (Image Alchemy)"
also_known_as: []
kinds: ["raster"]
extensions: ["pal"]
mime_types: []
platforms: ["DOS", "Windows", "Unix"]
developers: ["Handmade Software"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "a second reader"]
---

# HSI PAL (Image Alchemy)

A palette as text, for the picture converter Image Alchemy. With one such file, many pictures can be brought to the same colours.

## How to recognise it

The first line is `PAL`. The second is a whole number from 2 to 256.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Image Alchemy | Reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf), appendix H (PDF)

## Samples

None recorded yet.

## Original software

- Image Alchemy

## Related formats

- [BIF (Image Alchemy)](../b/bif-image-alchemy.md): a picture format of the same program.
- [JASC palette](../j/jasc-palette.md) and [Microsoft RIFF Palette](../m/microsoft-riff-palette.md): other palettes with the ending `.pal`

## Technical specification

A text file:

| Line | Content |
|---|---|
| 1 | `PAL` |
| 2 | number of colours, 2 to 256 |
| from 3 | red, green and blue of one colour, each 0 to 255 |

Whatever follows the three numbers of a colour is a remark and is skipped. The manual's example also has a remark after the number of colours. Its remarks begin with `;`.

The program makes these files in two ways. With `-l` it takes the palette out of one picture. With `-L` it works out one palette for several pictures. The palette is then given to a conversion with `-f`, which picks the nearest colours, or with `-F`, which only changes the colours of the palette numbers (false colour).

## Open questions and notes

- Only the manual was read. No program other than Image Alchemy was searched for.

## Sources

- Date: no source
- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf)
