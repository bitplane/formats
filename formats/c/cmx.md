---
id: cmx
name: "CMX"
also_known_as: []
kinds: ["vector"]
extensions: ["cmx"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "CMX"
  pronom: ["x-fmt/34", "x-fmt/35"]
  wikidata: []
  loc: []
  dexvert: ["cmx"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# CMX

CMX (Corel Presentation Exchange, also known as Corel Metafile Exchange) is a vector graphics format associated with Corel software such as [CorelDRAW](../c/coreldraw.md). It is designed for portability, at the expense of features. CMX is based on [RIFF](https://fileformats.archiveteam.org/wiki/RIFF) or [RIFX](https://fileformats.archiveteam.org/wiki/RIFX).

There is also a compressed form of CMX: [CCX](../c/ccx-corel.md).

## How to recognise it

CMX files start with "`RIFF`" or "`RIFX`", and have "`CMX1`" at offset 8.

Names other tools give it: `Corel Metafile Exchange Image`, `Corel Presentation Exchange File`, `RIFF Datei: unbekannter Typ 'CMX1'`, `Generic RIFF file CMX1`, `deark: riff (Corel CMX)`, `Corel Metafile Exchange :cmx:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Corel Presentation Exchange File | 5.0 | [x-fmt/34](https://pronom.nationalarchives.gov.uk/x-fmt/34) |
| Corel Presentation Exchange File | 6 and Later | [x-fmt/35](https://pronom.nationalarchives.gov.uk/x-fmt/35) |

## What opens it

| Program | What it does |
|---|---|
| soffice | separate converter |
| uniconvertor | separate converter |
| XnView | preview only |
| hiJaakExpress (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [libcdr](https://wiki.documentfoundation.org/DLP/Libraries/libcdr)
- [LibreOffice](https://www.libreoffice.org/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (preview/thumbnail image only)
- [deark](https://entropymine.com/deark/) (preview/thumbnail image only)

## Documentation

### More links

- [CMX file format info](https://www.leadtools.com/help/leadtools/v18/dh/to/leadtools.topics.leadtools~l.topics.fileformatscmx.html)

## Samples

- <https://archive.org/download/CorelDraw5> → CorelDraw5_Disc1.iso → *.CMX
- [dexvert samples: cmx](https://sembiance.com/fileFormatSamples/image/cmx/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CMX), CC0
- [dexvert: `src/format/image/cmx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cmx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 102
