---
id: analyze-avw
name: "Analyze AVW"
also_known_as: ["AnalyzeAVW"]
kinds: ["scientific or geospatial"]
extensions: ["avw"]
mime_types: []
platforms: []
developers: ["AnalyzeDirect"]
first_released: "<=1998"
date_basis: "sourced limit: a report cites AnalyzeAVW 2.5 of 1998"
registry_ids:
  just_solve: "Analyze AVW"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "samples"]
---

# Analyze AVW

Analyze AVW (or AnalyzeAVW) is a medical image format associated with the Analyze medical imaging software from AnalyzeDirect. It is the successor to the better-known [Analyze 7.5 (IMG/HDR)](../i/img-hdr.md) format.

## How to recognise it

The file starts with the text `AVW_ImageFile` or `AVW_VolumeFile`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `AVW_ImageFile` | not found | Holds the picture data itself | [AnalyzeDirect](https://analyzedirect.com/documents/AD_AnalyzeAVW_File_Format.pdf) |
| `AVW_VolumeFile` | not found | A text file that lists other files, or describes one binary file, so that they can be read as one volume | as above |

## What opens it

| Program | What it does |
|---|---|
| Konvertor | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [The AnalyzeAVW Image File Format](https://analyzedirect.com/documents/AD_AnalyzeAVW_File_Format.pdf), the maker's own description
- [The AnalyzeAVW Image File Format](http://www.analyzedirect.com/support/11.0Documents/AD-AnalyzeAVW-File-Format.pdf)

### More links

- [AnalyzeDirect web site](http://www.analyzedirect.com/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Analyze 7.5 (IMG/HDR)](../i/img-hdr.md): the format it replaced
- DICOM: volume files often list DICOM files

## Technical specification

From AnalyzeDirect's document. A volume file is text. After the first line, lines that start with `#` are settings such as `#VoxelWidth=0.937500`, and the other lines are names of files, one per slice. A block between `#RawDataDescriptionStart` and `#RawDataDescriptionEnd` describes binary files of any other kind: offset, width, height, depth, number type and byte order.

The document also gives the layout of the image file, which was not summarised here.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [DTIC ADA398560](https://archive.org/details/DTIC_ADA398560), a report that cites "AnalyzeAVW, Ver. 2.5" of the Mayo Foundation in Rochester, 1998
- An older limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Analyze_AVW), CC0
- [The AnalyzeAVW Image File Format](https://analyzedirect.com/documents/AD_AnalyzeAVW_File_Format.pdf)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Analyze AVW image`, `Analyze AVW volume`
