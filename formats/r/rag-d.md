---
id: rag-d
name: "RAG-D"
also_known_as: []
kinds: ["raster"]
extensions: ["rag"]
mime_types: []
platforms: ["Atari Falcon"]
developers: ["Tobias Bonnke"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "RAG-D"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rag"]
opened_by: "open tool"
status: researched
needs: []
---

# RAG-D

Pictures from RAG-D, a painting program for Atari computers from 1994. The files can have from 2 to 256 colours, or 16-bit colour for the Atari Falcon.

## How to recognise it

`.rag` files begin with ASCII "`RAG-D!`".

Names other tools give it: `RAG-D bitmap`.

## Versions and variants

Only one is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes pictures with 1, 2, 4, 8 and 16 bits per pixel |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RAG format](http://cd.textfiles.com/atarilibrary/atari_cd07/GRAPHICS/PAINT/RAGDEE/ENGLISH/FORMAT.TXT), Tobias Bonnke: the author's description

## Samples

- [dexvert samples: rag](https://sembiance.com/fileFormatSamples/image/rag/)

## Original software

- [RAG-D](http://www.pouet.net/prod.php?which=26567), December 1994, at pouët.net: writes this format
- [The program's folder](http://cd.textfiles.com/atarilibrary/atari_cd07/GRAPHICS/PAINT/RAGDEE/), on a CD copy at textfiles.com

## Related formats

None recorded yet.

## Technical specification

Numbers are big-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 6 | `RAG-D!` |
| 6 | 2 | packing; only 0 (none) is used |
| 8 | 4 | length of the pixels, for one row too few |
| 12 | 2 | width, which divides by 16 |
| 14 | 2 | height, less 1 |
| 16 | 2 | bits per pixel |
| 18 | 4 | length of the palette, 32 or 1024 |
| 22 | 8 | flags |
| 30 | | palette, then pixels |

A flag says that 370 bytes of text about the picture follow. Another says that the date and the seconds of work follow.

## Open questions and notes

- The author warns that the length in the file is wrong by one row. RECOIL adds 1 to the height for the same reason.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/RAG-D>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RAG-D), CC0
- [recoil: `recoil.fu` line 14860](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14860)
- <http://cd.textfiles.com/atarilibrary/atari_cd07/GRAPHICS/PAINT/RAGDEE/ENGLISH/FORMAT.TXT>
- <http://www.pouet.net/prod.php?which=26567>
