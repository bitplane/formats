---
id: msx-basic-graphics
name: "MSX BASIC graphics"
also_known_as: ["MSX screen dump", "BSAVE", "MSX2 interlaced Screen 5-8", "MSX2+ Screen 10 / 12 (YJK)"]
kinds: ["raster"]
extensions: ["grp", "sc2", "sc5", "sc6", "sc7", "sc8", "scc", "s15", "s16", "s17", "s18", "sca", "scb", "sra", "srs", "yjk", "s1a", "s1c", "pt", "ct", "nt", "pt1", "pt2", "pt3", "ct1", "ct2", "ct3", "nt1", "nt2", "nt3"]
mime_types: []
platforms: ["MSX", "MSX2", "MSX2+"]
developers: []
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "MSX BASIC graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["msxBASIC"]
opened_by: "open tool"
status: researched
needs: []
---

# MSX BASIC graphics

Pictures of MSX home computers, saved straight from the memory of the video chip with the BASIC command `BSAVE`. There is one kind for each screen mode. They are the MSX version of [BSAVE images](../b/bsave-image.md).

## How to recognise it

Begins with `FE 00 00`. The next two bytes are the last address, low byte first, and then usually `00 00`. The extension tells the screen mode.

Names other tools give it: `MSX BASIC Graphics bitmap`, `MSX SC2/GRP`, `MSX GE5/GE6`, `MSX screen 7-12`.

## Versions and variants

| Screen | Picture | Extensions |
|---|---|---|
| 2 | 256×192, 15 colours | `.sc2`, `.grp` |
| 3 | 64×48, 15 colours | `.sc3` |
| 4 | 256×192, 16 colours | `.sc4` |
| 5 | 256×212, 16 colours | `.sc5`, `.ge5` |
| 6 | 512×212, 4 colours | `.sc6` |
| 7 | 512×212, 16 colours | `.sc7`, `.ge7` |
| 8 | 256×212, 256 colours | `.sc8`, `.ge8`, `.pic` |
| 10 | 256×212, 12,515 colours | `.sca`, `.s10` |
| 12 | 256×212, 19,268 colours | `.scc`, `.srs`, `.yjk`, `.s12`, `.scs` |

Source: ArchiveTeam wiki. Screens 5 to 12 can have twice as many rows, with the other half in a second file (`.s15`, `.s16`, `.s17`, `.s18`, `.s1a`, `.s1c`). Screens 5 to 8 need an MSX2, and 10 to 12 an MSX2+.

### Second halves (`.s15` to `.s18`)

The second half of a picture for MSX2 computers with twice as many rows as normal. The first half is an ordinary [MSX BASIC](../m/msx-basic-graphics.md) file, such as `.sc5`.

How to recognise it: Begins with `FE 00 00`, like the first half. The extension is `.s1` and the last digit of the screen mode.

Date: ~1985 (unsourced estimate).

### Screens 10 and 12

Pictures from MSX2+ computers with up to 19,268 colours at 256×212 pixels, saved straight from the video chip's memory.

How to recognise it: Plain files begin with `FE 00 00`. The extensions `.sca`, `.scb` and `.sra` are for screen 10, and `.scc`, `.srs` and `.yjk` for screen 12.

Date: ~1988 (unsourced estimate).

