---
id: elecard-wavelet-image
name: "Elecard Wavelet Image"
also_known_as: []
kinds: ["raster"]
extensions: ["wlt"]
mime_types: []
platforms: ["Windows"]
developers: ["Elecard"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Elecard Wavelet Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Elecard Wavelet Image

A [wavelet-compressed](https://fileformats.archiveteam.org/wiki/Wavelet_compression) image format by Elecard, written by its program Wavelet Image Compressor for Windows.

## How to recognise it

Extension `.wlt`. Files begin with `ELWL` (TrID, from 2 files).

## Versions and variants

Versions 1.1 and 2.0 of the program were found; whether the file changed was not.

## What opens it

No open reader for the full picture was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| Elecard Wavelet Image Compressor (Windows, closed) | original program: reads and writes |
| Elecard's Java decompressor | shows pictures from version 2.0 in a web page; the decoder was only 16,439 bytes |

## Documentation

- [Elecard: Wavelet Image Compressor](https://web.archive.org/web/20010617193348/http://www.elecard.com/products/wavelet.shtml) (2001 archive): describes the program, not the file

## Samples

None recorded yet.

## Original software

- Elecard Wavelet Image Compressor 2.0: [wlt20.zip](https://www.sac.sk/download/graph/wlt20.zip) and [on archive.org](https://archive.org/details/wlt20_zip); 32-bit Windows, shareware; writes the format

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #566 (Lightning Strike (.cod), Corel Wavelet (.wi), Elecard Wavelet (.wlt), J Wavelet (.wic), Wa)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Elecard_Wavelet_Image> <https://archive.org/details/wlt20_zip>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Elecard_Wavelet_Image), CC0
- <https://archive.org/details/wlt20_zip>
- [Elecard: Wavelet Image Compressor, 2001](https://web.archive.org/web/20010617193348/http://www.elecard.com/products/wavelet.shtml)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Elecard Wavelet Image bitmap)
