---
id: nec-hsmovie
name: "HsMovie (NEC)"
also_known_as: ["RAWMOVIE"]
kinds: ["video"]
extensions: ["mov"]
mime_types: []
platforms: []
developers: ["NEC"]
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
needs: ["date", "platform", "samples", "original software"]
---

# HsMovie (NEC)

A film without any packing. A line of text tells all that has to be known.

## How to recognise it

The file starts with the text `RAWMOVIE `. It has nothing to do with QuickTime, but uses its colours.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), files `src/input/decoders/hsmovie.rs` and `src/input/util/qtpal.rs`: a reader

## Samples

None recorded yet.

## Original software

Not found. The sources name no program. One web search for the name with the text `RAWMOVIE` gave nothing.

## Related formats

None known.

## Technical specification

The file starts with a line of text that ends with a line feed (0x0A). It has five parts with one space between them:

1. `RAWMOVIE`
2. width
3. height
4. bits of a pixel, `8`
5. frames in a second

Then follow the frames up to the end of the file. Each has width × height bytes, the top row first.

There is no palette. The tool takes the [usual 256 colours of the Macintosh](../m/mac-icon-resources.md), in which 0 is white. It shows the value 0 as colour 255, which is black there.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