The three tables of screen 2 also come as files of their own, `.pt`, `.ct` and `.nt`, and cut into three parts, `.pt1` to `.nt3`.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes screens 2 to 8 and 10 to 12, with colours, second halves and sprites |
| wuimg | decodes the picture |
| XnView | named in its format list, depth unknown |
| [MSX Screen Converter](http://msx.jannone.org/conv/) | makes such files from modern pictures |

### Second halves (`.s15` to `.s18`)

| Program | What it does |
|---|---|
| RECOIL | puts both halves together when it opens the first one |

### Screens 10 and 12

| Program | What it does |
|---|---|
| RECOIL | decodes plain and packed files, also with the second half (`.s1a`, `.s1c`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

[gimp-msx-plugins](https://gitlab.com/thecker/gimp-msx-plugins) saves the separate tables of screen 2 from GIMP.

## Documentation

- [MSX GM2 exporter](https://gimp-msx-plugins.readthedocs.io/en/stable/user_guide/msx_gm2_exporter.html), the guide of a plug-in for GIMP, and [its source](https://gitlab.com/thecker/gimp-msx-plugins/-/blob/f77ad5eaa3ae687395492252b896d57e49e1c607/src/msx_gm2_export.c).

## Samples

- <http://www.msxarchive.nl/pub/msx/graphics/> → samp7.pma, samp8.pma
- [Xee forum thread](https://bitbucket.org/WAHa_06x36/xee/issues/310/support-for-msx-image-formats) (dead link, no archived copy found) → MSXImages2.zip
- <http://marmsx.msxall.com/msxvw/oldmsxvw/imgs.zip> ([archived copy](https://web.archive.org/web/20151028190300/http://marmsx.msxall.com/msxvw/oldmsxvw/imgs.zip))
- [dexvert samples: msxBASIC](https://sembiance.com/fileFormatSamples/image/msxBASIC/)

## Original software

An MSX computer writes such files itself, from BASIC.

- [MSX Viewer 5](https://marmsx.msxall.com/msxvw/msxvw5/download/MSX_Viewer_5.2.3_Win.zip): converter for Windows

## Related formats

- [BSAVE image](../b/bsave-image.md): the same idea on the IBM PC
- [Graph Saurus](../g/graph-saurus.md): similar files with their own packing
- [MSX2+ GLA / GLB / GLC / GLS](../m/msx2-gl-sh.md): pieces of such pictures

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `FE` |
| 1 | 2 | 0 |
| 3 | 2 | last address |
| 5 | 2 | 0 |
| 7 | | the video memory |

Colours, when they are saved, are at the place where the video chip's memory keeps them: offset 7,047 for screen 2 and 30,343 for screen 5. If they are missing, the standard colours are used.

### Second halves (`.s15` to `.s18`)

Each half has 212 rows. The computer shows them in turn, one half a row lower than the other, so that the picture seems to have 424 rows.

### Screens 10 and 12

From RECOIL's source. After a header of seven bytes comes one byte per pixel, with 192, 212 or 256 rows. Every four pixels share two colour values, called J and K, and each pixel has its own brightness, Y, with five bits.

In screen 10 the lowest brightness bit is a switch: when it is set, the pixel takes one of 16 fixed colours. These may be in a file with the same name and `.pla`.

### Separate tables of screen 2 (`.pt`, `.ct`, `.nt`)

The GIMP plug-in saves a picture of 256 x 192 pixels as the three tables that the video chip works with. The screen has three parts of 64 rows, one below the other, and each part has 256 blocks of 8 x 8 pixels.

| File | Size | Content |
|---|---|---|
| `.nt` | 768 | names: 1 byte for each place on the screen, the number of the block to show there |
| `.pt` | 6,144 | patterns: 8 bytes for each block, one for each row; the highest bit is the pixel on the left |
| `.ct` | 6,144 | colours: 8 bytes for each block, one for each row of the pattern |

In a colour byte the high half is the colour of the pixels that are 1, and the low half that of the pixels that are 0. Colour 0 is transparent.

Each table can also be cut into three files, one for each part of the screen: 256 bytes of names, 2,048 of patterns and 2,048 of colours. These can be shortened to the blocks that are in use. All files can have the seven-byte header shown above, or none. RECOIL reads the same three tables from a screen 2 file: the patterns at the start, the names at offset 6,144 and the colours at 8,192, counted after the header.

## Open questions and notes

- `.scc` is also a chart of the cross stitch program [StitchCraft](../s/stitchcraft-scc-pattern.md).

## Sources

- Date: <https://en.wikipedia.org/wiki/MSX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MSX_BASIC_graphics), CC0
- [dexvert: `src/format/image/msxBASIC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/msxBASIC.js)
- [recoil: `recoil.fu` line 7667](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7667)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 286
- [recoil: `recoil.fu` line 7832](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7832)
- [recoil: `recoil.fu` line 8184](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8184)
- [MSX GM2 exporter](https://gimp-msx-plugins.readthedocs.io/en/stable/user_guide/msx_gm2_exporter.html)
- [its source](https://gitlab.com/thecker/gimp-msx-plugins/-/blob/f77ad5eaa3ae687395492252b896d57e49e1c607/src/msx_gm2_export.c)
