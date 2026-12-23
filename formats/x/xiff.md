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
opened_by: "nothing found"
status: researched
needs: ["reverse engineering"]
---

# XIFF

XIFF (eXtended Image File Format, Xerox Image File Format (source: <https://archive.org/download/gov.uspto.patents.application.10767044/10767044-2004-01-29-00007-SPEC.pdf>, p.5)), also known as XIF (eXtended Image Format, Xerox Image Format (source: <https://web.archive.org/web/20070223154220/http://www.objectrescue.com/products/recover-file-types.html))> and also DigiPaper/XIF (source: <http://www.vincent-net.com/luc/papers/99isdm_document_talk.pdf>) (source: <http://www.dlib.org/dlib/january00/moll/01moll.html>), and apparently also Xerox DIFF, is a raster graphics format associated with ScanSoft and Xerox. It is a compound image format, similar in concept to [Mixed Raster Content](https://fileformats.archiveteam.org/wiki/Mixed_Raster_Content) or [JPM](../j/jpm.md).

XIFF is probably considered to be proprietary, though the MIME type registration indicates that there was a specification at the (long dead) URL <http://www.xerox.com/xis/xiff/>. (source: <https://web.archive.org/web/19990224033629/http://www.xerox.com/scansoft/xiff/index.htm>)

Also used as the file format for Fax software such as the FaxWave service. (source: <https://web.archive.org/web/20000512013555/http://www.callwave.com/faxviewers.html>)

ScanSoft has a long and complicated history. It was a part of Xerox around the time XIFF was developed, and since 2005 is a part of Nuance Communications.

## How to recognise it

XIFF 3.0 Header begins with the standard [TIFF](../t/tiff.md) header, at offset 8 for 10 bytes contains either "`XEROX DIFF`", or "` eXtended `" for version 2 & 3 respectively. At offset 18 there is one byte to indicate version, followed by another byte at offset 19 to indicate a revision number. See page 25 of XIFF 3.0 spec  (source: <https://github.com/thorsted/pronom-research-week/blob/master/XIFF/Xiff3_0.doc>) and this forensic book  (source: <https://files.transtutors.com/cdn/uploadassignments/3103417_1_guide-to-computer-forensics-and-investigations-------pg-384--407---1-.pdf#page=11>). Also some source code. (source: <https://archive.org/download/2014.01.ftp.parc.xerox.com/2014.01.ftp.parc.xerox.com.zip/ftp.parc.xerox.com%2Fpub%2Fmkrocken%2Fsilx.tar.gz>)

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

- [XIFF 3.0 specification](https://github.com/thorsted/pronom-research-week/blob/master/XIFF/Xiff3_0.doc), a Word file of September 1997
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

The file starts as a normal TIFF file. From 8 on there is an extra header, which gives the version and a list of further data: tables of pages, a store of letter shapes, notes, small previews and author data. Layers with an even number are black and white and work as stencils for the colour layer above them. Black and white layers are packed with CCITT Group 4 or with Xerox's own ways. Two of those store each repeated letter only once (TIFF numbers 34667 and 34673), and one is for dotted pictures (34672). Colour layers are packed with JPEG or with a wavelet method (34668).

What the ArchiveTeam wiki says:

### Format details

XIFF is an extension of [TIFF](../t/tiff.md). There is extension data starting at offset 8, which is not referenced by any TIFF tag. Also related to the TIFF-F (source: <https://tools.ietf.org/html/rfc2306#:~:text=TIFF-F>) specification. (source: <https://archive.org/details/MacAddict-073-200209/page/n23/mode/2up?q=xif>)

XIFF is possibly related to [TIFF-FX](../t/tiff-fx.md) mixed raster content subtype (See RFC 2301 & RFC 2531).

A TIFF viewer that does not support XIFF will likely either not display certain elements at all, or display them as separate pages.

### Disambiguation

- Not related to the [XIFF instant messaging library](https://www.igniterealtime.org/projects/xiff/).
- Not related to [XLIFF](https://fileformats.archiveteam.org/wiki/XLIFF) (XML Localisation Interchange File Format). (It's apparently a common typo to write "XIFF" instead of "XLIFF".)
See also the [XIF](https://fileformats.archiveteam.org/wiki/XIF) disambiguation page.

## Open questions and notes

- The wiki lists two source code archives from Xerox PARC, `silx.tar.gz` and `digipaper.tar.gz`, that may deal with XIFF. They were not opened for this page.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/XIFF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XIFF), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Tiff/TiffFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Tiff/TiffFile.cs)
- <https://github.com/thorsted/pronom-research-week/blob/master/XIFF/Xiff3_0.doc>
- <https://web.archive.org/web/19970513184002/http://www.xerox.com/xis/pagis/pagisviewer.htm>
- <https://archive.org/details/xerox-pagis-pro-97-1997>
- [XIFF 3.0 specification](https://github.com/thorsted/pronom-research-week/blob/master/XIFF/Xiff3_0.doc)
