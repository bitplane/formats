---
id: hsi-pal
name: "HSI PAL (Image Alchemy)"
also_known_as: []
kinds: ["raster"]
extensions: ["pal"]
mime_types: []
platforms: ["DOS", "Windows", "Unix"]
developers: ["Handmade Software"]
first_released: "<=1991"
date_basis: "sourced; 1991-03"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "second reader"]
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

- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf), appendix H (PDF); also [on archive.org](https://archive.org/details/manualzilla-id-5894277), where the text can be searched
- The manual of version 1.4, the file `ALCHEMY.DOC` in [this package](https://archive.org/details/msdos_shareware_fb_ALCHMY14): the same layout in a few lines, with an example of two colours

## Samples

No loose files were found. The manuals print small examples that can be typed in.

## Original software

- [Image Alchemy 1.4](https://archive.org/details/msdos_shareware_fb_ALCHMY14) (March 1991), DOS, shareware
- [Image Alchemy 1.5.1](https://archive.org/details/msdos_shareware_fb_ALCV151) (December 1991), DOS
- [Image Alchemy 1.6](https://archive.org/details/msdos_shareware_fb_ALCH16) (May 1992), DOS, with its manual and an addendum as text files
- [Image Alchemy 1.10](https://archive.org/details/alchemy.1.10.tar) (1997), Linux; its page says that it works on a modern Linux once the old library `libc.so.5` is installed

None of them was opened for this page.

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

- Date: `ALCHEMY.DOC` of [Image Alchemy 1.4](https://archive.org/details/msdos_shareware_fb_ALCHMY14), 20 March 1991, describes the file
- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf)
