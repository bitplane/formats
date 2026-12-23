---
id: nokia-operator-logo
name: "Nokia Operator Logo"
also_known_as: []
kinds: ["raster"]
extensions: ["nol"]
mime_types: []
platforms: ["Nokia phones"]
developers: []
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nokia Operator Logo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaOperatorLogo"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Nokia Operator Logo

Nokia Operator Logo (NOL) is a bi-level raster image format used by some Nokia phones. NOL images are normally 72×14 or 78×21 pixels, though the format supports other sizes.

## How to recognise it

File begin with the ASCII string "`NOL`".

Names other tools give it: `Nokia Operator Logo bitmap`, `deark: nol`, `Nokia Operator Logo :nol:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: two-tone picture after a short header |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Ringtone Tools](http://www.mikekohn.net/file_formats/ringtonetools.php)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pbmtonokia, with "`-fmt NOL`" option (write-only)
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [Free Operator Logos](http://www.funsms.net/operator_logos.htm) (some of the files and links, such as [136oplogos.zip](http://www.funsms.net/software/logo/136oplogos.zip))
- [KESSLER Wireless Design - Samples](http://www.kessler-design.com/wireless/samples.html)
- [dexvert samples: nokiaOperatorLogo](https://sembiance.com/fileFormatSamples/image/nokiaOperatorLogo/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

File have a 20-byte header, followed by pixel data in ASCII text format.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Operator_Logo), CC0
- [dexvert: `src/format/image/nokiaOperatorLogo.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nokiaOperatorLogo.js)
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 301
