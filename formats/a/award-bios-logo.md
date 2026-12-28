---
id: award-bios-logo
name: "Award BIOS logo"
also_known_as: ["EPA", "AWBM"]
kinds: ["raster"]
extensions: ["epa", "bmp"]
mime_types: []
platforms: ["PC firmware"]
developers: ["Award Software"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1995"
registry_ids:
  just_solve: "Award BIOS logo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["epa"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Award BIOS logo

Award BIOS logo (also known as EPA or AWBM) is a family of image formats associated with Award BIOS firmware. These formats are used by those who wish to change the image shown on the boot screen of certain computers. The default image is usually an "Energy Star" logo.

## How to recognise it

Version 2 starts with `AWBM`. Version 1 has no signature; its first two bytes are its width and height in squares, most often `11 06` or `11 09`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | not found | Made of squares of 8 × 14 pixels with two colours each | [D. Dawson](https://web.archive.org/web/2005/http://www.icehouse.net/ddawson/awardepa.html) |
| 2, 16 colours | not found | Any size, in bit planes | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/awbm.c) |
| 2, 256 colours | not found | Any size, one byte per pixel | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/awbm.c) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| RECOIL | decodes the picture: old .epa with a cell map, and the AWBM kind |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Deark](http://entropymine.com/deark/)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

- [Award BIOS logo format (v1)](https://web.archive.org/web/2005/http://www.icehouse.net/ddawson/awardepa.html), archived copy
- [deark: `awbm.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/awbm.c), a reader for both versions
### More links
- [Changing the EPA logo in Award BIOS](http://www.drunkardswalk.dk/bios/Bioslogo.html)
- [Customize your BIOS Logos! (EPACoder 1.52, CBROM, Uniflash)](https://www.vogons.org/viewtopic.php?t=91378) (the site refuses automated readers; not checked)

## Samples

- [EPA Download](http://www.juggernaut.de/seiten/pcfun/bios/epadownload.htm)
- [dexvert samples: epa](https://sembiance.com/fileFormatSamples/image/epa/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Version 1, from Dawson's description:

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | width and height in squares, one byte each |
| 2 | width × height | colours of each square, foreground in the low 4 bits |
| | width × height × 14 | the squares, 14 bytes each, one bit per pixel |
| | 70 | a second, small picture: the Award logo, 3 × 2 squares. The first square is empty and not stored, so there are five of 14 bytes |

Version 2, from RECOIL's and deark's source: `AWBM`, width and height (2 bytes each, little-endian), the pixels, then `RGB ` and the palette, 3 bytes per colour. A file has 256 colours if `RGB ` stands at 8 + width × height. With 16 colours, every row is four planes of (width + 7) ÷ 8 bytes, lowest bit first. Palette values go from 0 to 63. In deark's notes, files with 16 colours usually have them in the order blue, green, red.

## Open questions and notes

- Inside a BIOS the logo is packed as an LHA archive.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Award_BIOS_logo), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 85
- [recoil: `recoil.fu` line 20743](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20743)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 61
- [Award BIOS logo format (v1)](https://web.archive.org/web/2005/http://www.icehouse.net/ddawson/awardepa.html), archived copy
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeEpa`, `DecodeAwbm`
- [deark: `awbm.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/awbm.c)
