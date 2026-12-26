---
id: second-life-texture-cache
name: "Second Life texture cache"
also_known_as: []
kinds: ["texture", "document, catalogue or container"]
extensions: ["cache", "entries", "texture"]
mime_types: []
platforms: ["any"]
developers: ["Linden Research"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "versions"]
---

# Second Life texture cache

The place where the viewer of the online world Second Life keeps pictures that it has already fetched. Three files work together: a list, a file with the beginning of every picture, and one file for the rest of each picture. The pictures are JPEG 2000 streams. The viewer Firestorm has such a folder too, as the README of texture-courier shows.

## How to recognise it

A folder `texturecache` with these parts:

- `texture.entries`, the list
- `texture.cache`, 600 bytes for each picture
- folders named `0` to `9` and `a` to `f`, with files whose names are an identifier followed by `.texture`
- `FastCache.cache`, very small raw pictures

A record in `texture.cache` that is in use starts with the bytes FF 4F FF 51, the beginning of a JPEG 2000 stream.

## Versions and variants

The header holds a version number, 1.71 in the source that was read. If it differs from the viewer's own number, or the word size or the name of the JPEG 2000 library do, the viewer throws the whole cache away.

## What opens it

| Program | What it does |
|---|---|
| Second Life viewer | reads and writes |
| texture-courier (Python) | writes all pictures of a cache out as JPEG 2000 files, and the small raw ones as PNG |
| PySLCacheDebugger (Python) | lists the entries and reads the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [lltexturecache.cpp](https://github.com/secondlife/viewer/blob/768bd273fa740761caa658319ad779e7519f8dd7/indra/newview/lltexturecache.cpp) and [lltexturecache.h](https://github.com/secondlife/viewer/blob/768bd273fa740761caa658319ad779e7519f8dd7/indra/newview/lltexturecache.h) in the viewer's source
- [core.py in texture-courier](https://github.com/furudean/texture-courier/blob/48f796873a0acc0a7963763578dc8238b046a771/src/texture_courier/core.py), a reader by another author

## Samples

None recorded yet.

## Original software

The viewer of Second Life by Linden Research. Its source is open.

## Related formats

- [JPEG 2000 codestream](../j/jpeg-2000-codestream.md), the form of the pictures
- [Windows thumbnail cache](../w/windows-thumbnail-cache.md), a cache of another program

## Technical specification

Numbers are written as the computer holds them in memory, on usual computers low byte first.

### List: texture.entries

| Bytes | Meaning |
|---|---|
| 4 | version, a 32-bit floating-point number |
| 4 | word size of the viewer, 32 or 64 |
| 32 | text naming the JPEG 2000 library, filled up with zeros |
| 4 | number of entries |

These 44 bytes are followed by 28 bytes for each entry:

| Bytes | Meaning |
|---|---|
| 16 | identifier (UUID) of the picture |
| 4 | full size of the picture in bytes; zero or less means that the entry is empty |
| 4 | size of the part outside `texture.cache` |
| 4 | time, in seconds since 1970 |

### Beginnings: texture.cache

600 bytes for each entry, in the same order as the list. They hold the first 600 bytes of the JPEG 2000 stream. A shorter picture is filled up with zeros.

### Rest: .texture files

The bytes after the first 600 are in a file of their own. Its folder is the first character of the identifier. The 600 bytes and the file joined together give the JPEG 2000 stream. A picture can be incomplete, because the viewer only fetches as much detail as it needs.

### Small pictures: FastCache.cache

1040 bytes for each entry, in the same order as the list:

| Bytes | Meaning |
|---|---|
| 4 | width |
| 4 | height |
| 4 | bytes per pixel |
| 4 | how often the picture was halved |
| 1024 | pixels, enough for 16 × 16 pixels of 4 bytes; what is left over is not cleared |

The rows run from the bottom to the top, according to texture-courier. The pictures do not have to be 16 pixels wide and high. Only the number of bytes has to fit.

## Open questions and notes

- PySLCacheDebugger names the two sizes in an entry the other way round. The viewer's source has the full size first.
- Still to find: older versions of the header

## Sources

- Date: no source
- [texture-courier: README](https://github.com/furudean/texture-courier/blob/48f796873a0acc0a7963763578dc8238b046a771/README.md)
- [PySLCacheDebugger: entries_read.py](https://github.com/jspataro791/PySLCacheDebugger/blob/65f56c24d63a12bca7422fa824dd5d496f01eaeb/sandbox/entries_read.py) and [texturefetch.py](https://github.com/jspataro791/PySLCacheDebugger/blob/65f56c24d63a12bca7422fa824dd5d496f01eaeb/src/texturefetch.py)
- [lltexturecache.cpp](https://github.com/secondlife/viewer/blob/768bd273fa740761caa658319ad779e7519f8dd7/indra/newview/lltexturecache.cpp)
- [lltexturecache.h](https://github.com/secondlife/viewer/blob/768bd273fa740761caa658319ad779e7519f8dd7/indra/newview/lltexturecache.h)
- [core.py in texture-courier](https://github.com/furudean/texture-courier/blob/48f796873a0acc0a7963763578dc8238b046a771/src/texture_courier/core.py)
