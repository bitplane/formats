---
id: amiga-outline-font
name: "Amiga outline font (OTAG)"
also_known_as: ["OTAG", "outline tag file", "Bullet font"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["otag", "font"]
mime_types: []
platforms: ["AmigaOS", "AROS"]
developers: ["Commodore"]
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

# Amiga outline font (OTAG)

How AmigaOS keeps a font that can be scaled. The outlines are in files of another format, first [Intellifont](../i/intellifont.md). The `.otag` file says which program draws them and gives the weight, the slant and the sizes to offer. A tiny `.font` file makes the font appear in the list with the older [bitmap fonts](../a/amiga-bitmap-font.md).

## How to recognise it

A `.otag` file begins `80 00 10 01`, and the next 4 bytes are the size of the file, high byte first. The `.font` file that belongs to it is `0F 03 00 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [AROS](https://github.com/aros-development-team/AROS) | its font.datatype reads the sizes, its FTManager writes such files for TrueType and other fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Amiga Mail: [The Otag File Tags](http://amigadev.elowar.com/read/ADCD_2.1/AmigaMail_Vol2_guide/node00DC.html)
- AmigaOS: [`diskfonttag.h`](https://github.com/BartmanAbyss/vscode-amiga-debug/blob/055097bba74dd1b2f764dcb90781d2017bd1d499/bin/linux/opt/m68k-amiga-elf/sys-include/diskfont/diskfonttag.h), with all tags
- AROS: [`otag.c`](https://github.com/aros-development-team/AROS/blob/8ccf1f68268d68287c432f438a67c98fde200d74/workbench/classes/datatypes/font/otag.c), which reads a file, and [`fontinfo_class.c`](https://github.com/aros-development-team/AROS/blob/8ccf1f68268d68287c432f438a67c98fde200d74/workbench/system/ftmanager/fontinfo_class.c), which writes one

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Intellifont](../i/intellifont.md): the outlines for the engine `bullet`
- [Amiga bitmap font (strike)](../a/amiga-bitmap-font.md)
- [OpenType and TrueType font](../o/opentype-font.md)

## Technical specification

The file is a list of pairs, each a tag and a value of 4 bytes, high byte first. A tag of zero ends the list. Behind it come texts and lists. If bit 15 of a tag is set (hexadecimal 8000), its value is an offset from the start of the file to such a text or list, and otherwise the value itself. Texts end with a zero byte.

| Tag | Value | Needed |
|---|---|---|
| `80001001` | size of the file; always the first tag | yes |
| `80009002` | text: name of the engine, such as `bullet` | yes |
| `80009003` | text: name of the family | yes |
| `8000A005`, `8000A006`, `8000A007` | text: name of the bold, italic, and bold italic font | |
| `8000A009` | text: name of the upright font | |
| `80001010` | character set, two letters, such as `L1` for Latin 1 | yes |
| `80001011` | two numbers of 2 bytes. Size in points = height in pixels × first ÷ second | yes |
| `80002012` | width of the space | |
| `80002013` | 1 if all letters are equally wide | |
| `80001014` | 1 if the letters have serifs | yes |
| `80001015` | weight, 0 to 255: thin is about 40, book 120, bold 184, black 216 | yes |
| `80001016` | 0 upright, 1 slanted, 2 slanted to the left | yes |
| `80001017` | width, 0 to 255: condensed is about 112, normal 144, expanded 208 | yes |
| `80002018` | width of the space in relation to the height | |
| `80002019` | styles that programs must not make by calculation | |
| `80009020` | list: the number of sizes, then the sizes, 2 bytes each and rising; at most 20 | yes |
| `80001100` | number of private tags of the engine | yes |
| `80001101` and up | the private tags | |

The width of the space in `80002012` is in units of 1/2540 inch for letters of 250 points, where an inch has 72.307 points.

**Private tags of the engine `freetype2`**, which AROS uses for TrueType and other fonts:

| Tag | Value |
|---|---|
| `80009101` | text: the font file |
| `80009102` | 256 character codes of 2 bytes each |
| `80009103` | text: a file with more measures |
| `80001104` | how to measure the height |
| `80001105` | two numbers of 2 bytes: largest and smallest y, if the height is set by hand |
| `80001106` | number of the font in a file with several |

## Open questions and notes

- The writer in AROS leaves out the character set, though Commodore's text calls it necessary.
- The writer always puts 4 as the number of private tags, but it stores four to six of them.

## Sources

- Date: no source
- Amiga Mail: [The Otag File Tags](http://amigadev.elowar.com/read/ADCD_2.1/AmigaMail_Vol2_guide/node00DC.html)
- AmigaOS: [`diskfonttag.h`](https://github.com/BartmanAbyss/vscode-amiga-debug/blob/055097bba74dd1b2f764dcb90781d2017bd1d499/bin/linux/opt/m68k-amiga-elf/sys-include/diskfont/diskfonttag.h)
- AROS: [`otag.c`](https://github.com/aros-development-team/AROS/blob/8ccf1f68268d68287c432f438a67c98fde200d74/workbench/classes/datatypes/font/otag.c), [`fontinfo_class.c`](https://github.com/aros-development-team/AROS/blob/8ccf1f68268d68287c432f438a67c98fde200d74/workbench/system/ftmanager/fontinfo_class.c), [`globals.h`](https://github.com/aros-development-team/AROS/blob/8ccf1f68268d68287c432f438a67c98fde200d74/workbench/system/ftmanager/globals.h), [`tagitem.h`](https://github.com/aros-development-team/AROS/blob/8ccf1f68268d68287c432f438a67c98fde200d74/compiler/include/utility/tagitem.h), [`diskfont.h`](https://github.com/aros-development-team/AROS/blob/8ccf1f68268d68287c432f438a67c98fde200d74/compiler/include/diskfont/diskfont.h)
