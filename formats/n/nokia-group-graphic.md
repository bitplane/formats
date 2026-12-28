---
id: nokia-group-graphic
name: "Nokia Group Graphic"
also_known_as: ["NGG"]
kinds: ["raster"]
extensions: ["ngg"]
mime_types: []
platforms: ["mobile phones"]
developers: ["Nokia"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1998"
registry_ids:
  just_solve: "Nokia Group Graphic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaGroupGraphics"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Nokia Group Graphic

A small black and white picture that is shown on some Nokia phones for a group of callers. It is nearly the same as [Nokia operator logo](../n/nokia-operator-logo.md).

## How to recognise it

Begins with the text `NGG`. The extension is `.ngg`.

Names other tools give it: `Nokia Group Graphics bitmap`, `deark: ngg`, `Nokia Group Graphics :ngg:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| Netpbm | `pbmtonokia -fmt NGG` writes it |
| [Ringtone Tools](http://www.mikekohn.net/file_formats/ringtonetools.php) | reads and writes |
| XnView | in its format list |
| [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor) | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Nokia. deark's source says that it was not made from an official description.

## Samples

- [KESSLER Wireless Design - Samples](http://www.kessler-design.com/wireless/samples.html)
- [dexvert samples: nokiaGroupGraphics](https://sembiance.com/fileFormatSamples/image/nokiaGroupGraphics/)

## Original software

None recorded yet.

## Related formats

- [Nokia operator logo](../n/nokia-operator-logo.md): the same picture data with another header

## Technical specification

From deark's source. The header has 16 bytes. The width is at byte 6 and the height at byte 8, as 2-byte little-endian numbers. Then every pixel is one character: `0` for white and anything else for black.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Group_Graphic), CC0
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 298
- [Netpbm: `pbmtonokia.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtonokia.c)
- <http://www.mikekohn.net/file_formats/ringtonetools.php>
