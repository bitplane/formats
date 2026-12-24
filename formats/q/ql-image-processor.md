---
id: ql-image-processor
name: "QL Image Processor compressed picture"
also_known_as: ["IP2C", "IP3C", "DJC compressed screen"]
kinds: []
extensions: ["_com"]
mime_types: []
platforms: ["Sinclair QL"]
developers: ["Dilwyn Jones"]
first_released: "<=1988"
date_basis: "sourced limit: Image Processor is advertised in Sinclair QL World, December 1988; the IP3C header may be later"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# QL Image Processor compressed picture

A packed screen picture of the Sinclair QL, made by the program Image Processor and by the freeware Screen Compression. The packing is the same as in [Page Designer 2](../q/ql-page-designer.md) pages.

## How to recognise it

The file starts with the letters `IP2C` or `IP3C`. QL file names have no dot; the ending is `_com`.

## Versions and variants

| Start | Header |
|---|---|
| `IP2C` | width, height and mode as text lines |
| `IP3C` | 12 bytes, with the number of bytes per line |
| none | not packed: a plain [QL screen](../s/sinclair-ql-screen.md) |

## What opens it

| Program | What it does |
|---|---|
| [Screen Compression](https://sinclairql.net/djw/graphics/index.html) | freeware for the QL by Dilwyn Jones: packs and unpacks IP2C screens; the BASIC programs come as source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [graphics.txt, in graphics.zip](https://www.sinclairql.net/djw/docs/formats/graphics.zip): the layout of both headers and the packing, on Dilwyn Jones's QL pages
- [Screen Compression](https://sinclairql.net/djw/graphics/index.html): `DECOMPRESS_bas` in its ZIP file shows how an IP2C header is read

## Samples

None recorded yet.

## Original software

Image Processor for the Sinclair QL. It changed pictures between mode 4 and mode 8, found edges, and could read pictures of the SPEM digitiser.

## Related formats

- [QL Page Designer page](../q/ql-page-designer.md): the same packing
- [Sinclair QL screen](../s/sinclair-ql-screen.md): the picture inside

## Technical specification

All words are 16 bits, high byte first.

**IP2C**: the four letters, then three numbers as text, each ended by a line feed (byte 10): width in pixels, height in pixels, screen mode (4 or 8). The packed data follow at once. The number of bytes per line is not stored; it is the width divided by 4, as on a normal QL screen.

**IP3C**:

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `IP3C` |
| 4 | 2 | width in pixels |
| 6 | 2 | height in pixels |
| 8 | 2 | bytes per line |
| 10 | 1 | screen mode: 0 or 4 for mode 4, 8 for mode 8 |
| 11 | 1 | not used |

**Packing**, in words:

1. The first word is a marker: a value that does not occur in the picture.
2. After it, any word that is not the marker is picture data.
3. The marker is followed by two words: a value, and how many times it is repeated.

Only runs of three or more equal words are packed. The unpacked data are the lines of a [QL screen](../s/sinclair-ql-screen.md), top line first.

## Open questions and notes

The layout and the program come from the same author. No second reader was found. If every word value occurs in a picture, there is no free marker, and the picture cannot be packed.

## Sources

- Date: [Sinclair QL World, December 1988](https://archive.org/download/qlworld-1988/QLWorld_1988-12_text.pdf)
- [graphics.txt, in graphics.zip](https://www.sinclairql.net/djw/docs/formats/graphics.zip)
- [Screen Compression](https://sinclairql.net/djw/graphics/index.html)
