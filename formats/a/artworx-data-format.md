---
id: artworx-data-format
name: "ArtWorx Data Format"
also_known_as: ["ADF"]
kinds: ["text or character art"]
extensions: ["adf"]
mime_types: []
platforms: ["DOS"]
developers: ["HOOPTiE of Sector Logic"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "ArtWorx Data Format"
  pronom: []
  wikidata: ["Q27979154"]
  loc: []
  dexvert: ["artworx"]
opened_by: "open tool"
status: researched
needs: []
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

| Version | Date | What changed | Source |
|---|---|---|---|
| Version 1 | February 1996 | The only version; new in ArtWorx 0.85 | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ArtWorx_Data_Format) |

## What opens it

| Program | What it does |
|---|---|
| ansilove | decodes the picture |
| abydosconvert | decodes the picture |
| deark | decodes the picture: 80 columns, own font and palette |
| textmode2png | separate converter |
| FFmpeg | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Quick ADF Viewer v1.0](http://artscene.textfiles.com/viewers/dos/adfview.zip), by Primus (MS-DOS)
- [superzz0](https://github.com/zzo38/superzz0) → misc/cbgconv.c and misc/cbgconv.doc

## Documentation

- [ArtWorx Specification](https://github.com/tehmaze/piece/blob/master/docs/format/artworx.txt)
- [artx091a.zip](http://cd.textfiles.com/darkdomain/programs/dos/editors/artx091a.zip) → ADFVIEW.PAS (source code with comments)

## Samples

- [artx091a.zip](http://cd.textfiles.com/darkdomain/programs/dos/editors/artx091a.zip) → ARTX-LGO.ADF
- [dexvert samples: artworx](https://sembiance.com/fileFormatSamples/image/artworx/)

## Original software

- [ArtWorx 0.91](http://cd.textfiles.com/darkdomain/programs/dos/editors/artx091a.zip), DOS; it writes the format
- [ARTX090C.ZIP](https://discmaster.textfiles.com/browse/12423/equalizer-bbs-collection_2004.zip/equalizer-bbs-collection/ANSI-STUFF/ARTX090C.ZIP) on DiscMaster, from the ArchiveTeam wiki; not checked
- [aw065b.zip](https://discmaster.textfiles.com/browse/43355/archives_thebbs_org.zip/ANSI%20Utilities/aw065b.zip) on DiscMaster, from the ArchiveTeam wiki; not checked
- [awp075e.zip](https://discmaster.textfiles.com/browse/43355/archives_thebbs_org.zip/ANSI%20Utilities/awp075e.zip) on DiscMaster, from the ArchiveTeam wiki; not checked

## Related formats

- [XBIN](../x/xbin.md): a similar format with packing
- [ANSI Art](../a/ansi-art.md): the usual form of such pictures, without a font or palette

## Technical specification

From the ArtWorx specification and the wiki.

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | version, 1 |
| 1 | 192 | palette: 64 colours, 3 bytes each, values 0 to 63 |
| 193 | 4,096 | font: 256 characters of 8 × 16 pixels |
| 4,289 | | the screen: a character and its colour, 2 bytes, 80 to a line |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ArtWorx_Data_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ArtWorx_Data_Format), CC0
- [dexvert: `src/format/image/artworx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artworx.js)
- [deark: `modules/bintext.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c)
- [ArtWorx specification](https://github.com/tehmaze/piece/blob/master/docs/format/artworx.txt)
