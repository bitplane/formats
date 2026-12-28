---
id: painter-riff
name: "Painter RIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["rif"]
mime_types: []
platforms: []
developers: ["Fractal Design, MetaCreations, Corel"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Painter RIFF"
  pronom: ["x-fmt/187"]
  wikidata: ["Q51913488"]
  loc: []
  dexvert: ["painterRIF"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Painter RIFF

The native picture format of Painter, a paint program that imitates natural materials. Fractal Design first published it for the Mac in 1991; it passed to MetaCreations and then, in 2000, to Corel ([press release](https://web.archive.org/web/20000815061733/http://www.metacreations.com/press/corel-meta.shtml)). The Mac creator code is `FSX3`.

It has nothing to do with the RIFF container used by WAV and AVI.

## How to recognise it

Names other tools give it: `Painter Raster Image Format bitmap`, `Painter Classic RIFF`.

Begins `00 02 00 00` or `00 02 20 00`. The second form is marked in libmwaw as coming from Painter 6. Many files have the bytes 00 to FF in order at offset 64.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Painter RIFF Image File | not given | [x-fmt/187](https://pronom.nationalarchives.gov.uk/x-fmt/187) |

## What opens it

| Program | What it does |
|---|---|
| libmwaw (LibreOffice import library) | reads: its list says Painter v1 to v10; bitmaps including the Huffman kind, text and spline zones partly; no writing |
| Painter | reads and writes; the program the format belongs to |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: source of CorelPainterParser.cxx is the only public description found

### More links

- [Corel Painter](https://en.wikipedia.org/wiki/Corel_Painter)
- [MetaCreations](https://en.wikipedia.org/wiki/MetaCreations)
- [Painter Classic 1998 software](https://archive.org/details/Painter_Classic_Z-PTC-C10-R-001_MetaCreations_1998)
- [Corel Painter website](https://www.painterartist.com/en/product/painter/)

## Samples

- <https://archive.org/details/painter_201911>
- [dexvert samples: painterRIF](https://sembiance.com/fileFormatSamples/image/painterRIF/)

## Original software

- [Fractal Design Painter 1.2](https://winworldpc.com/product/fractal-design-painter) (1992), Windows, at WinWorld
- [Painter 3](https://archive.org/details/fdp-2.0) (1994), Windows, an image of the installer
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995) and [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997), Windows and Mac
- [Painter 6](https://archive.org/details/painter-6), by MetaCreations, and later versions by Corel

None of them was opened for this page.

## Related formats

- [Painter Preview.pix](https://fileformats.archiveteam.org/wiki/Painter_PIX)

## Technical specification

Big-endian, going by libmwaw's reader, which was worked out by reverse engineering. A file is a chain of zones: the main picture, then floating layers and shapes. Each zone starts with a 64-byte header holding the size in pixels, flags, the position of the bitmap, the resolution in pixels per inch, the number of Huffman nodes, and the positions of its resources and of the next zone. If flag 2 is set, a 256-byte ordering table follows, then the Huffman tree.

| Offset in the zone | Size | Meaning |
|---|---|---|
| 0 | 2 | 2 |
| 2 | 2 | flags |
| 4 | 2 | height |
| 6 | 2 | width |
| 8 | 2 | more flags: 1 not packed, 2 ordering table present |
| 14 | 4 | position of the bitmap |
| 30 | 2 | pixels per inch |
| 34 | 2 | number of Huffman nodes |
| 52 | 4 | position of the resources, or 0 |
| 56 | 4 | position of the next zone, or 0 |

All positions count from the start of the zone.

**Not packed** (the reader goes by a node number of 0): 4 bytes for each pixel: opacity, red, green, blue.

**Tree**: each node has 4 bytes, 2 for the branch of a 0 bit and 2 for that of a 1 bit. With the highest bit set, the low byte is a value. Otherwise the number is that of the next node, times 4. Node 0 is the root.

**Packed rows** begin with 4 bytes: the kind (0 Huffman, 2 runs), the first value, and the size of the row with these 4 bytes. Then come the other 4 × width − 1 values. In a Huffman row the highest bit of a byte is read first. In a row of runs, a 0 byte is followed by a count and count + 1 plain values, and a 1 byte by a count and one value, repeated count + 1 times.

The values are differences. Each is added to the sum of all values before it in the row, across all four planes, and the result is added to the same place in the row above, all modulo 256. The row above the first is zero. A finished row has four planes, each as long as the width: transparency, red, green and blue. In a packed row, transparency 0 means solid; libmwaw turns it round with 255 − value.

What the ArchiveTeam wiki says:

### File Information

The RIFF file format is the native format for the Painter software. Format is similar to the Photoshop [PSD](../p/psd.md) format and can contain all edits, layers and transparency (source: <http://product.corel.com/help/Painter/540235477/707000/EN/Doc/wwhelp/wwhimpl/common/html/wwhelp.htm?context=Win&file=Choosing_a_file_format.html>). Format was used by original Painter software in 1991 and is still in use today with Corel Painter 2020 (source: <http://product.corel.com/help/Painter/540219480/Main/EN/User-Guide/Corel-Painter-2020.pdf#page=116>).

- The RIFF raster image format is not to be confused with the [Resource Interchange File Format](https://fileformats.archiveteam.org/wiki/RIFF) used by formats such as [WAV](https://fileformats.archiveteam.org/wiki/WAV) for [CorelDRAW](../c/coreldraw.md) (source: <https://de.wikipedia.org/wiki/Corel_Painter#Dateiformate>).
- The RIFF raster image format is also used for Painter Pattern and Nozzle image format (source: <https://archive.org/download/Painter_Classic_Z-PTC-C10-R-001_MetaCreations_1998/Painter%20Classic%20Z-PTC-C10-R-001%20MetaCreations%20%281998%29.iso/Documents%2FExchanging%20Files.pdf>).

#### File Identification

.RIF files begin with the hex values `00 02 00 00` or `00 02 20 00`, then 4 bytes which seem to indicate pixel dimensions, then either `00 02 00 07` or `00 03 00 07` indicating compression. Also to note, starting at byte 64 for 256 bytes, every hex value is used in order from `00` to `FF`

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Corel_Painter>; the ArchiveTeam wiki gives 1990
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Painter_RIFF), CC0
- <https://raw.githubusercontent.com/deepin-community/libmwaw/9a9790d3d7b5280de5fd03b4f31f7bdb1be3b3b9/src/lib/README>
- [dexvert: `src/format/image/painterRIF.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/painterRIF.js)
- <https://raw.githubusercontent.com/deepin-community/libmwaw/9a9790d3d7b5280de5fd03b4f31f7bdb1be3b3b9/src/lib/CorelPainterParser.cxx>
- <https://en.wikipedia.org/wiki/Corel_Painter>
