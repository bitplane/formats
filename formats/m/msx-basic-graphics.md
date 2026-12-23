---
id: msx-basic-graphics
name: "MSX BASIC graphics"
also_known_as: ["MSX screen dump", "BSAVE"]
kinds: ["raster"]
extensions: ["grp", "sc2", "sc5", "sc6", "sc7", "sc8", "scc"]
mime_types: []
platforms: ["MSX"]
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

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes screens 2 to 8 and 10 to 12, with colours, second halves and sprites |
| wuimg | decodes the picture |
| XnView | named in its format list, depth unknown |
| [MSX Screen Converter](http://msx.jannone.org/conv/) | makes such files from modern pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found by the makers. RECOIL's source is the best description.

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

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `FE` |
| 1 | 2 | 0 |
| 3 | 2 | last address |
| 5 | 2 | 0 |
| 7 | | the video memory |

Colours, when they are saved, are at the place where the video chip's memory keeps them: offset 7,047 for screen 2 and 30,343 for screen 5. If they are missing, the standard colours are used.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/MSX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MSX_BASIC_graphics), CC0
- [dexvert: `src/format/image/msxBASIC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/msxBASIC.js)
- [recoil: `recoil.fu` line 7667](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7667)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 286
