---
id: cur
name: "CUR"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["cur"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "CUR"
  pronom: ["fmt/385"]
  wikidata: []
  loc: []
  dexvert: ["cur"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# CUR

CUR is a Microsoft Windows cursor format.

CUR files can have multiple icon images of different sizes in the same file, so that programs displaying them can pick the size that is appropriate for a particular use. Image data within the file is either in [BMP](../b/bmp.md) or [PNG](../p/png.md) format, with some header bytes defined by the CUR standard.

## How to recognise it

Files begin with bytes `00 00 02 00`.

Names other tools give it: `MS Windows cursor resource`, `Microsoft Windows Cursor`, `Windows Cursor shape`, `deark: ico (Windows Cursor)`, `deark: win1ico (Windows 1.0 cursor)`, `Windows Cursor Image :cur:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Microsoft Windows Cursor | not given | [fmt/385](https://pronom.nationalarchives.gov.uk/fmt/385) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads and writes |
| deark | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| GIMP | separate converter |
| ImageMagick (via dexvert) | separate converter |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [icoutils](http://www.nongnu.org/icoutils/) (icotool)
- [deark](https://entropymine.com/deark/)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/desktopworks/MOUSEPNT/>
- [dexvert samples: cur](https://sembiance.com/fileFormatSamples/image/cur/)

## Original software

None recorded yet.

## Related formats

- [ANI (Windows Animated Cursor)](../w/windows-animated-cursor.md)
- [CUR (Windows 1.0)](../w/windows-1-0-cursor.md)
- [ICO](../i/ico.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have a 6-byte fixed header, followed by one or more 16-byte directory entries, followed by the image data.

CUR format is very similar to [ICO](../i/ico.md) (icon) format.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CUR), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 815
- [dexvert: `src/format/image/cur.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cur.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 478
