---
id: adex-img
name: "ADEX IMG"
also_known_as: ["ADEX ChromaGraph"]
kinds: ["raster"]
extensions: ["img", "rle"]
mime_types: []
platforms: []
developers: ["ADEX Corporation"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "ADEX IMG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["platform", "original software", "versions", "specification", "samples", "reverse engineering"]
---

# ADEX IMG

ADEX .IMG is a raster graphics format associated with ChromaGraph graphics cards by ADEX Corporation.

The third-party [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) software supports the format at least as far back as v1.5.1, so the format dates to 1991 or earlier.

Ed. note: Almost all the information in this article comes from non-authoritative sources, mainly Image Alchemy.

## How to recognise it

Files are observed to start with ASCII "`PICT`", followed by the byte 0x00 (for a non-compressed image) or 0x01 (RLE compressed).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Uncompressed | by 1991 | Begins `PICT` and `00`; usually `.img` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ADEX_IMG), [TrID](https://mark0.net/soft-trid-e.html) |
| RLE | by 1991 | Begins `PICT` and `01`; usually `.rle` | as above |

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) (read/write). Its manual says 4 and 8 bits per pixel, with or without run-length packing

## Documentation

- [Image Alchemy manual](https://archive.org/details/manualzilla-id-5894277), page 95: what the program reads and writes. No layout

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Discussion

It's difficult to find any information about ADEX ChromaGraph. We can confirm the existence of:
- A product named "ADEX ChromaGraph II" (source: <http://www.mcamafia.de/mcapage0/adflist5.htm>)
- A company named Adex Corp., of San Jose, CA, whose products include ADEX ChromaTron monitors and ADEX 8514 graphics boards (source: <http://cd.textfiles.com/ems/emspro20/disk4/PRODUCTS/TEXT/DATABASE.TXT>) (source: [PC Magazine article, June 25, 1991, p. 110-](https://books.google.com/books?id=DXn-87kyJksC&lpg=PT115&pg=PT113#v=onepage&q&f=false))

## Open questions and notes

- PNGCrushCS has an entry for ADEX with a different signature (`ADEX`) that matches neither the wiki nor TrID, and names no source. It is not used here.
- A 1992 product list gives Adex Corp of San Jose, California, as a maker of graphics boards and monitors.
- The Image Alchemy manual says that some files have no palette. A second ADEX file with the palette usually comes with them.
- An advertisement of October 1987 has the ADEX Chromagraph boards: up to 1280 × 1024 pixels, 16 or 256 colours. ADEX also sold them in a computer with a 386 processor and an AT keyboard, with drivers for TGRAF, AutoCAD and VersaCAD. The maker was then in Los Gatos, California.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ADEX_IMG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ADEX_IMG), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 19
- [TrID definitions](https://mark0.net/soft-trid-e.html): from 46 plain files and 2 RLE files
- [EMS product database, 1992](http://cd.textfiles.com/ems/emspro20/disk4/PRODUCTS/TEXT/DATABASE.TXT)
- [Image Alchemy manual](https://archive.org/details/manualzilla-id-5894277), page 95
- [Computer Graphics World, October 1987](https://archive.org/details/computer-graphics-world-october-1987): the advertisement
