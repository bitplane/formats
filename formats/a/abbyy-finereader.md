---
id: abbyy-finereader
name: "ABBYY Finereader"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["pac", "frdat", "blk"]
mime_types: []
platforms: ["Windows"]
developers: ["ABBYY"]
first_released: "1993"
date_basis: "sourced; first release of the program"
registry_ids:
  just_solve: "ABBYY Finereader"
  pronom: []
  wikidata: ["Q1416880"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# ABBYY Finereader

The working folder of ABBYY FineReader, a program that turns scanned pages into editable text. Each folder holds the scanned pages, their layout and the recognised text, so that work can be carried on later. The page pictures are in `.frdat` files.

## How to recognise it

A folder with the file `_FRBatch.pac`, and one numbered folder for each page. This one was made with FineReader 11: 

```
ABBYY FR 11 - Sample/
├── 0001
│   └── Image
│       ├── bwPage.frdat
│       ├── converters.frdat
│       ├── metadata.frdat
│       ├── parameters.frdat
│       ├── preview.frdat
│       └── properties.frdat
├── _FRBatch.pac
├── batch.options.xml
├── data
│   ├── documentSynthesisData.dat
│   ├── documentSynthesisData.hdr
│   ├── layout.dat
│   ├── layout.hdr
│   ├── layoutProperties.dat
│   ├── layoutProperties.hdr
│   ├── pageStructure.dat
│   ├── pageStructure.hdr
│   ├── textStorage.dat
│   ├── textStorage.hdr
│   ├── textVariantsStorage.dat
│   └── textVariantsStorage.hdr
├── desktop.ini
├── docdata
│   ├── delStyles.dat
│   ├── docGDS.dat
│   ├── synCache.dat
│   └── synCache.hdr
├── packet.ico
└── temp
```

## Versions and variants

By the help of version 12, the program turns documents of older versions into its own form. This can't be undone.

`.blk` is another kind of file: a template that keeps the areas of a page for use on other pages.

## What opens it

| Program | What it does |
|---|---|
| FineReader (closed) | the original program |

No open reader was found.

## Documentation

- [What is a FineReader document?](https://help.abbyy.com/en-us/finereader/12/batchwork), the maker's help for version 12
- [Working with area templates](https://help.abbyy.com/en-us/finereader/12/workwithtemplates/), the same help: `.blk`

### More links

- [Official site](https://www.abbyy.com/en-us/finereader/)
- [ABBYY FineReader](https://en.wikipedia.org/wiki/ABBYY_FineReader)
- [ABBYY FineReader celebrates 25 years on the market](https://finereaderblog.abbyy.com/abbyy-finereader-celebrates-25-years-on-the-market/)

## Samples

None recorded yet.

## Original software

- [FineReader Professional 4.0](https://archive.org/details/fr40pro_zip), installer of 1999
- [FineReader 5.0 Professional](https://archive.org/details/fr5cd), disc image and key diskette
- [FineReader Professional 6.0](https://archive.org/details/ABBYY-FineReader-Professional-6), disc image of 2004. Its `Demo` folders hold TIFF pictures to try the program with, no saved documents.
- [FineReader 10 Home Edition](https://archive.org/details/abbyy-fine-reader-10-home-edition)
- [FineReader 11](https://archive.org/details/finereader11), the version of the folder shown above

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The folder listing is from FineReader 11, on the ArchiveTeam wiki. How pictures are packed inside `.frdat` was not found.
- TrID knows only FineReader's XML export and its language data, not `.frdat` or `.pac`.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ABBYY_Finereader>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ABBYY_Finereader), CC0
- [What is a FineReader document?](https://help.abbyy.com/en-us/finereader/12/batchwork)
- Lists of files: [4.0](https://archive.org/details/fr40pro_zip), [5.0](https://archive.org/details/fr5cd), [6.0](https://archive.org/details/ABBYY-FineReader-Professional-6), [10](https://archive.org/details/abbyy-fine-reader-10-home-edition), [11](https://archive.org/details/finereader11)
- [ABBYY: FineReader's first 25 years](https://pdf.abbyy.com/blog/finereader-25-years/) (version 1.0 in 1993)
