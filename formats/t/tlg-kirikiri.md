---
id: tlg-kirikiri
name: "TLG (KiriKiri)"
also_known_as: []
kinds: ["raster"]
extensions: ["tlg"]
mime_types: []
platforms: ["Windows"]
developers: ["W.Dee"]
first_released: "~2003"
date_basis: "estimate, with a sourced limit of >=1998"
registry_ids:
  just_solve: "TLG (KiriKiri)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# TLG (KiriKiri)

A picture without loss from KiriKiri, a free Japanese program for making story games. KiriKiri was written by W.Dee and first came out in 1998.

## How to recognise it

TLG files may or may not start with a 15-byte "Structured Data Stream" header, of which the first 11 bytes are `"TLG0.0" 00 "sds" 1A`.

Following that, or at the beginning of the file, is an 11-byte signature.

For TLG5, the signature is `"TLG5.0" 00 "raw" 1A`.

For TLG6, the signature is `"TLG6.0" 00 "raw" 1A`.

## Versions and variants

| Version | Made for |
|---|---|
| TLG5 | fast unpacking |
| TLG6 | smaller files, a little slower; can also lose a little |
| TLG0 | a wrapper with notes around one of the others |

From the KiriKiri source.

## What opens it

| Program | What it does |
|---|---|
| KiriKiri Z | reads TLG5 and TLG6 |
| wuimg | reads TLG5 only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <https://web.archive.org/web/20121213070736/http://kikyou.info/tvp/files/> (archived copy)

## Documentation

- [KiriKiri Z: `LoadTLG.cpp`](https://github.com/krkrz/krkrz/blob/master/visual/LoadTLG.cpp), source code

## Samples

There are a few TLG files in the source distribution, e.g. [kr2_224r3_src.tar.gz](https://web.archive.org/web/20151028052009/http://files.kikyou.info/tvp/files/kr2_224r3_src.tar.gz) (archived copy).

## Original software

- [KiriKiri Z](https://github.com/krkrz/krkrz), source code of the newer version

## Related formats

None known.

## Technical specification

Low byte first. After the signature come the number of channels (1, 3 or 4), the width and the height. TLG5 stores the picture in strips. In each strip, blue, green, red and see-through values are packed one after another with a form of LZSS. The values are differences from the pixel to the left and the line above, and blue and red are also stored as differences from green. TLG6 works on small blocks, with a choice of filters and Golomb codes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/List_of_visual_novel_engines>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TLG_(KiriKiri)), CC0
- [KiriKiri Z: `LoadTLG.cpp`](https://github.com/krkrz/krkrz/blob/master/visual/LoadTLG.cpp)
- [wuimg: `src/lib/tlg.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/tlg.c)
