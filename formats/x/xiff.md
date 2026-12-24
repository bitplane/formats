---
id: xiff
name: "XIFF"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["xif"]
mime_types: ["image/vnd.xiff"]
platforms: ["Windows"]
developers: ["Xerox"]
first_released: "<=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "XIFF"
  pronom: ["fmt/1479", "fmt/1480"]
  wikidata: ["Q28207555"]
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering"]
---

# XIFF

A format by Xerox for scanned pages, based on [TIFF](../t/tiff.md). A page is split into layers, so that text stays sharp while photos are packed more tightly. The Pagis programs by Xerox and ScanSoft used it, and so did the CallWave fax service.

The name stands for "eXtended Image File Format". The files are also called XIF.

## How to recognise it

The file starts like a TIFF file. At 8 it has the text `XEROX DIFF` (version 2) or ` eXtended ` (version 3, with a space on each side). The byte at 18 is the version, and the byte at 19 the revision.

## Versions and variants

| Version | What changed | PRONOM |
|---|---|---|
| 2.0 | a page can have a text picture with other pictures on top; the file has `XEROX DIFF` at 8 | [fmt/1479](https://pronom.nationalarchives.gov.uk/fmt/1479) |
| 3.0 (1997) | a page is a stack of layers, with background and foreground pictures; the file has ` eXtended ` at 8 | [fmt/1480](https://pronom.nationalarchives.gov.uk/fmt/1480) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| TIFF readers (libtiff and others) | partial: pages stored with ordinary TIFF compression open; those using Xerox's token coding (TIFF compression 34673, 34667) do not |
| XnView | partial: reported to use its plain TIFF reader, which leaves Xerox's own compression unread |
| Pagis Pro 97, Pagis Viewer, Imaging for Windows 98 | original program: programs of the time |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Pagis Pro 97 Software](https://archive.org/details/xerox-pagis-pro-97-1997)
- [Pagis viewer software and Sample XIF file (archived)](https://web.archive.org/web/19970513184002/http://www.xerox.com/xis/pagis/pagisviewer.htm)
- Imaging for Windows (at least the version that came with Windows 98)
- Some versions of various ScanSoft software such as Pagis Pro, Pagis Viewer, TextBridge, [PaperPort](https://fileformats.archiveteam.org/wiki/PaperPort_(MAX)), [OmniPage](https://fileformats.archiveteam.org/wiki/OmniPage) Pro, XIFF Reader
- [Possible XIF code](https://archive.org/download/2014.01.ftp.parc.xerox.com/2014.01.ftp.parc.xerox.com.zip/ftp.parc.xerox.com%2Fpub%2Fmkrocken%2Fdigipaper.tar.gz)
- [Canon Driver with Bundled Pagis Software](https://archive.org/details/canon-multi-pass-c-5000-v-1-1997)

## Documentation

- [XIFF 3.0 specification](https://github.com/thorsted/pronom-research-week/blob/fe8c1b4d785744833ed45f98ef28ffd7c3d66957/XIFF/Xiff3_0.doc), a Word file of September 1997
- [Xerox: XIFF](https://web.archive.org/web/19990224033629/http://www.xerox.com/scansoft/xiff/index.htm), an archived page about version 2.0

## Samples

- the archived [Pagis viewer page](https://web.archive.org/web/19970513184002/http://www.xerox.com/xis/pagis/pagisviewer.htm) has a sample `.xif` file

## Original software

- [Pagis Pro 97](https://archive.org/details/xerox-pagis-pro-97-1997) for Windows, on archive.org

## Related formats

- [TIFF](../t/tiff.md): XIFF adds to it
- [TIFF-FX](../t/tiff-fx.md): the fax format with the same kind of layers
- [JBIG2](../j/jbig2.md): stores repeated letters once, as XIFF does
- [JPM](../j/jpm.md): a later format with layers

## Technical specification

The file starts as a normal TIFF file. From 8 on there is an extra header, which gives the version and a list of further data: tables of pages, a store of letter shapes, notes, small previews and author data. TIFF readers skip this list, so they miss that data, and may show the layers as separate pages.

Layers with an even number are black and white and work as stencils for the colour layer above them. Black and white layers are packed with CCITT Group 4 or with Xerox's own ways. Two of those store each repeated letter only once (TIFF numbers 34667 and 34673), and one is for dotted pictures (34672). Colour layers are packed with JPEG or with a wavelet method (34668).

## Open questions and notes

- The wiki lists two source code archives from Xerox PARC, `silx.tar.gz` and `digipaper.tar.gz`, that may deal with XIFF. They were not opened for this page.
- XIFF has nothing to do with the XIFF instant messaging library, or with XLIFF, a format for translations.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/XIFF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XIFF), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Tiff/TiffFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Tiff/TiffFile.cs)
- <https://github.com/thorsted/pronom-research-week/blob/fe8c1b4d785744833ed45f98ef28ffd7c3d66957/XIFF/Xiff3_0.doc>
- <https://web.archive.org/web/19970513184002/http://www.xerox.com/xis/pagis/pagisviewer.htm>
- <https://archive.org/details/xerox-pagis-pro-97-1997>
- [XIFF 3.0 specification](https://github.com/thorsted/pronom-research-week/blob/fe8c1b4d785744833ed45f98ef28ffd7c3d66957/XIFF/Xiff3_0.doc)
- <https://web.archive.org/web/20000512013555/http://www.callwave.com/faxviewers.html>
