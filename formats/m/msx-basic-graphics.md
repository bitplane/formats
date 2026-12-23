---
id: msx-basic-graphics
name: "MSX BASIC graphics"
also_known_as: []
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
status: draft
needs: ["versions", "specification"]
---

# MSX BASIC graphics

MSX BASIC graphics refers to a family of raster graphics formats associated with MSX computers, and apparently MSX BASIC in particular. They appear to be the MSX version of [BSAVE Image](../b/bsave-image.md).

## How to recognise it

Names other tools give it: `MSX BASIC Graphics bitmap`, `MSX SC2/GRP`, `MSX GE5/GE6`, `MSX screen 7-12`, `Msx 2 Screen :msx2:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| RECOIL | decodes the picture: screens 2 to 8 and 10 to 12, with palettes, second fields and sprites |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [MSX Screen Converter](http://msx.jannone.org/conv/)
- [PIC2MSX (GUI) and PICMSX (CMD)](http://www.msxblue.com/temp2/PIC2MSX.zip)
- [MSXViewer5 Screen Converter (MarMSX)](https://marmsx.msxall.com/msxvw/msxvw5/download/MSX_Viewer_5.2.3_Win.zip)

## Documentation

### More links

- [Xee forum thread (taken down)](https://bitbucket.org/WAHa_06x36/xee/issues/310/support-for-msx-image-formats)

## Samples

- <http://www.msxarchive.nl/pub/msx/graphics/> → samp7.pma, samp8.pma
- [Xee forum thread](https://bitbucket.org/WAHa_06x36/xee/issues/310/support-for-msx-image-formats) → MSXImages2.zip
- <http://marmsx.msxall.com/msxvw/oldmsxvw/imgs.zip>
- [dexvert samples: msxBASIC](https://sembiance.com/fileFormatSamples/image/msxBASIC/)

## Original software

None recorded yet.

## Related formats

- [Graph Saurus](../g/graph-saurus.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Formats

| Format name | Format details | Ext. | Signature | File size |
|---|---|---|---|---|
| Screen 2 | 256x192, 15 colors | .SC2 .GRP | `FE 00 00 FF 37 00 00` | 14343 or 16391 |
| Screen 3 | 64x48, 15 colors | .SC3 | `FE 00 00 ?` | ? |
| Screen 4 | 256x192, 16 colors | .SC4 | `FE 00 00 ?` | 16391 |
| Screen 5 | 256x212, 16 colors | .SC5 .GE5 | `FE 00 00 ?` | ? |
| Screen 5 Interlaced | 256x424, 16 colors | .SC5 .S15 | `FE 00 00 ?` | 30375 |
| Screen 6 | 512x212, 4 colors | .SC6 | `FE 00 00 ?` | ? |
| Screen 6 Interlaced | 512x424, 4 colors | .SC6 .S16 | `FE 00 00 ?` | ? |
| Screen 7 | 512x212, 16 colors | .SC7 .GE7 | `FE 00 00 FF D3 00 00` | ? |
| Screen 7 Interlaced | 512x424, 16 colors | .SC7 .S17 | ? | ? |
| Screen 8 | 256x212, 256 colors | .SC8 .GE8 .PIC | `FE 00 00 FF D3 00 00` | ? |
| Screen 8 Interlaced | 256x424, 256 colors | .SC8 .S18 | ? | ? |
| Screen 10 | 256x212, 12,515 colors | .SCA .S10 (MSXViewer5 Screen Converter) | `FE 00 00 ?` | 54279 |
| Screen 10 Interlaced | 256x424, 12,515 colors | .SCA .S1A | `FE 00 00 ?` | ? |
| Screen 12 | 256x212, 19,268 colors | .SCC .SRS .YJK .S12 (MSX Screen Converter) .SCS (PIC2MSX / PICMSX) | `FE 00 00 FF D3 00 00` | 54279 |
| Screen 12 Interlaced | 256x424, 19,268 colors | .SCC .S1C | `FE 00 00 ?` | ? |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/MSX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MSX_BASIC_graphics), CC0
- [dexvert: `src/format/image/msxBASIC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/msxBASIC.js)
- [recoil: `recoil.fu` line 7667](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7667)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 286
