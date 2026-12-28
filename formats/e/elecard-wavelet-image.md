---
id: elecard-wavelet-image
name: "Elecard Wavelet Image"
also_known_as: []
kinds: ["raster"]
extensions: ["wlt"]
mime_types: []
platforms: ["Windows"]
developers: ["Elecard"]
first_released: "<=1999"
date_basis: "sourced limit: version 1.1 of the program"
registry_ids:
  just_solve: "Elecard Wavelet Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Elecard Wavelet Image

A [wavelet-compressed](https://fileformats.archiveteam.org/wiki/Wavelet_compression) image format by Elecard, written by its program Wavelet Image Compressor for Windows.

## How to recognise it

Extension `.wlt`. Files begin with `ELWL` (TrID, from 2 files).

## Versions and variants

Versions 1.1 and 2.0 of the program were found; whether the file changed was not.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Elecard Wavelet Image Compressor (Windows, closed) | original program: reads and writes |
| Elecard's Java decompressor | shows pictures from version 2.0 in a web page; the decoder was only 16,439 bytes |

## Documentation

- [Elecard: Wavelet Image Compressor](https://web.archive.org/web/20010617193348/http://www.elecard.com/products/wavelet.shtml) (2001 archive): describes the program, not the file

## Samples

- `HTTPdemo/example.wlt` (8,198 bytes, 17 August 1999) in the archive of [version 1.1](https://archive.org/details/wlt11_zip)

## Original software

- Elecard Wavelet Image Compressor 2.0: [wlt20.zip](https://www.sac.sk/download/graph/wlt20.zip) and [on archive.org](https://archive.org/details/wlt20_zip); 32-bit Windows, shareware; writes the format
- Version 1.1 (1999): [on archive.org](https://archive.org/details/wlt11_zip)

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 566](https://github.com/Hawkynt/PNGCrushCS/issues/566)
- The ArchiveTeam wiki gives 2000 as the year. The files of version 2.0 are already dated September 1999.

## Sources

- Date: [version 1.1](https://archive.org/details/wlt11_zip), whose sample is of 17 August 1999
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Elecard_Wavelet_Image), CC0
- <https://archive.org/details/wlt20_zip>
- [Elecard: Wavelet Image Compressor, 2001](https://web.archive.org/web/20010617193348/http://www.elecard.com/products/wavelet.shtml)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Elecard Wavelet Image bitmap)
