---
id: mdi
name: "MDI"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["mdi"]
mime_types: ["image/vnd.ms-modi"]
platforms: []
developers: ["Microsoft"]
first_released: "~2003"
date_basis: "estimate, with a sourced limit of >=2001"
registry_ids:
  just_solve: "MDI"
  pronom: ["fmt/881"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# MDI

MDI is a proprietary image format used by Microsoft Office Document Imaging.

It is almost identical to [TIFF](../t/tiff.md), but has a different header, and may use one of several undocumented compression schemes.

## How to recognise it

Files begin with bytes `45 50 2a 00`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Microsoft Document Imaging File Format | not given | [fmt/881](https://pronom.nationalarchives.gov.uk/fmt/881) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Microsoft MDI to TIFF File Converter 1.0 (free, Windows, 2012) | original program: command line, writes TIFF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Microsoft Document Imaging Format](https://en.wikipedia.org/wiki/Microsoft_Document_Imaging_Format)
- [Microsoft Office Document Imaging](https://en.wikipedia.org/wiki/Microsoft_Office_Document_Imaging)
- [Media type registration](http://www.iana.org/assignments/media-types/image/vnd.ms-modi)
- Possibly related: [Fast Progressive Image Coding Without Wavelets](http://research.microsoft.com/apps/pubs/?id=101991)

## Samples

None recorded yet.

## Original software

- Office 2003 Professional; Windows 32-bit; full program
- Where: Microsoft Office 2003 Professional on archive.org
- Exports: mdi2tif.exe writes TIFF
- Best starting point available: a program that writes it
- Remark: Microsoft's own MDI to TIFF converter gives comparison pictures

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Compression

The compression schemes are reportedly defined as follows:

| Code | Compression scheme |
|---|---|
| 34718 | Binary Level Codec (BLC) |
| 34719 | Progressive Transform Codec (PTC) |
| 34720 | Vector |

Other sources give the following, but 34719 and 34720 may have been accidentally swapped.

| Code | Compression scheme |
|---|---|
| 34718 | MODI_BLC |
| 34719 | MODI_VECTOR |
| 34720 | MODI_PTC |

## Open questions and notes

- Other work: PNGCrushCS open issue #938 (Microsoft Office Document Imaging (MDI))

## Sources

- Date: <https://www.nationalarchives.gov.uk/PRONOM/fmt/881>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MDI), CC0
- <https://blogs.msdn.microsoft.com/robmar/2012/07/13/handy-free-mdi-to-tiff-converter-tool/>
- <https://archive.org/details/MS_Office-2003Pro>
- <https://fileforum.betanews.com/detail/Microsoft-MDI-to-TIFF-File-Converter/1342105436/1>
