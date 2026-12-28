---
id: division-vtx
name: "Division VTX texture"
also_known_as: ["VTX"]
kinds: ["raster"]
extensions: ["vtx"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Division"]
first_released: "<=1994"
date_basis: "sourced limit: the list of revisions of the specification"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "original software"]
---

# Division VTX texture

The textures of Division's virtual reality software dVS and dVISE: a picture in grey or colour, with or without opacity, not packed.

## How to recognise it

The file starts with the eight letters `DIV-VTX2`.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found.

## Documentation

- [Division: dVS File Specifications, version 2.1, chapter 4](http://www.martinreddy.net/gfx/3d/VIZ.spec)

No second description was found.

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The [page of free downloads](http://web.archive.org/web/20020621231554/http://www.division.com:80/community/free_downloads.htm) of division.com, saved in June 2002, offers no program of Division itself.

## Related formats

- [Division VIZ and BIZ geometry](../d/division-viz-biz.md): the objects that use these textures

## Technical specification

All numbers are little-endian. The file is built from the same blocks as a BIZ file: a 16-bit tag, a length of 1, 2 or 4 bytes, and data. The bits 15 and 14 of the tag tell the size of the length: 0 and 0 for one byte, 0 and 1 for two, 1 and 0 for four. The low 12 bits are the kind.

1. the letters `DIV-VTX2`
2. the header, kind `003`; its setting `2007` is 2 for a texture
3. the texture, kind `060`, with these blocks inside:

| Tag | Length | Meaning |
|---|---|---|
| `2060` | 1 | what a pixel has: bit 0 opacity, bit 1 colour; without bit 1 it is grey. Normally 3. |
| `2061` | 1 | bytes per value; 1 is normal |
| `2062` | 8 | width and height, 32 bits each |
| kind `068` to `06B` | | the pixels |

| Kind | Bytes of a pixel |
|---|---|
| `068` | grey |
| `069` | grey, opacity |
| `06A` | red, green, blue |
| `06B` | red, green, blue, opacity |

The pixels go row by row. 0 is black or transparent, and the highest value is white or solid. The block with the pixels nearly always needs the four-byte length, so its tag is `8068` to `806B`.

## Open questions and notes

- The text doesn't say whether the first row is at the top or at the bottom.
- For kind `06A` the table prints "r, g, b, a" but counts three values per pixel and describes only three.
- A mark for an unpacked picture is easy to add to an image program, but no sample to test it was found.

## Sources

- [Division: dVS File Specifications, version 2.1, chapter 4](http://www.martinreddy.net/gfx/3d/VIZ.spec)
- [Free downloads at division.com, June 2002](http://web.archive.org/web/20020621231554/http://www.division.com:80/community/free_downloads.htm)
