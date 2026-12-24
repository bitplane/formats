---
id: death-rally-bpk
name: "Death Rally picture (BPK)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bpk"]
mime_types: []
platforms: ["DOS"]
developers: ["Remedy Entertainment"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "documentation"]
---

# Death Rally picture (BPK)

Packed data from the racing game Death Rally. Most of the files are pictures of 256 colours, with nothing to say how large they are. A few hold a ColoRIX picture with its own header, and some hold track data.

## How to recognise it

There is no signature, but every file starts with the reset code of its compression. The first byte is 1 and the lowest bit of the second byte is 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dRally](https://github.com/urxp/dRally) (open source; Linux, BSD) | a version of the game for newer systems; unpacks the files and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Nothing from the maker was found.

- [ModdingWiki: Death Rally BPK Format](https://moddingwiki.shikadi.net/wiki/Death_Rally_BPK_Format)
- [dRally: `bpk.c`](https://github.com/urxp/dRally/blob/920d85a7f3c3b95abb685bc26b5f6d67a2f4b982/bpk.c), the unpacking code
- [XeNTaX forum: Death Rally .bpk images](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Death%20Rally%20.bpk%20images_3601.md), a copy of the thread of 2009 in which the compression was worked out

## Samples

None recorded yet.

## Original software

Remedy gave the Windows version away for free in 2009, says [Wikipedia](https://en.wikipedia.org/wiki/Death_Rally).

## Related formats

- [ColoRIX](../c/colorix.md): the picture format found inside a few of the files

## Technical specification

**Compression.** LZW, close to the kind in GIF, but the two special codes have changed places.

- Codes start at 9 bits and grow to 12. Low bits of a byte are used first.
- Codes 0 to 255 are bytes. Code 256 is the end. Code 257 empties the table and goes back to 9 bits; every file starts with it.
- New entries start at 258. The first code after a reset adds none, every later one does. As soon as entry 511, 1023 or 2047 has been added, the next code has one bit more. When the table has 4096 entries, nothing is added until the next reset.
- **Every byte that comes out must be turned right by 3 bits**: the low three bits become the high three.

There may be more bytes after the end code; their meaning isn't known.

**What comes out:**

- Most often plain pixels, one byte each, in rows from the top left. The width and height are in the game's program, and the colours are in separate `.pal` files: 256 colours of red, green, blue, 0 to 63.
- Sometimes a ColoRIX picture: `RIX3`, width (2 bytes, low byte first), height (2), the bytes `AF 00`, 768 bytes of palette, then the pixels.
- In files named like `TR0-SHA` and `TR0-SCE`, data for the race tracks, not worked out on the wiki.

## Open questions and notes

- The files lie in archives with the ending `.bpa`.

## Sources

- [Wikipedia: Death Rally](https://en.wikipedia.org/wiki/Death_Rally) (year)
- [ModdingWiki: Death Rally BPK Format](https://moddingwiki.shikadi.net/wiki/Death_Rally_BPK_Format)
- [dRally: `bpk.c`](https://github.com/urxp/dRally/blob/920d85a7f3c3b95abb685bc26b5f6d67a2f4b982/bpk.c)
- [XeNTaX forum: Death Rally .bpk images](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Death%20Rally%20.bpk%20images_3601.md)
