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

None recorded yet.

## Related formats

- [Painter Preview.pix](https://fileformats.archiveteam.org/wiki/Painter_PIX)

## Technical specification

Big-endian, going by libmwaw's reader, which was worked out by reverse engineering. A file is a chain of zones: the main picture, then floating layers and shapes. Each zone starts with a 64-byte header holding the size in pixels, flags, the position of the bitmap, the resolution in pixels per inch, the number of Huffman nodes, and the positions of its resources and of the next zone. If flag 2 is set, a 256-byte ordering table follows, then the Huffman tree.

Each bitmap row starts with a type byte: 0 for Huffman-coded, 2 for a run-length scheme. A flag marks zones that are stored uncompressed.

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
- <https://raw.githubusercontent.com/deepin-community/libmwaw/master/src/lib/README>
- [dexvert: `src/format/image/painterRIF.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/painterRIF.js)
- <https://raw.githubusercontent.com/deepin-community/libmwaw/master/src/lib/CorelPainterParser.cxx>
- <https://en.wikipedia.org/wiki/Corel_Painter>
