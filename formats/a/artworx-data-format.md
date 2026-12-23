---
id: artworx-data-format
name: "ArtWorx Data Format"
also_known_as: []
kinds: ["text or character art"]
extensions: ["adf"]
mime_types: []
platforms: []
developers: ["Artworx"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "ArtWorx Data Format"
  pronom: []
  wikidata: ["Q27979154"]
  loc: []
  dexvert: ["artworx"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# ArtWorx Data Format

ArtWorx Data Format (ADF) is a character graphics format associated with the ArtWorx [ANSI Art](../a/ansi-art.md) editor. Its features are similar to those of [XBIN](../x/xbin.md), except that it is not compressed.

The primary developer of ArtWorx was a person known as "HOOPTiE", or "HOOPTiE of Sector Logic". Other credits include "DREADLoC Design Crew", "Lord Cracker", "Black Knight", "Nivenh", "Stone The Crow", "Aphelion", "Neurotic", and "Misfit".

According to the change log, ADF support was new in ArtWorx v0.85 (1996-02).

## How to recognise it

Moderately good identification of an ADF file from its contents is possible, but difficult.

The first byte of the file is the version number. ArtWorks always writes `0x01`, but ignores it when reading.

The next 192 bytes are a palette. Each palette byte should have a value between 0x00 and 0x3f.

The next 4096 bytes are a font. Sometimes this is a standard VGA font that can be clearly identified. Sometimes it is partly or fully customized.

The remainder of the file should consist of a whole number of 80-character (160-byte) lines. So, the file size should be at least 4449, and should equal 129 (mod 160). But rare exceptions exist.

Some files end with a [SAUCE](https://fileformats.archiveteam.org/wiki/SAUCE) record, in which case the effective file size needs to be read from one of the SAUCE fields. Unfortunately, ADF is not a format known to the SAUCE standard, so a SAUCE record is not good enough to identify ADF, and can even be misleading.

Names other tools give it: `deark: artworx_adf`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ansilove | decodes the picture |
| abydosconvert | decodes the picture |
| deark | decodes the picture: 80 columns, own font and palette |
| textmode2png | separate converter |
| FFmpeg | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- ArtWorx (with ADF support):
  - v0.90 Rev. B (?): [ARTX090C.ZIP](https://discmaster.textfiles.com/browse/12423/equalizer-bbs-collection_2004.zip/equalizer-bbs-collection/ANSI-STUFF/ARTX090C.ZIP)
  - v0.91 Rev. A (?): [artx091a.zip](http://cd.textfiles.com/darkdomain/programs/dos/editors/artx091a.zip) (source code: [artx091a-s.zip](http://cd.textfiles.com/darkdomain/programs/code/artx091a-s.zip))
- ArtWorx (without ADF support, for reference):
  - v0.50: [aw050b.zip](http://cd.textfiles.com/thegreatunsorted/bbs_apps_and_stuff/ansi_graphics/aw050b.zip)
  - v0.65: [aw065b.zip](https://discmaster.textfiles.com/browse/43355/archives_thebbs_org.zip/ANSI%20Utilities/aw065b.zip)
  - v0.75 Rev. D (?): [awp075e.zip](https://discmaster.textfiles.com/browse/43355/archives_thebbs_org.zip/ANSI%20Utilities/awp075e.zip)
- ADFView - Included with ArtWorx
- [Ansilove](https://www.ansilove.org/)
- [Quick ADF Viewer v1.0](http://artscene.textfiles.com/viewers/dos/adfview.zip), by Primus (MS-DOS)
- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [deark](https://entropymine.com/deark/)
- [superzz0](https://github.com/zzo38/superzz0) → misc/cbgconv.c and misc/cbgconv.doc

## Documentation

- [ArtWorx Specification](https://github.com/tehmaze/piece/blob/master/docs/format/artworx.txt)
- [artx091a.zip](http://cd.textfiles.com/darkdomain/programs/dos/editors/artx091a.zip) → ADFVIEW.PAS (source code with comments)

## Samples

- [artx091a.zip](http://cd.textfiles.com/darkdomain/programs/dos/editors/artx091a.zip) → ARTX-LGO.ADF
- [dexvert samples: artworx](https://sembiance.com/fileFormatSamples/image/artworx/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ArtWorx_Data_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ArtWorx_Data_Format), CC0
- [dexvert: `src/format/image/artworx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artworx.js)
- [deark: `modules/bintext.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c)
