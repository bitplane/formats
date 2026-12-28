---
id: nokia-operator-logo
name: "Nokia Operator Logo"
also_known_as: ["NOL"]
kinds: ["raster"]
extensions: ["nol"]
mime_types: []
platforms: ["mobile phones"]
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1998"
registry_ids:
  just_solve: "Nokia Operator Logo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaOperatorLogo"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Nokia Operator Logo

A small black and white picture that some Nokia phones show in place of the name of the phone company. It is normally 72×14 or 78×21 pixels.

## How to recognise it

Begins with the text `NOL`, then `00 01 00`. The extension is `.nol`.

Names other tools give it: `Nokia Operator Logo bitmap`, `deark: nol`, `Nokia Operator Logo :nol:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [Gammu](https://wammu.eu/gammu/) (C) | reads and writes |
| deark | decodes the picture |
| wuimg | decodes the picture |
| Netpbm | `pbmtonokia -fmt NOL` writes it |
| [Ringtone Tools](http://www.mikekohn.net/file_formats/ringtonetools.php) | reads and writes |
| XnView | in its format list |
| [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor) | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Nokia. deark's source says that it was not made from an official description.

## Samples

- [Free Operator Logos](http://www.funsms.net/operator_logos.htm) (some of the files and links, such as [136oplogos.zip](http://www.funsms.net/software/logo/136oplogos.zip) ([archived copy](https://web.archive.org/web/20110203115951/http://funsms.net/software/logo/136oplogos.zip)))
- [KESSLER Wireless Design - Samples](http://www.kessler-design.com/wireless/samples.html)
- [dexvert samples: nokiaOperatorLogo](https://sembiance.com/fileFormatSamples/image/nokiaOperatorLogo/)

## Original software

None recorded yet.

## Related formats

- [Nokia group graphic](../n/nokia-group-graphic.md): the same picture data after a shorter header
- [Nokia Logo Manager bitmap](../n/nokia-logo-manager-bitmap.md): can hold the same picture

## Technical specification

From deark's source. The header has 20 bytes. The width is at byte 10 and the height at byte 12, as 2-byte little-endian numbers. Then every pixel is one character: `0` for white and anything else for black.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Operator_Logo), CC0
- [dexvert: `src/format/image/nokiaOperatorLogo.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nokiaOperatorLogo.js)
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 301
- [Netpbm: `pbmtonokia.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtonokia.c)
- [Gammu: `gsmlogo.c`](https://github.com/gammu/gammu/blob/8e64d705111b379ca55b9d09fdfa615c7ef5a5bc/libgammu/service/gsmlogo.c)
- [wuimg: `FORMATS.txt`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/FORMATS.txt)
- <http://www.mikekohn.net/file_formats/ringtonetools.php>
