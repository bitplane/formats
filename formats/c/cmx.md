---
id: cmx
name: "CMX"
also_known_as: ["Corel Presentation Exchange", "Corel Metafile Exchange"]
kinds: ["vector"]
extensions: ["cmx"]
mime_types: []
platforms: []
developers: ["Corel"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1995"
registry_ids:
  just_solve: "CMX"
  pronom: ["x-fmt/34", "x-fmt/35"]
  wikidata: []
  loc: []
  dexvert: ["cmx"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# CMX

CMX (Corel Presentation Exchange, also known as Corel Metafile Exchange) is a vector graphics format associated with Corel software such as [CorelDRAW](../c/coreldraw.md). It is designed for portability, at the expense of features. CMX is based on [RIFF](https://fileformats.archiveteam.org/wiki/RIFF) or [RIFX](https://fileformats.archiveteam.org/wiki/RIFX).

There is also a compressed form of CMX: [CCX](../c/ccx-corel.md).

## How to recognise it

The files start with `RIFF` or `RIFX`, with `CMX1` at 8.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 5.0 | not found | not found | [x-fmt/34](https://pronom.nationalarchives.gov.uk/x-fmt/34) |
| 6 and later | not found | not found | [x-fmt/35](https://pronom.nationalarchives.gov.uk/x-fmt/35) |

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

### From the ArchiveTeam wiki

- [libcdr](https://wiki.documentfoundation.org/DLP/Libraries/libcdr)
- [LibreOffice](https://www.libreoffice.org/)
- [deark](https://entropymine.com/deark/) (preview/thumbnail image only)

## Documentation

- [PRONOM: x-fmt/34](https://pronom.nationalarchives.gov.uk/x-fmt/34) and [x-fmt/35](https://pronom.nationalarchives.gov.uk/x-fmt/35)

### More links

- [CMX file format info](https://www.leadtools.com/help/leadtools/v18/dh/to/leadtools.topics.leadtools~l.topics.fileformatscmx.html)

## Samples

- <https://archive.org/download/CorelDraw5> → CorelDraw5_Disc1.iso → *.CMX
- [dexvert samples: cmx](https://sembiance.com/fileFormatSamples/image/cmx/)

## Original software

None recorded yet.

## Related formats

- [CorelDRAW](../c/coreldraw.md): the drawings themselves
- [CCX](../c/ccx-corel.md): a packed kind of CMX

## Technical specification

The file is made of named parts, as in other RIFF files. There is a kind with the low byte of each number first (Intel) and one with the high byte first (Motorola). The libcdr library reads the format, and its source is the best open description that was found.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CMX), CC0
- [dexvert: `src/format/image/cmx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cmx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 102
