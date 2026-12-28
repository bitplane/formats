---
id: gem-vdi-metafile
name: "GEM VDI Metafile"
also_known_as: []
kinds: ["vector"]
extensions: ["gem", "gdi"]
mime_types: []
platforms: ["Atari ST", "DOS"]
developers: ["Digital Research"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "GEM VDI Metafile"
  pronom: ["fmt/543", "fmt/542", "x-fmt/215", "x-fmt/57"]
  wikidata: []
  loc: []
  dexvert: ["gemMetafile"]
opened_by: "unproven decoder only"
status: researched
needs: ["reverse engineering"]
---

# GEM VDI Metafile

GEM VDI Metafile (also called GEM Metafile, GEM Vector, or GEM VDI) is a vector graphics metafile format associated with the GEM operating environment by Digital Research.

## How to recognise it

Files begin with bytes `0xFF 0xFF`.

Following that is a two-byte integer reflecting the header size. It may use either big-endian or little-endian byte order. Likely values are `0x0018`, `0x000E`, and maybe `0x000F`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Ventura Publisher Vector Graphics | not given | [x-fmt/57](https://pronom.nationalarchives.gov.uk/x-fmt/57) |
| GEM Metafile Format | 1.00 | [x-fmt/215](https://pronom.nationalarchives.gov.uk/x-fmt/215) |
| GEM Metafile Format | 1.01 | [fmt/542](https://pronom.nationalarchives.gov.uk/fmt/542) |
| GEM Metafile Format | 3.10 | [fmt/543](https://pronom.nationalarchives.gov.uk/fmt/543) |

## What opens it

No open reader that draws all of it was found.

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | draws the picture; gives no notes and no accuracy |
| CorelDRAW, Canvas and other old Windows programs | used by dexvert |

## Documentation

- <http://www.fileformat.info/format/gemvector/spec/index.htm>
- [GEM Programmer's Guide Vol. 1](https://archive.org/details/bitsavers_digitalResToolkit50472023101GEMProgrammersGuideVol_6900688), Appendix C
- [GEM VDI Reference Guide (v2.0)](http://bitsavers.informatik.uni-stuttgart.de/pdf/digitalResearch/gem/Programmers_Toolkit/5074-2023_GEM_Virtual_Device_Interface_Reference_Guide_2.0_Jun86.pdf), Appendix B

- Notes: published: GEM VDI Reference Guide, Appendix B, and Programmer's Guide, Appendix C

### More links

- [GEM VDI File Format Summary](https://www.fileformat.info/format/gemvector/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [GEM](https://en.wikipedia.org/wiki/Graphical_Environment_Manager)

- [Format of GEM metafile](http://www.seasip.info/Gem/ff_gem.html)
- [GEM Metafile file format](https://temlib.org/AtariForumWiki/index.php/GEM_Metafile_file_format), Atari Forum Wiki
- [GEMVEC.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FGEMVEC%2FGEMVEC.TXT) on the companion CD of the Encyclopedia of Graphics File Formats, 1996: a part of "ST Picture Formats", edited by David Baggett

## Samples

- <http://cd.textfiles.com/bthevhell/300/234/>
- <http://www.page6.org/st_lib/standard/st0393.php>
- <http://cd.textfiles.com/somuch/smsharew/CLIPART/GEMART2.ZIP>
- [dexvert samples: gemMetafile](https://sembiance.com/fileFormatSamples/image/gemMetafile/)

## Original software

- GEM and its drawing programs, on WinWorld; DOS, Atari ST; full program
- An archive.org item with a similar name is only a symbol pack
- [GEM Draw Plus 2.0](https://archive.org/details/digital-research-gem-draw-plus-release-2.0-2.0-1986-10-english-5.25-360-kb) (October 1986) and [GEM Draw 1.2U](https://archive.org/details/GEMDRAW) (1988, Swedish), for DOS, archive.org
- [GEM Draw Business Library](https://archive.org/details/DRAW_BUSINESS_LIBRARY): a disk of ready-made pictures for GEM Draw, archive.org

## Related formats

- [GEM Raster](../g/gem-raster.md)
- [Ventura Publisher](https://fileformats.archiveteam.org/wiki/Ventura_Publisher)

## Technical specification

A header with its length, the version (100 times the main number, plus the rest) and the size of the drawing. Then come the drawing commands: a number for the command, and the points and numbers that it needs. The end is marked with `FF FF`. The numbers are little-endian in files from PCs. Files of version 3 can contain curves.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GEM_VDI_Metafile>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GEM_VDI_Metafile), CC0
- [dexvert: `bin/vibe2svg/gemMetafile/gemMetafile.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/gemMetafile/gemMetafile.py)
- [dexvert: `src/format/image/gemMetafile.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gemMetafile.js)
- <http://justsolve.archiveteam.org/wiki/GEM_VDI_Metafile>
- <https://winworldpc.com/product/gem>
- [Atari Forum Wiki: GEM Metafile](https://temlib.org/AtariForumWiki/index.php/GEM_Metafile_file_format)
- [seasip.info: GEM metafile](http://www.seasip.info/Gem/ff_gem.html)
- [GEM Draw Plus 2.0](https://archive.org/details/digital-research-gem-draw-plus-release-2.0-2.0-1986-10-english-5.25-360-kb)
- [GEM Draw 1.2U](https://archive.org/details/GEMDRAW)
- [GEM Draw Business Library](https://archive.org/details/DRAW_BUSINESS_LIBRARY)
