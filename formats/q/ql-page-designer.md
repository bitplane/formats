---
id: ql-page-designer
name: "QL Page Designer page"
also_known_as: ["Page Designer 2", "Page Designer 3", "PD2P", "PD2C", "PD3P", "PD3C", "PD2L", "PD2F"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["_page", "_cut", "_pat", "_lift", "_hires"]
mime_types: []
platforms: ["Sinclair QL"]
developers: ["Dilwyn Jones"]
first_released: "<=1988"
date_basis: "sourced limit: Page Designer 2 is advertised in Sinclair QL World, December 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "software that opens it", "samples", "original software"]
---

# QL Page Designer page

Pages of Page Designer, a desktop publishing program for the Sinclair QL. A page is one picture in the four colours of the QL's mode 4. The first version was in the library of the user group Quanta, and Sector Software sold the second.

## How to recognise it

| Start | File |
|---|---|
| `PD2P` | Page Designer 2 page, not packed |
| `PD2C` | Page Designer 2 page, packed |
| `PD3P`, `PD3C` | the same for Page Designer 3 |
| `PD2L` | cut-out picture |
| `PD2F` | nine fill patterns |
| `LP` | cut-out picture of the first Page Designer |

Pages of the first Page Designer and `_hires` fonts have no signature.

## Versions and variants

Page Designer 3 reads the files of version 2. Its own pages have a new signature so that the older program does not load them by mistake. The first Page Designer could pack its pages with a program by Ron Dwight; that packing is not described in the source used here.

## What opens it

| Program | What it does |
|---|---|
| Page Designer (QL) | the program itself |
| [BMP](https://www.sinclairql.net/djw/graphics/index.html) (QL) | shows the pages, and turns `PD2` and `PD3` files into BMP or other QL pictures and back |
| [Graphics Viewer](https://www.sinclairql.net/djw/graphics/index.html) 1.15, `gv115.zip` (QL), by Dilwyn Jones | shows them |
| [SDUMP Manager](https://www.sinclairql.net/djw/graphics/index.html) (QL), by Dilwyn Jones | writes Page Designer 2 pages from the screen |

This comes from the tool's own source, documentation or format list. No files have been opened to test it. The three other programs can be downloaded. They need a QL or an emulator. No program for current systems was found.

## Documentation

- [graphics.txt, in graphics.zip](https://www.sinclairql.net/djw/docs/formats/graphics.zip): the layout, on Dilwyn Jones's QL pages
- [List of QL file formats](https://www.sinclairql.net/djw/docs/formats/index.html): the page the file comes from

## Samples

No page was found.

- [Fonts for the QL](https://www.sinclairql.net/djw/fonts/index.html): "QL Fonts 1" and "QL Fonts 2" have fonts from the Page Designer packages, and `ppf2526.zip` has two `_hdf` fonts for Page Designer 3. Which layout the first two have was not checked.

## Original software

Page Designer 1, 2 and 3 for the Sinclair QL, by Dilwyn Jones. No copy was found. His own site has other programs of his, but not this one.

## Related formats

- [QL Image Processor compressed picture](../q/ql-image-processor.md): screens with the same packing
- [QL Professional Publisher page](../q/ql-professional-publisher.md): the other program with `_hdf` fonts
- [Sinclair QL screen](../s/sinclair-ql-screen.md): the order of the bits

## Technical specification

All words are 16 bits, high byte first. Width and height are in pixels, and for pages always multiples of 8.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | signature |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | packed pages only: the marker |
| 8 or 10 | | picture |

**Pixels**: mode 4 of the QL. Each word holds eight pixels: the high byte has their green bits, the low byte their red bits, leftmost pixel in the highest bit. Both bits set is white, none is black. Lines run from top to bottom.

**Packed pages**: the data are words. A word that is not the marker is picture data. The marker is followed by a value and by the number of times it is repeated: marker, `FF FF`, `00 0E` gives 14 words of `FF FF`. Only runs of three or more words are packed.

**Cut-outs** (`PD2L`): as an unpacked page, at most 480x200 pixels. In the old `LP` files, width and height are text, each ended by a line feed, right after the two letters.

**Patterns** (`PD2F`): nine patterns of 8x8 pixels in mode 4, in three groups of three. Each group has eight rows of 6 bytes, 2 bytes for each of its three patterns.

**Fonts** (`_hires`): 9,280 bytes, 160 characters of 58 bytes. A character is 16 pixels wide and 28 high. Its first two bytes tell at which column the character starts and ends, and the pixels follow. Page Designer 3 uses the `_hdf` fonts of [Professional Publisher](../q/ql-professional-publisher.md) instead, in sizes up to 72x72.

## Open questions and notes

The source gives 32 bytes for the pixels of a `_hires` character, but its own sizes (58 bytes in all, 16x28 pixels) need 56. The layout comes from the program's author; no second reader was found.

## Sources

- Other programs: [graphics programs](https://www.sinclairql.net/djw/graphics/index.html) and [fonts](https://www.sinclairql.net/djw/fonts/index.html) on Dilwyn Jones's QL pages
- Date: [Sinclair QL World, December 1988](https://archive.org/download/qlworld-1988/QLWorld_1988-12_text.pdf)
- Versions and publisher: [Dilwyn Jones in International QL Report, 1992](https://www.timexsinclair.com/article/dilwyn-jones-computing/)
- [graphics.txt, in graphics.zip](https://www.sinclairql.net/djw/docs/formats/graphics.zip)
- [List of QL file formats](https://www.sinclairql.net/djw/docs/formats/index.html)
