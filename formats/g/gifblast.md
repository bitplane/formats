---
id: gifblast
name: "GIFBLAST"
also_known_as: []
kinds: ["raster"]
extensions: ["gfb"]
mime_types: []
platforms: ["DOS"]
developers: ["Isaac Dimitrovsky"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "GIFBLAST"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gifblast"]
opened_by: "nothing found"
status: researched
needs: ["specification"]
---

# GIFBLAST

GIFBLAST is a [GIF](../g/gif.md) "recompression" utility, and its associated .GFB file format. It was developed by Isaac Dimitrovsky.

It compresses a GIF image file to GFB format, which is usually smaller. The GFB file can later be decompressed back to a GIF file that is functionally identical to the original, though it will generally not be byte-for-byte identical.

## How to recognise it

GFB files apparently start with ASCII "`GB`", followed by a byte for the format version number: 0x10 for v1.0, 0x11 for v1.1, 0x20 for v2.0.

Names other tools give it: `GIFBLAST bitmap`.

## Versions and variants

| Third byte | Version | Source |
|---|---|---|
| `10` | 1.0 | ArchiveTeam wiki |
| `11` | 1.1 | ArchiveTeam wiki |
| `20` | 2.0 | ArchiveTeam wiki |

## What opens it

No open reader for the full picture was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| GIFBLAST (DOS) | original program: with `-D` it turns the file back into a GIF |

## Documentation

None found yet.

## Samples

- [dexvert samples: gifblast](https://sembiance.com/fileFormatSamples/image/gifblast/)

## Original software

- [GIFBLAST 1.0](http://cd.textfiles.com/swextrav4/swextrav4-2/grview/gifblast.zip) and [2.0](http://cd.textfiles.com/svemerald/CDR15/GIFBLAST.ZIP), DOS; write the format
- [GIFBLAST 1.1](http://cd.textfiles.com/pier/pier01/001a/gfb101.zip), DOS, with source code

## Related formats

- [GIF](../g/gif.md): what is inside
- [Gifpress](../g/gifpress.md): another program for the same purpose

## Technical specification

Not written yet.

## Open questions and notes

The source code of version 1.1 is in the download above. It should show the layout, but was not opened.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GIFBLAST>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIFBLAST), CC0
- [dexvert: `dos/GIFBLAST.EXE`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/GIFBLAST.EXE)
- <https://archive.org/details/GIFBLAST_ZIP>
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)
