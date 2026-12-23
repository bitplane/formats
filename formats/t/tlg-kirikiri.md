---
id: tlg-kirikiri
name: "TLG (KiriKiri)"
also_known_as: []
kinds: ["raster"]
extensions: ["tlg"]
mime_types: []
platforms: []
developers: []
first_released: "~2003"
date_basis: "estimate, with a sourced limit of >=1998"
registry_ids:
  just_solve: "TLG (KiriKiri)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# TLG (KiriKiri)

TLG is a raster image file format associated with the [KiriKiri Adventure Game System](https://fileformats.archiveteam.org/wiki/KiriKiri_Adventure_Game_System). It appears to use a sophisticated compression algorithm.

## How to recognise it

TLG files may or may not start with a 15-byte "Structured Data Stream" header, of which the first 11 bytes are `"TLG0.0" 00 "sds" 1A`.

Following that, or at the beginning of the file, is an 11-byte signature.

For TLG5, the signature is `"TLG5.0" 00 "raw" 1A`.

For TLG6, the signature is `"TLG6.0" 00 "raw" 1A`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg (v5) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <http://kikyou.info/tvp/files/>
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

None found yet.

## Samples

There are a few TLG files in the source distribution, e.g. [kr2_224r3_src.tar.gz](http://files.kikyou.info/tvp/files/kr2_224r3_src.tar.gz).

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/List_of_visual_novel_engines>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TLG_(KiriKiri)), CC0
- `sources/p2/wuimg_FORMATS.txt` (survey file; public link needed)
