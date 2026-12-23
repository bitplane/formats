---
id: gem-vdi-metafile
name: "GEM VDI Metafile"
also_known_as: []
kinds: ["vector"]
extensions: ["gem", "gdi"]
mime_types: []
platforms: ["Atari ST, DOS"]
developers: ["Digital Research"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "GEM VDI Metafile"
  pronom: ["fmt/543", "fmt/542", "x-fmt/215", "x-fmt/57"]
  wikidata: []
  loc: []
  dexvert: ["gemMetafile"]
opened_by: "AI-written decoder only"
status: draft
needs: ["versions", "reverse engineering"]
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

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: no notes file and no accuracy stated; the layout is published |
| corelDRAW (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [vibe2svg:gemMetafile](https://github.com/Sembiance/dexvert/tree/master/bin/vibe2svg/gemMetafile)

## Documentation

- <http://www.fileformat.info/format/gemvector/spec/index.htm>
- [GEM Programmer's Guide Vol. 1](https://archive.org/details/bitsavers_digitalResToolkit50472023101GEMProgrammersGuideVol_6900688), Appendix C
- [GEM VDI Reference Guide (v2.0)](http://bitsavers.informatik.uni-stuttgart.de/pdf/digitalResearch/gem/Programmers_Toolkit/5074-2023_GEM_Virtual_Device_Interface_Reference_Guide_2.0_Jun86.pdf), Appendix B

- Notes: published: GEM VDI Reference Guide, Appendix B, and Programmer's Guide, Appendix C

### More links

- [GEM VDI File Format Summary](https://www.fileformat.info/format/gemvector/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [GEM](https://en.wikipedia.org/wiki/Graphical_Environment_Manager)

## Samples

- <http://cd.textfiles.com/bthevhell/300/234/>
- <http://www.page6.org/st_lib/standard/st0393.php>
- <http://cd.textfiles.com/somuch/smsharew/CLIPART/GEMART2.ZIP>
- [dexvert samples: gemMetafile](https://sembiance.com/fileFormatSamples/image/gemMetafile/)

## Original software

- GEM and its drawing programs, on WinWorld; DOS, Atari ST; full program
- Best starting point available: a program that writes it
- Remark: the archive.org item recorded before is only a symbol pack

## Related formats

- [GEM Raster](../g/gem-raster.md)
- [Ventura Publisher](https://fileformats.archiveteam.org/wiki/Ventura_Publisher)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GEM_VDI_Metafile>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GEM_VDI_Metafile), CC0
- [dexvert: `bin/vibe2svg/gemMetafile/gemMetafile.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/gemMetafile/gemMetafile.py)
- [dexvert: `src/format/image/gemMetafile.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gemMetafile.js)
- <http://justsolve.archiveteam.org/wiki/GEM_VDI_Metafile> samples/gemMetafile
- <https://winworldpc.com/product/gem>
