---
id: mdi
name: "MDI"
also_known_as: ["Microsoft Document Imaging Format"]
kinds: ["document, catalogue or container"]
extensions: ["mdi"]
mime_types: ["image/vnd.ms-modi"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=2003"
date_basis: "sourced; it came with Office XP or Office 2003"
registry_ids:
  just_solve: "MDI"
  pronom: ["fmt/881"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# MDI

Scanned or printed pages from Microsoft Office Document Imaging, a part of Office XP, 2003 and 2007. It is built like [TIFF](../t/tiff.md), but has a different start and secret ways of packing the pixels.

## How to recognise it

Begins with `45 50 2A 00` (`EP*`). The extension is `.mdi`.

## Versions and variants

PRONOM lists one kind, [fmt/881](https://pronom.nationalarchives.gov.uk/fmt/881).

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Microsoft Office Document Imaging | the original program, in Office XP to 2007 |
| Microsoft MDI to TIFF File Converter | Microsoft's free command line tool; writes TIFF |

## Documentation

None found: the way pictures are packed was never published.

- [Media type registration](https://www.iana.org/assignments/media-types/image/vnd.ms-modi)
- [Microsoft Office Document Imaging on Wikipedia](https://en.wikipedia.org/wiki/Microsoft_Office_Document_Imaging)

## Samples

None recorded yet.

## Original software

- [Microsoft Office 2003 Professional](https://archive.org/details/MS_Office-2003Pro) on archive.org
- [Microsoft MDI to TIFF File Converter](https://fileforum.betanews.com/detail/Microsoft-MDI-to-TIFF-File-Converter/1342105436/1): only reads the format

## Related formats

- [TIFF](../t/tiff.md): the same structure

## Technical specification

A TIFF file whose first letters are `EP`. The compression numbers 34718, 34719 and 34720 are its own. According to the ArchiveTeam wiki, 34718 is a "Binary Level Codec" for black and white. Its sources disagree about the other two: one of them is a "Progressive Transform Codec" for photos and the other holds vector drawings.

## Open questions and notes

- A Microsoft Research paper, "Fast Progressive Image Coding Without Wavelets", may describe the photo codec. That is a guess on the ArchiveTeam wiki.
- Office XP is named by Wikipedia as the first version with the program. Whether it already wrote `.mdi` was not found.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MDI), CC0
- <https://blogs.msdn.microsoft.com/robmar/2012/07/13/handy-free-mdi-to-tiff-converter-tool/>
- <https://archive.org/details/MS_Office-2003Pro>
- <https://fileforum.betanews.com/detail/Microsoft-MDI-to-TIFF-File-Converter/1342105436/1>
- Date: <https://en.wikipedia.org/wiki/Microsoft_Office_Document_Imaging>
