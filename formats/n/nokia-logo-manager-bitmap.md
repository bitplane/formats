---
id: nokia-logo-manager-bitmap
name: "Nokia Logo Manager bitmap"
also_known_as: ["NLM", "Nokia Logo File"]
kinds: ["raster"]
extensions: ["nlm"]
mime_types: []
platforms: ["mobile phones"]
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1998"
registry_ids:
  just_solve: "Nokia Logo Manager bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaLogoManager"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Nokia Logo Manager bitmap

Small black and white pictures for Nokia phones, from the program Logo Manager. The file says what the picture is for: the operator's name, a caller, the start of the phone, or a picture message.

## How to recognise it

Begins with the text `NLM ` (with a space). The extension is `.nlm`.

Names other tools give it: `Nokia Logo Manager bitmap`, `deark: nlm`, `Nokia Logo File :nlm:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [Gammu](https://wammu.eu/gammu/) (C) | reads and writes; also files with several pictures |
| deark | decodes the first picture |
| wuimg | decodes the picture |
| IrfanView, [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor), [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer) | listed by the ArchiveTeam wiki |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the makers. deark's source says that it was not made from an official description.

## Samples

- <http://www.corsasport.co.uk/phone/corsasport.nlm>
- <http://www.smsxchange.com/account/whitepaper.pdf> - Has a [hex-encoded](https://fileformats.archiveteam.org/wiki/Hex_encoding) sample file
- [dexvert samples: nokiaLogoManager](https://sembiance.com/fileFormatSamples/image/nokiaLogoManager/)

## Original software

None recorded yet.

## Related formats

- [Nokia operator logo](../n/nokia-operator-logo.md), [Nokia group graphic](../n/nokia-group-graphic.md), [Nokia startup logo](../n/nokia-startup-logo.md), [Nokia picture message](../n/nokia-picture-message.md): other files for the same kinds of picture

## Technical specification

From the source of deark and Gammu. The header has 10 bytes:

| Byte | Meaning |
|---|---|
| 0 | `NLM ` |
| 4 | 1 |
| 5 | 0 operator, 1 caller, 2 start of the phone, 3 picture message |
| 6 | number of pictures, less 1 |
| 7, 8 | width and height |
| 9 | not described |

The pixels follow, one bit each. Every row begins on a new byte, and a 1 is black.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Logo_Manager_bitmap), CC0
- [dexvert: `src/format/image/nokiaLogoManager.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nokiaLogoManager.js)
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 299
- [Gammu: `gsmlogo.c`](https://github.com/gammu/gammu/blob/631ec47b1af85c8d15810fe978962fc1d5c14594/libgammu/service/gsmlogo.c)
- [wuimg: `FORMATS.txt`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/FORMATS.txt)
