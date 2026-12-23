---
id: gifblast
name: "GIFBLAST"
also_known_as: []
kinds: ["raster"]
extensions: ["gfb"]
mime_types: []
platforms: []
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "GIFBLAST"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gifblast"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# GIFBLAST

GIFBLAST is a [GIF](https://fileformats.archiveteam.org/wiki/GIF) "recompression" utility, and its associated .GFB file format. It was developed by Isaac Dimitrovsky.

It compresses a GIF image file to GFB format, which is usually smaller. The GFB file can later be decompressed back to a GIF file that is functionally identical to the original, though it will generally not be byte-for-byte identical.

## How to recognise it

GFB files apparently start with ASCII "`GB`", followed by a byte for the format version number: 0x10 for v1.0, 0x11 for v1.1, 0x20 for v2.0.

Names other tools give it: `GIFBLAST bitmap`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| gifblast (run by dexvert, dos) | original program: turns GFB back into GIF |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GIFBLAST v1.0](http://cd.textfiles.com/swextrav4/swextrav4-2/grview/gifblast.zip) - DOS binary
- [GIFBLAST v1.1](http://cd.textfiles.com/pier/pier01/001a/gfb101.zip) - DOS binary + source code
- [GIFBLAST v2.0](http://cd.textfiles.com/svemerald/CDR15/GIFBLAST.ZIP) - DOS binary

## Documentation

None found yet.

## Samples

- [dexvert samples: gifblast](https://sembiance.com/fileFormatSamples/image/gifblast/)

## Original software

- GIFBLAST; DOS; full program
- Where: GIFBLAST.EXE is in dexvert's repository; on archive.org
- Exports: its own decompress switch (-D) gives the unpacked file back
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- packed GIF with the original unpacker at hand, so output can be compared byte by byte
- Other work: PNGCrushCS open issue #550 (GIFBLAST (GFB))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GIFBLAST>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIFBLAST), CC0
- [dexvert: `dos/GIFBLAST.EXE`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/GIFBLAST.EXE)
- <https://archive.org/details/GIFBLAST_ZIP>
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)
