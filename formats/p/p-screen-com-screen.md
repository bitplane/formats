---
id: p-screen-com-screen
name: "P-Screen COM Screen"
also_known_as: []
kinds: ["text or character art"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: ["Rob W. Smetana, Pro-Formance"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "P-Screen COM Screen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# P-Screen COM Screen

P-Screen COM Screen is a character graphics format native to P-Screen, a DOS utility developed by Rob W. Smetana and Pro-Formance. It is a self-displaying [COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file. The format was introduced in P-Screen v3.1.

It is essentially a variant of [TheDraw COM File](../t/thedraw-com-file.md). But it is a different format, not compatible with any version of TheDraw COM File.

As of v5.5, the freely-distributable version of P-Screen can read the format, but does not support writing it.

## How to recognise it

Files start with bytes `eb 3d`, and have ASCII text at offset 9 that begins "`Pro~Formance Screen Design`".

More robust identification is possible, though probably unnecessary. See [TheDraw COM File](../t/thedraw-com-file.md) for more information.

## Versions and variants

The format came in with P-Screen v3.1 (ArchiveTeam wiki). No later changes to it are recorded.

## What opens it

| Program | What it does |
|---|---|
| deark | reads: identifies the file and unpacks the text screen; no writing |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- P-Screen v3.1: [Resource For Source BASIC](https://archive.org/details/resource-for-source-basic) → BASIC_01/PSCRN31.ZIP
- [P-Screen v5.5](http://cd.textfiles.com/nightowl/nopv18/048A/PSCRN55.ZIP)

## Documentation

None found yet.

## Samples

- [SPARKL41.ZIP](http://cd.textfiles.com/simtel/stmsdos9709/disk2/DISC2/BATCHUTL/SPARKL41.ZIP) → *.COM
- [PSCRN55.ZIP](http://cd.textfiles.com/nightowl/nopv18/048A/PSCRN55.ZIP) → PSCREEN.COM

## Original software

None recorded yet.

## Related formats

- [TheDraw COM File](../t/thedraw-com-file.md): same idea, but the packed data is different

## Technical specification

The file is a small DOS program followed by one screen of text, stored as pairs of a character byte and an attribute byte. deark handles it in the same module as TheDraw COM files, with a separate unpacker for the P-Screen kind. The run-length scheme is described below.

What the ArchiveTeam wiki says:

### Format details

[This section contains unverified information. It was written for the fileformats.archiveteam.org wiki.]

#### Compression

The payload data is compressed with a simple [RLE](https://fileformats.archiveteam.org/wiki/Run-length_encoding) scheme.

To decompress: Read bytes in pairs (foreground + attributes). Any pair other than `1a 00` is normal uncompressed data.

If the pair is `1a 00`, then read 4 more bytes. The first of these bytes is a repeat count. The second seems to always be 0 (maybe the high byte of the repeat count, but it seems that repeat counts can't be larger than the screen width). The last two are the foreground and attributes bytes to repeat.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/P-Screen_COM_Screen>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/P-Screen_COM_Screen), CC0
- [deark: `modules/bintext.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c#L962)
