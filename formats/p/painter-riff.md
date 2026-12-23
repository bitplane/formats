---
id: painter-riff
name: "Painter RIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["rif"]
mime_types: []
platforms: []
developers: []
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Painter RIFF"
  pronom: ["x-fmt/187"]
  wikidata: ["Q51913488"]
  loc: []
  dexvert: ["painterRIF"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Painter RIFF

Painter is raster based painting software. Originally developed by the Fractal Design Corporation for the Macintosh. Later became part of the MetaCreations product line, then in the year 2000 was bought by Corel Corporation (source: <https://web.archive.org/web/20000510195949/http://www.corel.com/news/2000/april/april_10_2000.htm>) (source: <https://web.archive.org/web/20000815061733/http://www.metacreations.com/press/corel-meta.shtml>). Creator Code `FSX3`

## How to recognise it

Names other tools give it: `Painter Raster Image Format bitmap`, `Painter Classic RIFF`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Painter RIFF Image File | not given | [x-fmt/187](https://pronom.nationalarchives.gov.uk/x-fmt/187) |

## What opens it

| Program | What it does |
|---|---|
| libmwaw (LibreOffice import library) | decodes the picture: "Fractal Design/MetaCreations/Corel Painter (v1-v10)"; bitmaps including the Huffman-style compression, text and spline zones partly |
| painterClassic (run by dexvert, win7) | original program |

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

Not written yet.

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

- Date: <http://fileformats.archiveteam.org/wiki/Painter_RIFF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Painter_RIFF), CC0
- <https://raw.githubusercontent.com/deepin-community/libmwaw/master/src/lib/README>
- [dexvert: `src/format/image/painterRIF.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/painterRIF.js)
- <https://raw.githubusercontent.com/deepin-community/libmwaw/master/src/lib/CorelPainterParser.cxx>
