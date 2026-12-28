---
id: tilepic
name: "TilePic"
also_known_as: []
kinds: ["raster"]
extensions: ["tjp"]
mime_types: []
platforms: []
developers: ["Berkeley Digital Library Project"]
first_released: "~1999"
date_basis: "sourced"
registry_ids:
  just_solve: "TilePic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples"]
---

# TilePic

TilePic is a file format, and associated software, developed by the Berkeley Digital Library Project. It is a relatively simple container format for tiled graphics. The tiles can have arbitrary image formats. There is apparently a portable way to use it with [JPEG](../j/jpeg.md) format.

The format (or a profile of it) is sometimes called Tiled JPEG File.

## How to recognise it

Files begin with bytes `'T' 'P' 'C' 0x0a`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes; follows the published manual page |
| XnView | named in its format list, depth unknown |
| TilePic reader | reads on Windows, and puts the tiles together |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

The original TilePic software is open source, but we have not been able to locate a copy of it. It was once available at <ftp://elib.cs.berkeley.edu/pub/gis/tilepic.tar.gz>.
- [Archive of the TilePic software web page](https://web.archive.org/web/20070822201638/http://elib.cs.berkeley.edu/tilepic/download.html)

## Documentation

- [tilepic file format man page](https://web.archive.org/web/20070503035834/http://elib.cs.berkeley.edu/tilepic/tilepic.5.html) (from archive.org)

- Specification: <https://web.archive.org/web/20070503035834/http://elib.cs.berkeley.edu/tilepic/tilepic.5.html>

### More links

- [Archive of TilePic website](https://web.archive.org/web/20070819041839/http://elib.cs.berkeley.edu/tilepic/)
- [Paper on TilePic by Jeff Anderson-Lee and Robert Wilensky](https://archive.org/details/ERIC_ED459812), 2001, pages 343 and 344 of the JCDL proceedings
- [TilePic: a file format for tiled hierarchical data](https://www.researchgate.net/publication/220924208_TilePic_a_file_format_for_tiled_hierarchical_data) - ResearchGate page about a paper about the format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FlashPix](../f/flashpix.md): one source of the idea, says the manual page
- [JPEG](../j/jpeg.md): the usual kind of tile

## Technical specification

High byte first. The header has 40 bytes: the signature, its own size, the width, the height, the width and height of a tile, the number of tiles, the number of layers and the scale between layers, which is usually 2. Then comes the place of each tile. The tiles start with the smallest layer and go across and then down. Text notes can follow at the end.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TilePic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TilePic), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/TilePic`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/TilePic)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 444
- <https://web.archive.org/web/20070503035834/http://elib.cs.berkeley.edu/tilepic/tilepic.5.html>
- <https://sourceforge.net/projects/tilepicreader/>
- [Proceedings of JCDL 2001](https://archive.org/details/ERIC_ED459812): the paper on TilePic
