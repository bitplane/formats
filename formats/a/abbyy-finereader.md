---
id: abbyy-finereader
name: "ABBYY Finereader"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["pac", "frdat"]
mime_types: []
platforms: ["Windows"]
developers: ["ABBYY"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "ABBYY Finereader"
  pronom: []
  wikidata: ["Q1416880"]
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# ABBYY Finereader

The working folder of ABBYY FineReader, a program that turns scanned pages into editable text. Each folder holds the scanned pages, their layout and the recognised text, so that work can be carried on later. The page pictures are in `.frdat` files.

## How to recognise it

ABBYY Finereader allows scanned images to be converted to editable text and exported to many popular document and PDF formats. The project can be saved within ABBYY for later enhancements and exporting. ABBYY saves the project as a folder package. 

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

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| FineReader (closed) | the original program |

No open reader was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Official site](https://www.abbyy.com/en-us/finereader/)
- [ABBYY FineReader](https://en.wikipedia.org/wiki/ABBYY_FineReader)
- [ABBYY FineReader celebrates 25 years on the market](https://finereaderblog.abbyy.com/abbyy-finereader-celebrates-25-years-on-the-market/)

## Samples

None recorded yet.

## Original software

- FineReader Professional 4.0 (2000); Windows 32-bit; not stated
- Where: FineReader Professional 4.0 on archive.org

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
- <https://archive.org/details/fr40pro_zip>
- [ABBYY: FineReader's first 25 years](https://pdf.abbyy.com/blog/finereader-25-years/) (version 1.0 in 1993)
