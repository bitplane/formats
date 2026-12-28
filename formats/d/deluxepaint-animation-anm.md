---
id: deluxepaint-animation-anm
name: "DeluxePaint Animation ANM"
also_known_as: []
kinds: ["animation"]
extensions: ["anm"]
mime_types: []
platforms: ["DOS"]
developers: ["Electronic Arts"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "DeluxePaint Animation"
  pronom: ["fmt/1363"]
  wikidata: ["Q27978744"]
  loc: []
  dexvert: ["deluxePaintAnimation"]
opened_by: "open tool"
status: researched
needs: []
---

# DeluxePaint Animation ANM

The animation file of DeluxePaint Animation, Electronic Arts' MS-DOS paint and animation program, which was adapted from Deluxe Paint. Games such as Duke Nukem 3D and Shadow Warrior also used it for cut scenes. It is not the Amiga's IFF [ANIM](https://fileformats.archiveteam.org/wiki/ANIM).

## How to recognise it

Extension `.anm`. Files begin with `LPF ` followed by `00 01`, and have `ANIM` at offset 16.

## Versions and variants

Only one kind of file is known: 320 by 200 pixels in 256 colours. The header has fields for a variant, a version and other pixel types that were reserved for later use.

PRONOM: [fmt/1363](https://pronom.nationalarchives.gov.uk/fmt/1363). Its signature fits, but its description (text files with bones of a 3D model) belongs to some other `.anm` format.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture: 256 pages at most, unknown record types refused; read only |
| Showanim | listed by the ArchiveTeam wiki: a simple DOS player with source code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MultimediaWiki: DeluxePaint Animation](https://wiki.multimedia.cx/index.php/DeluxePaint_Animation): full header and page layout, rescued from a page that has gone
- [ArchiveTeam wiki: DeluxePaint Animation](https://fileformats.archiveteam.org/wiki/DeluxePaint_Animation)

## Samples

- <http://samples.mplayerhq.hu/game-formats/anm/>
- [dexvert samples: deluxePaintAnimation](https://sembiance.com/fileFormatSamples/video/deluxePaintAnimation/)
- [DPANIM10.zip](https://archive.org/details/dpanim-10): `ANM/BALLMONS.ANM`, `CINEOV2.ANM`, `HORSE.ANM`, `INTRO1.ANM` and others; some seem to be made by users (not opened)

## Original software

- [Deluxe Paint Animation 1.0](https://archive.org/details/dpanim-10), for DOS

## Related formats

- [ILBM](../i/ilbm.md): Deluxe Paint's still picture format

## Technical specification

Little-endian. From MultimediaWiki:

- A header of 2,816 bytes: `LPF `, page and record counts, `ANIM`, width, height, flags, frame count and frames per second (128 bytes); 128 bytes of colour cycling; a palette of 256 four-byte entries; a table of 256 six-byte page entries.
- Then "large pages" of 64 KB, which can be out of order. Each has its first record number, record count, byte count, and a list of record lengths.
- A large page starts at 2,816 + 65,536 × its number, with first record, record count, byte count and an empty number, 2 bytes each. The lengths of the records follow, 2 bytes each, then the records.
- One record is one frame, stored as its difference from the frame before, packed with a run, skip and dump scheme. An extra last record can lead from the last frame back to the first.

A record starts with `42 00` and two bytes that FFmpeg skips. Then these codes follow. Skips and runs can go on into the next row.

| Code | Meaning |
|---|---|
| `01` to `7F` | that many plain pixels follow |
| `81` to `FF` | skip that many pixels (lower 7 bits); they stay as in the frame before |
| `00` | count (1 byte) and value: a run |
| `80` | a 2-byte number follows, see below |

The upper 2 bits of that number give the kind, the lower 14 a count. The whole number 0 is the end. Kinds 0 and 1: skip count or count + 16,384 pixels. Kind 2: count plain pixels follow. Kind 3: a value follows, a run of count pixels. Nothing else is added to the counts. ([FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/anm.c))

## Open questions and notes

None recorded yet.

## Sources

- [ffmpeg: `libavcodec/anm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/anm.c)
- Date: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DeluxePaint_Animation)
- [MultimediaWiki](https://wiki.multimedia.cx/index.php/DeluxePaint_Animation)
- [FFmpeg: `libavformat/anm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/anm.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DeluxePaint Animation)
